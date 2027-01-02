/* ========================================================================
 * KORWARD ELITE — frammento n° 17  (dei 21, numerati da 00 a 20)
 * src/17-menu-creazione-pannelli.jsx
 *
 * MENU · CREAZIONE · PROVINO · NAZIONALE · TUTORIAL · ALLENAMENTO
 *
 * PwaInstallBanner, BallO, Wordmark, HomeScreen, LogoMark, CreateScreen, OffersScreen,
 * TrialFlow, AISettingsCard, NationalCallupScreen, CareerEndScreen, le tabelle
 * CHALLENGES / LOCALE / CAREER_MILESTONES / MARKET_NEWS_TPL / MONTHLY_COACH_REVIEWS /
 * TUTORIAL_STEPS, TutorialOverlay, MilestoneCelebrationModal, TrainPanel e le
 * stance/driver di morale.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 27155-29704   ·   2550 righe di 41427
 * La prima riga dopo questa intestazione è la riga 27155 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 27129 del file generato.
 *
 * NON si modifica CARRIER-MANAGER-AV.html: è GENERATO. Si modifica QUESTO file,
 * poi si esegue `node tools/build-src.mjs`. La prova che nulla è cambiato per
 * sbaglio è `node tools/check-src.mjs`: il ricomposto deve essere identico byte
 * per byte. La riga qui sotto chiude l'intestazione — la build taglia tutto fino
 * a essa compresa, ed è per questo che il risultato torna identico.
 * ========================================================================
 */
/* CMAV-SRC-HEADER-END */
/* F-2: PWA install banner — Android (beforeinstallprompt) + iOS Safari hint */
function PwaInstallBanner(){
  const[installable,setInstallable]=useState(!!window._cpmDp);
  useEffect(()=>{
    const onReady=()=>setInstallable(true);
    const onDone=()=>setInstallable(false);
    window.addEventListener('cpm_installready',onReady);
    window.addEventListener('cpm_installed',onDone);
    return()=>{window.removeEventListener('cpm_installready',onReady);window.removeEventListener('cpm_installed',onDone);};
  },[]);
  if(window.matchMedia('(display-mode: standalone)').matches)return null;
  if(_g3000(3019)){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(!installable&&!ios)return null;/* [giro 3019] il blu su blu non si leggeva: testo chiaro su fondo scuro, su una riga compatta */
    const T=installable?'button':'div';return(<T data-cpm="installa3019" {...(installable?{onClick:()=>window._cpmInstall?.(),className:"cpm-press cpm-focus"}:{})} style={{display:'block',width:'100%',minHeight:44,boxSizing:'border-box',background:'rgba(13,15,20,0.6)',border:'1px solid '+TINTE.bordo,borderRadius:RAD.md,padding:'7px 14px',marginBottom:0,textAlign:'center',fontFamily:'inherit',fontSize:FS.small,lineHeight:1.35,color:TINTE.testo,cursor:installable?'pointer':'default'}}>{installable?<b>Installa Korward Elite come app</b>:<><b>Installa su iPhone / iPad</b><br/>Safari, Condividi, «Aggiungi a Home»</>}</T>);}
  if(installable)return(
    <div onClick={()=>window._cpmInstall?.()} style={{display:'flex',alignItems:'center',gap:8,background:TH.bgBlue,border:'1px solid #bfdbfe',borderRadius:RAD.md,padding:'10px 14px',marginBottom:9,cursor:'pointer'}}>
      <div style={{fontSize:FS.title,lineHeight:1}}>📲</div>
      <div style={{flex:1}}>
        <div style={{fontSize:FS.caption,fontWeight:700,color:'#1d4ed8'}}>Installa Korward Elite come app</div>
        <div style={{fontSize:FS.caption,color:'#3b82f6',marginTop:1}}>Tocca per aggiungere alla schermata principale</div>
      </div>
      <div style={{fontSize:FS.body,color:'#3b82f6',fontWeight:700}}>›</div>
    </div>
  );
  if(/iphone|ipad|ipod/i.test(navigator.userAgent))return(
    <div style={{display:'flex',alignItems:'center',gap:8,background:TH.bgBlue,border:'1px solid #bfdbfe',borderRadius:RAD.md,padding:'10px 14px',marginBottom:9}}>
      <div style={{fontSize:FS.title,lineHeight:1}}>📲</div>
      <div style={{flex:1}}>
        <div style={{fontSize:FS.caption,fontWeight:700,color:'#1d4ed8'}}>Installa su iPhone / iPad</div>
        <div style={{fontSize:FS.caption,color:'#3b82f6',marginTop:1}}>Safari → <b>Condividi ⬆️</b> → "Aggiungi a Home"</div>
      </div>
    </div>
  );
  return null;
}

/* ========================================
   WORDMARK — "Korward" (la "o" è il pallone) + sottotitolo "Elite" corsivo
======================================== */
function BallO({em=0.82,small=false,va="-0.11em"}){
  // pallone classico bianco/nero: pentagono centrale + 5 al bordo ritagliati nel cerchio. [6.69.0] em/va/small opzionali (default = ball storico byte-identico)
  const cid=React.useMemo(()=>"bo"+Math.floor(Math.random()*1e6),[]);
  return(
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{width:em+"em",height:em+"em",verticalAlign:va,flex:"0 0 auto"}}>
      <defs><clipPath id={cid}><circle cx="12" cy="12" r="10.3"/></clipPath></defs>
      <circle cx="12" cy="12" r="10.3" fill="#fff" stroke="#1e293b" strokeWidth={small?2.0:1.2}/>
      <g clipPath={`url(#${cid})`} fill="#1e293b">
        <polygon points="12,8.5 15.33,10.92 14.06,14.83 9.94,14.83 8.67,10.92"/>
        {!small&&<React.Fragment>
        <polygon points="16.06,6.42 14.82,2.62 18.05,0.27 21.29,2.62 20.05,6.42"/>
        <polygon points="18.56,14.13 21.8,11.78 25.03,14.13 23.79,17.93 19.8,17.93"/>
        <polygon points="12,18.9 15.23,21.25 14,25.05 10,25.05 8.77,21.25"/>
        <polygon points="5.44,14.13 4.2,17.93 0.21,17.93 -1.03,14.13 2.2,11.78"/>
        <polygon points="7.94,6.42 3.95,6.42 2.71,2.62 5.95,0.27 9.18,2.62"/>
        </React.Fragment>}
      </g>
    </svg>
  );
}
/* [6.69.0] REBRAND: nome principale «Korward» (la "o" è il pallone BallO), «Elite» = SOTTOTITOLO più piccolo in corsivo, IMPILATO sotto.
   Hero "Korward" = system-sans 900 granata (gradiente solo grande); Elite corsivo italic ambra, ~0.42×, lettera-spaziato. `color` forza mono su entrambe. */
function Wordmark({size=30,color,elite="#f59e0b",inRiga=false}){
  /* [21/09 · via libera del PO: «puoi toccare il marchio, per sfruttare una sola riga»]
     VARIANTE IN RIGA. Il marchio nasce IMPILATO — «Korward» sopra, «Elite» corsivo sotto — ed e' cosi'
     che deve restare dove ha spazio (schermata iniziale, celebrazioni). Ma nelle STRISCE di servizio in
     fondo alla carriera quell'impilamento costava tutta l'altezza della striscia: due righe dove ce n'e'
     una di testo. Qui le due parole si affiancano sulla stessa riga, con «Elite» che resta corsivo,
     ambra e piu' piccolo — stessa gerarchia, meta' dell'altezza. Nessun'altra chiamata cambia:
     la variante si accende SOLO passando `inRiga`. */
  const small=size<18;
  const gran=color||"#a3263a";
  const useGrad=!color&&size>=28;
  /* [G9 · 7.963] IL MARCHIO ERA L'UNICA COSA DEL GIOCO SCRITTA IN UN CARATTERE CHE NON ABBIAMO.
     `Segoe UI` non e' incorporato da nessuna parte: sul banco di Chromium si vede, sull'Android del PO
     cade sul ripiego di sistema — quindi il marchio aveva un aspetto diverso a seconda del telefono.
     Barlow e' incorporato (sei tagli, 7.951) ed e' il carattere del provino approvato: il marchio ora
     e' uguale ovunque, e il censimento delle famiglie smette di contarlo come fuori standard. */
  const kFont="'Barlow','Segoe UI',system-ui,-apple-system,Roboto,Arial,sans-serif";
  const eSmall=size*0.42<13;
  const eFont=eSmall?"'Barlow','Segoe UI',system-ui,Arial,sans-serif":"'KWScript','Segoe Script','Brush Script MT','Snell Roundhand','Apple Chancery',cursive";
  const korStyle=useGrad
    ?{backgroundImage:"linear-gradient(180deg,#a3263a 0%,#5e0f1d 100%)",WebkitBackgroundClip:"text",backgroundClip:"text",WebkitTextFillColor:"transparent",color:"transparent"}
    :{color:gran};
  return(
    <span style={{display:"inline-flex",flexDirection:inRiga?"row":"column",alignItems:inRiga?"baseline":"center",gap:inRiga?Math.max(3,Math.round(size*0.22)):0,lineHeight:1,whiteSpace:"nowrap"}}>
      <span style={{fontFamily:kFont,fontWeight:900,fontSize:size,letterSpacing:size*0.01,lineHeight:1,...korStyle}}>K<BallO em={0.74} small={small} va="-0.04em"/>rward</span>
      <span style={{fontFamily:eFont,fontStyle:"italic",fontWeight:700,fontSize:Math.max(11,Math.round(size*0.42))/* [G8.8] il pavimento del sottotitolo e' 11 px (FS.caption), non 9: a size=13 (la riga «Sostieni lo sviluppo di» in fondo a OGNI schermata di carriera) «Elite» usciva a 9 px in grassetto corsivo, ed erano gli 8 nodi sotto il pavimento rimasti nel metro */,color:color||elite,lineHeight:1,letterSpacing:Math.max(1,size*0.15),marginTop:inRiga?0:Math.round(size*0.1)}}>Elite</span>
    </span>
  );
}
/* ========================================
   HOME SCREEN — slot salvataggio
======================================== */
/* [PO-238, richiesta PO 14/10 «Nella home Page del gioco, non in carriera aggiungi una sezione crediti per elencare le risorse
   utilizzate nel gioco»] CREDITI. Ogni voce viene da una fonte nel repo (campo `fonte`, che la schermata mostra): nessun autore,
   licenza o indirizzo e' scritto a memoria. Dove la fonte non dice autore o licenza, la voce porta `manca` e la schermata scrive
   «fonte da completare». Elenco delle voci da completare: docs/sviluppo/RAPPORTO-giro15.md. Rosso __CPM_NO_CREDITI238 (la voce sparisce). */
const CREDITI238=[
  {sez:"Modelli 3D e animazioni",voci:[
    {n:"Calciatori in campo — «Realistic Soccer Player v2 rigged»",d:"Corpi e 33 animazioni dei giocatori in partita. Acquistato dal PO su CGTrader.",lic:"CGTrader — Royalty Free License (www.cgtrader.com/pages/terms-and-conditions)",manca:"autore/venditore, pagina del prodotto e conferma del listino Royalty Free",fonte:"tests/character-lab/CLIP_REGISTRY.md"},
    {n:"Animazioni Mixamo (Adobe)",d:"Clip di movimento e gesti tecnici (assets/cgtrader-clip-mixamo.glb, cgtrader-clip-po*.glb, assets/anim-*.glb) e modello CH38.",lic:"Mixamo: royalty free anche per videogiochi (FAQ Adobe, helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)",fonte:"tests/character-lab/CLIP_REGISTRY.md · assets/mixamo/README.md"},
    {n:"Microsoft Rocketbox",d:"Giornalista e presentatori delle cerimonie (Female_Adult_15, Male_Adult_03, Female_Adult_11).",lic:"MIT — github.com/microsoft/Microsoft-Rocketbox",fonte:"docs/archivio/EXTRA-FIELD-MODELS.md"},
    {n:"Corpo «Regular Male» (korward-regular-player)",d:"Corpo di ripiego e scene fuori dal campo, varianti slim/stocky e clip regular-anim.",manca:"origine, autore e licenza",fonte:"docs/ANIMATION_AUDIT_2026-09-19.md"}]},
  {sez:"Librerie software",voci:[
    {n:"React e ReactDOM 18.2.0",d:"Interfaccia del gioco.",lic:"MIT",fonte:"src/00-head.html · tests/visual/node_modules/react/package.json"},
    {n:"Three.js r128 (con GLTFLoader e SkeletonUtils)",d:"Grafica 3D della partita e delle scene. Autore indicato: mrdoob.",lic:"MIT",fonte:"src/00-head.html · tests/visual/node_modules/three/package.json"},
    {n:"Babel standalone 7.23.6",d:"Traduzione del codice nel browser (versione sorgente; la build per lo store è precompilata). The Babel Team.",lic:"MIT",fonte:"src/00-head.html · tests/visual/node_modules/@babel/standalone/package.json"},
    {n:"DiceBear",d:"Generatore degli avatar illustrati. Copyright (c) 2024 Florian Körner.",lic:"MIT — github.com/dicebear/dicebear",manca:"versione del pacchetto",fonte:"assets/dicebear-avatars.min.js"}]},
  {sez:"Illustrazioni e immagini",voci:[
    {n:"Avataaars — Pablo Stanley",d:"Stile dell'avatar dell'eroe (via DiceBear). avataaars.com",lic:"Free for personal and commercial use",fonte:"assets/dicebear-avatars.min.js"},
    {n:"Avatar Illustration System — Micah Lanier",d:"Stile degli avatar di staff e personaggi (via DiceBear). figma.com/community/file/829741575478342595",lic:"CC BY 4.0 — creativecommons.org/licenses/by/4.0",fonte:"assets/dicebear-avatars.min.js"},
    {n:"Ritratti delle figurine",d:"Volti dei personaggi (assets/portraits).",manca:"origine, autore e termini d'uso",fonte:"docs/FIGURINE-VOLTI.md · assets/portraits/ai/manifest.json"},
    {n:"Icone dell'app e grafiche dello store",d:"Disegnate dal gioco stesso (tools/gen-pwa-icons.mjs, tools/gen-store-graphics.mjs).",lic:"Realizzate per Korward Elite",fonte:"tools/gen-pwa-icons.mjs · tools/gen-store-graphics.mjs"}]},
  {sez:"Caratteri",voci:[
    {n:"Great Vibes",d:"La scritta «Elite» del marchio (incorporato nel gioco).",manca:"autore e licenza",fonte:"src/00-head.html"},
    {n:"Barlow e Barlow Condensed",d:"Testi, numeri ed etichette (incorporati nel gioco).",manca:"autore e licenza",fonte:"src/00-head.html"}]},
  {sez:"Suoni",voci:[
    {n:"Effetti sintetizzati",d:"Quasi tutti i suoni sono generati in tempo reale con Web Audio.",lic:"Realizzati per Korward Elite",fonte:"assets/audio/README.md · src/09-audio-scout-anagrafiche.jsx"},
    {n:"Brusio di folla",d:"Generato per il gioco da rumore filtrato e voci sintetiche, nessun campione di terzi (tools/gen-crowd-bed.mjs).",lic:"Realizzato per Korward Elite",fonte:"assets/audio/sfx/crowd/README.md · tools/gen-crowd-bed.mjs"}]}
];
/* [PO-254, richiesta PO 15/10 «Crediti, pulsante/link troppo minimale ed il contenuto non e' stato aggiornato (tutte le fonti
   sono state individuate)»] Il contenuto riprende SOLO docs/governo/CREDITI-fonti.md (fonte verificata, una voce per riga della
   tabella; React/Three.js/Babel sono una riga sola nel documento). Il nome del prodotto CGTrader e' quello della foto dell'ordine
   (ricevuta nel repository privato korward-elite-asset, ricevute/po238-ordine-cgtrader.jpg). `nc` = campo che il documento non puo' confermare: si scrive «Non posso
   confermarlo» in grigio. Dove il documento non indica una licenza («—»), la voce non ha la riga Licenza (decisione PO 15/10
   «Senza riga licenza», giro 25b). Le voci tolte nel giro 25 sono tornate con la loro fonte (decisione PO 15/10 «Rimettile con
   la loro fonte»); i file d'origine non confermata restano nel rapporto docs/sviluppo/RAPPORTO-giro25.md, non qui. Rosso __CPM_NO_CREDITI254 (torna
   il contenuto PO-238 e il link sottile). */
/* [7.999.177 PO-290 «sistema il testo, lo leggeranno i player»] via note interne (giro, date, nomi di file, «dichiarata dal PO», sintesi
   «pseudo-casuale»): ai crediti restano opera, autore e licenza in parole del giocatore. Rosso __CPM_NO_CRED290: testi della 7.999.176. */
const _c290=!(typeof window!=='undefined'&&window.__CPM_NO_CRED290);
const CREDITI254=[
  {sez:"Modelli 3D e animazioni",voci:[
    {n:"Giocatori 3D «Soccer Player - Rigged» (CGTrader)",d:(typeof window!=='undefined'&&window.__CPM_NO_CRED268)?"Ordine CGTrader #17876008 del 20/09/2026.":"Acquistati su CGTrader.",/* [7.999.172 PO-268] numero d'ordine e data tolti dal testo del giocatore; restano modello, autore e CGTrader come fonte. Rosso __CPM_NO_CRED268 */aut:"Hisenberg",lic:_c290?"Royalty Free (standard)":"Royalty Free (standard) — dichiarata dal PO"},
    {n:"Corpo «Regular Male»",d:_c290?undefined:"Provenienza dichiarata dal PO.",aut:"Mixamo (Adobe)"},
    {n:"Microsoft Rocketbox",d:_c290?"Giornalista e presentatori delle cerimonie.":"Giornalista e presentatori delle cerimonie (assets/actor-journalist.glb, actor-presenter.glb, actor-presenter-f.glb).",aut:"Microsoft (github.com/microsoft/Microsoft-Rocketbox)",lic:"MIT"},
    {n:"Animazioni Mixamo e modello CH38",d:_c290?"Movimenti e gesti tecnici dei giocatori, e modello CH38.":"Clip di movimento e gesti tecnici (assets/anim-*.glb, cgtrader-clip-mixamo.glb, cgtrader-clip-po*.glb) e modello CH38 (assets/footballer*.glb).",aut:"Mixamo (Adobe)",lic:"«royalty free for personal, commercial, and non-profit projects, including creating video games» (FAQ Adobe, helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)"},
    {n:"Animazioni Anderson Rohr",d:"Applauso dei giocatori nella serata di presentazione.",aut:"Anderson Rohr",lic:"«This pack can be used for free in both personal and commercial projects. Attribution is not required» (andersonrohr.gumroad.com)"}/* [giro 240 PO-499] le clip Rohr entrano nel gioco (saluto della serata): riga di cortesia preparata nel giro 180, decisione madre 180c */]},
  {sez:"Illustrazioni e immagini",voci:[
    {n:"Ritratti delle figurine",aut:_c290?"Generati con OpenAI":"Generati con l'API a pagamento di OpenAI"},
    /* [7.999.173 PO-267, giro 68] le due voci DiceBear nello stesso formato delle altre: autore, fonte e riga Licenza. La licenza
       di Avataaars e' quella dichiarata nei metadati della libreria inclusa (assets/dicebear-avatars.min.js: title «Avataaars»,
       license.name «Free for personal and commercial use», url avataaars.com); Micah porta il link della licenza e la fonte, come
       chiede la CC BY. Rosso __CPM_NO_CRED267B: tornano le due voci della 7.999.171 (Avataaars senza riga Licenza). */
    ...((typeof window!=='undefined'&&window.__CPM_NO_CRED267B)?[
    {n:"DiceBear «Avataaars»",aut:"Pablo Stanley",d:"dicebear.com: «Free for personal and commercial use».",nc:["lic"]},
    {n:"DiceBear «Micah» (Avatar Illustration System)",aut:"Micah Lanier",lic:"CC BY 4.0 (attribuzione obbligatoria)"}]:[
    {n:"DiceBear «Avataaars»",d:"Stile dell'avatar dell'eroe. Fonte: avataaars.com",aut:"Pablo Stanley",lic:"Free for personal and commercial use"},
    {n:"DiceBear «Micah» (Avatar Illustration System)",d:"Stile degli avatar di staff e personaggi. Fonte: figma.com/community/file/829741575478342595",aut:"Micah Lanier",lic:"CC BY 4.0 — creativecommons.org/licenses/by/4.0"}]),
    {n:"Movimenti registrati delle esultanze",d:"CMU Graphics Lab Motion Capture Database. Fonte: mocap.cs.cmu.edu",aut:"Carnegie Mellon University",lic:"Uso libero, anche in prodotti commerciali"},/* [giro 4066] */
    {n:"Icone dell'app e grafiche dello store",aut:"Realizzate per Korward Elite"}]},
  {sez:"Caratteri",voci:[
    {n:"Great Vibes",aut:"Robert Leuschke («The Great Vibes Pro Project Authors»)",lic:"SIL Open Font License 1.1"},
    {n:"Barlow e Barlow Condensed",aut:"Jeremy Tribby («The Barlow Project Authors»)",lic:"SIL Open Font License 1.1"}]},
  {sez:"Suoni",voci:[
    /* [giro 149 PO-351] suoni da fonti CC0 (registro completo, file per file: assets/audio/LICENZE.json). [giro 161b] il boato di terzi
       e' uscito dal repo (decisione PO 11/11): col rosso __CPM_NO_G149 l'audio torna sintetizzato e qui non resta nessuna voce. */
    ...((typeof window!=='undefined'&&window.__CPM_NO_G149)?[]:[
    {n:"«The Designer's Choice» — fischietti, folla, impatti",d:"Fischietto, applausi e boato, calcio, colpo di testa, palo, parata, contrasto"+((typeof window!=='undefined'&&window.__CPM_NO_G172)?"":", grida dell'arena")/* [giro 172] */+". Fonte: archive.org (Designers-Choice-Collection)",aut:"Nicholas A. Judy",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«Interface Sounds» e «85 Short Music Jingles»",d:"Suoni dell'interfaccia e jingle della carriera. Fonte: opengameart.org",aut:"Kenney (kenney.nl)",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«Victory Fanfare Short»",d:"Fanfara di trofei e cerimonie. Fonte: opengameart.org",aut:"cynicmusic",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«Beach Sports Theme (Loop)»",d:"Musica dei menu. Fonte: opengameart.org",aut:"Trex0n (Cal McEachern)",lic:"CC0 1.0 (pubblico dominio)"},
    ...((typeof window!=='undefined'&&window.__CPM_NO_G3584)?[]:[/* [giro 3584] la sigla */{n:"«Tutti in campo»",d:"Sigla del gioco. Basso e batteria registrati dal vero da Karoryfer Samples e Versilian Studios, CC0",aut:"Realizzata per Korward Elite"}]),
    {n:"«Aeitian National Anthem»",d:"Inno a centrocampo (primi 9 secondi, con dissolvenza). Fonte: opengameart.org",aut:"Spring",lic:"CC0 (pubblico dominio)"},
    {n:"«Happy Adventure (Loop)»",d:"Musica della carriera. Fonte: opengameart.org",aut:"TinyWorlds",lic:"CC0 1.0 (pubblico dominio)"},
    /* [giro 2696] i cinque temi, CC0: attribuzione non richiesta, voci di cortesia */
    ...((typeof window!=='undefined'&&window.__CPM_NO_G2696)?[]:[
    {n:"«The Ancient Legend»",d:"Musica della notte prima della finale. Fonte: opengameart.org",aut:"vitalezzz",lic:"CC0 (pubblico dominio)"},
    {n:"«A Legend Will Rise»",d:"Musica della vittoria. Fonte: opengameart.org",aut:"CodeManu",lic:"CC0 (pubblico dominio)"},
    {n:"«At Home - Orchestral»",d:"Musica delle scene fuori dal campo. Fonte: opengameart.org",aut:"Wolfgang_",lic:"CC0 (pubblico dominio)"},
    {n:"«Prologue Theme»",d:"Musica dell'ufficio e della firma. Fonte: opengameart.org",aut:"Cleyton Kauffman",lic:"CC0 (pubblico dominio)"}]),
    /* [giro 3496] le seconde tracce, CC0: voci di cortesia */
    ...((typeof window!=='undefined'&&window.__CPM_NO_G3496)?[]:[
    {n:"«Cinematic percussion loop»",d:"Musica della riunione tecnica e della vigilia. Fonte: opengameart.org",aut:"Marwan Antonios",lic:"CC0 (pubblico dominio)"},
    {n:"«Pirates Incoming»",d:"Seconda musica della vigilia. Fonte: opengameart.org",aut:"Eldritch Grim",lic:"CC0 (pubblico dominio)"},
    {n:"«Hero's Reprise»",d:"Seconda musica della vittoria. Fonte: opengameart.org",aut:"nene",lic:"CC0 (pubblico dominio)"},
    {n:"«Silver Lining (2025 remix)»",d:"Seconda musica delle scene fuori dal campo. Fonte: opengameart.org",aut:"Bobjt",lic:"CC0 (pubblico dominio)"},
    /* [giro 3513] */{n:"«Happy moments (piano 1.4)»",d:"Musica di nozze e nascita. Fonte: opengameart.org",aut:"Centurion_of_war",lic:"CC0 (pubblico dominio)"},
    {n:"«Epic Trial»",d:"Musica dell'arrivo in un club nuovo e dei momenti di tensione. Fonte: opengameart.org",aut:"Eldritch Grim",lic:"CC0 (pubblico dominio)"}]),
    /* [giro 161] le tre sorgenti nuove: l'«ohh» dello stadio e i due brani delle cerimonie (voci assenti col rosso __CPM_NO_G161) */
    ...((typeof window!=='undefined'&&window.__CPM_NO_G161)?[]:[
    {n:"«Match amical France-USA — 58241 spectateurs — Action ratée sur faute»",d:((typeof window!=='undefined'&&window.__CPM_NO_G172)?"«Ohh» del pubblico":"Brusio e «ohh» del pubblico")/* [giro 172] il letto della folla viene da questa registrazione */+". Fonte: Wikimedia Commons",aut:"Romainbehar",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«Triumphant»",d:"Musica delle premiazioni. Fonte: opengameart.org",aut:"Emma_MA",lic:"CC0 1.0 (pubblico dominio)"},
    ...((typeof window!=='undefined'&&window.__CPM_NO_G316)?[{n:"«The World Is Ours»",d:"Musica di presentazione e fine stagione. Fonte: opengameart.org",aut:"Zane Little Music",lic:"CC0 1.0 (pubblico dominio)"}]:[
    /* [giro 316 PO-602] la serata di presentazione ha il suo brano (CC0, attribuzione non richiesta: voce di cortesia). Rosso __CPM_NO_G316 → voce di prima */
    {n:"«The World Is Ours»",d:"Musica di fine stagione. Fonte: opengameart.org",aut:"Zane Little Music",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«Fever Stadium»",d:"Musica della serata nei grandi club. Fonte: opengameart.org",aut:"MintoDog",lic:"CC0 1.0 (pubblico dominio)"},
    {n:"«The Storm Chasers»",d:"Musica della serata di presentazione. Fonte: opengameart.org",aut:"Eldritch Grim",lic:"CC0 1.0 (pubblico dominio)"}])])]),
    ...(_c290?[{n:"Brusio di folla",d:"Creato al computer per il gioco, senza registrazioni di terzi.",aut:"Realizzato per Korward Elite"}]:[{n:"Brusio di folla",aut:"generato per Korward Elite (giro 20, 14/10)",lic:"nostra: nessun campione di terzi, solo sintesi da numeri pseudo-casuali con seme fisso"}]),
    {n:_c290?"Effetti sonori":"Effetti sonori sintetizzati con Web Audio",d:_c290?"Creati al computer per il gioco.":undefined,aut:"Realizzati per Korward Elite"}]},
  {sez:"Librerie software",voci:[
    {n:"DiceBear (libreria)",aut:"Florian Körner",lic:"MIT"},
    {n:"React/ReactDOM 18.2.0, Three.js r128, Babel standalone 7.23.6",lic:"MIT"},
    {n:"GLTFLoader e SkeletonUtils",d:"Esempi di three@0.128.0, come Three.js.",aut:"three.js authors",lic:"MIT — Copyright © 2010-2021 three.js authors"}]}
];
const crediti254On=()=>!(typeof window!=='undefined'&&window.__CPM_NO_CREDITI254);
const crediti238On=()=>!(typeof window!=='undefined'&&window.__CPM_NO_CREDITI238);
function Crediti238({onClose}){
  useEffect(()=>{if(!_pctab292()||!onClose)return;const f=e=>{if(e.key==="Escape"){e.preventDefault();onClose();}};document.addEventListener("keydown",f);return()=>document.removeEventListener("keydown",f);},[onClose]);/* [giro 90 PO-292 D8] Esc chiude i Crediti. Rosso __CPM_NO_PCTAB292 */
  const _n254=crediti254On();
  const _nc=<span data-cpm="crediti254-nonconf" style={{color:TH.muted}}>Non posso confermarlo</span>;
  /* [7.999.171 PO-267, collaudo carriera 170 D1 alta] «Non posso confermarlo» e' una nota di verifica interna, non un testo per il
     giocatore: dove autore o licenza non sono confermati la riga non si mostra (stessa regola della decisione PO 15/10 «Senza riga
     licenza»). Rosso __CPM_NO_CRED267: torna la riga con «Non posso confermarlo». */
  const _nc267=(typeof window!=='undefined'&&window.__CPM_NO_CRED267);
  if(_n254)return(<Modal open onClose={onClose} title="Crediti" quadro={{cinema:0}} width={520} cpm="crediti238" pannelloCpm="crediti238-pannello"
    footer={<Btn onClick={onClose} v="primary">Chiudi</Btn>}>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.md,lineHeight:1.5}}>Le risorse di terze parti usate in Korward Elite.</div>
    {CREDITI254.map(g=>(<div key={g.sez} data-cpm="crediti238-sez" style={{marginBottom:SP.lg}}>
      <div style={{fontSize:FS.caption,fontWeight:FW.black,letterSpacing:1,textTransform:"uppercase",color:TH.brandText,marginBottom:SP.xs}}>{g.sez}</div>
      {g.voci.map(v=>(<div key={v.n} data-cpm="crediti238-voce" style={{padding:`${SP.sm}px 0`,borderTop:`1px solid ${TH.divider}`}}>
        <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,overflowWrap:"anywhere"}}>{v.n}</div>
        {v.d&&<div data-cpm="crediti254-desc" style={{fontSize:FS.caption,color:TH.muted,marginTop:2,overflowWrap:"anywhere"}}>{v.d}</div>}
        {(v.aut||(_nc267&&v.nc&&v.nc.includes("aut")))&&<div style={{fontSize:FS.caption,color:TH.text,marginTop:2,overflowWrap:"anywhere"}}>Autore: {v.aut||_nc}</div>}
        {(v.lic||(_nc267&&v.nc&&v.nc.includes("lic")))&&<div style={{fontSize:FS.caption,color:TH.text,marginTop:2,overflowWrap:"anywhere"}}>Licenza: {v.lic||_nc}</div>}
      </div>))}
    </div>))}
  </Modal>);
  return(<Modal open onClose={onClose} title="Crediti" quadro={{cinema:0}} width={520} cpm="crediti238" pannelloCpm="crediti238-pannello"
    footer={<Btn onClick={onClose} v="primary">Chiudi</Btn>}>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.md,lineHeight:1.5}}>Le risorse di terze parti usate in Korward Elite. Le voci segnate «fonte da completare» sono in verifica.</div>
    {CREDITI238.map(g=>(<div key={g.sez} data-cpm="crediti238-sez" style={{marginBottom:SP.lg}}>
      <div style={{fontSize:FS.caption,fontWeight:FW.black,letterSpacing:1,textTransform:"uppercase",color:TH.brandText,marginBottom:SP.xs}}>{g.sez}</div>
      {g.voci.map(v=>(<div key={v.n} data-cpm="crediti238-voce" style={{padding:`${SP.sm}px 0`,borderTop:`1px solid ${TH.divider}`}}>
        <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,overflowWrap:"anywhere"}}>{v.n}</div>
        <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2,overflowWrap:"anywhere"}}>{v.d}</div>
        {v.lic&&<div style={{fontSize:FS.caption,color:TH.text,marginTop:2,overflowWrap:"anywhere"}}>Licenza: {v.lic}</div>}
        {v.manca&&<div data-cpm="crediti238-manca" style={{fontSize:FS.caption,color:TH.txRed,fontWeight:FW.bold,marginTop:2}}>Fonte da completare: {v.manca}</div>}
      </div>))}
    </div>))}
  </Modal>);
}
/* [home stadio · richiesta PO 15/12 «Brutta la home, spingi graficamente»] LA HOME E' UNO STADIO DI NOTTE.
   La testata del menu iniziale era un riquadro grigio con un cerchio sbiadito: ora dietro al marchio c'e' uno stadio disegnato
   (SVG, nessun file nuovo, nessun peso): cielo notturno, due torri faro con i loro coni di luce, la tribuna punteggiata di tifosi
   nei colori del tema, il prato a strisce in prospettiva con la linea di meta' campo e il cerchio. Il prato sta in basso
   (xMidYMax slice): con la testata piu' alta (schermata piena, PC) si vede piu' cielo, mai un campo tagliato a meta'.
   Il marchio resta leggibile: un velo scuro radiale sta fra lo stadio e il testo. Tasto «Nuova carriera» col pallone, la freccia,
   l'alone e il lampo del giro 510 (spento con «Riduci animazioni»); i tre passi diventano una scaletta con i numeri d'oro.
   Funzioni, testi e data-cpm restano quelli di prima. Rosso window.__CPM_NO_HOME_STADIO = la home di prima. */
const _homeStadio=()=>!(typeof window!=='undefined'&&window.__CPM_NO_HOME_STADIO);
function StadioHome(){
  const fila=(y,n,r,seme,alfa)=>{const out=[];const tinte=[TINTE.testo,TINTE.oro,"#8e1f33",TINTE.blu,TINTE.sec];
    for(let i=0;i<n;i++){const h=((i+1)*2654435761+seme*97)>>>0;const x=-320+(i+0.5)*(1040/n)+((h%7)-3)*0.6;
      out.push(<circle key={seme+"-"+i} cx={x.toFixed(1)} cy={(y+((h>>3)%3)-1).toFixed(1)} r={r} fill={tinte[(h>>5)%tinte.length]} opacity={alfa*(0.45+((h>>9)%5)*0.12)}/>);}
    return out;};
  const strisce=[];for(let i=0;i<9;i++){const y0=372+i*i*1.65+i*3.2,y1=372+(i+1)*(i+1)*1.65+(i+1)*3.2;
    const w0=118+(y0-372)*2.35,w1=118+(y1-372)*2.35;
    strisce.push(<polygon key={i} points={`${200-w0},${y0} ${200+w0},${y0} ${200+w1},${y1} ${200-w1},${y1}`} fill={i%2?"#1f6b34":"#237a3b"}/>);}
  return(
    <svg data-cpm="home-stadio" aria-hidden="true" viewBox="-320 0 1040 520" preserveAspectRatio="xMidYMax slice" style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}>
      <defs>
        <linearGradient id="hsCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a14"/><stop offset=".55" stopColor="#0e1726"/><stop offset="1" stopColor="#101a22"/></linearGradient>
        <radialGradient id="hsFaro" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fffbe8" stopOpacity="1"/><stop offset=".25" stopColor="#fff1c4" stopOpacity=".55"/><stop offset="1" stopColor="#fff1c4" stopOpacity="0"/></radialGradient>
        <linearGradient id="hsCono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d0" stopOpacity=".20"/><stop offset="1" stopColor="#fff4d0" stopOpacity="0"/></linearGradient>
        <linearGradient id="hsPrato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0f14" stopOpacity=".85"/><stop offset=".35" stopColor="#0d0f14" stopOpacity="0"/><stop offset="1" stopColor="#0d0f14" stopOpacity=".55"/></linearGradient>
        <radialGradient id="hsLuce" cx=".5" cy=".86" r=".6"><stop offset="0" stopColor="#e9ffe0" stopOpacity=".16"/><stop offset="1" stopColor="#e9ffe0" stopOpacity="0"/></radialGradient>
        <radialGradient id="hsVelo" cx=".5" cy=".46" r=".52"><stop offset="0" stopColor="#060a12" stopOpacity=".72"/><stop offset=".7" stopColor="#060a12" stopOpacity=".25"/><stop offset="1" stopColor="#060a12" stopOpacity="0"/></radialGradient>
      </defs>
      <rect x="-320" width="1040" height="520" fill="url(#hsCielo)"/>
      {[[30,40],[92,22],[150,58],[262,30],[318,64],[372,18],[210,14],[120,96],[290,104],[-120,50],[-240,24],[-60,88],[480,40],[600,70],[540,16]].map(([x,y],i)=><circle key={"st"+i} cx={x} cy={y} r={i%3?0.8:1.2} fill="#fff" opacity={.35+(i%4)*.12}/>)}
      {[42,358,-250,650].map(x=>{const v=x<200?-1:1;return(<g key={"t"+x}>
        <polygon points={`${x-14},160 ${x+18},160 ${x+(v<0?188:-188)},380 ${x+(v<0?-102:102)},380`} fill="url(#hsCono)"/>
        <rect x={x-2} y="166" width="4" height="140" fill="#1b2230"/>
        <rect x={x-20} y="148" width="40" height="18" rx="3" fill="#2a3142"/>
        {[0,1,2,3].map(i=><rect key={i} x={x-17+i*9} y="151" width="7" height="12" rx="1.5" fill="#fffbe8"/>)}
        <circle cx={x} cy="157" r="64" fill="url(#hsFaro)"/></g>);})}
      <path d="M-320 262 Q200 214 720 262 L720 372 L-320 372 Z" fill="#141b28"/>
      <path d="M-320 310 Q200 272 720 310 L720 372 L-320 372 Z" fill="#10161f"/>
      <g>{fila(270,166,1.5,1,.9)}{fila(282,182,1.6,2,.85)}{fila(296,198,1.7,3,.8)}{fila(314,214,1.8,4,.75)}{fila(330,230,1.9,5,.7)}{fila(346,244,2,6,.65)}</g>
      <rect x="-320" y="356" width="1040" height="16" fill="#0b0f16"/>
      <rect x="-320" y="358" width="1040" height="5" fill={TINTE.oro} opacity=".18"/>
      {strisce}
      <g fill="none" stroke="#e9f5ea" strokeOpacity=".55" strokeWidth="1.4">
        <polygon points="82,372 318,372 600,560 -200,560"/>
        <line x1="-320" y1="452" x2="720" y2="452"/>
        <ellipse cx="200" cy="452" rx="74" ry="20"/>
      </g>
      <circle cx="200" cy="452" r="2.2" fill="#e9f5ea" opacity=".7"/>
      <rect x="-320" y="372" width="1040" height="148" fill="url(#hsPrato)"/>
      <rect x="-320" width="1040" height="520" fill="url(#hsLuce)"/>
      <rect x="-320" width="1040" height="520" fill="url(#hsVelo)"/>
    </svg>);
}
/* [7.999.331 · richiesta di Antonio 15/12 «Salva una copia» dopo la perdita dei salvataggi del vecchio indirizzo] COPIA SU FILE dalla Home:
   un tasto in vista che scarica TUTTI gli slot leggibili in un solo file korward-copia-AAAA-MM-GG.json, nel formato del backup d'emergenza
   ({_korwardBackup,slots:{chiave:stringa}}) che «Importa» della barra della Home gia' ripristina. Legge dallo stesso archivio del gioco
   (storage._leggiRaw: window.storage o localStorage), scarta gli slot corrotti, non scrive nulla nel salvataggio. Esito in window.__CPM_COPIA331
   (n slot, byte). Rosso __CPM_NO_G331: il tasto non si disegna. Guardiano copia-331. */
async function salvaCopia331(){
  const o={};
  for(const k of SLOT_KEYS){try{const raw=await storage._leggiRaw(k);if(raw&&storage._buono(raw))o[k]=raw;}catch(_e){}}
  const n=Object.keys(o).length;
  if(!n)return{n:0};
  const testo=JSON.stringify({_elevoraBackup:1,_korwardBackup:1,at:Date.now(),slots:o},null,2);
  const d=new Date(),z=x=>String(x).padStart(2,"0");
  const nome=`korward-copia-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.json`;
  const url=URL.createObjectURL(new Blob([testo],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download=nome;document.body.appendChild(a);a.click();
  setTimeout(()=>{try{document.body.removeChild(a);URL.revokeObjectURL(url);}catch(_e){}},1500);
  try{window.__CPM_COPIA331={n,bytes:testo.length,nome};}catch(_e){}
  return{n,nome};
}
function _gap1204(){try{return (typeof window!=='undefined'&&window.__CPM_NO_G1204)?SP.sm:SP.box;}catch(_e){return SP.box;}}
/* [giro 3473 · PO-3700] «CONTINUA» PREPARATO MENTRE LA SCHERMATA ASPETTA. Dentro il tocco cadevano la creazione del contesto audio e la prima esecuzione della
   migrazione del salvataggio (codice mai eseguito, elenchi dei nomi e delle rose ancora vuoti): 100-150 ms a x4. Ora si fanno a schermata ferma, in due compiti
   separati, sul salvataggio piu' recente: la migrazione gira su una copia letta apposta e il risultato si butta, conta solo che codice e elenchi siano pronti.
   Chi tocca prima trova tutto come prima. Rosso __CPM_NO_G3473. */
/* [giro 3627 · PO-3854, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] LA PRIMA SCENA DOPO «CONTINUA» COMINCIA QUI. Il corpo dei calciatori (3,7 MB) e i volti di eroe, mister,
   presidente e staff serviranno alla prima scena, e si chiedevano solo arrivati nella Home. Mai con poca memoria, risparmio dati o 3D spento. Rosso window.__CPM_NO_G3627 */
function scaldaModello3627(p){try{const n=navigator;if(window.__CPM_NO_G3627||window.__CPM_GLB===false||typeof loadGLB!=='function'||(n.deviceMemory>0&&n.deviceMemory<(window.__CPM_NO_G3677?4:2))/* [giro 3677 · PO-3904] anche da 2 GB: dal 3658 le scene si preparano pure li' e questi file servono comunque in Home, solo piu' tardi */||(n.connection&&n.connection.saveData))return;
  const W=window.__CPM_W3627={t0:performance.now()};loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb').then(()=>{W.ms=performance.now()-W.t0;if(typeof scaldaPersone3013==='function')scaldaPersone3013(p,false);sospesa3667(p);}).catch(()=>{});}catch(_e){}}
/* [giro 3667 · PO-3894, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] L'INTERVISTA (O IL COLLOQUIO COL MISTER) LASCIATA A META' SI PREPARA DAL MENU. Chi chiude il gioco davanti a una domanda la ritrova appena tocca
   «Continua» (giro 201): nessuna Home prima, quindi nessun momento per prepararla, e la sala partiva da zero (5 s sul banco). La domanda e' scritta nel salvataggio: si monta qui, con le stesse chiavi e la stessa
   firma della carriera. Se entro 8 s dall'uscita dal menu nessuno l'ha presa (altra carriera, carriera nuova) si butta. Rosso window.__CPM_NO_G3667 */
let _mie3667=[],_via3667=false,_poi3667=0;
function sospesa3667(p){try{if(window.__CPM_NO_G3667||_via3667||!p)return;const sc=p.scelte201,m=sc&&sc.m&&sc.s===(p.season||1)&&sc.w===(p.week||1)?sc.m:null;if(!m||window.__CPM_NO_G201)return;
  const L=[],iv=m.intervista,monta=()=>{const x=L.shift();x[1]();const P=_PR3441.get(x[0]);if(P)_mie3667.push([x[0],P]);return x[0];};
  if(iv){const club=iv.club||p.club||null;if(iv.matchCtx!=='weekly')L.push(['stampa',()=>preparaStampa3505({...p,club},{ctx:iv.matchCtx,casa:iv.casa1360,comp:iv.comp1360||null})]);
    else if(_g2048()&&_g3524()){const z={avatarId:p.avatarId||0,club,eroe:p.name||"",testate:testate3505(p),jName:(iv.paper&&iv.paper.name)||null,trofei:p.trophies||null};L.push(['zona',()=>preparaScena3441('zona',<ZonaMista2048 {...z}/>,firma3524(z))]);}}
  if(_g3492()&&_scena862()&&(m.mister&&ufficio862('mister',m.mister)||m.verifica&&ufficio862('verifica',m.verifica))){const n=(p.coach&&p.coach.name)||'mister';L.push(['ufficio',()=>preparaScena3441('ufficio',<UfficioStage862 club={p.club} coachName={n} tema="fiducia"/>,chiave3492(p.club,n))]);}
  if(!L.length)return;const k=monta();
  /* tutte e due in sospeso: a schermo va prima l'intervista (giro 3598), poi l'ufficio. La seconda parte quando la prima e' pronta, se il telefono ne regge due (posto3559) */
  if(L.length){const t0=performance.now();clearInterval(_poi3667);_poi3667=setInterval(()=>{const W=(window.__CPM_W3441||{})[k];if(performance.now()-t0>60000||_PR3441.has(L[0][0])){clearInterval(_poi3667);return;}if(W&&W.pronta&&posto3559(L[0][0])&&!_davanti3526()&&!(_VELATI1029>0)){clearInterval(_poi3667);monta();}},400);}}catch(_e){}}
function lascia3667(){_via3667=true;try{delete window.__CPM_SC201R;}catch(_e){}const via=()=>{const M=_mie3667;_mie3667=[];clearInterval(_poi3667);for(const [k,P] of M)if(_PR3441.get(k)===P&&!P.preso)buttaScena3441(k);};
  setTimeout(()=>{if(!window.__CPM_SC201R)via();},8000);setTimeout(via,90000);/* carriera con le domande riaperte: la seconda aspetta la risposta alla prima */}
/* [giro 3861 · PO-4088] LA DATA DEL SALVATAGGIO SENZA IL DIZIONARIO DELLE LINGUE. La prima toLocaleDateString della sessione carica i dati di tutte le lingue: 70 ms (sito, CPU x4) dentro il primo
   disegno della schermata d'avvio, prima che «Continua» compaia. Qui la stessa scritta «30/12/26, 06:51» composta a mano. Rosso __CPM_NO_G3861, guardiano data-3861. */
function data3861(ts){const d=new Date(ts);if(isNaN(d))return d.toLocaleDateString("it-IT");const z=n=>String(n).padStart(2,"0");return z(d.getDate())+"/"+z(d.getMonth()+1)+"/"+z(d.getFullYear()%100)+", "+z(d.getHours())+":"+z(d.getMinutes());}
let _fatto3473=false;
function scaldaContinua3473(slots){try{if(_fatto3473||window.__CPM_NO_G3473)return;const v=(slots||[]).filter(s=>s&&!s.corrupted&&!s.error&&!s.retired).sort((a,b)=>(b.savedAt||0)-(a.savedAt||0))[0];if(!v)return;
  let vivo=true;const W=window.__CPM_W3473={audio:0,migra:0},idle=f=>{const g=()=>{if(vivo)f();};if(typeof requestIdleCallback==='function')requestIdleCallback(g,{timeout:1500});else setTimeout(g,60);};
  const via=()=>{vivo=false;};document.addEventListener('pointerdown',via,{capture:true,once:true});
  const t=setTimeout(()=>idle(()=>{_fatto3473=true;const a=performance.now();try{AudioMgr.prepara3473();}catch(_e){}W.audio=performance.now()-a;
    storage.load(v.slot).then(d=>{if(d&&d.player&&typeof migratePlayer==='function'&&!(typeof troppoNuovo399==='function'&&troppoNuovo399(d)))idle(()=>{const b=performance.now();let p=d.player;try{p=(migratePlayer(d.player)||{}).player||p;}catch(_e){}W.migra=performance.now()-b;idle(()=>scaldaModello3627(p));});}).catch(()=>{});}),500);
  return()=>{vivo=false;clearTimeout(t);document.removeEventListener('pointerdown',via,true);};}catch(_e){}}
/* [voce nuova 1/1/2027] IL VOLTO NELLA SCHEDA DEL SALVATAGGIO E' QUELLO DELLA CARRIERA. La scheda del menu passava alla figurina solo il nome, e all'avvio (nessuna carriera aperta) il volto
   usciva sorteggiato dal nome: un altro uomo. Ora e' quello scelto alla creazione (`volto`, src/08 listSlots) e per le carriere di prima della scelta il primo dell'aspetto, la stessa regola di
   voltoEroeId23. Guardiano volto-salvataggio, rosso __CPM_NO_GVOLTOSALV. */
function VoltoSalvataggio({s,larg}){const [,ridis]=React.useReducer(x=>x+1,0);
  React.useEffect(()=>{if(VOLTI23.idx)return;VOLTI23.ascolta.add(ridis);return()=>{VOLTI23.ascolta.delete(ridis);};},[]);
  const no=typeof window!=="undefined"&&window.__CPM_NO_GVOLTOSALV,v=no?undefined:s.volto!=null?s.volto:candidatiEroe23(s.avatarId)[0];return <Figurina tipo="giocatore" chiave={s.name} voltoId={v} larg={larg}/>;}
function HomeScreen({onNew,onLoad,onDelete,onImport,slots,provini4069=null}){
  useEffect(()=>scaldaContinua3473(slots),[slots]);
  useEffect(()=>{_via3667=false;return lascia3667;},[]);/* [giro 3667] */
  const _dk=window.innerWidth>=640;
  const[copia331,setCopia331]=useState(null);
  const[confirmDel,setConfirmDel]=useState(null);const vista4153=useRef(null);/* [giro 4153] la carriera della scheda in vista */
  const[crediti238,setCrediti238]=useState(false);/* [PO-238] */
  /* [giro 1535 · PO-1762] col testo grande (200%) la testata col logo cresceva fino a 700 px e «Continua» finiva SOTTO la barra in basso
     (845-898 px, barra da 847): la schermata d'avvio non diceva come entrare. Se il tasto principale (Continua, o la prima «Nuova
     carriera») non e' a vista e scoperto, la testata si stringe: logo su una riga, meno margine sotto. Col testo normale non cambia
     niente (il tasto e' a vista). Si rimisura solo a finestra cambiata. Rosso __CPM_NO_G1535. */
  const rad1535=React.useRef(null);const[stretto1535,setStretto1535]=useState(false);
  React.useLayoutEffect(()=>{if(window.__CPM_NO_G1535||stretto1535)return;let vivo=true;
    const misura=()=>{try{if(!vivo)return;const r=rad1535.current;if(!r)return;const b=r.querySelector('[data-main1535]')||[...r.querySelectorAll('button')].find(x=>/nuova carriera/i.test(x.textContent||''));if(!b)return;
      const q=b.getBoundingClientRect();if(q.height<1)return;const H=window.innerHeight||0;
      /* la barra in basso: l'antenato fisso dell'elemento a 30 px dal fondo (le sovrapposizioni d'apertura non contano: si guarda la geometria) */
      let fondo=H;try{let e=document.elementFromPoint((window.innerWidth||0)/2,H-30);while(e&&e!==document.body){const ps=getComputedStyle(e).position;if(ps==="fixed"||ps==="sticky"){const tp=e.getBoundingClientRect().top;if(tp>H*0.5){fondo=Math.min(fondo,tp);break;}}e=e.parentElement;}}catch(_n){}
      if(q.bottom>fondo-2)setStretto1535(true);}catch(_e){}};
    const t=setTimeout(misura,350);const t2=setTimeout(misura,1500);return()=>{vivo=false;clearTimeout(t);clearTimeout(t2);};},[stretto1535,slots]);
  React.useEffect(()=>{const f=()=>setStretto1535(false);window.addEventListener("resize",f);return()=>window.removeEventListener("resize",f);},[]);
  const _s1535=stretto1535&&!window.__CPM_NO_G1535;
  const fmtDate=ts=>ts?(!(typeof window!=="undefined"&&window.__CPM_NO_G3861)?data3861(ts):new Date(ts).toLocaleDateString("it-IT",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})):"–";
  useEffect(()=>{
    const onKey=e=>{
      if(_scrive386(e))return;/* [7.386.0] chi scrive tiene la tastiera */
      if(e.target.tagName==="INPUT"||confirmDel!==null)return;
      if(e.key==="Enter"){
        if(_g4153()&&(document.querySelector('[role=dialog]')||(e.target.closest&&e.target.closest("button"))))return;/* [giro 4153] Invio su un tasto preme quel tasto */
        e.preventDefault();
        const firstFilled=_g4153()&&vista4153.current!=null?vista4153.current:_g4153()&&ultimaMenu(slots)>=0?ultimaMenu(slots):slots.findIndex(Boolean);/* [giro 4153] Invio = «Continua» della scheda in vista */
        if(firstFilled>=0)onLoad(firstFilled);
        else{const firstEmpty=slots.findIndex(s=>!s);if(firstEmpty>=0)onNew(firstEmpty);}
      }
      if(["1","2","3"].includes(e.key)){
        const i=parseInt(e.key)-1;
        if(slots[i])onLoad(i);
        else onNew(i);
      }
    };
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[slots,confirmDel,onLoad,onNew]);// eslint-disable-line
  const hasAny=slots.some(Boolean);
  React.useEffect(()=>{if(!hasAny)preparaVolti3003();},[hasAny]);/* [giro 3003] chi comincia ora vedra' subito i volti: arrivano mentre legge il titolo */
  const _basso3003=!hasAny&&_g3000(3003)&&(window.innerHeight||900)<700;/* [giro 3003] a 360x640 i tre passi finivano sotto la barra: la testata lascia loro il posto */
  if(!hasAny&&_g3000(3019))return(<><Titolo3019 provini={provini4069} onVai={()=>onNew(0)} onCrediti={()=>setCrediti238(true)}/>{crediti238&&<Crediti238 onClose={()=>setCrediti238(false)}/>}</>);/* [giro 3019 · PO-3246] il titolo di chi non ha ancora una carriera */
  if(hasAny&&_g4153())return(<>{confirmDel!==null&&<EliminaMenu i={confirmDel} onNo={()=>setConfirmDel(null)} onSi={()=>{onDelete(confirmDel);setConfirmDel(null);}}/>}
    <MenuCarriere vista={vista4153} slots={slots} provini={provini4069} onLoad={onLoad} onNew={onNew} onElimina={setConfirmDel} onCrediti={()=>setCrediti238(true)} copia={copia331} onCopia={async()=>{const r=await salvaCopia331();setCopia331(r.n?`Copia salvata: ${r.n} ${r.n===1?"carriera":"carriere"} nel file ${r.nome}.`:"Nessuna carriera da copiare.");}}/>
    {crediti238&&<Crediti238 onClose={()=>setCrediti238(false)}/>}</>);
  const allFull=slots.every(Boolean);// card di sovrascrittura solo quando non c'è alcuno slot vuoto
  return(
    <div ref={rad1535} data-stretto1535={_s1535?"1":undefined} className={piena114()/* [giro 114 G184-04] menu iniziale a schermata piena */+" cpm-home284"/* [giro 284 PO-542] colonna della Home da PC: regole in src/19, solo da 900 px */} style={{width:"100%"}}>
      {confirmDel!==null&&(
        <Modal open quadro={{cinema:0}} dismissable={false} width={340} style={{textAlign:"center"}}>{/* [7.993.0 PO «cerca gli altri» overlay fatti a mano] Modal standard */}
            <div style={{fontSize:FS.h,marginBottom:8}}>🗑️</div>
            <div style={{fontSize:FS.body,fontWeight:700,marginBottom:6,color:TH.text}}>Eliminare il salvataggio?</div>
            <div style={{fontSize:FS.small,color:TH.muted,marginBottom:18}}>I progressi della carriera nello slot {confirmDel+1} saranno persi per sempre.</div>
            <div style={{display:"flex",gap:8}}>
              <Btn onClick={()=>setConfirmDel(null)} v="secondary" fw>Annulla</Btn>
              <Btn onClick={()=>{onDelete(confirmDel);setConfirmDel(null);}} v="danger" fw>Elimina</Btn>
            </div>
          </Modal>
      )}
      {/* [6.19.0] HERO masthead — banner branded (prima impressione premium) */}
      <div className="cpm-logo284" style={{position:"relative",borderRadius:RAD.xl,overflow:"hidden",marginBottom:_sb(18),boxShadow:TH.el2,...(_g114()?{flex:"1 0 auto",display:"flex",flexDirection:"column",justifyContent:"center"}:{}),background:_no108("22")?"linear-gradient(150deg,#a3263a 0%,#8e1f33 46%,#5e0f1d 120%)":"linear-gradient(150deg,"+TINTE.tasto+" 0%,"+TINTE.sup+" 46%,"+TINTE.bg+" 120%)",border:_no108("22")?"none":"1px solid "+TINTE.bordo}}>{/* [giro 108 G180-22] la testata del menu iniziale era l'ultimo gradiente granata della V1: ora sulla superficie V2. Rosso __CPM_NO_G108_22 */}
        {_homeStadio()?<StadioHome/>:<>
        <div aria-hidden style={{position:"absolute",inset:0,background:"radial-gradient(130% 85% at 84% -12%,rgba(255,255,255,0.22),transparent 55%)"}}/>
        <div aria-hidden style={{position:"absolute",left:-30,bottom:-40,width:180,height:180,borderRadius:"50%",border:"18px solid rgba(255,255,255,0.05)"}}/></>}
        <VersioneTestata269 col="rgba(255,255,255,0.85)" style={{position:"absolute",top:9,right:12,zIndex:1}}/>
        <div style={{position:"relative",textAlign:"center",padding:_s1535?"44px 12px 16px"/* sotto la versione, che col testo grande arriva al logo */:_basso3003?"30px 20px 34px":_homeStadio()?"34px 20px 128px":"28px 20px 24px"}}>
          <div className="lrise" style={{display:"inline-block",marginBottom:11,lineHeight:0}}>
            <svg width={_s1535?40:_homeStadio()?68:60} height={_s1535?40:_homeStadio()?68:60} viewBox="0 0 100 100" style={{filter:_homeStadio()?"drop-shadow(0 0 18px rgba(232,180,74,0.45)) drop-shadow(0 6px 16px rgba(0,0,0,0.5))":"drop-shadow(0 6px 16px rgba(0,0,0,0.35))"}}>
              <rect className="lb lb1" x="24" y="46" width="15" height="26" rx="7" fill="#fff"/>
              <rect className="lb lb2" x="43" y="36" width="15" height="36" rx="7" fill="#fff"/>
              <rect className="lb lb3" x="62" y="24" width="15" height="48" rx="7" fill="#fff"/>
              <g className="lball"><circle cx="69.5" cy="15" r="10" fill="#fff" stroke="#5e0f1d" strokeWidth="1.3"/><clipPath id="homeBall"><circle cx="69.5" cy="15" r="10"/></clipPath><g clipPath="url(#homeBall)" fill="#5e0f1d"><polygon points="69.5,11.6 72.73,13.95 71.5,17.75 67.5,17.75 66.27,13.95"/><polygon points="73.44,9.58 72.24,5.89 75.38,3.61 78.52,5.89 77.32,9.58"/><polygon points="75.87,17.07 79.01,14.79 82.15,17.07 80.95,20.76 77.07,20.76"/><polygon points="69.5,21.7 72.64,23.98 71.44,27.67 67.56,27.67 66.36,23.98"/><polygon points="63.13,17.07 61.93,20.76 58.05,20.76 56.85,17.07 59.99,14.79"/><polygon points="65.56,9.58 61.68,9.58 60.48,5.89 63.62,3.61 66.76,5.89"/></g></g>
            </svg>
          </div>
          <div {...(_g401()?{role:"heading","aria-level":1,"aria-label":"Korward Elite","data-cpm":"home401-titolo"}:{})} style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",lineHeight:1}}>
            <span style={{fontFamily:"'Barlow','Segoe UI',system-ui,-apple-system,Roboto,'Helvetica Neue',Arial,sans-serif",fontWeight:900,fontSize:_s1535?26:_homeStadio()?46:40,letterSpacing:.5,whiteSpace:_s1535?"nowrap":undefined,color:"#fff",textShadow:_homeStadio()?"0 2px 14px rgba(0,0,0,0.75), 0 0 28px rgba(255,244,208,0.18)":"0 2px 8px rgba(0,0,0,0.3)",lineHeight:1}}>K<span style={{fontSize:_homeStadio()?36:31,verticalAlign:"baseline"}} data-emo2940="">{_F2794()?<Palla2797/>:"⚽"}</span>rward</span>
            <span style={{fontFamily:"'KWScript','Segoe Script','Snell Roundhand','Apple Chancery',cursive",fontWeight:400,fontSize:_s1535?20:_homeStadio()?34:30,letterSpacing:1,color:TH.goldText,textShadow:_homeStadio()?"0 2px 10px rgba(0,0,0,0.8), 0 0 18px rgba(232,180,74,0.35)":"0 2px 8px rgba(0,0,0,0.3)",marginTop:0,lineHeight:1}}>Elite</span>
          </div>
          {_homeStadio()?<div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:SP.sm,margin:"12px 0 4px"}}><span aria-hidden="true" style={{flex:"0 1 28px",minWidth:8,height:1,background:"linear-gradient(90deg,transparent,"+TINTE.oro+")"}}/><p style={{color:"rgba(255,255,255,0.92)",fontSize:FS.caption,margin:0,letterSpacing:1.6,whiteSpace:"normal",textAlign:"center",minWidth:0,textTransform:"uppercase",fontWeight:FW.black,textShadow:"0 1px 6px rgba(0,0,0,0.8)"}}>Simulatore di carriera calcistica</p><span aria-hidden="true" style={{flex:"0 1 28px",minWidth:8,height:1,background:"linear-gradient(90deg,"+TINTE.oro+",transparent)"}}/></div>
          :<p style={{color:"rgba(255,255,255,0.86)",fontSize:FS.caption,margin:"8px 0 3px",letterSpacing:2,textTransform:"uppercase",fontWeight:FW.black}}>Simulatore di carriera calcistica</p>}
          <p style={{color:_homeStadio()?"rgba(255,255,255,0.78)":"rgba(255,255,255,0.64)",fontSize:FS.small,margin:0,fontStyle:"italic",...(_homeStadio()?{textShadow:"0 1px 6px rgba(0,0,0,0.8)"}:{})}}>Da promessa a leggenda</p>
        </div>
      </div>
      <PwaInstallBanner/>
      {provini4069&&<div style={{marginBottom:SP.sm}}><Btn data-cpm="provini4069" onClick={provini4069.fn} v="primary" fw style={{padding:"14px 18px",fontSize:FS.bodyLg}}>{provini4069.offerte?"Torna alle offerte dei club":"Riprendi i provini"}</Btn></div>}{/* [giro 4069] chi esce dai provini col tasto Indietro li ritrova qui: prima si riprendevano solo riaprendo l'app */}
      {/* Save slots */}
      <div className="cpm-slots" style={{marginBottom:_sb(10)}}>
        {/* [7.999.49 parte A] a carriera zero un solo bottone (usa il primo salvataggio libero); le righe vuote solo se almeno uno è occupato */}
        {!hasAny?(
          (_homeStadio()?<Btn data-cpm="home-cta" onClick={()=>onNew(0)} v="primary" fw icon={<span aria-hidden="true" style={{fontSize:"1.15em",lineHeight:(typeof window!=="undefined"&&window.__CPM_NO_G1455)?0:1}}>⚽</span>/* [giro 1455 · PO-1682] col testo al 200% il tasto va a capo (giro 1377) e un pallone con riga alta 0 finiva sopra la scritta e tagliato dal bordo: ora la sua riga e' alta quanto lui. Rosso __CPM_NO_G1455 */} style={{position:"relative",overflow:"hidden",...((typeof window!=="undefined"&&window.__CPM_NO_G1377C)?{}:{flexWrap:"wrap",rowGap:SP.xs}),/* [giro 1377] col testo al 200% su 360 px «⚽ Nuova carriera →» stava 3 px oltre il bordo e il tasto (overflow nascosto, per il lampo) tagliava pallone e freccia (treno grande 22/12, testo-grande-400): ora la freccia va a capo. Rosso __CPM_NO_G1377C */padding:"16px 18px",fontSize:FS.h,borderRadius:RAD.lg,boxShadow:"0 10px 30px -8px rgba(232,180,74,0.55), 0 0 0 1px rgba(232,180,74,0.55), inset 0 1px 0 #fff"}}><span className="lampo510" aria-hidden="true" style={{position:"absolute",inset:0,borderRadius:"inherit",overflow:"hidden",pointerEvents:"none"}}><span className="lampo510-s" style={{position:"absolute",top:0,bottom:0,left:0,width:"38%",background:"linear-gradient(100deg,rgba(232,180,74,0) 0%,rgba(232,180,74,0.35) 50%,rgba(232,180,74,0) 100%)"}}/></span><span style={{position:"relative"}}>Nuova carriera</span><span aria-hidden="true" style={{position:"relative",marginLeft:SP.sm}}>→</span></Btn>
          :<Btn onClick={()=>onNew(0)} v="primary" fw style={{padding:"12px 14px",fontSize:FS.bodyLg}}>Nuova carriera</Btn>)
        ):slots.map((s,i)=>s&&s.corrupted?(
          <div key={i} style={{border:`2px solid #fca5a5`,borderRadius:RAD.md,padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",background:TH.lossBg}}>
            <div>
              <div style={{fontSize:FS.small,fontWeight:700,color:TH.txRed}}>⚠️ Salvataggio {i+1} — dati corrotti</div>
              <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>Il salvataggio non è leggibile. Elimina e ricomincia.</div>
            </div>
            <button onClick={()=>setConfirmDel(i)} style={{padding:_tocco292()?"13px 14px":"6px 12px",borderRadius:RAD.sm,border:"1px solid #fca5a5",background:TH.lossBg,cursor:"pointer",color:TH.txRed,fontSize:FS.small,fontWeight:700}}>🗑️ Elimina</button>
          </div>
        ):s?(
          <Card key={i} border={TH.cardBorder} style={{padding:"9px 12px"}}>
            {/* [7.453.0 collaudo PO «il testo è sovrapposto!», screenshot della Home] La card teneva QUATTRO
                colonne su una riga sola — avatar, testo, anello OVR, bottoni — tutte in px fissi tranne il
                testo, che e' quindi l'unico che cede. MISURATO: la colonna di testo scende a 115px su un
                viewport da 412, a 67px su 360, a 27px su 320. A quel punto «CF Madrid · S.20 W.1/38» si
                spezza in cinque righe da una parola l'una, incollate all'anello: e' lo screenshot del PO.
                Ora avatar+testo+anello sono un gruppo unico che chiede almeno 210px e i bottoni SCENDONO
                SOTTO quando quella soglia non c'e' — nessuna media query, e' il flex che cede dove deve —
                e le tre righe di testo troncano con i puntini invece di sbriciolarsi. */}
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,flex:"1 1 210px",minWidth:0}}>
                <VoltoSalvataggio s={s} larg={33}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:800,fontSize:FS.body,color:TH.text,marginBottom:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.name}</div>
                  {s.figlioDi&&!_no857()&&<div data-cpm="figlio857-slot" style={{fontSize:FS.caption,color:TH.txAmber,fontWeight:FW.bold,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>👨‍👦 Figlio di {s.figlioDi}</div>}
                  <div style={{fontSize:FS.caption,color:TH.muted,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.retired?<span style={{color:"#92400e",fontWeight:700}}>🏁 Carriera conclusa · S.{s.season}</span>:(_no182nomi()?<>{_renameClub6(s.club)} · S.{s.season} W.{s.week}/38</>:<span style={{display:"flex",minWidth:0}}>{/* [giro francesi] il nome passa da _renameClub6: un salvataggio vecchio mostra il nome nuovo gia' nella lista, senza riscrivere il salvataggio */}{/* [giro 182 PO-378] il nome del club nello slot passa dalla funzione unica (intero → dizionario → sigla), mai coi puntini; stagione e settimana restano intere */}<NomeSquadra182 as="span" cpm="slot-club-182" team={[...CLUBS,...U18_CLUBS,...U18_CLUBS_P2].find(c=>c.n===_renameClub6(s.club))||{n:_renameClub6(s.club)}} style={{flex:"0 1 auto",minWidth:0}}/><span style={{flex:"0 0 auto"}}>{_F2794()?"\u00a0· stagione "+s.season+", sett. "+s.week:" · S."+s.season+" W."+s.week+"/38"}</span></span>)}</div>{/* [7.258.0] uno slot ritirato non promette una settimana da giocare */}
                  {/* [giro 3967 · PO-4194] un salvataggio senza data (importato, o fatto prima che la data si scrivesse) lasciava un trattino solo in fondo alla scheda: la riga si mostra solo con la data. Rosso __CPM_NO_G3967 */}{(s.savedAt||(typeof window!=="undefined"&&window.__CPM_NO_G3967))&&<div data-cpm="slot-data-3967" style={{fontSize:FS.caption,color:TH.faint,marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>💾 {fmtDate(s.savedAt)}</div>}
                </div>
                <OvrRing value={s.ovr} size={40}/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:5,flexShrink:0,marginLeft:"auto"}}>
                <Btn data-main1535={i===slots.findIndex(Boolean)?"1":undefined} onClick={()=>onLoad(i)} v="primary" style={{padding:"8px 14px",fontSize:FS.body}}>{s.retired?"🏛️ Rivivi il finale →":"Continua →"}</Btn>
                <button onClick={()=>setConfirmDel(i)} style={{padding:_tocco292()?"13px":"5px",borderRadius:RAD.xs,border:"1px solid "+TH.cardBorder,background:"transparent",cursor:"pointer",color:TH.faint,fontSize:FS.caption}}>🗑️ Elimina</button>
              </div>
            </div>
          </Card>
        ):(
          <div key={i} style={{border:`2px dashed ${TH.cardBorder}`,borderRadius:RAD.md,padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",background:TH.surface2/* [PO-302 V2] il velo bianco era pensato per il fondo avorio: sul fondo notte diventava un grigio #6e7074 con il testo a 1,6:1 */}}>
            <div style={{fontSize:FS.small,color:TH.faint}}>Salvataggio {i+1} — libero</div>
            <Btn onClick={()=>onNew(i)} v="secondary" style={{padding:"8px 14px",fontSize:FS.body}}>Nuova carriera</Btn>
          </div>
        ))}
      </div>
      <BottoneLeggende382 style={{marginBottom:_sb(9)}}/>{/* [giro 1138 · PO-382] */}
      {!hasAny&&_g401()&&<Card data-cpm="home401-come" style={{marginBottom:_sb(9),padding:"10px 14px",...(_homeStadio()?{borderTop:"2px solid "+TINTE.oro+"99",background:"linear-gradient(180deg,#1f2330 0%,"+TINTE.sup+" 60%)"}:{})}}>{/* [giro 401 · PO-672] cosa si fa nel gioco, in tre passi: gli stessi che il giocatore ritrova numerati su creazione, provini e offerte */}
        <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:1.5,textTransform:"uppercase",fontWeight:FW.bold,marginBottom:SP.sm}}>Come si inizia</div>
        <ol style={{margin:0,padding:0,listStyle:"none",display:"flex",flexDirection:"column",gap:_gap1204()}}>{/* [giro 1204 · PO-1430 · spazio-296] fra un passo e l'altro lo spazio FRA riquadri fratelli (SP.box 7): con SP.sm 8 + il margine di 1 del cerchio, sotto lo zoom 1,12 i cerchi stavano a 10,1 px, oltre il tetto 10 (rosso __CPM_NO_G1204) */}
          {[["Crea il tuo calciatore","nome, aspetto e piede: ti basta un minuto."],["Gioca tre provini","gli osservatori guardano gol, assist e voto."],["Scegli il club","firma con chi ti vuole e vivi la tua carriera, da ragazzo a campione."]].map(([t,d],i)=>(
            <li key={i} style={{display:"flex",gap:SP.sm,alignItems:"flex-start",position:"relative"}}>{_homeStadio()&&i<2&&<span aria-hidden="true" style={{position:"absolute",left:12,top:28,bottom:-_gap1204()-2,width:2,background:"linear-gradient("+TINTE.oro+"88,"+TINTE.oro+"22)"}}/>}<span aria-hidden="true" style={{flex:"0 0 auto",width:_homeStadio()?26:22,height:_homeStadio()?26:22,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.caption,fontWeight:FW.black,background:_homeStadio()?TINTE.oro:TH.warning,color:TINTE.bg,marginTop:1,...(_homeStadio()?{boxShadow:"0 0 0 3px "+TINTE.sup+", 0 0 12px rgba(232,180,74,0.45)",position:"relative"}:{})}}>{i+1}</span>
              <span style={{fontSize:FS.small,color:TH.text,lineHeight:1.45}}><b>{t}</b>{!_g2653()&&<span style={{color:TH.muted}}> — {d}</span>/* [giro 2653] i tre passi si spiegano uno alla volta, quando ci si arriva */}</span></li>))}
        </ol>
      </Card>}
      {!hasAny&&!_g401()&&<Card style={{marginBottom:_sb(9),padding:"7px 12px"}}>
        <p style={{fontSize:FS.small,color:TH.muted,margin:"0 0 12px",lineHeight:1.7}}>Crea il tuo calciatore, supera i provini e costruisci la tua carriera calcistica nei principali campionati europei.</p>
      </Card>}
      {/* Card di sovrascrittura: solo quando TUTTI gli slot sono pieni (nessuno slot vuoto disponibile) */}
      {allFull&&(
        <Card style={{marginBottom:8,padding:"9px 12px",background:TH.bgBlue,border:"1px solid #bfdbfe"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:FS.small,fontWeight:700,color:TH.brandText}}>Nuova carriera</div>
              <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>Tutti i salvataggi sono occupati — sovrascrivine uno per iniziare</div>
            </div>
            <div style={{display:"flex",gap:6}}>
              {slots.map((s,i)=>(
                <button key={i} onClick={()=>onNew(i)} title={s&&s.corrupted?`Sovrascrive il salvataggio ${i+1} (corrotto)`:s?`Sovrascrive: ${s.name}`:`Salvataggio ${i+1} libero`}
                  style={{padding:"6px 10px",borderRadius:RAD.sm,border:`1px solid ${s?TH.bdRed:TH.bdBlue}`,background:s?TH.bgRed:TH.bgBlue,cursor:"pointer",fontSize:FS.caption,fontWeight:700,color:s?TH.txRed:TH.brandText}}>
                  {s?`⚠️S${i+1}`:`+S${i+1}`}
                </button>
              ))}
            </div>
          </div>
        </Card>
      )}
      {_dk&&!(_g300()&&_g302())/* [giro 302 PO-552 cambiata, PO 20/11 «Toglierli»] la riga «1 2 3 salvataggi» non si disegna piu': restano le tre schede; i tasti 1-2-3 della tastiera aprono ancora gli slot (onKey, come PO-553). Rosso __CPM_NO_G302 = i tre pulsanti del giro 300 */&&<div className="cpm-tasti284" style={{textAlign:"center",marginBottom:8,fontSize:FS.caption,color:TH.faint}}>
        {_g300()?[0,1,2].map(i=><button key={i} type="button" className="kbd" data-cpm="slot-300" aria-label={slots[i]&&!slots[i].corrupted?("Apri il salvataggio "+(i+1)):("Salvataggio "+(i+1))} onClick={()=>{if(slots[i])onLoad(i);else onNew(i);}} style={{border:"none",cursor:"pointer",minWidth:44,minHeight:44,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>{i+1}</button>)/* [giro 300 PO-552] i tre tasti si cliccano e fanno cio' che fa il tasto della tastiera (stesso ramo di onKey) */
        :<><span className="kbd">1</span><span className="kbd">2</span><span className="kbd">3</span></>} salvataggi
      </div>}
      {/* [7.134.0 collaudo PO] Importa salvataggio e Rivedi l'intro sono ora nella nav bar della home (HomeNavBar) */}
      {!(typeof window!=="undefined"&&window.__CPM_NO_G331)&&slots&&slots.some(x=>x&&!x.corrupted)&&<div data-cpm="copia-331" style={{marginTop:SP.sm}}>{/* [7.999.331] */}
        <Btn data-cpm="copia-331-tasto" onClick={async()=>{const r=await salvaCopia331();setCopia331(r.n?`Copia salvata: ${r.n} ${r.n===1?"carriera":"carriere"} nel file ${r.nome}. Per rimetterla usa «Importa» qui sotto.`:"Nessuna carriera da copiare.");}} v="secondary" fw icon={<span aria-hidden="true">💾</span>}>Salva una copia</Btn>
        <div data-cpm="copia-331-testo" role="status" style={{marginTop:SP.xs,textAlign:"center",fontSize:FS.small,color:TH.muted,lineHeight:1.4}}>{copia331||"Scarica un file con le tue carriere: se cambi telefono o indirizzo, le ritrovi con «Importa»."}</div>
      </div>}
      {crediti238On()&&crediti254On()&&<div style={{marginTop:(typeof window!=='undefined'&&window.__CPM_NO_G174_SPAZIO)?SP.sm:0}}>{/* [PO-254] pulsante secondario del kit, a tutta larghezza, con icona (decisione PO «Pulsante del kit in home») */}{/* [giro 174 PO-371, spazio-296 rosso preesistente. Rosso __CPM_NO_G174_SPAZIO] MISURATO (telefono, menu e opzioni): fra «Crea il tuo calciatore» e «Crediti» 16,8 px — il margine sotto della carta (7) e quello sopra del pulsante (8) si sommavano. Ogni riquadro che lo precede (benvenuto, salvataggi, sovrascrittura, tasti) ha gia' il suo margine sotto: il pulsante non ne aggiunge un altro. */}
        <Btn data-cpm="crediti254-pulsante" onClick={()=>setCrediti238(true)} v="secondary" fw icon={<span data-cpm="crediti254-icona" aria-hidden="true">ℹ️</span>}>Crediti</Btn>
      </div>}
      {crediti238On()&&!crediti254On()&&<div style={{textAlign:"center",marginTop:SP.sm}}>{/* [PO-238] la voce Crediti, nella home del gioco (fuori dalla carriera) */}
        <button data-cpm="crediti238-voce-home" onClick={()=>setCrediti238(true)} className="cpm-press cpm-focus" style={{background:"none",border:"none",cursor:"pointer",color:TH.muted,fontSize:FS.small,fontWeight:FW.bold,textDecoration:"underline",padding:SP.sm}}>Crediti</button>
      </div>}
      {crediti238&&<Crediti238 onClose={()=>setCrediti238(false)}/>}
    </div>
  );
}

/* ========================================
   CREATE SCREEN  (req #2 – avatar)
======================================== */
/* [7.999.172 PO-269, giro 51 — decisione PO 17/10 «Spostarlo nella testata»] la versione «v x.y.z» non e' piu' un chip fisso
   in basso a destra (copriva la barra di Home/carriera e i Crediti): vive DENTRO la testata — a destra nella fascia del club
   accanto a «Salva · ora», in alto a destra nella testata della Home. Misura dello spazio prima della patch (sonda sul build 7.999.171):
   carriera, fra la fine del marchio e «Salva · ora» restavano 128 px a 360 e 175 px a 412; il testo sta in ~80 px. Home: angolo
   destro della testata libero sopra il logo (logo da y 45). Resta discreta e svanisce come prima (cpmBadgeFade, decisione PO-255);
   con una finestra aperta si nasconde (registro _modali256, correzione PO-269 del giro 51). Rosso __CPM_NO_CHIP269 → torna il chip
   fisso di prima; guardiano chip-269. */
function VersioneTestata269({col,style}){
  const[n,setN]=useState(()=>_modali256.n);
  useEffect(()=>{const f=(k)=>setN(k);_modali256.ascolta.add(f);return()=>{_modali256.ascolta.delete(f);};},[]);
  /* [giro 1369 · PO-1596] finita la dissolvenza (9 s) il chip spariva ma teneva il suo posto: nella testata della carriera a 360 px
     col testo grande stringeva la riga del titolo e «CALENDARIO»/«NAZIONALE» mandavano a capo l'ora, cosi' quella scheda era piu'
     alta delle altre e le schede sotto saltavano. Finita la dissolvenza il chip si toglie. Rosso __CPM_NO_G1369. */
  const[via1369,setVia1369]=useState(false);
  if(typeof window!=='undefined'&&(window.__CPM_NO_CHIP269||window.__CPM_NO_BADGE255))return null;
  if(via1369&&!(typeof window!=='undefined'&&window.__CPM_NO_G1369))return null;
  return(<div data-cpm="badge269" aria-hidden onAnimationEnd={e=>{if(e.target===e.currentTarget)setVia1369(true);}} style={{pointerEvents:"none",fontFamily:"monospace",fontSize:FS.caption,letterSpacing:"0.05em",whiteSpace:"nowrap",lineHeight:1,animation:"cpmBadgeFade 9s ease forwards",...(style||{})}}><span data-cpm="badge255" style={{color:col,visibility:n>0?"hidden":undefined}}>v {GAME_VERSION}</span></div>);
}
// Logo "Rise" riutilizzabile (marchio app) — usato su tutte le schermate
function LogoMark({size=32,shadow=true}){
  const gid=React.useMemo(()=>"lm"+Math.floor(Math.random()*1e6),[]);
  return(
    <svg width={size} height={size} viewBox="0 0 100 100" style={{flexShrink:0,...(shadow?{filter:"drop-shadow(0 4px 12px rgba(94,15,29,0.30))"}:{})}}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse"><stop stopColor="#a3263a"/><stop offset="1" stopColor="#5e0f1d"/></linearGradient></defs>
      <rect x="2" y="2" width="96" height="96" rx="27" fill={`url(#${gid})`}/>
      {/* contenuto entro la zona di sicurezza maskable (scala 0.8, ricentrato) */}
      <g transform="translate(50 52) scale(0.8) translate(-51.75 -38.5)">
      <rect x="24" y="46" width="15" height="26" rx="7" fill="#fff"/>
      <rect x="43" y="36" width="15" height="36" rx="7" fill="#fff"/>
      <rect x="62" y="24" width="15" height="48" rx="7" fill="#fff"/>
      <g><circle cx="69.5" cy="15" r="10" fill="#fff" stroke="#1e293b" strokeWidth="1.3"/><clipPath id={gid+"b"}><circle cx="69.5" cy="15" r="10"/></clipPath><g clipPath={`url(#${gid}b)`} fill="#1e293b"><polygon points="69.5,11.6 72.73,13.95 71.5,17.75 67.5,17.75 66.27,13.95"/><polygon points="73.44,9.58 72.24,5.89 75.38,3.61 78.52,5.89 77.32,9.58"/><polygon points="75.87,17.07 79.01,14.79 82.15,17.07 80.95,20.76 77.07,20.76"/><polygon points="69.5,21.7 72.64,23.98 71.44,27.67 67.56,27.67 66.36,23.98"/><polygon points="63.13,17.07 61.93,20.76 58.05,20.76 56.85,17.07 59.99,14.79"/><polygon points="65.56,9.58 61.68,9.58 60.48,5.89 63.62,3.61 66.76,5.89"/></g></g>
      </g>
    </svg>
  );
}
/* [giro 115 PO-321] interruttori rossi del giro: __CPM_NO_G115_<NN> riporta il punto G184-<NN> com'era nella 183 */
/* [giro 401 · PO-672 «migliora il wizard per i nuovi player, la intro e la schermata iniziale di nuova carriera»] il primo avvio e' un
   percorso in TRE PASSI numerati, scritti uguali su ogni schermata: 1 Crea il calciatore · 2 I provini · 3 Scegli il club. Ogni schermata
   ha il suo titolo («Passo N di 3 · ...») e UN'azione principale visibile senza scorrere. Rosso window.__CPM_NO_G401 = percorso di prima.
   Guardiano npm run primo-avvio-401. */
function _g401(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G401);}catch(_e){return true;}}
const PASSI401=["Crea il calciatore","I provini","Scegli il club"];
function Passi401({n,sotto,lati}){
  return(<div data-cpm="passi401" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:SP.sm,margin:"0 auto "+SP.md+"px",maxWidth:560,width:"100%",boxSizing:"border-box",padding:lati?"0 "+lati+"px":undefined}}>
    <div data-cpm="passi401-titolo" role="heading" aria-level={2} style={{fontSize:FS.caption,color:TH.txAmber,letterSpacing:2,fontWeight:FW.black,textTransform:"uppercase",textAlign:"center"}}>Passo {n} di 3{_g2653()?"":" · "+PASSI401[n-1]/* [giro 2653] il nome del passo e' gia' sotto il suo numero */}</div>
    <ol aria-label="I passi per iniziare" style={{listStyle:"none",margin:0,padding:0,display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:SP.xs,width:"100%"}}>
      {PASSI401.map((t,i)=>{const fatto=i+1<n,ora=i+1===n;return(<li key={i} aria-current={ora?"step":undefined} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,minWidth:0}}>
        <span style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.caption,fontWeight:FW.black,background:fatto?TH.success:ora?TH.warning:"transparent",color:fatto||ora?TINTE.bg:TH.muted,border:"2px solid "+(fatto?TH.success:ora?TH.warning:TH.cardBorder)}}>{fatto?"✓":i+1}</span>
        <span style={{fontSize:FS.caption,lineHeight:1.25,textAlign:"center",color:ora?TH.text:TH.muted,fontWeight:ora?FW.bold:FW.semibold}}>{t}</span></li>);})}
    </ol>
    {sotto&&<div style={{fontSize:FS.small,color:TH.muted,textAlign:"center",lineHeight:1.45}}>{sotto}</div>}
  </div>);
}
function _no115(k){try{return typeof window!=='undefined'&&!!window['__CPM_NO_G115_'+k];}catch(_e){return false;}}
const NOME_MAX115=22;
/* [giro 850 · PO-954 «Il figlio d'arte», pezzo 1] la carriera del figlio dopo l'addio. Il padre si salva nel giocatore nuovo come
   player.famiglia = {generazione, padre:{...}, avi:[...]} (campo FACOLTATIVO: i salvataggi di prima non lo hanno e nessuno lo
   pretende, niente SAVE_VERSION). Dal padre il figlio prende cognome, nazionalita' e carnagione; il volto e' un altro della stessa
   famiglia di volti. Il club che lo cerca per primo e' il piu' recente della carriera del padre che ha una Primavera (vivaioId).
   Rosso __CPM_NO_G850 = com'era (bottone «Gioca come figlio/a» solo con 100 punti eredita', creazione libera, offerte di sempre). */
function _no850(){return typeof window!=='undefined'&&!!window.__CPM_NO_G850;}
function cognome850(n){const t=String(n||"").trim().split(/\s+/).filter(Boolean);return t.length>1?t[t.length-1]:(t[0]||"");}
function carnagione850(avatarId){const a=AVATARS.find(x=>x.id===(avatarId|0));return String(a&&a.label||"").split("·")[0].trim();}
function famigliaDaPadre850(p,legacyScore){
  const h=(p.history||[]).filter(x=>x&&x.clubId);
  const ultimo=(p.club&&p.club.id)?{id:p.club.id,n:p.club.n||p.club.name||""}:(h.length?{id:h[h.length-1].clubId,n:h[h.length-1].club||""}:null);
  let vivaioId=null;const ids=[...(ultimo?[ultimo.id]:[]),...h.slice().reverse().map(x=>x.clubId)];
  for(const id of ids){if(ALL_U18_CLUBS.some(c=>c.id===id)){vivaioId=id;break;}}
  const prima=p.famiglia||null;
  return{generazione:((prima&&prima.generazione)||1)+1,
    padre:{nome:p.name||"",cognome:cognome850(p.name),nation:p.nation||"Italia",avatarId:p.avatarId|0,voltoEroe:p.voltoEroe||null,piede:p.foot||null,
      gol:p.totalGoals|0,assist:p.totalAssists|0,presenze:p.totalMatches|0,stagioni:(p.history||[]).length,trofei:(p.trophies||[]).length,
      ultimoClub:ultimo,vivaioId,legacyScore:legacyScore|0,eta:p.age||null,
      ...((typeof etaPadre852==="function"&&!_no852())?{eta852:etaPadre852(p)}:{})/* [giro 852] gol e presenze del padre per eta': i giornali paragonano il figlio alla stessa eta' */},
    avi:[...((prima&&prima.avi)||[]),...((prima&&prima.padre)?[prima.padre]:[])].slice(-3)};
}
/* [giro 857 · PO-1083 + PO-1084 «Il figlio d'arte», pezzo 3] la famiglia si vede fuori dalla creazione. (1) «La famiglia»: una riga
   per generazione (padre, nonno, bisnonno… da player.famiglia) coi numeri di carriera salvati all'addio, e in fondo «Tu» coi numeri
   di oggi; sta nel Profilo (gruppo «Storia», accanto a Biografia e stagioni) e nella pagina dell'addio, accanto all'Albo d'Oro.
   (2) «Figlio di …» sotto il nome nella figurina della Home e nella scheda del salvataggio (listSlots legge famiglia.padre.nome).
   Nessun campo nuovo nel salvataggio: si legge solo cio' che il giro 850 scrive. Rosso __CPM_NO_G857 = com'era (niente di tutto questo). */
function _no857(){return typeof window!=='undefined'&&!!window.__CPM_NO_G857;}
function figlioDi857(p){if(_no857())return null;const f=p&&p.famiglia;return(f&&f.padre&&f.padre.nome)?String(f.padre.nome):null;}
const PARENTI857=["Padre","Nonno","Bisnonno","Trisnonno"];
function stirpe857(p){
  if(!figlioDi857(p))return[];const f=p.famiglia;const avi=(f.avi||[]).filter(a=>a&&a.nome);
  const out=[{...f.padre,rel:PARENTI857[0]}];
  for(let i=avi.length-1,k=1;i>=0;i--,k++)out.push({...avi[i],rel:PARENTI857[Math.min(k,PARENTI857.length-1)]});
  return out;
}
function Famiglia857({player,id}){
  const st=stirpe857(player);if(!st.length)return null;
  const num=(x)=>[`${x.gol|0} gol`,`${x.assist|0} assist`,`${x.presenze|0} presenze`,...(x.stagioni?[`${x.stagioni} stagioni`]:[]),...(x.trofei?[`${x.trofei} ${x.trofei===1?"trofeo":"trofei"}`]:[])].join(" · ");
  const tu={rel:"Tu",nome:player.name||"",gol:player.totalGoals|0,assist:player.totalAssists|0,presenze:player.totalMatches|0,stagioni:(player.history||[]).length,trofei:(player.trophies||[]).length};
  const righe=[...st.slice().reverse(),tu];
  return(<Fisarmonica id={id} titolo={<>👨‍👦 La famiglia</>} quante={righe.length}><Card data-cpm="famiglia857" style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px"}}>
    <div style={{display:"flex",flexDirection:"column",gap:0}}>
      {righe.map((x,i)=>(<div key={i} data-cpm={x.rel==="Tu"?"famiglia857-tu":"famiglia857-riga"} style={{padding:"6px 0",borderBottom:i<righe.length-1?"1px solid "+TH.cardBorder:"none"}}>
        <div style={{display:"flex",alignItems:"baseline",gap:6,minWidth:0}}>
          <span style={{fontSize:FS.caption,color:x.rel==="Tu"?TH.txGreen:TH.txAmber,fontWeight:FW.bold,textTransform:"uppercase",letterSpacing:1,flexShrink:0}}>{x.rel}</span>
          <span style={{fontSize:FS.small,fontWeight:800,color:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.nome}</span>
        </div>
        <div style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.45}}>{num(x)}{x.ultimoClub&&x.ultimoClub.n?" · ultimo club "+x.ultimoClub.n:""}</div>
      </div>))}
    </div>
  </Card></Fisarmonica>);
}
function CreateScreen({onCreate,legacyBonus,onClearLegacy,onBack}){
  React.useEffect(()=>{try{if(typeof prepara233!=='function')return;const visto=(()=>{try{return localStorage.getItem('cpm-intro-seen')==='1';}catch(_e){return true;}})();if(!visto&&!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST)){if(typeof _g2995==='function'&&_g2995()){if(typeof dopoVolti3003==='function')dopoVolti3003(filmato2995);else filmato2995();}/* [giro 2995] l'apertura e' un filmato: si chiede qui, e i suoi vecchi corpi 3D non si caricano piu' */else prepara233('intro');}prepara233('partita');}catch(_e){}},[]);/* [giro 233 PO-453] chi crea un calciatore sta per vedere il video iniziale e il provino: i loro corpi si chiedono qui, con la pillola d'avanzamento, mentre sceglie nome e aspetto */
  React.useEffect(()=>creazione3017(),[]);/* [giro 3017 PO-3244] mentre si sceglie il nome si preparano i volti del primo provino */
  const _pad850=(!_no850()&&legacyBonus&&legacyBonus.famiglia&&legacyBonus.famiglia.padre)||null;const _cog850=_pad850?_pad850.cognome:"";
  const _max850=_pad850?Math.max(3,NOME_MAX115-_cog850.length-1):NOME_MAX115;
  const[name,setName]=useState(""),[nation,setNation]=useState(_pad850?_pad850.nation:"Italia"),[avatarId,setAvatarId]=useState(_pad850?(_pad850.avatarId|0):0),[page,setPage]=useState(0),[voltoVar,setVoltoVar]=useState(0);
  const _nomeIntero850=_pad850?(name.trim()+" "+_cog850).trim():name.trim();
  /* [23/09 POC — SCELTA DEL VOLTO DELL'EROE] i candidati seguono l'aspetto scelto (carnagione e capelli, cosi' il ritratto somiglia all'eroe 3D); «altro volto» scorre le alternative. Il volto scelto e' salvato in player.voltoEroe. */
  const [,_rifV23]=React.useReducer(x=>x+1,0);React.useEffect(()=>{if(VOLTI23.idx)return;VOLTI23.ascolta.add(_rifV23);_caricaVolti23();return ()=>{VOLTI23.ascolta.delete(_rifV23);};},[]);
  const _cand23=voltiCrea3758(avatarId);const _off850=(_pad850&&_pad850.voltoEroe&&(_pad850.avatarId|0)===avatarId)?(_cand23.indexOf(_pad850.voltoEroe)+1):0;/* [giro 850] il figlio parte dal volto accanto a quello del padre: stessa famiglia, non lo stesso */
  const voltoScelto=_cand23.length?_cand23[(voltoVar+_off850)%_cand23.length]:null;
  const[archetypeId,setArchetypeId]=useState("finalizzatore");/* [giro 67 PO-098] 4 stili */
  /* [giro 369 · PO-419] piede scelto alla creazione: il preselezionato e' quello di sempre (F8, da nome+nazione) finche' non lo si tocca */
  const[piede369,setPiede369]=useState(null);const _no369=(typeof window!=='undefined'&&window.__CPM_NO_G369);const _piedeDef369=(Math.abs(hashStr((name||"")+(nation||"")))%100)<22?"L":"R";const _piede369=(!_no369&&piede369)||_piedeDef369;const _fis369=fisicoEroe369(avatarId);
  const[enfant67,setEnfant67]=useState(false);/* [giro 67 PO-098] Enfant Prodige: tratto di crescita, non piu' uno stile */
  const _unico75=stileUnico75();/* [giro 75 PO 19/10] stile unico: niente griglia degli stili, niente Enfant. Rosso __CPM_NO_STILEUNICO75 */
  const[challengeId,setChallengeId]=useState(null);
  const[dreamClub,setDreamClub]=useState(null);
  const[dreamSearch,setDreamSearch]=useState("");
  const inp={background:TH.surface2,border:"1px solid "+TH.cardBorder,borderRadius:RAD.sm,color:TH.text,padding:"7px 12px",fontFamily:"inherit",fontSize:FS.body,width:"100%",boxSizing:"border-box"};
  const lbl={display:"block",fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:6};
  const go=()=>{
    if(!name.trim())return;
    const arc=neutro287()?null:(_unico75?ARCHETYPES[0]:(ARCHETYPES.find(a=>a.id===archetypeId)||ARCHETYPES[0]));/* [giro 75] ARCHETYPES[0] = Finalizzatore · [giro 82 PO-287] eroe neutro: nessun archetipo */
    let stats=baseStats(arc);
    /* [giro 67 PO-098] il tratto Enfant costa 2 punti su ogni statistica di partenza e fa crescere x1,35 fino ai 22 anni (archGrowthMult) */
    if(enfant67&&!_unico75){Object.keys(stats).forEach(k=>{stats[k]=clamp(stats[k]-2,1,99);});}
    if(legacyBonus?.statBoost){Object.keys(stats).forEach(k=>{stats[k]=clamp(stats[k]+legacyBonus.statBoost,1,99);});}
    const age=17;
    const challenge=challengeId?CHALLENGES.find(c=>c.id===challengeId):null;
    if(onClearLegacy)onClearLegacy();
    const newPlayerBase={...(_pad850?{famiglia:legacyBonus.famiglia}:{}),seme1968:1,/* [giro 1968 · scelta PO 24/12 «Seme col giocatore, carriere nuove»] gli infortuni delle simulate dipendono anche dal giocatore; le carriere salvate (senza il campo) restano identiche */name:_nomeIntero850,nation:_pad850?_pad850.nation:nation,avatarId,voltoEroe:voltoScelto,foot:_piede369,...(_no369?{}:{altezzaCm:_fis369.cm,pesoKg:_fis369.kg}),archetype:arc,tratti:{enfant:!_unico75&&!!enfant67},position:"Attaccante",age,stats,ovr:calcOvr(stats),club:null,trialsDone:0,trialStats:[],season:1,week:1,weekLived:false,u18Seasons:0,isU18:true,proStatus:"u18",goals:0,assists:0,matches:0,totalGoals:0,totalAssists:0,totalMatches:0,morale:legacyBonus?clamp(70+(legacyBonus.moraleBoost||0),0,100):70,fatigue:0,popularity:20,skillPoints:2,log:[],history:[],matchHistory:[],value:(typeof window!=='undefined'&&window.__CPM_NO_G1136)?0.8:0.3/* [giro 1136 · PO-424] si parte da 300.000 € in Primavera */,coachTrust:60,form:70,transferOffers:[],offerHistory:[],contract:{duration:1,wage:577,expiresAtSeason:2},aiData:{lastOpponentTactic:null,scoutReports:{},pressReports:{}},dreamClub:dreamClub||null,worldMemory:[],rival:null,saveVersion:SAVE_VERSION,...(legacyBonus?{legacyBonusLabel:legacyBonus.label}:{}),...(challenge?{challenge:{id:challenge.id,completed:false,failed:false}}:{})};
    onCreate({...newPlayerBase,teammates:generateTeammates(newPlayerBase),journalists:generateJournalists()});
  };
  const _nome401=(
          <div><label style={lbl} htmlFor="cpm-nome401">{_pad850?"Il nome di tuo figlio (obbligatorio)":_g401()?"Come ti chiami? (obbligatorio)":"Nome (obbligatorio)"}</label><input className="cpm-t40i" style={inp} value={name} onChange={e=>setName(e.target.value)} placeholder={"Es. "+EROE_INTRO_320.nome} maxLength={_max850} autoComplete="off" autoCorrect="off" spellCheck={false} name="cpm-hero-name" id="cpm-nome401"
            enterKeyHint={_no115("31")?undefined:"next"}
            onKeyDown={e=>{if(e.key!=="Enter")return;if(_no115("31")){go();return;}e.preventDefault();try{const n=document.querySelector('[data-cpm="crea-nazione"]');if(n){n.focus();}else e.target.blur();}catch(_e){}}}
            onFocus={e=>{if(_no115("32"))return;const el=e.target;const vai=()=>{try{if(document.activeElement===el)el.scrollIntoView({block:"center",behavior:"smooth"});}catch(_e){}};setTimeout(vai,320);const vv=window.visualViewport;const h=()=>vai();try{(vv||window).addEventListener("resize",h);el.addEventListener("blur",()=>{try{(vv||window).removeEventListener("resize",h);}catch(_e){}},{once:true});}catch(_e){}}}/>
            {_pad850&&<div data-cpm="cognome850" style={{marginTop:4,fontSize:FS.caption,color:TH.text}}>Cognome: <strong>{_cog850}</strong> · come tuo padre</div>}
            {!_no115("30")&&<div data-cpm="nome-contatore" aria-live="polite" style={{display:"flex",justifyContent:"space-between",gap:8,marginTop:4,fontSize:FS.caption,color:name.length>=_max850?TH.txAmber:TH.muted}}><span>{name.length>=_max850?"Hai raggiunto il limite: abbrevia il secondo nome se serve":" "}</span><span style={{fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"}}>{name.length}/{_max850}</span></div>}{/* [giro 115 G184-30] il limite si vede: prima il nome veniva troncato in silenzio · [G184-31] Invio porta alla nazionalita', non avvia i provini · [G184-32] il campo resta in vista quando si apre la tastiera */}{/* [7.37.2 collaudo PO «continuo a vedere Leo Vairo»] era l'AUTOFILL del browser (vecchio input dell'utente): il campo non aveva autocomplete=off */}</div>
  );/* [giro 401] il campo del nome e' lo stesso: col percorso nuovo sta in cima, prima della figurina */
  /* [giro 401] nella creazione non c'e' barra di navigazione: i suoi 80 px di riserva in fondo allo scorrimento tenevano la barra del tasto a meta' aria (come i provini, giro 115 G184-02) */
  React.useEffect(()=>{if(!_g401())return;const el=document.querySelector('.cpm-scroll');if(!el)return;const pb=el.style.paddingBottom;el.style.paddingBottom="calc(10px + env(safe-area-inset-bottom,0px))";return()=>{el.style.paddingBottom=pb;};},[]);
  const _avs850=_pad850?AVATARS.filter(a=>carnagione850(a.id)===carnagione850(_pad850.avatarId)):AVATARS;/* [giro 850] il figlio ha la carnagione del padre */
  /* [giro 1643 · PO-1870, percorso del tester nuovo 24/12] a 360x640 col testo +30% il campo del nome (l'unica cosa obbligatoria) stava sotto il
     piede «Inizia i provini»: logo, titolo su due righe e frase sotto i passi prendevano mezzo schermo. Sugli schermi bassi (sotto 720 px, o
     sotto 800 col testo ingrandito) niente logo, titolo piu' piccolo e niente frase ripetuta. Rosso window.__CPM_NO_G1643. */
  const _corto1643=(()=>{try{if(window.__CPM_NO_G1643)return false;const tg=+(localStorage.getItem('cpm-testo-grande')||0);return window.innerHeight<(tg>0?800:720);}catch(_e){return false;}})();
  if(_g3000(3000))return <Crea3000 {...{name,setName,max:_max850,cognome:_cog850,padre:_pad850,legacyBonus,nation,setNation,avatarId,setAvatarId,avs:_avs850,volti:_cand23,volto:voltoScelto,voltoVar,setVoltoVar,piede:_piede369,setPiede:_no369?null:setPiede369,fis:_no369?null:_fis369,dreamClub,setDreamClub,challengeId,setChallengeId,onBack,go}}/>;/* [giro 3000] */
  const perPage=10;const totalPages=Math.ceil(_avs850.length/perPage);const pageAvatars=_avs850.slice(page*perPage,(page+1)*perPage);
  return(
    <div style={{width:"100%"}}>
      {/* [7.999.177 PO-295 «da qui non si puo' tornare alla home»] pulsante «← Home» in testa alla creazione. Rosso __CPM_NO_IND295 */}
      {onBack&&!(typeof window!=='undefined'&&window.__CPM_NO_IND295)&&(<div style={{display:"flex",justifyContent:"flex-start",maxWidth:900,margin:"0 auto 4px"}}>
        <Btn data-cpm="crea295-home" v="ghost" onClick={onBack}>← Home</Btn></div>)}
      {_corto1643&&<style>{`[data-cpm="crea-v2"] h2{font-size:${FS.h}px!important;line-height:1.15!important}`}</style>}
      <div style={{textAlign:"center",marginBottom:_corto1643?SP.sm:20}}>
        {!_corto1643&&<div style={{display:"flex",justifyContent:"center",marginBottom:8}}><LogoMark size={46}/></div>}
        <div data-cpm="crea-v2" style={{display:"flex",justifyContent:"center"}}><TitoloV2 cpm="crea-titolo-v2" occhiello={_g2653()?null:"Nuova carriera · chi sei"} titolo="Crea il tuo calciatore"/></div>{/* [PO-302 tappa 3 · V2Creazione] titolo V2 (occhiello + carattere TV) */}
        {/* [7.999.49 parte A] tolta «Ruolo fisso: Attaccante»: il ruolo lo dice già la figurina */}
      </div>
      {_g401()&&<Passi401 n={1} sotto={_corto1643||_g2653()?null:"Scrivi il tuo nome e scegli l'aspetto: tutto il resto è facoltativo."}/>}{/* [giro 1643] sugli schermi bassi la frase la dicono gia' «Come ti chiami? (obbligatorio)» e il piede «Scrivi il tuo nome per iniziare» */}
      <Card style={{maxWidth:900,margin:"0 auto",padding:"16px 16px 18px"}}>
      <div className="cpm-create">
        {/* SINISTRA — Identità: 3D + avatar + nome + nazionalità */}
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <div style={{fontSize:FS.caption,color:TH.faint,textTransform:"uppercase",letterSpacing:1.5,fontWeight:700}}>👤 Identità</div>
          {_g401()&&_nome401}
          <div style={{display:"flex",justifyContent:"center"}}>
            <Figurina tipo="giocatore" chiave={"avatar-"+avatarId} voltoId={voltoScelto} nome={(_pad850?_nomeIntero850:name.trim())||"Il tuo nome"} ruolo="Attaccante" larg={143} fisico369={_no369?null:_fis369}/>
          </div>
          <div>
            <label style={lbl}>Aspetto calciatore</label>
            <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6}}>
              {pageAvatars.map(av=>(
                <button key={av.id} onClick={()=>{setAvatarId(av.id);setVoltoVar(0);}} title={av.label} style={{padding:4,borderRadius:RAD.sm,border:`2px solid ${avatarId===av.id?TH.primary:"transparent"}`,background:avatarId===av.id?TH.primaryTint:"transparent",cursor:"pointer",display:"flex",justifyContent:"center"}}>
                  <Figurina tipo="giocatore" chiave={"avatar-"+av.id} larg={31}/>
                </button>
              ))}
            </div>
            {totalPages>1&&(
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
                <button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} style={{background:"none",border:"1px solid "+TH.cardBorder,borderRadius:RAD.sm,padding:"4px 12px",cursor:"pointer",color:TH.muted,fontSize:FS.small}}>←</button>
                <span style={{fontSize:FS.caption,color:TH.faint}}>{page+1}/{totalPages}</span>
                <button onClick={()=>setPage(p=>Math.min(totalPages-1,p+1))} disabled={page>=totalPages-1} style={{background:"none",border:"1px solid "+TH.cardBorder,borderRadius:RAD.sm,padding:"4px 12px",cursor:"pointer",color:TH.muted,fontSize:FS.small}}>→</button>
              </div>
            )}
            <div style={{textAlign:"center",marginTop:8,fontSize:FS.caption,color:TH.muted}}>{AVATARS[avatarId]?.label}</div>
            {_cand23.length>1&&<div style={{textAlign:"center",marginTop:6}}><button data-cpm="altro-volto" className="cpm-t40" onClick={()=>setVoltoVar(v=>v+1)} style={{background:"none",border:"1px solid "+TH.cardBorder,borderRadius:RAD.sm,padding:"4px 12px",cursor:"pointer",color:TH.text,fontSize:FS.small}}>↻ Altra variante di questo volto ({(voltoVar%_cand23.length)+1} di {_cand23.length})</button></div>}
          </div>
          {!_g401()&&_nome401}
          <div><label style={lbl}>Nazionalità</label><select data-cpm="crea-nazione" className="cpm-t40i" style={inp} value={nation} disabled={!!_pad850} onChange={e=>setNation(e.target.value)}>{NATIONS.map(n=><option key={n}>{n}</option>)}</select></div>
          {!_no369&&<div><label style={lbl}>Piede preferito</label><div data-cpm="crea-piede369" role="group" aria-label="Piede preferito" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
            {[["R","Destro"],["L","Sinistro"]].map(([k,t])=>{const sel=_piede369===k;return(<button key={k} type="button" data-piede={k} aria-pressed={sel} onClick={()=>setPiede369(k)} className="cpm-t40" style={{padding:"8px 10px",borderRadius:RAD.sm,border:`2px solid ${sel?TH.primary:TH.cardBorder}`,background:sel?TH.primaryTint:TH.surface2,color:sel?TH.brandText:TH.text,fontSize:FS.small,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>{t}</button>);})}
          </div></div>}{/* [giro 369 · PO-419] piede scelto alla creazione (default = F8) */}
        </div>
        {/* DESTRA — Stile e percorso */}
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <div style={{fontSize:FS.caption,color:TH.faint,textTransform:"uppercase",letterSpacing:1.5,fontWeight:700}}>{_unico75?"🗺️ Percorso":"🎯 Stile e percorso"}</div>
          {!_g401()&&<Card style={{padding:"9px 12px",background:TH.bgBlue,border:"1px solid "+TH.bdBlue}} shadow={false}>
            <div style={{fontSize:FS.small,color:TH.brandText,fontWeight:700,marginBottom:3}}>📋 Percorso carriera</div>
            <div style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.6}}>3 provini → offerte dalle Primavera → prima squadra → campionati europei</div>
          </Card>}{/* [giro 401] il percorso lo dicono i tre passi in testa */}
          {/* S12.2: Archetype selection — [giro 75] nascosta con lo stile unico */}
          {!_unico75&&<div data-cpm="scelta-stile">
            <label style={lbl}>Stile di gioco</label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {ARCHETYPES.map(arc=>{
                const sel=archetypeId===arc.id;
                return(
                  <button key={arc.id} onClick={()=>setArchetypeId(arc.id)} style={{padding:"8px 10px",borderRadius:RAD.sm,border:`2px solid ${sel?TH.primary:TH.cardBorder}`,background:sel?TH.primaryTint:TH.surface2,cursor:"pointer",textAlign:"left",transition:"border .15s"}}>
                    <div style={{fontSize:FS.bodyLg,marginBottom:2}}>{arc.e}</div>
                    <div style={{fontSize:FS.caption,fontWeight:700,color:sel?TH.brandText:TH.text}}>{arc.name}</div>
                    <div style={{fontSize:FS.caption,color:TH.faint,lineHeight:1.4}}>{arc.desc}</div>
                  </button>
                );
              })}
            </div>
            {(()=>{const arc=ARCHETYPES.find(a=>a.id===archetypeId);return arc?(
              <div style={{marginTop:6,padding:"7px 10px",background:TH.bgGreen,borderRadius:RAD.sm,border:"1px solid "+TH.bdGreen,fontSize:FS.caption,color:TH.txGreen}}>{/* [7.120.0 audit UI] bg verde chiaro FISSO → testo verde scuro FISSO (era TH.muted = chiaro in dark mode → illeggibile) */}
                <span style={{fontWeight:FW.semibold}}>Effetto sugli attributi (su 100): </span>{/* [7.999.49 parte A] intestazione + nomi in maiuscola separati da « · » */}
                {Object.entries(arc.bonus).map(([k,v],j)=><React.Fragment key={k}>{j>0?" · ":""}<span style={{color:v>0?TH.txGreen:TH.txRed,fontWeight:700,whiteSpace:"nowrap"}}>{k[0].toUpperCase()+k.slice(1)} {v>0?"+":"−"}{Math.abs(v)}</span></React.Fragment>)}
              </div>
            ):null;})()}
            {/* [giro 67 PO-098] Enfant Prodige come tratto di crescita */}
            <label data-cpm="tratto-enfant" style={{display:"flex",alignItems:"flex-start",gap:8,marginTop:8,padding:"7px 10px",borderRadius:RAD.sm,border:"1px solid "+(enfant67?TH.primary:TH.cardBorder),background:enfant67?TH.primaryTint:TH.surface2,cursor:"pointer"}}>
              <input type="checkbox" checked={enfant67} onChange={e=>setEnfant67(e.target.checked)} style={{marginTop:2}}/>
              <span style={{fontSize:FS.caption,color:TH.text,lineHeight:1.45}}><span style={{fontWeight:FW.bold}}>✨ Enfant Prodige</span> · tratto di crescita: cresci più in fretta fino ai 22 anni, ma parti con 2 punti in meno su ogni attributo</span>
            </label>
          </div>}
          {/* Club dei Sogni — tutti i club del gioco. [7.999.49 parte A] in fisarmonica chiusa: il bottone per iniziare non sta più dopo l'elenco dei club */}
          <details style={{marginBottom:0}}>
            <summary style={{fontSize:FS.caption,color:TH.muted,cursor:"pointer",userSelect:"none",padding:"4px 0"}}>❤️ Squadra del cuore (facoltativa){dreamClub?<span style={{color:TH.txGreen,fontWeight:FW.bold}}> · {dreamClub.n}</span>:null}</summary>
            <div style={{marginTop:8}}>
            <input
              value={dreamSearch}
              onChange={e=>setDreamSearch(e.target.value)}
              placeholder="Cerca squadra…"
              className="cpm-t40i"
              style={{...inp,fontSize:FS.small,padding:"7px 12px",marginBottom:6}}
            />
            <div data-cpm="sogni155" style={{maxHeight:220,overflowY:"auto",display:"flex",flexDirection:"column",gap:(_g155("D21")?4:SP.sm)/* [giro 155 D21] 4,5 px fra i bottoni del «Club dei sogni»: la spaziatura della griglia (SP.sm). Rosso __CPM_NO_G155_D21 */,marginBottom:4,paddingRight:2}}>
              {CLUBS.filter(c=>!c.isU18&&(!dreamSearch||c.n.toLowerCase().includes(dreamSearch.toLowerCase())||c.a.toLowerCase().includes(dreamSearch.toLowerCase()))).sort((a,b)=>b.p-a.p).map(c=>{
                const sel=dreamClub?.id===c.id;
                return(
                <button key={c.id} onClick={()=>setDreamClub(sel?null:c)} title={c.n} style={{padding:"6px 9px",borderRadius:RAD.sm,border:`2px solid ${sel?c.c||TH.primary:"transparent"}`,background:sel?TH.primaryTint:TH.surface2,cursor:"pointer",display:"flex",alignItems:"center",gap:9,textAlign:"left"}}>
                  <TeamBadge team={c} size={24}/>
                  <NomeSquadra182 as="span" team={c} style={{flex:1,minWidth:0,fontSize:FS.small,fontWeight:700,color:sel?c.c||TH.brandText:TH.text}}/>
                  <span style={{fontSize:FS.caption,color:TH.faint,flexShrink:0,whiteSpace:"nowrap"}}>{c.lg}</span>
                </button>
                );
              })}
            </div>
            {dreamClub&&<div style={{fontSize:FS.caption,color:TH.txGreen,background:TH.bgGreen,borderRadius:RAD.sm,padding:"6px 10px",border:"1px solid "+TH.bdGreen,display:"flex",alignItems:"center",gap:8}}><TeamBadge team={dreamClub} size={20}/><span><strong>{dreamClub.n}</strong> ({dreamClub.lg}). Il tuo procuratore lo saprà.</span></div>}
            </div>
          </details>
          {_pad850&&<div data-cpm="figlio850-testa" style={{padding:"7px 11px",borderRadius:RAD.sm,background:TH.bgGreen,border:"1px solid "+TH.bdGreen,marginBottom:6,fontSize:FS.caption,color:TH.txGreen,lineHeight:1.5}}><strong>👨‍👦 Figlio di {_pad850.nome}</strong>: {_pad850.gol} gol in {_pad850.presenze} presenze e {_pad850.stagioni} stagioni. Stesso cognome, stessa nazionalità ({_pad850.nation}), la sua carnagione.{legacyBonus.statBoost?` Talento di famiglia: +${legacyBonus.statBoost} a tutti gli attributi.`:""}</div>}
          {legacyBonus&&!_pad850&&<div style={{padding:"7px 11px",borderRadius:RAD.sm,background:"linear-gradient(135deg,#7c3aed22,#4f46e522)",border:"1px solid #7c3aed44",marginBottom:6,fontSize:FS.caption,color:TH.accentText,fontWeight:700}}>🌟 Nuova Partita+ attiva — Bonus {legacyBonus.label}: +{legacyBonus.statBoost} a tutti gli attributi</div>}
          <details style={{marginBottom:6}}>
            <summary style={{fontSize:FS.caption,color:TH.muted,cursor:"pointer",userSelect:"none",padding:"4px 0"}}>⚡ Modalità Sfida (facoltativa: obiettivi più difficili) <span style={{color:challengeId?TH.txAmber:"inherit"}}>{challengeId?`(attiva: ${CHALLENGES.find(c=>c.id===challengeId)?.name||""})`:""}</span></summary>
            <div style={{marginTop:8,display:"flex",flexDirection:"column",gap:6}}>
              {sfideScelta3775().map(ch=>{const sel=challengeId===ch.id;return(<button key={ch.id} onClick={()=>setChallengeId(sel?null:ch.id)} style={{textAlign:"left",padding:"8px 10px",borderRadius:RAD.sm,border:`2px solid ${sel?"#f59e0b":TH.cardBorder}`,background:sel?TH.bgAmber:TH.surface2,cursor:"pointer"}}><div style={{fontSize:FS.body,marginBottom:2}}>{ch.icon} <span style={{fontWeight:700,fontSize:FS.caption}}>{ch.name}</span></div><div style={{fontSize:FS.caption,color:TH.muted}}>{ch.desc}</div><div style={{fontSize:FS.caption,color:TH.goldText,marginTop:2}}>{ch.reward}</div></button>);})}
            </div>
          </details>
          {!_g401()&&<Btn onClick={go} disabled={!name.trim()} fw data-cpm="crea-avanti-v2" style={{padding:"14px",minHeight:54,fontSize:FS.bodyLg,background:TINTE.testo,color:TINTE.bg,fontFamily:FONT_TV,fontWeight:800,textTransform:"uppercase",letterSpacing:".06em"}}>Inizia i provini</Btn>}
          {!_g401()&&!name.trim()&&<div style={{textAlign:"center",fontSize:FS.caption,color:TH.muted,marginTop:-8}}>Scrivi il nome per iniziare</div>}{/* [7.999.49 parte A] il bottone disattivato dice perché */}
        </div>
      </div>{/* end cpm-create */}
      </Card>
      {_g401()&&<div data-cpm="crea401-barra" style={{position:"sticky",bottom:0,zIndex:5,maxWidth:900,margin:SP.sm+"px auto 0",padding:SP.sm+"px 0 "+SP.xs+"px",background:TINTE.bg,boxShadow:"0 -14px 18px -6px "+TINTE.bg+((typeof window!=='undefined'&&window.__CPM_NO_G1295)?"":(", 0 40px 0 0 "+TINTE.bg))}}>{/* [giro 1295] sotto la barra, nel margine dello scorritore, si vedevano i tasti «Destro / Sinistro» che passavano: il fondo continua fino al bordo */}{/* [giro 401 · PO-672] l'azione principale sta sempre a schermo: al telefono era a 1.217 px su 915 (misurato), sotto tutta la creazione */}
        <Btn onClick={go} disabled={!name.trim()} fw data-cpm="crea-avanti-v2" style={{padding:"14px",minHeight:54,fontSize:FS.bodyLg,background:TINTE.testo,color:TINTE.bg,fontFamily:FONT_TV,fontWeight:800,textTransform:"uppercase",letterSpacing:".06em"}}>Inizia i provini →</Btn>
        <div aria-live="polite" style={{textAlign:"center",fontSize:FS.caption,color:TH.muted,marginTop:4,minHeight:"1.3em"}}>{name.trim()?(_g2653()?"":"Passo 2: tre provini davanti agli osservatori"):(_g2653()?"Scrivi il tuo nome: il resto è facoltativo":"Scrivi il tuo nome per iniziare")}</div>
      </div>}
    </div>
  );
}

/* ========================================
   OFFERS SCREEN  (req #11 – clubs)
======================================== */
/* [giro 915 · PO-467 (G189-06 c, d)] COSA PROMETTE UN'OFFERTA DEI PROVINI, E CON CHE MISURA SI GIUDICA UN PROVINO.
   (c) Ogni offerta dice ruolo all'inizio, mister, stadio e crescita, calcolati con le funzioni che il gioco usa davvero:
       ruolo = calcCoachDecision con i valori di partenza della carriera (fiducia 60, forma 70, fatica 0, ruolo «primavera»);
       mister = coachDiClub23 (lo stesso che firmi: onChoose lo scrive in player.coach, prima era estratto a caso dalla migrazione);
       stadio = stadiumConfigFor (nome, capienza, tipologia); crescita = growthBoost della prima stagione (3% + 2 da titolare
       + 2 se il club ha prestigio >= 70), lo stesso meccanismo delle offerte dei professionisti (offerGrowthMult).
   (d) Il titolo dopo ogni provino usa la misura delle offerte (gol ×2 + voto medio ×5, soglia 50): dopo il provino k si
       proiettano i gol al passo tenuto finora; dopo il terzo la proiezione E' il punteggio delle offerte, quindi «Prestazione da
       predestinato!» compare se e solo se arrivano le tre offerte dei club piu' forti.
   Rosso __CPM_NO_G915 = come prima (titolo dal voto del singolo provino, nessuna promessa, mister a caso, nessuna crescita). */
function _g915(){return !(typeof window!=="undefined"&&window.__CPM_NO_G915);}
/* [giro 4048 · PO-4275, Antonio 31/12 «il risultato dei provini è un po' troppo severo… Non deve essere facilissimo andare nel top club di Serie A in primavera, però nemmeno
   difficilissimo»] LE OFFERTE CRESCONO COL TORNEO. Prima: oltre 50 punti (gol ×2 + voto medio ×5: 6 gol con media 7,8) tre club forti, sotto SEMPRE le due piu' deboli
   delle 36. Nei tornei giocati davvero (sonda misura-4048) si sta fra 33 e 47 punti: usciva sempre Lariano o Bruzio. Ora arrivano sempre tre club, scelti attorno a un
   posto della graduatoria delle 36 Primavere che sale coi punti (gol ×2 + assist + voto medio ×5): uno piu' in alto, uno alla portata, uno piu' sicuro. Un grande club
   (i primi cinque) e' raro a 40 punti, uno su cinque a 44, uno su due a 48, certo da 50. Stessi provini = stesse offerte. Titoli e frasi leggono le offerte vere.
   Rosso __CPM_NO_G4048 = la regola di prima. */
function _g4048(){return !(typeof window!=="undefined"&&window.__CPM_NO_G4048);}
const CURVA4048=[[30,34],[35,24],[38,17.5],[42,12],[46,8],[50,4.5],[56,2]],GRANDI4048=5;
function punti4048(res){const r=(res||[]).slice(0,3),k=Math.max(1,r.length),t=f=>r.reduce((a,m)=>a+(+m[f]||0),0);/* dopo il primo e il secondo provino: gol e assist al passo tenuto finora */
  return Math.round(((t("goals")*2+t("assists"))*3/k+Math.round(t("rating")/k*10)/10*5)*10)/10;}
function classe4048(){return [...ALL_U18_CLUBS].sort((a,b)=>b.p-a.p);}/* a pari forza resta l'ordine dei club */
function offerte4048(player,res){const p=punti4048(res),l=classe4048(),grandi=l.slice(0,GRANDI4048),C=CURVA4048,n=C.length-1;
  const rn=seededRng((Math.abs(hashStr("offerte4048|"+(player&&player.name||"")+"|"+(player&&player.nation||"")+"|"+(res||[]).slice(0,3).map(m=>(m.goals||0)+"-"+(m.assists||0)+"-"+(m.rating||0)).join(",")))>>>0)||1);
  let posto=C[n][1];if(p<=C[0][0])posto=C[0][1];else for(let i=1;i<=n;i++)if(p<=C[i][0]){const[a,x]=C[i-1],[b,y]=C[i];posto=x+(y-x)*(p-a)/(b-a);break;}
  const out=[];for(const[da,a]of[[0.28,1.12],[0.7,1.3],[1.1,1.7]]){let k=Math.round(posto*(da+(a-da)*rn()));k=clamp(p>=34?Math.min(k,31-out.length):k,0,l.length-1);/* da 34 punti in su mai le ultime quattro */out.push(l.splice(k,1)[0]);}
  if(p>=50&&!out.some(c=>grandi.includes(c))){out.pop();out.push(grandi[Math.floor(rn()*GRANDI4048)]);}
  const vid=(!_no850()&&player&&player.famiglia&&player.famiglia.padre&&player.famiglia.padre.vivaioId)||null,v=vid?ALL_U18_CLUBS.find(c=>c.id===vid):null;
  const o=out.sort((a,b)=>b.p-a.p);return v?[v,...o.filter(c=>c.id!==v.id).slice(0,2)]:o;}/* [giro 850] il vecchio club del padre resta in testa, al posto del meno forte */
/* cosa sono le tre offerte, detto dalle offerte: 3 c'e' un grande club · 2 c'e' la Primavera 1 · 0 solo Primavera 2 */
function livello4048(offerte){const g=classe4048().slice(0,GRANDI4048).map(c=>c.id);return offerte.some(c=>g.includes(c.id))?3:offerte.some(c=>c.lg==="Primavera 1")?2:0;}
function dette4048(offerte){const l=livello4048(offerte);return l===3?"tre club, c'è anche una grande.":l===2?"tre club, anche di Primavera 1.":"tre club di Primavera 2. Per i più forti serviva un torneo migliore.";}
function misura4048(res,player){const r=(res||[]).slice(0,3),p=punti4048(r),fatti=r.length>=3;let fascia=p>=50?3:p>=42?2:p>=36?1:0,off=null;
  if(fatti){off=offerte4048(player,r);const l=livello4048(off);fascia=l===3?3:l===2?Math.max(1,Math.min(2,fascia)):Math.min(1,fascia);}
  return{...misuraProvini915(r),proj:p,fascia,off};}
if(typeof window!=="undefined"){window.__CPM_OFF4048=offerte4048;window.__CPM_MIS4048=misura4048;}/* solo collaudo */
function misuraProvini915(res){const r=(res||[]).slice(0,3),k=Math.max(1,r.length);const g=r.reduce((a,m)=>a+(m.goals||0),0);
  const avg=Math.round(r.reduce((a,m)=>a+(+m.rating||0),0)/k*10)/10;const proj=Math.round(((g*3/k)*2+avg*5)*10)/10;
  const fascia=proj>50?3:proj>42?2:proj>34?1:0;return{k:r.length,g,avg,proj,fascia};}
function promesseOfferte915(offers,player){const u=[];return (offers||[]).map(c=>{const pr=promesseOfferta915(c,player,u.slice());if(pr&&pr.mister)u.push(pr.mister.name);return pr;});}
function promesseOfferta915(club,player,usati){try{/* usati: mister gia' promessi dalle offerte precedenti della stessa schermata (16 cognomi: due club potevano promettere lo stesso) */
  const pl={...(player||{}),club,squadRole:"primavera",matchHistory:[],coachTrust:60,form:70,fatigue:0,proStatus:"u18"};
  const cd=(typeof calcCoachDecision==="function")?calcCoachDecision(pl,1):null;const tit=!!(cd&&cd.status==="starter");
  const co=(typeof coachDiClub23==="function")?coachDiClub23(club,(player&&player.season)||1,(usati&&usati.length)?{...(player||{}),coachHistory:[...(((player&&player.coachHistory))||[]),...usati.map(n=>({name:n}))]}:player):null;
  const st=(typeof stadiumConfigFor==="function")?stadiumConfigFor(club):null;
  const crescita=3+(tit?2:0)+(((club&&club.p)||0)>=70?2:0);
  return{titolare:tit,stato:cd?cd.status:null,livello:(player&&player.ovr)||60,livelloRosa:(club&&club.p)||60,
    mister:co?{name:co.name,style:co.style,trustMod:co.trustMod,desc:co.desc}:null,
    stadio:st?{name:st.name,cap:st.capacity,tipo:(typeof stadiumKindLabel==="function")?stadiumKindLabel(st.kind):null}:null,crescita};
}catch(_e){return null;}}
if(typeof window!=="undefined"){window.__CPM_PROM915=promesseOfferta915;window.__CPM_PROMS915=promesseOfferte915;window.__CPM_MIS915=misuraProvini915;}/* [giro 915] solo collaudo */
function OffersScreen({player,trialStats,onChoose}){
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2308))pubblicaEroe23(player);/* [giro 2308] */
  const _dk=window.innerWidth>=640;
  /* [giro 289 · PO-548, decisione PO 19/11 «Riquadro compatto»] DA PC (>= 1024 px) i due «Scegli» avevano due stili: MISURATO, non era un
     difetto del riquadro ma la selezione da tastiera (selIdx parte da 0, il tasto selezionato e' «primary», gli altri «secondary»), che col
     mouse sembrava una scelta gia' fatta. Da PC tutti i «Scegli» hanno lo stesso stile; la selezione da tastiera ([1]/[2]/frecce) resta
     visibile col contorno del riquadro. Al telefono nulla cambia. Riquadri alti quanto il contenuto, colonna e testo: regola .cpm-pc289 in src/19.
     Rosso __CPM_NO_G289 = la 7.999.197. */
  const _pc289=!(typeof window!=="undefined"&&window.__CPM_NO_G289)&&window.innerWidth>=1024;
  const _ass49=trialStats.reduce((a,m)=>a+(m.assists||0),0);/* [7.999.49 parte A] assist nel riepilogo in una riga */
  const total=trialStats.reduce((a,m)=>a+m.goals,0),avg=Math.round(trialStats.reduce((a,m)=>a+m.rating,0)/Math.max(1,trialStats.length)*10)/10,perf=total*2+avg*5;
  /* [giro 201 · PO-418 (G189-06)] LE OFFERTE NASCONO DAL NOME E DAI PROVINI: il rumore del sorteggio era Math.random, quindi chiudendo e
     riaprendo l'app (la schermata offerte riparte da cpm-trial-prog) arrivavano club diversi. Ora il rumore e' seminato da nome, nazione e
     risultati dei tre provini: stessi provini = stesse offerte. La regola resta quella di prima (punteggio = gol×2 + voto medio×5; oltre 50
     tre offerte dalle squadre piu' forti, altrimenti due dalle meno forti), ma ora e' SCRITTA sulla schermata. Rosso __CPM_NO_G201 = come prima. */
  const _no201=(typeof window!=="undefined"&&window.__CPM_NO_G201);
  const[offers]=useState(()=>{if(_g4048()&&!_no201)return offerte4048(player,trialStats);const _rn=_no201?Math.random:seededRng((Math.abs(hashStr("offerte201|"+(player&&player.name||"")+"|"+(player&&player.nation||"")+"|"+trialStats.map(m=>(m.goals||0)+"-"+(m.assists||0)+"-"+(m.rating||0)).join(",")))>>>0)||1);
    const _nz={};ALL_U18_CLUBS.forEach(c=>{_nz[c.id]=c.p+(_rn()-.5)*30;});
    const _l=[...ALL_U18_CLUBS].sort((a,b)=>{const sa=_nz[a.id],sb=_nz[b.id];return perf>50?sb-sa:sa-sb;}).slice(0,perf>50?3:2);
    /* [giro 850 · PO-954] il vecchio club del padre cerca il figlio per primo: in testa, le altre restano quelle dei provini */
    const _v=(!_no850()&&player&&player.famiglia&&player.famiglia.padre&&player.famiglia.padre.vivaioId)?ALL_U18_CLUBS.find(c=>c.id===player.famiglia.padre.vivaioId):null;
    return _v?[_v,..._l.filter(c=>c.id!==_v.id)]:_l;});
  const _vid850=(!_no850()&&player&&player.famiglia&&player.famiglia.padre&&player.famiglia.padre.vivaioId)||null;
  const[prom915]=useState(()=>_g915()?promesseOfferte915(offers,player):[]);/* [giro 915] promesse calcolate una volta, passate alla scelta */
  useEffect(()=>{const t=setTimeout(()=>scaldaOfferte3017(player,offers,prom915),800);return()=>clearTimeout(t);},[]);// eslint-disable-line — [giro 3017 PO-3244] i volti dei club che ti cercano
  const _pt201=Math.round(perf*10)/10,_manca201=Math.max(0,Math.floor(50-perf)+1);
  const _lg201=[...new Set(offers.map(o=>o.lg).filter(Boolean))].join(" e ");
  /* [giro PO-1178] UNA FRASE BREVE, senza formule: «Con 1 gol e media 6,4 ti cercano due club di Primavera 2. Per i club più forti serviva un provino migliore.» Stessa forma nei due casi. */
  const _gol201=total+" gol",_media201=avg.toFixed(1).replace(".",","),_inLg201=_lg201?(new Set(offers.map(o=>o.lg).filter(Boolean)).size===1?" di "+_lg201:" ("+_lg201+")"):"";
  const _on4048=_g4048()&&!_no201,_liv4048=_on4048?livello4048(offers):0,_forti4048=_on4048?_liv4048===3:perf>50;
  const _mot201=_on4048?`Con ${_gol201} e media ${_media201} ti cercano ${dette4048(offers)}`:perf>50
    ?`Con ${_gol201} e media ${_media201} ti cercano tre club fra i più forti${_lg201?" ("+_lg201+")":""}.`
    :`Con ${_gol201} e media ${_media201} ti cercano due club${_inLg201}. Per i club più forti serviva un provino migliore.`;
  /* [7.999.49 parte A] «Consigliata» alla squadra di prestigio PIÙ ALTO (a pari merito nessuna), non alla prima di una lista ordinata con rumore */
  const _maxP49=Math.max(...offers.map(o=>o.p||0)),_top49=offers.filter(o=>(o.p||0)===_maxP49).length===1?offers.findIndex(o=>(o.p||0)===_maxP49):-1;
  /* [giro 1298 · PO-1525] al primo avvio la carta evidenziata (bordo, tasto pieno) era la PRIMA della lista e la «⭐ Consigliata» stava
     sotto con un tasto spento: chi non sa nulla toccava quella evidenziata. Ora l'evidenza parte dalla consigliata. Rosso __CPM_NO_G1298. */
  const[selIdx,setSelIdx]=useState(()=>(!(typeof window!=="undefined"&&window.__CPM_NO_G1298)&&_top49>=0)?_top49:0);
  useEffect(()=>{
    const onKey=e=>{
      if(_scrive386(e))return;/* [7.386.0] chi scrive tiene la tastiera */
      if(["1","2","3"].includes(e.key)){const i=parseInt(e.key)-1;if(offers[i])onChoose(offers[i],prom915[i]);return;}
      if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();setSelIdx(i=>Math.min(offers.length-1,i+1));return;}
      if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();setSelIdx(i=>Math.max(0,i-1));return;}
      if(e.key==="Enter"){e.preventDefault();if(offers[selIdx])onChoose(offers[selIdx],prom915[selIdx]);return;}
    };
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  },[offers,selIdx,onChoose]);// eslint-disable-line
  if(_g3000(3002))return <Offerte3002 {...{player,offers,prom:prom915,top:_top49,sel:selIdx,setSel:setSelIdx,gol:total,media:_media201,forti:_forti4048,vivaio:_vid850,onChoose}}/>;/* [giro 3002] */
  return(
    <div className={piena114()/* [giro 114 G184-03] offerte a schermata piena */+" cpm-pc289"/* [giro 289] da PC: colonna compatta e centrata (src/19) */} style={{width:"100%"}}>
      {_g401()&&<Passi401 n={3} lati={_F2794()?44:0}/>}
      {_F2794()&&<Testa2940 occhiello="Dopo i provini" titolo="Offerte ricevute" ico="offerte" piena={false}/>}
      <div style={{textAlign:"center",marginBottom:10,display:_F2794()?"none":undefined}}>{!_g401()&&<div style={{display:"flex",justifyContent:"center",marginBottom:8}}><LogoMark size={40}/></div>}<h1 style={{fontSize:FS.subhead,fontWeight:900,margin:0,color:TH.text}}>Offerte ricevute</h1><p style={{color:TH.muted,fontSize:FS.small,margin:"6px 0 0",display:_g2654()&&!_no201?"none":undefined/* [giro 2654] gol e media sono nella frase qui sotto, che dice anche perche' arrivano questi club */}}>{trialStats.length} provini · {total} gol · {_ass49} assist · voto medio {avg.toFixed(1).replace(".",",")}</p></div>
      {/* [7.999.49 parte A] tolto il riquadro «Riepilogo provini»: ripeteva la riga qui sopra; lo spazio va alle offerte */}
      {!_no201&&<p data-cpm="offerte201-motivo" className="cpm-leggi289c" style={{color:TH.text,fontSize:FS.caption,lineHeight:1.5,margin:_F2794()?"10px 0":"0 0 10px",textAlign:"center"}}>{_mot201}{_vid850?" Prima di tutti ti cerca il club di tuo padre.":""}</p>}{/* [giro 201 · PO-418] perché arrivano queste offerte */}
      
      <div className="cpm-offers" style={{marginBottom:9,...(_g114()?{flex:"1 0 auto"}:{})}}>
        {offers.map((club,i)=>{
          const isSel=i===selIdx;
          return(
            <Card key={club.id} interactive border={isSel?TH.primary:i===_top49?TH.primaryBorder:undefined} bg={isSel?TH.primaryTint:undefined} style={{outline:isSel?`2px solid ${TH.primary}`:"none",transition:"outline .1s",...(_g114()?{flex:"1 0 auto",display:"flex",flexDirection:"column",justifyContent:"center"}:{})}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <TeamBadge team={club} size={_g114()?64:44}/>
                  <div><div style={{fontWeight:700,fontSize:FS.body,color:TH.text}}>{club.name||club.n}</div><div style={{fontSize:FS.caption,color:TH.muted,marginTop:1}}>{club.nat} · {club.lg} · Prestigio {club.p}/100</div></div>{/* [7.999.49 parte A] le squadre Primavera hanno n, non name */}
                </div>
                <div style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3}}>
                  {_vid850&&club.id===_vid850&&<div data-cpm="vivaio850" style={{fontSize:FS.caption,color:TH.txGreen,fontWeight:700}}>🏠 Il club di tuo padre</div>}
                  {i===_top49&&<div style={{fontSize:FS.caption,color:TH.brandText,fontWeight:700}}>⭐ Consigliata</div>}
                  <div style={{display:"flex",alignItems:"center",gap:5}}>
                    {_dk&&!_g300()&&<span className="kbd">{i+1}</span>}{/* [giro 300 PO-553] via il numero del tasto accanto a «Scegli»; i tasti 1-3 funzionano ancora */}
                    <Btn data-pesante213=""/* [giro 213] 89 ms misurati */ onClick={()=>onChoose(club,prom915[i])} v={(isSel||_pc289)?"primary":"secondary"}>Scegli →</Btn>
                  </div>
                </div>
              </div>
              {_g915()&&(()=>{const pr=prom915[i];if(!pr)return null;const riga=(l,v,n)=>(<div style={{display:"flex",gap:SP.sm,alignItems:"baseline"}}><span style={{fontSize:FS.caption,color:TH.muted,minWidth:76,flexShrink:0}}>{l}</span><span style={{fontSize:FS.caption,color:TH.text,lineHeight:1.4}}><strong>{v}</strong>{n?<span style={{color:TH.muted}}> · {n}</span>:null}</span></div>);
                return(<div data-cpm="offerta915" style={{marginTop:SP.sm,paddingTop:SP.sm,borderTop:"1px solid "+TH.divider,display:"flex",flexDirection:"column",gap:3}}>
                  {riga("Ruolo",pr.titolare?"Titolare dalla prima":"Parti dalla panchina",(typeof window!=="undefined"&&window.__CPM_NO_G2233)?`tu ${pr.livello}, la rosa ${pr.livelloRosa}`:null)/* [giro 2233 · PO-2460] test critico A2: «la rosa 23» era il prestigio del club (gia' scritto sopra, «Prestigio 23/100»), non la forza della squadra: il confronto col tuo 65 non aveva senso. Rosso __CPM_NO_G2233 */}
                  {pr.mister&&riga("Mister",String(pr.mister.name).replace(/^Mister /,""),pr.mister.style)}
                  {pr.stadio&&riga("Dove giochi",pr.stadio.name,`${(pr.stadio.cap||0).toLocaleString("it-IT")} posti${pr.stadio.tipo?" · "+pr.stadio.tipo:""}`)}
                  {riga("Crescita",`+${pr.crescita}% in allenamento`,`3 di base${pr.titolare?" + 2 da titolare":""}${pr.crescita-3-(pr.titolare?2:0)>0?" + 2 strutture":""}, per la stagione`)}
                </div>);})()}{/* [giro 915 · PO-467 c] cosa promette l'offerta */}
            </Card>
          );
        })}
      </div>
    </div>
  );
}


/* ========================================
   TRIAL FLOW
======================================== */
// Sprint PROV — avversari dei provini sempre diversi (pool, nessuno granata per non confondersi con l'eroe)
const TRIAL_OPPONENTS=[
  {id:"t_reg",n:"Selezione Regionale",name:"Selezione Regionale",a:"REG",abbr:"REG",p:52,c:"#475569",col:"#475569",c2:"#fff",nat:"🇮🇹"},
  {id:"t_acc",n:"Accademia Nord",name:"Accademia Nord",a:"ACN",abbr:"ACN",p:50,c:"#1d4ed8",col:"#1d4ed8",c2:"#fff",nat:"🇮🇹"},
  {id:"t_rap",n:"Rappresentativa Provinciale",name:"Rappresentativa Provinciale",a:"RAP",abbr:"RAP",p:49,c:"#0d9488",col:"#0d9488",c2:"#fff",nat:"🇮🇹"},
  {id:"t_pol",n:"Polisportiva Centro",name:"Polisportiva Centro",a:"POL",abbr:"POL",p:51,c:"#ea580c",col:"#ea580c",c2:"#fff",nat:"🇮🇹"},
  {id:"t_giov",n:"Giovanili Élite",name:"Giovanili Élite",a:"GIO",abbr:"GIO",p:53,c:"#7c3aed",col:"#7c3aed",c2:"#fff",nat:"🇮🇹"},
  {id:"t_sud",n:"Selezione Sud",name:"Selezione Sud",a:"SUD",abbr:"SUD",p:50,c:"#0891b2",col:"#0891b2",c2:"#fff",nat:"🇮🇹"},
  {id:"t_cef",n:"Centro Federale",name:"Centro Federale",a:"CEF",abbr:"CEF",p:54,c:"#16a34a",col:"#16a34a",c2:"#fff",nat:"🇮🇹"},
];
/* [giro 85 bassa] «Manca ancora 2 provini»: concordanza col numero. Rosso __CPM_NO_PICCOLI85 = la frase di prima. */
function provinoMancano85(n){const r=(typeof window!=="undefined"&&window.__CPM_NO_PICCOLI85);return (r||n===1?"Manca":"Mancano")+" ancora "+n+" "+(n===1?"provino":"provini");}
const GRANATA3017={id:"trial-hero",n:"Selezione Granata",name:"Selezione Granata",a:"GRA",abbr:"GRA",p:50,c:"#7a1f2b",col:"#7a1f2b",c2:"#e8c98f",nat:"🇮🇹",lg:"Provini"};/* [giro 3017] fuori dalla schermata: la usa anche chi prepara i volti */
function TrialFlow({player:initPlayer,onComplete,resume}){
  React.useEffect(()=>{try{if(typeof prepara233==='function')prepara233('partita');}catch(_e){}},[]);/* [giro 233 PO-453] la schermata del provino chiede i modelli della partita che sta per aprirsi, se non sono gia' in volo (pillola d'avanzamento) */
  // Sprint PROV — la squadra dell'eroe ai provini è in GRANATA
  const _granata=GRANATA3017;
  const[player,setPlayer]=useState(()=>({...initPlayer,club:_granata}));
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2308))pubblicaEroe23(player);/* [giro 2308 PO-2535] volto, altezza e peso scelti alla creazione gia' dal primo provino */
  /* [7.330.0 collaudo PO «se non termino i provini non viene salvata la carriera»] i provini RIPRENDONO da dove
     erano (prop resume dal boot: provino corrente, risultati, stessi avversari) e ogni avanzamento viene
     PERSISTITO su cpm-trial-prog → chiudere l'app a metà non azzera più la creazione. */
  /* [7.331.0 collaudo PO «I provini non sono quattro!»] alla ripresa il provino corrente è DERIVATO dai risultati
     (res.length), NON dal tn salvato: chiudendo l'app nella schermata POST i risultati erano già n+1 mentre tn
     non era ancora avanzato → si rigiocava un provino e il riepilogo ne mostrava 4. I risultati sono cappati a 3
     e l'append ha la guardia. */
  const _res0=(resume&&Array.isArray(resume.res))?resume.res.slice(0,3):[];
  const[trialNum,setTrialNum]=useState(()=>Math.min(_res0.length,2)),[results,setResults]=useState(()=>_res0),[phase,setPhase]=useState(()=>(_res0.length>=3&&!_no115("20"))?"post":_g3000(3001)?"match":"pre");/* [giro 115 G184-20] tre risultati salvati = si riapre sul riepilogo (che ora resta a schermo), non sul provino 3 */
  const[oppList]=useState(()=>{try{if(resume&&Array.isArray(resume.opps)&&resume.opps.length===3){const l=resume.opps.map(id=>TRIAL_OPPONENTS.find(o=>o.id===id)).filter(Boolean);if(l.length===3)return l;}}catch(_e){}return avversari3017(true)||shuffle(TRIAL_OPPONENTS).slice(0,3);});
  useEffect(()=>{if(phase!=="post"||trialNum>=2)return;const t=setTimeout(()=>scaldaProvino3017(player,oppList[trialNum+1]),1200);return()=>clearTimeout(t);},[phase,trialNum]);// eslint-disable-line — [giro 3017 PO-3244] sul riepilogo si preparano i volti del provino dopo
  useEffect(()=>{try{let _sl=null;try{const _pv=JSON.parse(safeLS.get("cpm-trial-prog")||"null");if(_pv&&Number.isInteger(_pv.slot))_sl=_pv.slot;}catch(_e2){}safeLS.set("cpm-trial-prog",JSON.stringify({ph:"trial",p:initPlayer,tn:trialNum,res:results,opps:oppList.map(o=>o.id),slot:_sl}));}catch(_e){}},[trialNum,results]);// eslint-disable-line — [7.330.0] persistenza avanzamento provini · [7.332.0] lo SLOT dell'envelope precedente si PRESERVA (TrialFlow non conosce currentSlot; perderlo = firma su slot 0 = carriera sovrascritta)
  const opp=oppList[trialNum]||oppList[0];
  const _tor3770=torneo3770(initPlayer,oppList,results),[fin3770,setFin3770]=useState(true);/* [giro 3770] il girone (null = provini di prima) e la schermata finale ancora da vedere */
  const _kbHint=(typeof window!=="undefined"&&window.matchMedia&&!window.matchMedia('(hover: none)').matches);/* [7.331.0 collaudo PO «elimina da cellulare la scritta Enter!»] l'hint tastiera esiste solo dove esiste una tastiera */
  // [7.8.6 collaudo PO «guida i nuovi giocatori nei primi passi»] guida contestuale per provino + onboarding
  const _totG=results.reduce((a,r)=>a+(r.goals||0),0),_totA=results.reduce((a,r)=>a+(r.assists||0),0);
  const _scoutGuide=[
    _g2653()?{t:"Fatti vedere",d:"Gli osservatori guardano gol, assist e voto. Dopo tre provini arrivano le offerte dei club."}:{t:"Sei al primo dei 3 provini",d:"Le tribune sono piene di osservatori. È la tua occasione: mettiti in mostra! Ogni gol, assist e giocata brillante pesa sul giudizio degli scout."},
    {t:"Secondo provino",d:"Gli osservatori ti hanno notato. Conferma con continuità e personalità: fanno la differenza agli occhi dei club."},
    {t:"Ultimo provino — decisivo",d:"È il momento della verità. Un'ultima grande prestazione può convincere un club a metterti sotto contratto: dai tutto!"},
  ][trialNum]||{t:"Provino",d:"Mostra le tue qualità."};
  const _howTips=[
    {i:"👆",t:"Scegli l'azione",d:"Ad ogni occasione tocca il bottone dell'azione che preferisci — tiro, dribbling, passaggio…"},
    {i:"🎯",t:"Piazzati su misura",d:"Su rigori e punizioni scegli lo STILE del tiro — angolato, potente, all'incrocio… — ognuno con il suo rischio e la sua ricompensa."},/* [7.331.0 collaudo PO «in nessuna azione si può mirare»] la barra di mira non esiste più dal SET-PIECE 2.0 (7.51.0) */
    {i:"⭐",t:"Conta tutto",d:"Gol, assist e voto finale decidono le offerte dei club alla fine dei tre provini."},
  ];
  /* [giro 2653] fra un provino e l'altro si va dritti alla pre-partita: la schermata di mezzo mostrava la stessa sfida un tocco prima */
  const _avanti2653=()=>{setTrialNum(n=>n+1);setPhase(_g2653()?"match":"pre");};
  const onMatchEnd=r=>{if(results.length>=3)return;/* [7.331.0] mai un 4° risultato */const res={goals:r.goals,assists:r.assists,rating:r.rating,...(_tor3770?{gf:r.homeScore|0,gs:r.awayScore|0}:{})/* [giro 3770] nei provini la Granata gioca sempre in casa */};const nr=[...results,res];setResults(nr);setPlayer(p=>({...p,totalGoals:(p.totalGoals||0)+r.goals,totalAssists:(p.totalAssists||0)+r.assists,totalMatches:(p.totalMatches||0)+1}));setPhase("post");if(trialNum>=2&&_no115("20"))setTimeout(()=>onComplete(nr),300);};/* [giro 115 G184-20] il voto del terzo provino si vede: le offerte partono dal tasto del riepilogo */
  useEffect(()=>{
    if(phase==="match")return;
    const h=e=>{
      if(_scrive386(e))return;/* [7.386.0] chi scrive tiene la tastiera */
      if(e.key!=="Enter"&&e.key!==" ")return;
      if(e.target.tagName==="INPUT"||e.target.tagName==="BUTTON")return;
      e.preventDefault();
      if(phase==="pre"){setPhase("match");}
      else if(phase==="post"){const done=trialNum>=2;if(!done)_avanti2653();else if(_tor3770&&fin3770&&results.length>=3)setFin3770(false);else if(!_no115("20")&&results.length>=3)onComplete(results.slice(0,3));}
    };
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[phase,trialNum,fin3770]);// eslint-disable-line
  // 5.70.0 — FIX "il campo del provino non si vede": durante il match, come in carriera, togli padding/scroll
  //   allo .cpm-scroll così il contenitore ha ALTEZZA reale. Senza questo, su mobile il campo (flex:1 con
  //   overflow:hidden) collassava a 0 e il canvas 3D veniva ritagliato → campo invisibile.
  useEffect(()=>{
    const el=document.querySelector('.cpm-scroll');if(!el)return;
    if(phase==="match"){if(typeof window!=="undefined"&&window.__CPM_NO_G253){el.style.padding="0";el.style.overflowY="hidden";}else{el.style.paddingLeft="0";el.style.paddingRight="0";el.style.paddingTop="0";}/* [giro 253] lo scorrimento e il fondo li governa LiveMatch per fase (come in carriera, 7.184.3): qui li bloccava sempre e la pre-partita/formazioni del provino restavano tagliate */}
    else{el.style.padding="";el.style.overflowY="";if(!_no115("02"))el.style.paddingBottom="calc(14px + env(safe-area-inset-bottom,0px))";}/* [giro 115 G184-02] nei provini non c'e' barra di navigazione: i suoi 80 px di riserva non servono, l'azione scende in fondo */
    return()=>{el.style.padding="";el.style.overflowY="";};
  },[phase]);
  /* [giro 2655 · PO-2882] la guida alla prima partita: parte al primo provino e finisce qui, sul voto e sul tasto per proseguire */
  const _g55=useGuida2655(phase==="post"&&results.length===1?["voto","avanti"]:[],"post|"+results.length);
  useEffect(()=>{if(trialNum===0&&results.length===0)avvia2655();},[]);// eslint-disable-line
  // 5.70.0 — contenitore match a ALTEZZA PIENA (come la carriera: height:100% + flex:1 attorno a LiveMatch),
  //   così il campo 3D riceve un'altezza reale invece di collassare.
  if(phase==="match")return<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column"}}><div style={{textAlign:"center",padding:"6px 0",flexShrink:0}}><div style={{display:"inline-block",padding:"4px 16px",borderRadius:RAD.xl,background:TH.bgBlue,border:"1px solid "+(_no115("24")?"#bfdbfe":TH.bdBlue),fontSize:FS.caption,color:TH.brandText,fontWeight:700}} data-cpm="provino-cartellino">🎯 PROVINO {trialNum+1}/3</div></div><div className={(typeof window!=="undefined"&&window.__CPM_NO_G253)?undefined:"cpm-match-wrap"}/* [giro 253] LiveMatch apre la finestra nelle fasi DOM (pre-partita, formazioni) come in carriera */ style={{flex:1,minHeight:0,overflow:"hidden",display:"flex",flexDirection:"column"}}><MatchErrorBoundary><LiveMatch player={player} opponent={opp} context="trial" provinoN={trialNum} primoProvino={trialNum===0} torneo3770={_tor3770} titleStakes={_tor3770&&trialNum===2?{name:TORNEO3770,kind:"cup",vince3770:_tor3770.vince}:null}/* [giro 3770] la coppa in campo solo se il girone e' vinto */ prePartita246={true}/* [giro 246] il provino passa dalla schermata pre-partita */ onMatchEnd={onMatchEnd}/></MatchErrorBoundary></div></div>;
  if(phase==="post"){const last=results[results.length-1],done=trialNum>=2;
    const _r=+(last.rating||6),_g=last.goals||0,_a=last.assists||0;
    const _on4048=_g4048(),_m915=_on4048?misura4048(results,player):misuraProvini915(results),_on915=_g915();/* [giro 915 · PO-467 d] il titolo segue la misura delle offerte, non il voto del singolo provino */
    const _fa=_on915?_m915.fascia:(_r>=7.5?3:_r>=6.5?2:_r>=5.5?1:0);
    const _emoji=["😕","🙂","👏","🌟"][_fa];
    const _title=(_on915&&!(typeof window!=="undefined"&&window.__CPM_NO_G2752)?["I club per ora restano alla finestra","I club ti stanno valutando","Gli scout ti hanno notato","I club più forti ti vogliono"]:["Provino in salita","Prova sufficiente","Bella prova, gli scout ti hanno notato","Prestazione da predestinato!"])[_fa];/* [giro 2752 · PO-2979] la fascia misura l'interesse dei club sui tre provini insieme: il titolo lo dice con parole di club, non con un giudizio sulla prova («Prova sufficiente» dopo un 8 sembrava un brutto voto). Rosso __CPM_NO_G2752 */
    const _mis915=!_on915?null:_m915.k>=3
      ?`Con ${_m915.g} gol e media ${_m915.avg.toFixed(1).replace(".",",")} ${_on4048?"ti cercheranno "+dette4048(_m915.off):_m915.proj>50?"ti cercheranno tre club fra i più forti.":"ti cercheranno due club di fascia più bassa: per i più forti serviva un provino migliore."}`
      :`${_g2653()&&_m915.k<=1?"":`Finora ${_m915.g} gol e media ${_m915.avg.toFixed(1).replace(".",",")}. `}${_on4048&&_m915.fascia===2?"Continua così e può arrivare un grande club.":(_on4048?_m915.fascia===3:_m915.proj>50)?"Così ti cercheranno i club più forti.":"Per i club più forti serve ancora qualcosa in più."}`;
    const _react=(_on915&&_m915.k>=3)?["Non la tua giornata migliore. I club però decidono sul totale dei tre provini.","Una prova onesta. I club ora pesano il totale dei tre provini.","Diversi osservatori annuiscono in tribuna. Sei sul taccuino dei club.","Gli osservatori prendono appunti freneticamente: un talento così non passa inosservato."][_fa]/* [giro 915] dopo il terzo non ci sono «prossimi provini» */:_on915?["Non la tua giornata migliore. Testa alta: hai ancora occasioni per ribaltare il giudizio.","Una prova onesta. C'è margine per convincere del tutto i club nei prossimi provini.","Diversi osservatori annuiscono in tribuna. Sei sul taccuino dei club.","Gli osservatori prendono appunti freneticamente: un talento così non passa inosservato."][_fa]:_r>=7.5?"Gli osservatori prendono appunti freneticamente: un talento così non passa inosservato.":_r>=6.5?"Diversi osservatori annuiscono in tribuna. Sei sul taccuino dei club.":_r>=5.5?"Una prova onesta. C'è margine per convincere del tutto i club nei prossimi provini.":"Non la tua giornata migliore. Testa alta: hai ancora occasioni per ribaltare il giudizio.";
    const _pieno02=!_no115("02"),_rie20=done&&!_no115("20")&&results.length>=3;
    if(_rie20&&_tor3770&&fin3770)return <Finale3770 key="finale3770" t={_tor3770} onAvanti={()=>setFin3770(false)}/>;
    if(_g3000(3001))return <EsitoProvino3001 key="esito3001" {...{torneo:_tor3770,player,club:_granata,n:trialNum+1,last,results,opps:oppList,titolo:_title,misura:_mis915,fine:_rie20,guida:_g55,onAvanti:()=>{if(_rie20)onComplete(results.slice(0,3));else{_g55.fatta("avanti");_avanti2653();}}}}/>;/* [giro 3001] */
    return <div key={_g2653()?"post2653":undefined}/* [giro 2653] riquadro nuovo, non quello della partita riusato: li' LiveMatch, uscendo, toglie `flex` dallo stile e il tasto restava a meta' schermo */ data-cpm="provino-post" data-guida2655={_g55.k||undefined} style={_pieno02?{width:"100%",maxWidth:560,margin:"0 auto",minHeight:"100%",display:"flex",flexDirection:"column"}:{width:"100%",maxWidth:560,margin:"0 auto"}}>{_g55.nodo}{_g427()&&<Altoparlante427/>}{/* [giro 427 PO-690] l'altoparlante fra un provino e l'altro (nella partita c'e' quello della barra) */}
      <div style={_pieno02?{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:4}:undefined}>{/* [giro 115 G184-02] «schermata piena»: il blocco centrale prende l'altezza che avanza, il tasto sta in fondo */}
      <div style={{textAlign:"center",marginBottom:10}}>
        <div style={{fontSize:46,marginBottom:4,animation:"pulse87 1.4s ease-in-out infinite"}}>{_emoji}</div>
        <div style={{fontSize:FS.caption,color:TH.txAmber,letterSpacing:2,fontWeight:800}}>PROVINO {trialNum+1} DI 3 · COMPLETATO</div>
        <div style={{fontSize:FS.bodyLg,fontWeight:900,color:TH.text,marginTop:6}}>{_title}</div>
        {_mis915&&<div data-cpm="provino-misura915" style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.45,marginTop:6}}>{_mis915}</div>}{/* [giro 915 · PO-467 d] la misura del titolo */}
      </div>
      <style>{`@keyframes pulse87{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}`}</style>
      {/* stat tiles */}
      {!(_rie20&&_g1641())&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:9}}>
        {[{e:"⚽",l:"Gol",v:_g},{e:"🎯",l:"Assist",v:_a},{e:"⭐",l:"Voto",v:last.rating}/* [23/09 POC — «uniforma grafica»] stesso colore di gol e assist */].map(s=>(
          <Card key={s.l} data-g2655={s.l==="Voto"?"voto-finale":undefined} style={{padding:"14px 8px",textAlign:"center"}}>
            <div style={{fontSize:FS.title}}>{s.e}</div>
            <div style={{fontSize:FS.h,fontWeight:900,color:s.c||TH.text,marginTop:2}}>{s.v}</div>
            <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:0.5,marginTop:2,fontWeight:_W1380}}>{s.l}</div>
          </Card>
        ))}
      </div>}{/* [giro 1641] dopo il terzo provino le tre caselle (gol, assist e voto del SOLO terzo provino) stavano sotto la frase sul totale («Con 1 gol e media 6,6…» sopra «0 gol · 5.7»): il terzo provino resta nella sua riga del riepilogo */}
      {/* scout reaction */}
      <Card style={{padding:"14px",marginBottom:9,borderLeft:"4px solid "+(_fa>=2?TH.success:_fa>=1?TH.warning:TH.danger)/* [giro 915] stessa fascia del titolo */}}>
        <div style={{display:"flex",gap:11,alignItems:"flex-start"}}><div style={{fontSize:FS.title,lineHeight:1}}>🔭</div><div style={{flex:1,fontSize:FS.small,color:TH.muted,lineHeight:1.5}}>{_react}</div></div>
      </Card>
      {/* progress dots */}
      {!_g2653()&&<div data-cpm="provino-passi" style={{display:"flex",justifyContent:"center",alignItems:"center",gap:8,marginBottom:10}}>{[0,1,2].map(i=><React.Fragment key={i}>{i>0&&<div style={{width:22,height:2,background:i<=trialNum?TH.success:TH.cardBorder,borderRadius:RAD.pill}}/>}<div style={{width:26,height:26,borderRadius:"50%",background:i<=trialNum?TH.success:"transparent",border:`2px solid ${i<=trialNum?TH.success:TH.cardBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.caption,fontWeight:800,color:i<=trialNum?(_no115("21")?"#fff":inkSu945(TH.success)):TH.faint}}>{i<=trialNum?"✓":i+1}</div></React.Fragment>)}</div>/* [giro 2653] a che provino siamo lo dice gia' la riga in alto, e il tasto dice qual e' il prossimo */}
      {_rie20&&<div data-cpm="provini-riepilogo"><Card style={{padding:"12px 14px",marginBottom:9}}>
        <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:1.5,textTransform:"uppercase",fontWeight:700,marginBottom:8}}>📋 I tuoi tre provini</div>
        {results.slice(0,3).map((r,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderTop:i?"1px solid "+TH.cardBorder:"none",fontSize:FS.small,color:TH.text}}>
          <span style={{flex:1,fontWeight:700}}>Provino {i+1}{oppList[i]?<span style={{color:TH.muted,fontWeight:500}}> · {oppList[i].n}</span>:null}</span>
          <span style={{color:TH.muted,whiteSpace:"nowrap"}}>⚽ {r.goals||0} · 🎯 {r.assists||0}</span>
          <span style={{fontWeight:900,minWidth:34,textAlign:"right",fontVariantNumeric:"tabular-nums"}}>{r.rating}</span></div>)}
        <div style={{display:"flex",gap:10,paddingTop:8,borderTop:"1px solid "+TH.cardBorder,fontSize:FS.small,fontWeight:800,color:TH.text}}><span style={{flex:1}}>Totale</span><span style={{whiteSpace:"nowrap"}}>⚽ {_totG} · 🎯 {_totA}</span><span style={{minWidth:34,textAlign:"right"}}>{(results.slice(0,3).reduce((a,r)=>a+(+r.rating||0),0)/3).toFixed(1)}</span></div>
      </Card></div>}{/* [giro 115 G184-20] riepilogo dei tre provini: prima la schermata durava 300 ms e il voto decisivo non si vedeva mai */}
      {_g2653()?null:done?<div style={{textAlign:"center",color:TH.txGreen,fontSize:FS.small,fontWeight:700,marginBottom:9}}>✅ Tre provini completati! I club stanno valutando le offerte…</div>:<div style={{textAlign:"center",color:TH.muted,fontSize:FS.small,marginBottom:9}}>{provinoMancano85(2-trialNum)} per convincere i club.</div>}
      </div>
      <div data-cpm="provino-piede1641"/* nei provini lo scorritore tiene solo 14 px in fondo (giro 115 G184-02): il piede si ferma li' */ style={_g1641()?{position:"sticky",bottom:0,zIndex:5,padding:"10px 0 calc(10px + env(safe-area-inset-bottom,0px))",background:`linear-gradient(to top, ${TH.bg} 72%, transparent)`}:undefined}>
            {_rie20?<Btn data-cpm="provini-offerte" onClick={()=>onComplete(results.slice(0,3))} fw style={{padding:"14px",fontSize:FS.bodyLg}}>Vedi le offerte dei club →</Btn>
      :<Btn data-g2655="avanti" onClick={done?()=>{}:()=>{_g55.fatta("avanti");_avanti2653();}} v={done?"success":"primary"} fw style={{padding:"14px",fontSize:FS.bodyLg}}>{done?"⏳ Calcolo delle offerte…":`Vai al Provino ${trialNum+2} →`}</Btn>}
      </div>
    </div>;}
  const _pieno02p=!_no115("02");
  return <div data-cpm="provino-pre" className={_g300()?"cpm-provino300":undefined}/* [giro 300 PO-551] da PC il tasto segue il contenuto (regola in src/19) */ style={_pieno02p?{width:"100%",maxWidth:560,margin:"0 auto",minHeight:"100%",display:"flex",flexDirection:"column"}:{width:"100%",maxWidth:560,margin:"0 auto"}}>{_g427()&&<Altoparlante427/>}{/* [giro 427 PO-690] l'altoparlante fra un provino e l'altro (nella partita c'e' quello della barra) */}
    <div style={_pieno02p?{flex:1,display:"flex",flexDirection:"column",justifyContent:"center"}:undefined}>{/* [giro 115 G184-02] «schermata piena» */}
    {/* header + progress dots */}
    <div style={{textAlign:"center",marginBottom:10}}>
      {_g401()?<Passi401 n={2} lati={_g1642()?48:0}/>:null}{/* [giro 401] il passo del percorso; sotto, il numero del provino. [giro 1642] ai lati lo spazio dell'altoparlante, che copriva il passo 3 */}
      <div style={{fontSize:FS.caption,color:TH.txAmber,letterSpacing:2,fontWeight:800,marginBottom:8}}>{_g401()?`PROVINO ${trialNum+1} DI 3`:`IL PROVINO · PASSO ${trialNum+1} DI 3`}</div>
      <div style={{display:_g2653()?"none":"flex",justifyContent:"center",alignItems:"center",gap:8}}>{[0,1,2].map(i=><React.Fragment key={i}>{i>0&&<div style={{width:22,height:2,background:i<=trialNum?TH.warning:TH.cardBorder,borderRadius:RAD.pill}}/>}<div style={{width:30,height:30,borderRadius:"50%",background:i<trialNum?TH.success:i===trialNum?TH.warning:"transparent",border:`2px solid ${i<trialNum?TH.success:i===trialNum?TH.warning:TH.cardBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.small,fontWeight:800,color:i<=trialNum?(_no115("21")?"#fff":inkSu945(i<trialNum?TH.success:TH.warning)):TH.faint}} data-cpm="provino-passo">{i<trialNum?"✓":i+1}</div></React.Fragment>)}</div>
    </div>
    {/* VS hero */}
    <Card style={{padding:0,overflow:"hidden",marginBottom:9}} shadow>
      <div style={{background:_no115("24")?"linear-gradient(135deg,#7a1f2b 0%,#4a1119 100%)":"linear-gradient(150deg,"+TINTE.tasto+" 0%,"+TINTE.sup+" 46%,"+TINTE.bg+" 120%)",padding:"18px 12px",display:"flex",alignItems:"center",justifyContent:"space-around",position:"relative"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,0.10),transparent 60%)",pointerEvents:"none"}}/>
        <div style={{textAlign:"center",flex:1,minWidth:0,zIndex:1}}><TeamBadge team={_granata} size={44}/><div style={{fontSize:FS.small,fontWeight:800,color:"#fff",marginTop:5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>La tua Selezione</div><div style={{fontSize:FS.caption,color:_no115("24")?"#e8c98f":TINTE.oro}}>La squadra dei provinanti</div></div>
        <div style={{fontSize:FS.title,fontWeight:900,color:"rgba(255,255,255,0.55)",padding:"0 8px",zIndex:1}}>VS</div>
        <div style={{textAlign:"center",flex:1,minWidth:0,zIndex:1}}><TeamBadge team={opp} size={44}/><NomeSquadra182 as="div" team={opp} style={{fontSize:FS.small,fontWeight:800,color:"#fff",marginTop:5}}/><div style={{fontSize:FS.caption,color:_no115("24")?"rgba(255,255,255,0.6)":TINTE.sec}}>Avversario del provino</div></div>
      </div>
    </Card>
    {/* scout guidance */}
    <Card style={{padding:"14px",marginBottom:9,borderLeft:"4px solid "+TH.warning}}>
      <div style={{display:"flex",gap:11,alignItems:"flex-start"}}>
        <div style={{fontSize:FS.h,lineHeight:1}}>🔭</div>
        <div style={{flex:1}}><div style={{fontWeight:800,color:TH.text,fontSize:FS.body}}>{_scoutGuide.t}</div><div style={{color:TH.muted,fontSize:FS.small,marginTop:4,lineHeight:1.5}}>{_scoutGuide.d}</div></div>
      </div>
    </Card>
    {/* onboarding — come si gioca (full sul 1° provino, poi si nasconde) */}
    {trialNum===0&&!_g2653()/* [giro 2653] le tre istruzioni («tocca il bottone dell'azione»…) si vedono da sole alla prima giocata */&&<Card style={{padding:"14px",marginBottom:9}}>
      <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:1.5,textTransform:"uppercase",marginBottom:11,fontWeight:700}}>💡 Come si gioca — i primi passi</div>
      {_howTips.map((t,i)=><div key={i} style={{display:"flex",gap:11,marginBottom:i<_howTips.length-1?11:0,alignItems:"flex-start"}}><div style={{fontSize:FS.title,width:24,textAlign:"center"}}>{t.i}</div><div style={{flex:1}}><div style={{fontWeight:700,fontSize:FS.small,color:TH.text}}>{t.t}</div><div style={{fontSize:FS.caption,color:TH.muted,marginTop:1,lineHeight:1.45}}>{t.d}</div></div></div>)}
    </Card>}
    {trialNum>0&&<div style={{textAlign:"center",fontSize:FS.small,color:TH.muted,marginBottom:9}}>Finora ai provini: <strong style={{color:TH.text}}>{_totG} gol</strong> · <strong style={{color:TH.text}}>{_totA} assist</strong></div>}
    </div>
    <div data-cpm="provino-piede1642" style={_g1642()?{position:"sticky",bottom:0,zIndex:5,padding:"10px 0 calc(10px + env(safe-area-inset-bottom,0px))",background:`linear-gradient(to top, ${TH.bg} 72%, transparent)`}:undefined}>{/* [giro 1642] come il piede del giro 1641 */}
    <Btn onClick={()=>setPhase("match")} fw style={{padding:"15px",fontSize:FS.bodyLg}}>⚡ Inizia il provino{/* [23/09 POC — richiesta PO «togli scritta enter»] il tasto Enter funziona ancora, la scritta no */}</Btn>
    {(!_CPM_TEST||(typeof window!=="undefined"&&window.__CPM_PREP246))&&<AvvisoSalienti290 style={{marginTop:8}}/>}{/* [giro 290] il provino passa dalla pre-partita (giro 246) */}
    </div>
  </div>;
}

/* ========================================
   AI SETTINGS CARD
======================================== */
function AISettingsCard({player}){
  if(typeof window!=="undefined"&&window.__CPM_STORE_BUILD)return null;/* [giro 120 PO-322] build store e app TWA: nessun campo chiave API (la funzione AI e' spenta in callClaudeAPI) */
  const[key,setKey]=useState(()=>safeLS.get("cpm-api-key")||"");
  const[mock,setMock]=useState(()=>safeLS.get("cpm-ai-mock")==="true");
  const[saved,setSaved]=useState(false);
  const saveKey=()=>{
    safeLS.set("cpm-api-key",key.trim());
    setSaved(true);setTimeout(()=>setSaved(false),2000);
    console.log("[CPM-AI] API key saved");
  };
  const toggleMock=()=>{
    const next=toggleAIMock();
    setMock(next);
  };
  return(
    <Card style={{padding:"14px"}}>
      <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:8,fontWeight:_W1380}}>🤖 Impostazioni AI</div>
      <div style={{marginBottom:8}}>
        <div style={{fontSize:FS.caption,color:TH.text,marginBottom:4}}>Anthropic API Key</div>
        <div style={{display:"flex",gap:6}}>
          <input type="password" value={key} onChange={e=>setKey(e.target.value)} placeholder="sk-ant-api03-…" style={{flex:1,background:TH.surface2,border:"1px solid "+TH.cardBorder,borderRadius:RAD.sm,color:TH.text,padding:"7px 10px",fontFamily:"inherit",fontSize:FS.caption}}/>
          <button onClick={saveKey} style={{padding:"7px 12px",borderRadius:RAD.sm,border:"none",background:saved?TH.success:TH.primary,color:"#fff",fontWeight:700,cursor:"pointer",fontSize:FS.caption,fontFamily:"inherit"}}>{saved?"✅":"Salva"}</button>
        </div>
        <div style={{fontSize:FS.caption,color:TH.faint,marginTop:4}}>La chiave è salvata solo in localStorage del tuo browser.</div>
      </div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0",borderTop:"1px solid "+TH.cardBorder}}>
        <div>
          <div style={{fontSize:FS.caption,color:TH.text,fontWeight:600}}>Mock Mode</div>
          <div style={{fontSize:FS.caption,color:TH.faint}}>Risposte simulate (test senza API)</div>
        </div>
        <button onClick={toggleMock} style={{padding:"5px 14px",borderRadius:RAD.xl,border:"none",background:mock?"#dcfce7":TH.cardBorder,color:mock?TH.txGreen:TH.muted,fontWeight:700,cursor:"pointer",fontSize:FS.caption,fontFamily:"inherit"}}>{mock?"ON":"OFF"}</button>
      </div>
      {player&&player.aiData?.lastOpponentTactic&&(
        <div style={{marginTop:8,padding:"8px 10px",background:TH.surface2,borderRadius:RAD.sm,border:"1px solid "+TH.cardBorder}}>
          <div style={{fontSize:FS.caption,color:TH.brandText,fontWeight:700,marginBottom:2}}>ULTIMA TATTICA AVVERSARIA</div>
          <div style={{fontSize:FS.caption,color:TH.text}}>{player.aiData.lastOpponentTactic.formation} · Pressing {player.aiData.lastOpponentTactic.pressure}%</div>
          <div style={{fontSize:FS.caption,color:TH.muted}}>{player.aiData.lastOpponentTactic.reasoning}</div>
        </div>
      )}
    </Card>
  );
}

/* ========================================
   NATIONAL CALLUP SCREEN  (Sprint 7)
======================================== */
const NAT_DATA={
  "Italia":    {flag:"🇮🇹",col:"#003399",col2:"#fff",opp:"Brasile"},
  "Spagna":    {flag:"🇪🇸",col:"#AA151B",col2:"#F1BF00",opp:"Germania"},
  "Francia":   {flag:"🇫🇷",col:"#002395",col2:"#fff",opp:"Portogallo"},
  "Germania":  {flag:"🇩🇪",col:"#1a1a1a",col2:"#FFCE00",opp:"Francia"},
  "Inghilterra":{flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",col:"#003c8f",col2:"#fff",opp:"Argentina"},
  "Portogallo":{flag:"🇵🇹",col:"#006600",col2:"#EE1111",opp:"Spagna"},
  "Brasile":   {flag:"🇧🇷",col:"#009C3B",col2:"#FFDF00",opp:"Argentina"},
  "Argentina": {flag:"🇦🇷",col:"#74ACDF",col2:"#fff",opp:"Brasile"},
  "Olanda":    {flag:"🇳🇱",col:"#FF4F00",col2:"#fff",opp:"Germania"},
  "Belgio":    {flag:"🇧🇪",col:"#1a1a1a",col2:"#FDDA24",opp:"Francia"},
  /* [giro 713 · PO-943] le 22 nazionali del Mondiale a 32: SOLO avversarie (la lista di creazione e' NATIONS di src/05, invariata) */
  "Uruguay":{flag:"🇺🇾",col:"#5CBFEB",col2:"#fff",opp:"Croazia"},
  "Croazia":{flag:"🇭🇷",col:"#E4002B",col2:"#fff",opp:"Messico"},
  "Messico":{flag:"🇲🇽",col:"#006847",col2:"#fff",opp:"Colombia"},
  "Colombia":{flag:"🇨🇴",col:"#FCD116",col2:"#003893",opp:"Svizzera"},
  "Svizzera":{flag:"🇨🇭",col:"#D52B1E",col2:"#fff",opp:"Danimarca"},
  "Danimarca":{flag:"🇩🇰",col:"#C60C30",col2:"#fff",opp:"Marocco"},
  "Marocco":{flag:"🇲🇦",col:"#C1272D",col2:"#006233",opp:"Senegal"},
  "Senegal":{flag:"🇸🇳",col:"#00853F",col2:"#FDEF42",opp:"Giappone"},
  "Giappone":{flag:"🇯🇵",col:"#000080",col2:"#fff",opp:"Stati Uniti"},
  "Stati Uniti":{flag:"🇺🇸",col:"#0A3161",col2:"#fff",opp:"Serbia"},
  "Serbia":{flag:"🇷🇸",col:"#C6363C",col2:"#fff",opp:"Polonia"},
  "Polonia":{flag:"🇵🇱",col:"#fff",col2:"#DC143C",opp:"Svezia"},
  "Svezia":{flag:"🇸🇪",col:"#FECC02",col2:"#006AA7",opp:"Turchia"},
  "Turchia":{flag:"🇹🇷",col:"#E30A17",col2:"#fff",opp:"Corea del Sud"},
  "Corea del Sud":{flag:"🇰🇷",col:"#CD2E3A",col2:"#fff",opp:"Nigeria"},
  "Nigeria":{flag:"🇳🇬",col:"#008751",col2:"#fff",opp:"Cile"},
  "Cile":{flag:"🇨🇱",col:"#D52B1E",col2:"#0039A6",opp:"Australia"},
  "Australia":{flag:"🇦🇺",col:"#FFCD00",col2:"#00843D",opp:"Camerun"},
  "Camerun":{flag:"🇨🇲",col:"#007A5E",col2:"#FCD116",opp:"Egitto"},
  "Egitto":{flag:"🇪🇬",col:"#C8102E",col2:"#fff",opp:"Ghana"},
  "Ghana":{flag:"🇬🇭",col:"#fff",col2:"#000",opp:"Canada"},
  "Canada":{flag:"🇨🇦",col:"#D80621",col2:"#fff",opp:"Uruguay"},
  /* [giro 4140] le altre cinque sudamericane: avversarie della Coppa del Sudamerica e della Coppa delle Nazioni di Brasile e Argentina */
  "Ecuador":{flag:"🇪🇨",col:"#FFDD00",col2:"#034EA2",opp:"Paraguay"},
  "Paraguay":{flag:"🇵🇾",col:"#D52B1E",col2:"#fff",opp:"Perù"},
  "Perù":{flag:"🇵🇪",col:"#fff",col2:"#D91023",opp:"Venezuela"},
  "Venezuela":{flag:"🇻🇪",col:"#7B1E3A",col2:"#FCD116",opp:"Bolivia"},
  "Bolivia":{flag:"🇧🇴",col:"#007A33",col2:"#F9E300",opp:"Ecuador"},
};
const NAT_CLUB_DATA={
  "Italia":{id:"it-nt",a:"ITA",p:82,c:"#003399",c2:"#fff",nat:"🇮🇹"},
  "Spagna":{id:"es-nt",a:"ESP",p:90,c:"#AA151B",c2:"#F1BF00",nat:"🇪🇸"},
  "Francia":{id:"fr-nt",a:"FRA",p:85,c:"#002395",c2:"#fff",nat:"🇫🇷"},
  "Germania":{id:"de-nt",a:"GER",p:87,c:"#1a1a1a",c2:"#FFCE00",nat:"🇩🇪"},
  "Inghilterra":{id:"en-nt",a:"ENG",p:88,c:"#003c8f",c2:"#fff",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  "Portogallo":{id:"pt-nt",a:"POR",p:80,c:"#006600",c2:"#EE1111",nat:"🇵🇹"},
  "Brasile":{id:"br-nt",a:"BRA",p:91,c:"#009C3B",c2:"#FFDF00",nat:"🇧🇷"},
  "Argentina":{id:"ar-nt",a:"ARG",p:89,c:"#74ACDF",c2:"#fff",nat:"🇦🇷"},
  "Olanda":{id:"nl-nt",a:"NED",p:78,c:"#FF4F00",c2:"#fff",nat:"🇳🇱"},
  "Belgio":{id:"be-nt",a:"BEL",p:79,c:"#1a1a1a",c2:"#FDDA24",nat:"🇧🇪"},
  /* [giro 713 · PO-943] avversarie del Mondiale a 32 (solo avversarie: prestigio 71-82, sotto le 10 storiche tranne l'Uruguay) */
  "Uruguay":{id:"uru-nt",a:"URU",p:82,c:"#5CBFEB",c2:"#fff",nat:"🇺🇾"},
  "Croazia":{id:"cro-nt",a:"CRO",p:81,c:"#E4002B",c2:"#fff",nat:"🇭🇷"},
  "Messico":{id:"mex-nt",a:"MEX",p:78,c:"#006847",c2:"#fff",nat:"🇲🇽"},
  "Colombia":{id:"col-nt",a:"COL",p:78,c:"#FCD116",c2:"#003893",nat:"🇨🇴"},
  "Svizzera":{id:"sui-nt",a:"SUI",p:78,c:"#D52B1E",c2:"#fff",nat:"🇨🇭"},
  "Danimarca":{id:"den-nt",a:"DEN",p:79,c:"#C60C30",c2:"#fff",nat:"🇩🇰"},
  "Marocco":{id:"mar-nt",a:"MAR",p:79,c:"#C1272D",c2:"#006233",nat:"🇲🇦"},
  "Senegal":{id:"sen-nt",a:"SEN",p:77,c:"#00853F",c2:"#FDEF42",nat:"🇸🇳"},
  "Giappone":{id:"jpn-nt",a:"JPN",p:77,c:"#000080",c2:"#fff",nat:"🇯🇵"},
  "Stati Uniti":{id:"usa-nt",a:"USA",p:76,c:"#0A3161",c2:"#fff",nat:"🇺🇸"},
  "Serbia":{id:"srb-nt",a:"SRB",p:76,c:"#C6363C",c2:"#fff",nat:"🇷🇸"},
  "Polonia":{id:"pol-nt",a:"POL",p:75,c:"#fff",c2:"#DC143C",nat:"🇵🇱"},
  "Svezia":{id:"swe-nt",a:"SWE",p:75,c:"#FECC02",c2:"#006AA7",nat:"🇸🇪"},
  "Turchia":{id:"tur-nt",a:"TUR",p:75,c:"#E30A17",c2:"#fff",nat:"🇹🇷"},
  "Corea del Sud":{id:"kor-nt",a:"KOR",p:74,c:"#CD2E3A",c2:"#fff",nat:"🇰🇷"},
  "Nigeria":{id:"nga-nt",a:"NGA",p:74,c:"#008751",c2:"#fff",nat:"🇳🇬"},
  "Cile":{id:"chi-nt",a:"CHI",p:73,c:"#D52B1E",c2:"#0039A6",nat:"🇨🇱"},
  "Australia":{id:"aus-nt",a:"AUS",p:72,c:"#FFCD00",c2:"#00843D",nat:"🇦🇺"},
  "Camerun":{id:"cmr-nt",a:"CMR",p:72,c:"#007A5E",c2:"#FCD116",nat:"🇨🇲"},
  "Egitto":{id:"egy-nt",a:"EGY",p:72,c:"#C8102E",c2:"#fff",nat:"🇪🇬"},
  "Ghana":{id:"gha-nt",a:"GHA",p:71,c:"#fff",c2:"#000",nat:"🇬🇭"},
  "Canada":{id:"can-nt",a:"CAN",p:71,c:"#D80621",c2:"#fff",nat:"🇨🇦"},
  "Ecuador":{id:"ecu-nt",a:"ECU",p:77,c:"#FFDD00",c2:"#034EA2",nat:"🇪🇨"},
  "Paraguay":{id:"par-nt",a:"PAR",p:75,c:"#D52B1E",c2:"#fff",nat:"🇵🇾"},
  "Perù":{id:"per-nt",a:"PER",p:73,c:"#fff",c2:"#D91023",nat:"🇵🇪"},
  "Venezuela":{id:"ven-nt",a:"VEN",p:72,c:"#7B1E3A",c2:"#FCD116",nat:"🇻🇪"},
  "Bolivia":{id:"bol-nt",a:"BOL",p:70,c:"#007A33",c2:"#F9E300",nat:"🇧🇴"},
};
/* [giro 4140 · PO-4367, Antonio 01/01/2027 «Se fai scegliere quella nazione deve avere anche un campionato continentale alla stregua dell'europeo» e «la coppa
   delle nazioni sud americana anche»] COPPA DEL SUDAMERICA. Brasile e Argentina sono le due nazioni non europee che si possono scegliere: nelle stagioni
   dell'Europeo (%4===2) giocavano la Coppa delle Nazioni contro le europee e nelle dispari niente. Ora hanno il calendario delle europee: dispari Coppa delle
   Nazioni fra sudamericane, %4===2 Coppa del Sudamerica, %4===0 Mondiale. Il torneo e' lo stesso oggetto euroMondiale con type = SUD4140: 12 nazioni (10
   sudamericane + 2 invitate), niente qualificazioni, girone da quattro, poi QUARTI, semifinale, finale. Chi riconosce un torneo grande chiede a emGrande4140.
   Rosso __CPM_NO_G4140 = com'era. Guardiano sudamerica-4140. */
const SUD4140="Coppa del Sudamerica";
const SA4140=["Brasile","Argentina","Uruguay","Colombia","Ecuador","Paraguay","Cile","Perù","Venezuela","Bolivia"];
const POOL4140=[...SA4140,"Messico","Stati Uniti"];
function _g4140(){return !(typeof window!=='undefined'&&window.__CPM_NO_G4140);}
function sud4140(nation){return _g4140()&&SA4140.includes(nation);}
function emGrande4140(t){return t==="Europeo"||t==="Mondiale"||t===SUD4140;}
/* il primo turno dopo il girone: con dodici squadre si passa ai quarti */
function primoKo4140(t){return t===SUD4140?"quarti":"r16";}
/* [PO-440 · questionario 21/12 «Sì, falla»] IL MONDIALE (E L'EUROPEO) COME CAMMINO. Prima le qualificazioni vivevano solo nella
   stagione del torneo: 2-4 gare contro avversari sorteggiati, «qualificato» se si arrivava a meta' dei punti, nessuna classifica.
   Ora un girone vero di cinque nazionali della stessa zona (Europa, Sudamerica, Africa, Asia, Nord America; per l'Europeo solo
   europee), una nazionale per fascia di prestigio, otto giornate nelle soste della Nazionale (W.9/19/28/35, decisione PO-961):
   andata nella stagione PRIMA del torneo, ritorno nella stagione del torneo. Passano le prime due. Ogni giornata si gioca anche
   senza di te: la Nazionale va avanti, e se il CT ti chiama la gara della sosta E' la qualificazione (non piu' un'amichevole).
   Le altre partite del girone si simulano col prestigio di NAT_CLUB_DATA, con un seme fisso per giornata. L'esito e' un momento
   (card con la classifica finale). Rosso __CPM_NO_G440 = qualificazioni di prima. */
const _no440=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G440;
const ZONE440={
  EU:["Italia","Spagna","Francia","Germania","Inghilterra","Portogallo","Olanda","Belgio","Croazia","Svizzera","Danimarca","Serbia","Polonia","Svezia","Turchia"],
  SA:["Brasile","Argentina","Uruguay","Colombia","Cile"],
  AF:["Marocco","Senegal","Nigeria","Camerun","Egitto","Ghana"],
  AS:["Giappone","Corea del Sud","Australia"],
  NA:["Messico","Stati Uniti","Canada"]};
const SOSTE440=[9,19,28,35];
const zona440=(n)=>{for(const k in ZONE440)if(ZONE440[k].includes(n))return k;return"EU";};
const forza440=(n)=>(NAT_CLUB_DATA[n]&&NAT_CLUB_DATA[n].p)||72;
/* La stagione «season» porta a quale torneo? leg 1 = andata (il torneo e' la stagione dopo), leg 2 = ritorno. */
function torneo440(season,nation){try{
  const s=season||1;const t1=natTorneo706(s+1,nation);if(t1==="Mondiale"||t1==="Europeo")return{tipo:t1,sT:s+1,leg:1};
  const t0=natTorneo706(s,nation);if(t0==="Mondiale"||t0==="Europeo")return{tipo:t0,sT:s,leg:2};
}catch(_e){}return null;}
const _rng440=(seed)=>{let h=(hashStr(seed)>>>0)||1;return()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};};
const _pois440=(r,l)=>{const L=Math.exp(-l);let k=0,q=1;do{k++;q*=r();}while(q>L&&k<9);return k-1;};
const _gol440=(r,a,b)=>{const d=(forza440(a)-forza440(b))*0.07;return[_pois440(r,Math.max(0.35,1.3+d)),_pois440(r,Math.max(0.35,1.3-d))];};
function creaCammino440(nation,tipo,sT){
  const n=nation||"Italia";const z=tipo==="Europeo"?"EU":zona440(n);
  let pool=ZONE440[z].filter(x=>x!==n);
  if(pool.length<4)pool=[...pool,...ZONE440.NA,...ZONE440.AS].filter((x,i,a)=>x!==n&&a.indexOf(x)===i);
  pool.sort((a,b)=>(forza440(b)-forza440(a))||a.localeCompare(b));
  const r=_rng440(n+"|440|"+tipo+"|"+sT);const opp=[];
  for(let f=0;f<4;f++){const a=Math.floor(f*pool.length/4),b=Math.max(a+1,Math.floor((f+1)*pool.length/4));
    const sl=pool.slice(a,b).filter(x=>!opp.includes(x));if(sl.length)opp.push(sl[Math.floor(r()*sl.length)]);}
  const ord=[...opp];for(let i=ord.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]];}
  const turni=[];
  if(_no1254()){
  for(let k=0;k<8;k++){const avv=ord[k%4];const altri=opp.filter(x=>x!==avv);const riposa=altri[k%altri.length];const coppia=altri.filter(x=>x!==riposa);
    turni.push({r:k+1,s:k<4?sT-1:sT,w:SOSTE440[k%4],avv,altra:coppia.length===2?coppia:null,ris:null,altraRis:null});}
  return{tipo,sT,nation:n,squadre:[n,...opp],turni,fatto:false,esito:null,visto:false};}
  /* [giro 1254] GIRONE ALL'ITALIANA VERO. Prima ogni giornata aveva la tua gara piu' UNA sola delle altre, scelta in modo che alcune
     nazionali giocassero il doppio di altre (a fine andata 4-3-3-3-2 partite, a fine girone 8-7-6-...): la classifica non tornava.
     Ora ogni andata (e ogni ritorno) e' un calendario a cinque squadre di cinque turni: nei primi quattro giochi tu contro
     ord[k], riposa ord[k+1], giocano le altre due; il quinto turno (tu riposi: ord0-ord2 e ord1-ord3) si gioca nella stessa
     sosta del quarto, come la doppia giornata delle soste vere. Ogni coppia s'incontra una volta per giro, dopo ogni sosta le
     partite giocate differiscono al massimo di una e a fine andata e a fine girone sono uguali per tutti. */
  for(let k=0;k<8;k++){const j=k%4,avv=ord[j],riposa=ord[(j+1)%4];const coppia=ord.filter(x=>x!==avv&&x!==riposa);
    const altre=[coppia,...(j===3?[[ord[0],ord[2]],[ord[1],ord[3]]]:[])];
    turni.push({r:k+1,s:k<4?sT-1:sT,w:SOSTE440[j],avv,altra:coppia,altre,ris:null,altraRis:null,altreRis:null});}
  return{v:1254,tipo,sT,nation:n,squadre:[n,...opp],turni,fatto:false,esito:null,visto:false};
}
const _no1254=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1254;
/* [giro 1351 · PO-1578] LA QUALIFICAZIONE NON E' UN'AMICHEVOLE. Misurato in carriera vera: la gara della sosta col CT (voce di calendario
   con q440) giocata con «Simula» o «Avanza» lasciava nelle Notizie «🏳️ Amichevole (sim): 1-0 vs Svizzera» accanto a «Qualificazioni
   Europeo, giornata 1: Italia 1-0 Svizzera», e nello storico della Nazionale la stessa gara come «Amichevole»; giocata dal vivo, la
   lobby del CT diceva «Amichevole internazionale» e l'avviso «· Amichevole», e lo storico scriveva «(andata)» anche al ritorno.
   Ora si usa il nome che la voce di calendario porta gia' (md.competition) e, nello storico, andata per le giornate 1-4 e ritorno per
   le 5-8 (le prime quattro si giocano nella stagione prima). Rosso window.__CPM_NO_G1351 = le parole di prima. */
const _no1351=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1351;
/* [giro 1867 · PO-2094] LA FINALE PERSA NON E' UN'ELIMINAZIONE. Misurato in carriera vera (Olanda, FC Brabantia): la finale di KCC
   persa 1-3 lasciava «KCC (sim): 1–3 vs FC Lisboa — ❌ ELIMINATO»; lo stesso per la finale di Coppa (avviso e Notizie) e per la finale
   di Europeo/Mondiale («eliminato · Finale»). Il diario diceva gia' «finale persa». Rosso window.__CPM_NO_G1867 = le parole di prima. */
const _no1867=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1867;
function perso1867(fin,vecchio,nuovo){return fin&&!_no1867()?(nuovo||"🥈 FINALE PERSA"):vecchio;}
/* [giro 1353 · PO-1580] carriera lunga contro i fatti: chi resta svincolato TUTTA la stagione (contratto scaduto, «non puoi
   giocare con il club», giri 94/198/913) riceveva lo stesso nel palmares lo scudetto e la Coppa vinti dal club che lo aveva lasciato
   (misurato: tre stagioni svincolato a 0 presenze, 2 campionati e 2 coppe in bacheca) e l'albo segnava quel titolo come suo.
   svincAnno1353 = la stagione s ha gare registrate e sono TUTTE da svincolato. Rosso: window.__CPM_NO_G1353. */
const _no1353=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1353;
const _no1601s=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1601;/* [giro 1601] rosso del salto da pro (src/18) */
function svincAnno1353(p,s){if(_no1353()||!p||(p.proStatus||"u18")!=="pro")return false;const sn=s==null?(p.season||1):s;
  const m=(p.matchHistory||[]).filter(x=>x&&(x.season||1)===sn&&!x.national);return m.length>0&&m.every(x=>!!x.svincolato);}
/* i trofei di club della stagione s tolti (restano quelli della Nazionale) */
function trofeiSvinc1353(p,tr,s){if(!svincAnno1353(p,s))return tr;const sn=s==null?(p.season||1):s;
  return (tr||[]).filter(t=>!(t&&(t.season||0)===sn&&!t.isNational&&t.type!=="int"));}
function compNaz1351(md,vecchio){if(_no1351()||!md||!md.q440)return vecchio;return md.competition||vecchio;}
function storiaNaz1351(p,md,vecchio){if(_no1351()||!md||!md.q440)return vecchio;const c=p&&p.cammino440;
  const t=(c&&c.sT===md.s440&&c.tipo)||(String(md.competition||"").match(/Qualificazioni (\S+)/)||[])[1]||"Europeo";
  return "Qualif. "+t+" ("+(md.q440<=4?"andata":"ritorno")+")";}
/* [giro 1254] un salvataggio col girone vecchio si rifa' da solo: stesse avversarie, stesso ordine, i tuoi risultati restano (quelli
   giocati col CT e quelli simulati, che hanno lo stesso seme); le altre partite si rigiocano sul calendario nuovo. Se il girone era
   gia' chiuso, l'esito (qualificata o fuori) non cambia: le altre partite si rigiocano con un seme diverso finche' lo confermano. */
function aggiorna440(c){try{
  if(_no1254()||!c||c.v===1254||!Array.isArray(c.turni)||!c.nation)return c;
  const nuovo=creaCammino440(c.nation,c.tipo,c.sT);
  if(nuovo.squadre.join("|")!==(c.squadre||[]).join("|"))return c;
  const rifai=(sale)=>{let x=sale?{...nuovo,sale}:nuovo;
    for(const t of c.turni){if(!t||!t.ris)continue;const u=x.turni.find(q=>q.r===t.r);if(!u||u.avv!==t.avv)continue;
      x=t.tu?registra440(x,t.r,t.ris[0],t.ris[1],true):registra440(x,t.r,null,null);
      x={...x,turni:x.turni.map(q=>q.r===t.r?{...q,ris:[t.ris[0],t.ris[1]],sim:!!t.sim,tu:!!t.tu}:q)};}
    return x;};
  if(!c.fatto)return rifai(0);
  for(let sa=0;sa<400;sa++){const x=chiudi440(rifai(sa));if(x.esito&&c.esito&&x.esito.q===c.esito.q)return{...x,visto:!!c.visto};}
  return c;
}catch(_e){return c;}}
/* gf/gs: gol della tua nazionale / dell'avversaria. Senza gol (null) la gara si simula. Idempotente per giornata. */
function registra440(c,r,gf,gs,tu){
  if(!c||!c.turni)return c;const t=c.turni.find(x=>x.r===r);if(!t||t.ris)return c;
  const rr=_rng440(c.nation+"|440g|"+c.tipo+"|"+c.sT+"|"+r);
  const sim=gf==null||gs==null;const g=sim?_gol440(rr,c.nation,t.avv):[gf|0,gs|0];
  if(!sim){rr();rr();}
  if(Array.isArray(t.altre)){/* [giro 1254] tutte le partite del turno (una, o tre nella doppia giornata); il seme di «sale» solo per le altre */
    const ra=c.sale?_rng440(c.nation+"|440g|"+c.tipo+"|"+c.sT+"|"+r+"|s"+c.sale):rr;
    const ars=t.altre.map(pp=>_gol440(ra,pp[0],pp[1]));
    return{...c,turni:c.turni.map(x=>x.r===r?{...x,ris:[g[0],g[1]],sim:sim&&!tu,tu:!!tu,altraRis:ars[0]||null,altreRis:ars}:x)};}
  const ar=t.altra?_gol440(rr,t.altra[0],t.altra[1]):null;
  return{...c,turni:c.turni.map(x=>x.r===r?{...x,ris:[g[0],g[1]],sim:sim&&!tu,tu:!!tu,altraRis:ar}:x)};
}
function classifica440(c){
  const m={};(c&&c.squadre||[]).forEach(n=>{m[n]={n,g:0,v:0,p:0,s:0,gf:0,gs:0,pt:0};});
  const add=(a,b,ga,gb)=>{const A=m[a],B=m[b];if(!A||!B)return;A.g++;B.g++;A.gf+=ga;A.gs+=gb;B.gf+=gb;B.gs+=ga;
    if(ga>gb){A.v++;B.s++;A.pt+=3;}else if(ga<gb){B.v++;A.s++;B.pt+=3;}else{A.p++;B.p++;A.pt++;B.pt++;}};
  (c&&c.turni||[]).forEach(t=>{if(t.ris)add(c.nation,t.avv,t.ris[0],t.ris[1]);
    if(Array.isArray(t.altre)){(t.altreRis||[]).forEach((rr,i)=>{const pp=t.altre[i];if(rr&&pp)add(pp[0],pp[1],rr[0],rr[1]);});}/* [giro 1254] */
    else if(t.altraRis&&t.altra)add(t.altra[0],t.altra[1],t.altraRis[0],t.altraRis[1]);});
  return Object.values(m).sort((a,b)=>(b.pt-a.pt)||((b.gf-b.gs)-(a.gf-a.gs))||(b.gf-a.gf)||(forza440(b.n)-forza440(a.n)));
}
function chiudi440(c){
  if(!c||c.fatto||!(c.turni||[]).every(t=>t.ris))return c;
  const cl=classifica440(c);const pos=cl.findIndex(x=>x.n===c.nation)+1;
  return{...c,fatto:true,esito:{pos,q:pos>=1&&pos<=2,pt:(cl[pos-1]||{}).pt|0}};
}
/* simula tutte le giornate ancora aperte (rete di sicurezza di fine qualificazioni) */
function riempi440(c){let x=c;(c&&c.turni||[]).forEach(t=>{if(!t.ris)x=registra440(x,t.r,null,null);});return chiudi440(x);}
/* il cammino che porta al torneo «em» (stessa stagione e stesso tipo) */
function camminoDi440(p,em){const c=p&&p.cammino440;if(_no440()||!c||!em)return null;return(c.sT===(em.season||p.season)&&c.tipo===em.type)?c:null;}
function turnoSosta440(p,season,w){const c=p&&p.cammino440;if(_no440()||!c||c.fatto)return null;return(c.turni||[]).find(t=>t.s===season&&t.w===w&&!t.ris)||null;}
function CardCammino440({player,onChiudi,sempre}){
  player=vela4026(player);const c=player&&player.cammino440;if(_no440()||!c)return null;
  const s=player.season||1,w=player.week||1;
  if(c.fatto&&(c.visto||s!==c.sT)&&!sempre)return null;
  /* [giro 1666] la card dell'esito delle qualificazioni («siamo all'Europeo! La fase finale si gioca in estate») esce in Home solo
     finche' non si e' giocata la prima partita della fase finale. MISURATO (carriera vera, Italia, misura-racconti-1480): alla settimana 39 della
     stagione del torneo, coi gironi gia' giocati e l'Italia gia' fuori, la Home diceva ancora «la fase finale si gioca in estate».
     Nel pannello Nazione (sempre) resta. Rosso __CPM_NO_G1666. */
  {const em=player.euroMondiale;/* [giro 1865 · PO-2092] ...ma solo se la Nazionale si e' qualificata: la frase «la fase finale si gioca in estate» c'e' solo li'.
     MISURATO (carriera vera, Italia, misura-racconti-1480): qualificazione al Mondiale persa all'ultima giornata (14 punti, terza),
     euroMondiale chiuso subito (done) e la card nascosta da questa regola: in Home nessuna riga diceva che l'Italia era fuori. Ora la
     card con «il Mondiale si guarda da casa» resta, nella finestra della sosta. Rosso window.__CPM_NO_G1865. */
  if(!sempre&&c.fatto&&(c.esito&&c.esito.q||(typeof window!=="undefined"&&window.__CPM_NO_G1865))&&!(typeof window!=="undefined"&&window.__CPM_NO_G1666)&&em&&em.type===c.tipo&&(em.season||s)===c.sT&&((em.groupMatchIdx|0)>0||em.done||em.koPhase))return null;}
  /* [giro 1254] in Home solo se il girone ti riguarda: sei nel giro della Nazionale (almeno una presenza, o il CT ti ha chiamato
     per una giornata di questo girone) e non l'hai lasciata. Prima usciva a chiunque fosse pro, anche senza mai una convocazione. */
  if(!sempre&&!_no1254()&&!(!player.addioNaz441&&((player.nationalCaps||0)>0||(player.calendar||[]).some(m=>m&&m.q440&&m.s440===c.sT))))return null;
  /* in Home la card esce intorno alle soste (la settimana prima e le due dopo) e all'esito; nel pannello Nazione sempre */
  if(!sempre&&!c.fatto&&!(c.turni||[]).some(t=>t.s===s&&w>=t.w-1&&w<=t.w+2))return null;
  const cl=classifica440(c);const gi=(c.turni||[]).filter(t=>t.ris).length;
  const prox=(c.turni||[]).find(t=>!t.ris);
  const flag=(n)=>(NAT_CLUB_DATA[n]&&NAT_CLUB_DATA[n].nat)||"🏳";
  const fatto=c.fatto&&c.esito;const q=fatto&&c.esito.q;
  const col=fatto?(q?TH.txGreen:TH.danger):TH.txBlue;
  return <Card data-cpm="cammino-440" data-esito440={fatto?(q?"qualificata":"fuori"):"in corso"} style={{marginBottom:12,border:"1px solid "+(fatto?(q?TH.bdGreen:TH.danger):TH.bdBlue)}}>
    <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:col,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>🌍 Verso {c.tipo==="Mondiale"?"il Mondiale":"l'Europeo"} · girone di qualificazione</div>
    {fatto?<div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginBottom:6,lineHeight:1.35}}>{(()=>{/* [giro 1872 · PO-2099] a torneo giocato (o stagione dopo) la card del pannello Nazione diceva ancora «la fase finale si gioca
       in estate» / «si guarda da casa»: MISURATO in carriera vera (Argentina campione del mondo nella S.4, alla S.5 la frase era al futuro).
       Ora il tempo segue i fatti. Rosso window.__CPM_NO_G1872. */
      const em=player.euroMondiale;const _no=typeof window!=="undefined"&&!!window.__CPM_NO_G1872;
      const stesso=em&&em.type===c.tipo&&(em.season||s)===c.sT;
      const fase=_no?"prima":(s>c.sT||(stesso&&em.done))?"dopo":(stesso&&((em.groupMatchIdx|0)>0||em.koPhase))?"durante":"prima";
      const T=c.tipo==="Mondiale"?"Mondiale":"Europeo",art=c.tipo==="Mondiale"?"il Mondiale":"l'Europeo";
      if(q)return `${c.nation} ${c.esito.pos===1?"prima":"seconda"} nel girone con ${c.esito.pt} punti: `+(fase==="dopo"?`qualificata al ${T} della stagione ${c.sT}.`:fase==="durante"?`siamo ${c.tipo==="Mondiale"?"al Mondiale":"all'Europeo"}, la fase finale è in corso.`:`${c.tipo==="Mondiale"?"siamo al Mondiale":"siamo all'Europeo"}! La fase finale si gioca in estate, dopo il campionato.`);
      return `${c.nation} ${c.esito.pos}ª nel girone con ${c.esito.pt} punti: `+(s<=c.sT?`${art} si guarda da casa.`/* fuori: il torneo si chiude subito (done), ma la fase finale e' ancora quella dell'estate */:`niente ${T} della stagione ${c.sT}.`)+` Passavano le prime due.`;})()}</div>
      :<div style={{fontSize:FS.small,color:TH.text,marginBottom:6,lineHeight:1.4}}>{gi}ª giornata giocata su 8 · passano le prime due.{prox?` Prossima: ${flag(prox.avv)} ${prox.avv}, sosta della settimana ${prox.w}${prox.s!==s?" della stagione del torneo":""}.`:""}</div>}
    <div style={{display:"grid",gridTemplateColumns:"18px 1fr 26px 26px 34px 30px",gap:"2px 6px",fontSize:FS.caption,color:TH.muted,alignItems:"center"}}>
      <span></span><span>Nazionale</span><span style={{textAlign:"right"}}>G</span><span style={{textAlign:"right"}}>V</span><span style={{textAlign:"right"}}>DR</span><span style={{textAlign:"right"}}>Pt</span>
      {cl.map((x,i)=>{const io=x.n===c.nation;const st={color:io?TH.text:TH.muted,fontWeight:io?FW.bold:400};return <React.Fragment key={x.n}>
        <span data-riga440={i+1} style={{...st,color:i<2?TH.txGreen:TH.muted}}>{i+1}</span><span style={{...st,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{flag(x.n)} {x.n}</span>
        <span style={{...st,textAlign:"right"}}>{x.g}</span><span style={{...st,textAlign:"right"}}>{x.v}</span><span style={{...st,textAlign:"right"}}>{x.gf-x.gs>0?"+":""}{x.gf-x.gs}</span><span style={{...st,textAlign:"right"}}>{x.pt}</span></React.Fragment>;})}
    </div>
    {(()=>{const u=[...(c.turni||[])].reverse().find(t=>t.ris);return u?<div data-cpm="ultima440" style={{fontSize:FS.caption,color:TH.muted,marginTop:6}}>Ultima: {c.nation} {u.ris[0]}-{u.ris[1]} {u.avv}{u.tu?" (con te in campo)":u.sim?" (senza di te)":""}{Array.isArray(u.altre)?(u.altreRis||[]).map((rr,i)=>u.altre[i]&&rr?` · ${u.altre[i][0]} ${rr[0]}-${rr[1]} ${u.altre[i][1]}`:"").join(""):(u.altraRis&&u.altra?` · ${u.altra[0]} ${u.altraRis[0]}-${u.altraRis[1]} ${u.altra[1]}`:"")}</div>:null;})()}
    {fatto&&(onChiudi||(typeof window!=="undefined"&&window.__CPM_NO_G1872))&&<Btn data-cpm="cammino440-ok" size="sm" onClick={onChiudi} style={{marginTop:8}}>{q?"Che festa!":"Si riparte"}</Btn>}
  </Card>;
}
/* [PO-441 · con PO-635] TRAGUARDI IN NAZIONALE. Prima la carriera in Nazionale lasciava due righe (debutto, primo gol) e un numero:
   nessuna fascia, nessun record, nessun addio. Ora: prima convocazione, primo gol, 50 e 100 presenze, la fascia di capitano
   (dalle 55 presenze e dai 27 anni), il record di presenze e quello dei gol di sempre (detentori INVENTATI, nomi dalle anagrafi
   del gioco con seme fisso per nazione: niente giocatori veri, audit-copyright), e dai 32 anni la scelta «lascio la Nazionale».
   I traguardi grandi sono un momento (card in Home), tutti vanno nel diario e nella voce «La tua Nazionale» del pannello Nazione,
   con l'albo di presenze e gol di sempre. Rosso __CPM_NO_G441. */
const _no441=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G441;
const _albo441={};
function albo441(nation){const n=nation||"Italia";if(!_albo441[n])_albo441[n]=_albo441c(n);return _albo441[n];}
function _albo441c(n){const d=NAT_CLUB_DATA[n]||{};const nb=(typeof nomiNazione713==="function"&&nomiNazione713(d.nat))||NAME_BY_NAT[d.nat]||NAME_BY_NAT["🇮🇹"];
  const F=nb.first||[],L=nb.last||nb.l||[];const r=_rng440(n+"|albo441");const usati=new Set();
  const nome=()=>{for(let k=0;k<20;k++){const x=(F[Math.floor(r()*F.length)]||"")+" "+(L[Math.floor(r()*L.length)]||"");if(!usati.has(x)){usati.add(x);return x.trim();}}return"—";};
  const f=Math.max(0,Math.min(1,((d.p||75)-70)/22));/* le nazionali forti giocano di piu' e hanno record piu' alti */
  const pres=[0,1,2].map(i=>({nome:nome(),n:Math.round((118+f*42)*(1-i*0.07)+r()*6),anni:`anni '${String(1960+Math.floor(r()*40)).slice(2,3)}0`}));
  const gol=[0,1,2].map(i=>({nome:nome(),n:Math.round((44+f*30)*(1-i*0.12)+r()*4),anni:`anni '${String(1955+Math.floor(r()*45)).slice(2,3)}0`}));
  pres.sort((a,b)=>b.n-a.n);gol.sort((a,b)=>b.n-a.n);
  return{pres,gol};
}
const TRAG441=[
  {id:"debutto",e:"🏳️",t:"Prima convocazione",ok:(p,a)=>(p.nationalCaps|0)>=1,grande:false},
  {id:"primoGol",e:"⚽",t:"Primo gol in Nazionale",ok:(p,a)=>(p.nationalGoals|0)>=1,grande:false},
  {id:"pres50",e:"🎖️",t:"50 presenze in Nazionale",ok:(p,a)=>(p.nationalCaps|0)>=50,grande:true,d:"Cinquanta volte con la maglia della Nazionale: il CT ti consegna la maglia celebrativa prima della partita."},
  {id:"capitano",e:"©️",t:"Capitano della Nazionale",ok:(p,a)=>(p.nationalCaps|0)>=55&&(p.age|0)>=27,grande:true,d:"Il CT ti chiama da parte: «Da oggi la fascia la porti tu». Il capitano di prima te la allaccia al braccio."},
  {id:"pres100",e:"💯",t:"100 presenze in Nazionale",ok:(p,a)=>(p.nationalCaps|0)>=100,grande:true,d:"Cento presenze: lo stadio si alza in piedi prima del fischio d'inizio, la federazione ti premia in campo."},
  {id:"recPres",e:"👑",t:"Record di presenze",ok:(p,a)=>(p.nationalCaps|0)>a.pres[0].n,grande:true,d:"Nessuno ha mai giocato tante partite con questa maglia."},
  {id:"recGol",e:"🏆",t:"Miglior marcatore di sempre",ok:(p,a)=>(p.nationalGoals|0)>a.gol[0].n,grande:true,d:"Nessuno ha mai segnato tanto con questa maglia."},
];
/* i traguardi nuovi rispetto a p.trag441 (la prima volta si registrano in silenzio: un salvataggio vecchio non riceve dieci momenti) */
function nuoviTraguardi441(p){
  if(_no441()||!p||(p.proStatus||"u18")!=="pro")return null;const a=albo441(p.nation);
  const gia=new Set((p.trag441||[]).map(x=>x.id));const nuovi=TRAG441.filter(t=>!gia.has(t.id)&&t.ok(p,a));
  if(!nuovi.length&&p.trag441)return null;
  return{nuovi,silenzio:!p.trag441,a};
}
function addioAperto441(p){return !_no441()&&!!p&&(p.proStatus||"u18")==="pro"&&(p.age|0)>=32&&(p.nationalCaps|0)>=20&&!p.addioNaz441&&(p.week||1)<=6&&!(p.addioChiesto441===(p.season||1));}
function CardTraguardo441({player,onChiudi}){
  useMomento3514(!_no441()&&player&&player.trag441Nuovo?'career.milestone':null);
  if(_no441())return null;const id=player&&player.trag441Nuovo;const t=id&&TRAG441.find(x=>x.id===id);if(!t)return null;
  const a=albo441(player.nation);const flag=(NAT_CLUB_DATA[player.nation]||{}).nat||"🏳";
  const extra=id==="recPres"?`Superato ${a.pres[0].nome} (${a.pres[0].n}).`:id==="recGol"?`Superato ${a.gol[0].nome} (${a.gol[0].n} gol).`:"";
  return <Card data-cpm="traguardo-441" data-trag441={id} style={{marginBottom:12,border:"1px solid "+TH.bdGreen}}>
    <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.txGreen,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>{flag} Nazionale · traguardo</div>
    <div style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:TH.text,marginBottom:4}}>{t.e} {t.t}</div>
    <div style={{fontSize:FS.small,color:TH.text,lineHeight:1.45}}>{t.d} {extra}</div>
    <div style={{fontSize:FS.caption,color:TH.muted,marginTop:6}}>{player.nationalCaps|0} presenze · {player.nationalGoals|0} gol con la Nazionale</div>
    <Btn data-cpm="traguardo441-ok" size="sm" onClick={onChiudi} style={{marginTop:8}}>Grazie, mister</Btn>
  </Card>;
}
function CardAddio441({player,onScelta}){
  if(!addioAperto441(player))return null;
  return <Card data-cpm="addio-441" style={{marginBottom:12}}>
    <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.txBlue,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>🏳️ La Nazionale</div>
    <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginBottom:4}}>{player.age} anni e {player.nationalCaps|0} presenze. Continui con la Nazionale?</div>
    <div style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45,marginBottom:8}}>Lasciare la Nazionale toglie le soste: meno partite, più energie per il club. È una scelta per sempre.</div>
    <div style={{display:"flex",gap:8}}>
      <Btn data-addio441="continuo" size="sm" onClick={()=>onScelta("continuo")}>Continuo</Btn>
      <Btn data-addio441="lascio" size="sm" v="ghost" onClick={()=>onScelta("lascio")}>Lascio la Nazionale</Btn>
    </div>
  </Card>;
}
function CardAlbo441({player}){
  if(_no441()||!player)return null;const a=albo441(player.nation);const io=player.name||"Tu";
  const fatti=player.trag441||[];
  const riga=(lista,mio,lbl)=>{const r=[...lista.map(x=>({...x,io:false})),...(!mio&&!player.addioNaz441&&via2549(2552)?[]/* [giro 2552] chi non ha ancora presenze o gol non sta nell'albo di sempre con «0» */:[{nome:io,n:mio,anni:player.addioNaz441?`fino alla stagione ${player.addioNaz441.s}`:"in attività",io:true}])].sort((x,y)=>y.n-x.n);
    return <div style={{marginTop:6}}><div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:.5,marginBottom:2,fontWeight:_W1380}}>{lbl}</div>
      {r.map((x,i)=><div key={i} data-albo441={x.io?"io":"altro"} style={{display:"flex",justifyContent:"space-between",fontSize:FS.small,color:x.io?TH.text:TH.muted,fontWeight:x.io?FW.bold:400,padding:"1px 0"}}><span>{i+1}. {x.nome} <span style={{fontSize:FS.caption,color:TH.muted,fontWeight:400}}>{x.anni}</span></span><span className="cpm-num">{x.n}</span></div>)}</div>;};
  return <Card data-cpm="albo-441" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.txBlue,textTransform:"uppercase",letterSpacing:.5}}>La tua Nazionale · traguardi e albo</div>
    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:6}}>{TRAG441.map(t=>{const f=fatti.find(x=>x.id===t.id);return <span key={t.id} data-t441={t.id} data-fatto441={f?"1":"0"} style={{fontSize:FS.caption,padding:"3px 8px",borderRadius:RAD.xl,background:f?TH.winBg:TH.card,color:f?TH.winFg:TH.muted,border:"1px solid "+(f?TH.bdGreen:TH.border)}}>{t.e} {t.t}{f?` · S.${f.s}`:""}</span>;})}</div>
    {player.addioNaz441&&<div data-cpm="addio441-fatto" style={{fontSize:FS.small,color:TH.muted,marginTop:6}}>Hai lasciato la Nazionale nella stagione {player.addioNaz441.s}.</div>}
    {riga(a.pres,player.nationalCaps|0,"Presenze di sempre")}
    {riga(a.gol,player.nationalGoals|0,"Gol di sempre")}
  </Card>;
}
/* [PO-235, 14/10 «Schermata fuori standard» — rosso __CPM_NO_235] LA CONVOCAZIONE IN NAZIONALE NEL KIT DEL GIOCO. Era l'unica
   schermata pre-partita fatta a mano: fondo a gradiente scuro dal colore della nazionale (il titolo bianco ci stava sopra, il
   sottotitolo a 2,95:1), card bianche sul nero, bottone VERDE con l'emoji dello stadio. Ora e' come il pre-partita del kit
   (src/18, «partita23»): occhiello maiuscolo, Card del kit (TH.card, RAD.md), token TH/FS/FW/SP, una sola azione piena —
   il primario del kit, Btn size="lg". La maglia resta, piccola, dentro la card d'apertura: e' l'identita' della chiamata.
   Guardiano convocazione-235 (360/412 px, prima convocazione e normale), rosso __CPM_NO_235 = la schermata di prima. */
function NationalCallupScreen(props){
  if(typeof window!=='undefined'&&window.__CPM_NO_235)return _NationalCallupScreenOld235(props);
  const{data,onPlay}=props;const{nation,isFirst,newCaps,opp:dataOpp}=data;
  const nd=NAT_DATA[nation]||{flag:"🏳",col:TH.primary,col2:"#fff",opp:"Avversario"};
  const opp=dataOpp||nd.opp||"Avversario";
  const oppNd=NAT_DATA[opp]||{flag:"🏳"};
  const[shown,setShown]=React.useState(false);
  React.useEffect(()=>{const t=setTimeout(()=>setShown(true),60);return()=>clearTimeout(t);},[]);
  const occhiello={fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8};
  return(
    <div data-cpm="convocazione235" style={{width:"100%",maxWidth:480,margin:"0 auto",padding:`${SP.lg}px ${SP.lg}px ${SP.xxl}px`,boxSizing:"border-box",
      display:"flex",flexDirection:"column",gap:_sb(SP.md),opacity:shown?1:0,transition:"opacity 0.45s"}}>
      {isFirst&&<Card tone="warn" shadow={false} density="tight">
        <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.txAmber}}>Traguardo di carriera · prima convocazione</div>
      </Card>}
      <Card>
        <div style={occhiello}>Convocazione nazionale</div>
        <div style={{display:"flex",alignItems:"center",gap:SP.md,marginTop:SP.sm}}>
          <div style={{fontSize:FS.display,lineHeight:1,flexShrink:0}}>{nd.flag}</div>
          <div style={{minWidth:0,flex:1}}>
            <div style={{fontSize:FS.title,fontWeight:FW.bold,color:TH.text,lineHeight:1.2}}>Nazionale {nation}</div>
            <div style={{fontSize:FS.small,color:TH.muted}}>Presenza n. {newCaps} · {(!_no1351()&&data.comp)||"Amichevole internazionale"}</div>
          </div>
          <svg width="46" height="52" viewBox="0 0 92 104" aria-hidden style={{flexShrink:0}}>
            <path d="M23 13 Q11 16 7 26 L2 47 L21 49 L21 92 L71 92 L71 49 L90 47 L85 26 Q81 16 69 13 Q59 7 46 6 Q33 7 23 13Z" fill={nd.col} stroke={TH.cardBorder} strokeWidth="2"/>
            <path d="M31 13 Q38 22 46 22 Q54 22 61 13" fill="none" stroke={nd.col2} strokeWidth="2"/>
            <text x="46" y="65" textAnchor="middle" fill={nd.col2} fontSize="24" fontWeight="900" fontFamily="inherit">10</text>
          </svg>
        </div>
      </Card>
      <Card>
        <div style={occhiello}>Prossima partita</div>
        <div style={{display:"flex",alignItems:"center",gap:SP.md,marginTop:SP.sm}}>
          <div style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:SP.sm}}>
            <span style={{fontSize:FS.h,lineHeight:1}}>{nd.flag}</span>
            <span style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nation}</span>
          </div>
          <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.muted}}>vs</div>
          <div style={{flex:1,minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-end",gap:SP.sm}}>
            <span style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{opp}</span>
            <span style={{fontSize:FS.h,lineHeight:1}}>{oppNd.flag}</span>
          </div>
        </div>
      </Card>
      <Card>
        <div style={occhiello}>Bonus dopo la partita</div>
        <div style={{display:"flex",gap:SP.sm,marginTop:SP.sm}}>
          {[{l:"Popolarità",v:"+8",c:TH.txGreen},{l:"Valore",v:"+€0.15M",c:TH.txAmber},{l:"Morale",v:"+12",c:TH.brandText}].map(b=>(
            <div key={b.l} style={{flex:1,minWidth:0,background:TH.surface2,borderRadius:RAD.sm,padding:`${SP.sm}px ${SP.xs}px`,textAlign:"center"}}>
              <div style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:b.c}}>{b.v}</div>
              <div style={{fontSize:FS.caption,color:TH.muted}}>{b.l}</div>
            </div>
          ))}
        </div>
      </Card>
      <Btn onClick={onPlay} v="primary" size="lg" fw>Gioca la partita</Btn>
      <AvvisoSalienti290/>{/* [giro 290] */}
    </div>
  );
}
/* [giro 848 · PO-914, Antonio 07/12 «le convocazioni in nazionale devono essere annunciate e festeggiate prima della partita, in
   particolare la prima o la convocazione per un campionato europeo / mondiale»] UNA CONVOCAZIONE SI ANNUNCIA, LE GRANDI SI FESTEGGIANO.
   Misurato su main: la prima chiamata aveva solo un avviso in alto (giro 707), l'Europeo/Mondiale nessun annuncio (la gara partiva e
   basta). Ora, prima di aprire la partita della Nazionale:
     · grande (festa breve, saltabile con un tocco, si chiude da sola in 3,4 s): la PRIMA chiamata (zero presenze) e la prima gara
       della FASE FINALE di un Europeo/Mondiale — una volta sola per carriera / per edizione (campo convocazioni848 sul giocatore);
     · normale (solo avviso in alto, nessun tocco in piu' — PO-916): l'inizio di un'altra convocazione (amichevole, prima gara della
       Coppa delle Nazioni o delle qualificazioni). Le gare successive dello stesso torneo non si annunciano.
   La festa riusa la festa di fine partita (FestaFine942): stessi coriandoli, stessa scheda, stessi visi. Rosso __CPM_NO_G848. */
function _g848(){return !(typeof window!=='undefined'&&window.__CPM_NO_G848);}
function convocazione848(p,k){/* k: {tipo:'national'|'nationsCup'|'euroMondiale', opp} → {grande,chiavi,dati}|{avviso}|null. Pura. */
  try{if(!p||!k)return null;const fatte=p.convocazioni848||{};const nation=p.nation||"Italia";const nd=NAT_DATA[nation]||{flag:"🏳️"};
    const caps=p.nationalCaps||0,opp=k.opp||"Avversario",chiavi=[];let comp="Amichevole",torneo=null,inizio=true;
    if(k.tipo==="euroMondiale"){const em=p.euroMondiale||{};const t=em.type||"Torneo";
      if(em.phase==="group"){comp=t+" · fase finale";inizio=(em.groupMatchIdx||0)===0;if((inizio||_g2463())&&emGrande4140(t))torneo=t+"|"+(em.season||p.season||1);}/* [giro 2463] se la prima del girone e' stata simulata la scena arriva alla prima gara giocata (una volta per edizione) */
      else if(em.phase==="qualificazioni"){comp="Qualificazioni "+t;inizio=(em.qualMatchIdx||0)===0;}
      else{comp=t+" · eliminazione diretta";inizio=false;}}
    else if(k.tipo==="nationsCup"){const q=p.nationsCupQueue||{};comp="Coppa delle Nazioni";inizio=(q.matchIdx||0)===0;}
    else if(k.tipo==="national"){const md=(p.calendar||[]).find(m=>m&&m.type==="national"&&!m.played&&m.week===(p.week||1)&&m.q440);comp=compNaz1351(md,comp);}/* [giro 1351] */
    if(caps===0&&!fatte.prima)chiavi.push("prima");
    if(torneo&&!(fatte.tornei||[]).includes(torneo))chiavi.push("t:"+torneo);
    /* [giri 3988-3990] la versione breve: Coppa delle Nazioni, qualificazioni, chi ritrovi agli ottavi e ai quarti; da infortunato la lista senza di te */
    const _sz3988=_g3988()&&assente1482(p),_br3988=_sz3988||!torneo?breve3988(p,k,_sz3988):null;
    if(_sz3988&&k.tipo!=="national"){if(!_br3988)return null;const d=dati3988(p,_br3988,opp,motivo3988(p,0));return d?{grande:true,chiavi:["t:"+_br3988.chiave],dati:d}:null;}
    if(_br3988&&!chiavi.length){const d=dati3988(p,_br3988,opp);if(d)return{grande:true,chiavi:["t:"+_br3988.chiave],dati:d};}
    if(_br3988&&chiavi.length)chiavi.push("t:"+_br3988.chiave);/* la prima chiamata assoluta ha la sua scena, con dentro le avversarie del girone */
    if(!chiavi.length&&k.tipo==="euroMondiale"&&_g2462()){const em=p.euroMondiale||{},t=em.type||"";/* [giro 2462] vigilia di semifinale e finale */
      if(em.phase!=="group"&&em.phase!=="qualificazioni"&&(em.koPhase==="semi"||em.koPhase==="final")&&emGrande4140(t)){
        const vig=t+"|"+(em.season||p.season||1)+"|"+em.koPhase;if(!(fatte.tornei||[]).includes(vig)){const d=vigilia2462(p,k,vig);if(d)return{grande:true,chiavi:["t:"+vig],dati:d};}}}
    if(chiavi.length){const prima=chiavi[0]==="prima",tt=torneo?torneo.split("|")[0]:null;
      const titolo=prima&&tt?"Prima convocazione · "+tt:prima?"Prima convocazione in Nazionale":"Convocato per "+(tt==="Europeo"?"l'":tt===SUD4140?"la ":"il ")+tt;/* [giro 2692] «per il Europeo» */
      return{grande:true,chiavi,dati:{titolo,punteggio:nd.flag+" "+nation,avversario:"Si comincia contro "+opp+" · "+comp,
        facce:[{eroe:true,id:p.avatarId||0}],voci:[{n:(caps+1)+"ª",et:"presenza",oro:true},{n:p.nationalGoals||0,et:"gol in Nazionale"}],k848:1,
        scena2461:scena2461(p,k,{torneo:tt,host:tt?((p.euroMondiale||{}).host||null):null,gruppo:tt?((p.euroMondiale||{}).groupOpponents||[]):[],comp,idx:tt?((p.euroMondiale||{}).groupMatchIdx|0):0,
          ...(_g3988()?{avv3989:tt?_gare3988((p.euroMondiale||{}).groupOpponents).slice((p.euroMondiale||{}).groupMatchIdx|0):_br3988?_br3988.avv:[{n:opp,gara:""}],dopo3989:tt||null}:{})})}};}/* [giro 2461] la scena */
    if(!inizio||(p.vista4026===(p.season||1)+"|"+(p.week||1)&&_g4026()))return null;/* [giro 4026] la lista l'hai appena vista */
    return{avviso:"📞 Convocato dal CT: "+nation+" contro "+opp+" · "+comp};
  }catch(_e){return null;}}
/* [giro 3247 · PO-3474, Antonio 28/12 «Fai anche la versione da non convocato, dispiaciuto ma carico a convincere il CT per le prossime
   convocazioni!»] la tua nazione gioca la fase finale (cammino440 chiuso e qualificata) ma tu non sei nel gruppo: in estate la lista si vede
   lo stesso dal divano, una volta per edizione. Solo se il posto era alla portata (sei a meno di 6 punti dalla soglia del CT, o hai gia'
   giocato in Nazionale), mai da infortunato, svincolato, in Primavera o dopo l'addio. Il perche' e' la regola vera del gioco: sotto la
   soglia di OVR, oppure meno di tre presenze (natTournamentPatch). Pura. Rosso __CPM_NO_G3247. */
function _g3247(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G3247);}catch(_e){return true;}}
function fuoriLista3247(p){try{if(!_g3247()||!_g848()||!p||(p.proStatus||"u18")!=="pro"||(p.week||1)<=38)return null;if(p.contractExpired||p.addioNaz441||(p.injured&&(p.injuryWeeks||0)>0))return null;
    const s=p.season||1,c=p.cammino440;if(!c||c.sT!==s||!c.fatto||!(c.esito&&c.esito.q)||(c.tipo!=="Mondiale"&&c.tipo!=="Europeo"))return null;
    const em=p.euroMondiale;if(em&&em.season===s)return null;if((p.worldMemory||[]).some(m=>m&&m.type==="euro_mondiale"&&m.season===s))return null;
    const k=c.tipo+"|"+s+"|fuori";if(((p.convocazioni848||{}).tornei||[]).includes(k))return null;
    const soglia=(NAT_CALL_LEVEL_1485[p.nation||"Italia"]||72)-8,o=Math.round(p.ovr||60),caps=p.nationalCaps||0;if(!caps&&o<soglia-6)return null;
    const motivo=o<soglia?"Al CT serve un valore di almeno "+soglia+": tu sei a "+o+".":caps<3?(caps?"Hai solo "+caps+(caps===1?" presenza":" presenze")+" in Nazionale":"Non hai ancora presenze in Nazionale")+": il CT ha scelto chi ne ha di più.":"Il CT ha scelto altri: fagli cambiare idea sul campo.";
    const sc=scena2461(p,{opp:""},{torneo:c.tipo,host:null,gruppo:[],fuori:1,motivo});return sc?{chiavi:["t:"+k],torneo:c.tipo,motivo,dati:{titolo:"Fuori dalla lista",scena2461:sc}}:null;}catch(_e){return null;}}
function segnaFuori3247(p,r){const k=r.chiavi[0].slice(2);if(((p.convocazioni848||{}).tornei||[]).includes(k))return p;const n=segnaConvocazione848(p,r.chiavi),e=r.per?r.per:r.torneo==="Coppa delle Nazioni"?"la Coppa delle Nazioni":r.torneo==="Mondiale"?"il Mondiale":r.torneo===SUD4140?"la Coppa del Sudamerica":"l'Europeo";
  return{...n,log:["😔 Lista per "+e+": il CT non ti ha chiamato. "+r.motivo,...(p.log||[])].slice(0,60),diary:capDiary([...(p.diary||[]),{season:p.season||1,week:p.week||1,type:"fuori3247",e:"😔",headline:"Fuori dalla lista per "+e,body:r.motivo+" Alla prossima ci voglio essere.",color:TH.warning}])};}
function segnaConvocazione848(p,chiavi){const f=p.convocazioni848||{};let prima=!!f.prima;const tornei=(f.tornei||[]).slice();
  (chiavi||[]).forEach(c=>{if(c==="prima")prima=true;else if(c.indexOf("t:")===0&&!tornei.includes(c.slice(2)))tornei.push(c.slice(2));});
  return{...p,convocazioni848:{prima,tornei:tornei.slice(-24)}};}
function Convocazione848({dati,onChiudi}){
  const fatto=React.useRef(false);const chiudi=()=>{if(fatto.current)return;fatto.current=true;try{onChiudi&&onChiudi();}catch(_e){}};
  useMomento3514(dati&&!(dati.scena2461&&_g2461())?'career.callup':null);
  if(!dati)return null;
  return(<div data-cpm="convocazione848">
    <style>{"@keyframes cpmPop919{from{opacity:0;transform:translateY(22px) scale(.94)}to{opacity:1;transform:none}}@keyframes cpmPop919Velo{from{opacity:0}to{opacity:1}}@keyframes cpmFesta942{0%{transform:translateY(-10vh) rotate(0deg)}100%{transform:translateY(112vh) rotate(420deg)}}"}</style>
    {dati.scena2461&&_g2461()?<Convocati2461 dati={dati} onChiudi={chiudi}/>:<FestaFine942 dati={dati} onChiudi={chiudi}/>}</div>);}
if(typeof window!=='undefined'){window.__CPM_CONV848={convocazione848,Scena:Convocazione848,segnaConvocazione848};}
/* [giro 2461 · PO-2688, Antonio 25/12 «Le convocazioni in nazionale in particolare per le fasi finali di un torneo devono essere
   molto coinvolgenti e scenografiche!»] LA LISTA DEI CONVOCATI IN DIRETTA. Misurato su main: la fase finale di un Europeo/Mondiale e
   la prima chiamata avevano la stessa scheda di 3,4 s della festa di fine partita (coriandoli, bandiera, due numeri). Ora sono una
   scena a tempi, come una diretta TV, sempre saltabile (tasto «Salta», un tocco passa al momento dopo):
     · FASE FINALE (Europeo/Mondiale, prima gara del girone, una volta per edizione): ultim'ora dalla sala stampa con i flash dei
       fotografi · il CT legge la lista per reparto, nome dopo nome, e sul TUO nome la lista si ferma · la tua maglia con nome e
       numero · il tuo girone nel paese ospitante, poi in campo;
     · PRIMA CHIAMATA: il telefono del CT che squilla · la lista del tuo reparto col tuo nome · la maglia.
   La lista e' quella vera della Nazionale (generateTeamRoster sulla nazionale: i giocatori dei club con quella bandiera, giro 947),
   il CT e' quello della nazione (ctDiNazione), nessun campo nuovo nel salvataggio: la scena si ricorda con le chiavi del giro 848.
   Le convocazioni normali restano un avviso in alto (decisione PO-916). Rosso __CPM_NO_G2461 = la festa breve di prima. */
/* [giro 2462 · PO-2689, seguito di PO-2688 «in particolare per le fasi finali di un torneo»] LA VIGILIA DI SEMIFINALE E FINALE.
   Misurato su main: dopo il girone le gare a eliminazione diretta di Europeo/Mondiale partivano senza una riga (convocazione848
   restituiva null). Ora la semifinale e la finale hanno la loro vigilia, una volta per edizione e per turno (chiave nel giro 848):
   la notte prima («Domani: Italia – Francia») · il cammino fin qui (girone e turni passati coi risultati veri) · il CT che parla
   alla squadra · i messaggi dei tifosi · «Entra in campo». Stessa scena del giro 2461, saltabile. Rosso __CPM_NO_G2462. */
function _g2463(){return _g2461()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2463);}
function _g2462(){return _g2461()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2462);}
const _FASI2462={r16:"Ottavi",quarti:"Quarti",semi:"Semifinale",final:"Finale"};
function vigilia2462(p,k,chiave){try{const em=p.euroMondiale||{},t=em.type||"Torneo",fase=em.koPhase==="final"?"final":"semi";
  const nation=p.nation||"Italia",nd=NAT_DATA[nation]||{flag:"🏳️",col:"#1e3a8a",col2:"#ffffff"};
  const flagDi=o=>(NAT_DATA[o]||{}).flag||((typeof NAT_CLUB_DATA!=="undefined"&&NAT_CLUB_DATA[o])||{}).nat||"🏳️";
  const opp=k.opp||em.koOpponent||"Avversario";
  const cammino=[{et:"Girone",d:(em.groupPts!=null?em.groupPts:(em.pts||0))+" punti",ok:true}];
  (em.koResults||[]).forEach(r=>{if(!r)return;const hs=r.homeScore|0,as=r.awayScore|0;cammino.push({et:_FASI2462[r.phase]||"Turno",f:flagDi(r.opp||r.opponent),o:r.opp||r.opponent||"",d:hs+"-"+as+(r.penalties?" (rig.)":""),ok:!!r.won});});
  const ct=(typeof ctDiNazione==="function"&&ctDiNazione(nation,p.season||1))||null;
  const h=(typeof _mix32==="function"?_mix32(hashStr(chiave+"|"+(p.name||""))):hashStr(chiave))>>>0;
  const FR=fase==="final"?["Novanta minuti ci separano dalla storia. Domani giocate per chi vi ha portato fin qui.","Le finali non si giocano, si vincono. Testa, cuore e nessuna paura.","Domani nessuno ricorderà come ci siamo arrivati. Ricorderanno chi l'ha alzata."]
    :["Un passo dalla finale. Non pensate a domenica: pensate al primo pallone.","Siamo tra le quattro migliori. Adesso voglio vedere chi ha fame davvero.","Domani si decide se torniamo a casa o se restiamo a scrivere la storia."];
  /* [giro 2463 · PO-2690] i messaggi seguono i fatti della carriera: il padre solo se c'e' (giro 850), i gol del torneo veri
     (gironi + turni giocati), la fascia con la regola del traguardo «Capitano della Nazionale» (giro 441), il primo allenatore
     solo dopo la terza stagione (come l'evento wi_primo_mister). Rosso __CPM_NO_G2463 = messaggi fissi di prima. */
  const golT=[...(em.groupMatches||[]),...(em.koResults||[])].reduce((a,r)=>a+((r&&r.goals)|0),0);
  const padre=p.famiglia&&p.famiglia.padre&&p.famiglia.padre.nome?String(p.famiglia.padre.nome):null;
  const capitano=(p.nationalCaps|0)>=55&&(p.age|0)>=27;
  let tifosi;
  if(typeof window!=='undefined'&&window.__CPM_NO_G2463){const TF=[["La curva","Siamo tutti con voi, fino alla fine!"],["Tua madre","Sono fiera di te. Dormi tranquillo stanotte."],["Il tuo primo allenatore","Ricordati da dove sei partito. Divertiti."],["@ultras_"+String(nation).toLowerCase().replace(/[^a-z]/g,""),"Un paese intero in piazza domani sera!"],["Un bambino di 9 anni","Domani gioco anch'io con la tua maglia!"],["Tuo fratello","Già pronto il divano. Fai un gol per me."]];
    tifosi=[0,1,2].map(i=>TF[(h+i*5)%TF.length]).filter((x,i,a)=>a.indexOf(x)===i);}
  else{tifosi=[padre?["Tuo padre · "+padre,"Domani ti guardo io dal divano, come facevi tu con me. Goditela."]:["La tua famiglia","Tutti davanti alla TV domani sera. Siamo fieri di te, comunque vada."],
      golT>0?["La curva",t===SUD4140?golT+" gol in questa "+t+". Domani ne vogliamo un altro!":golT+" gol in questo "+t+". Domani ne vogliamo un altro!"]:["La curva","Il gol arriva quando conta. Siamo tutti con te!"],
      capitano?["Lo spogliatoio","Capitano, domani ti seguiamo. Guidaci tu."]:(p.season|0)>=3?["Il tuo primo allenatore","Ricordati da dove sei partito. Divertiti."]:["Un bambino di 9 anni","Domani gioco anch'io con la tua maglia!"]];}
  const titolo=(fase==="final"?"Vigilia della finale · ":"Vigilia della semifinale · ")+t;
  return{titolo,punteggio:nd.flag+" "+nation,avversario:"Domani contro "+opp,facce:[{eroe:true,id:p.avatarId||0}],voci:[],k848:1,
    scena2461:{tipo:"vigilia",fase,torneo:t,...(t===SUD4140?{del:"della "+t,al:"alla "+t}:{}),host:em.host||null,opp,oppFlag:flagDi(opp),nation,flag:nd.flag,col:nd.col||"#1e3a8a",col2:nd.col2||"#ffffff",
      ct:(ct&&ct.name)||"Il CT",frase:FR[h%FR.length],tifosi,cammino,golT,capitano,eroe:p.name||"Tu",n:0,gruppi:[],rep:"C",num:p.jerseyNum||10,caps:p.nationalCaps||0,girone:[]}};}catch(_e){return null;}}
/* [giro 2464 · PO-2691, seguito di PO-2688] COME FINISCE IL TORNEO. Misurato su main: dopo l'ultima gara di un Europeo/Mondiale
   (vinto, finale persa o eliminazione) il gioco tornava alla Home con un avviso di una riga; la premiazione in campo c'e' solo per
   la finale vinta. Ora, dopo l'ultima gara giocata, una chiusura all'altezza con la stessa scena del giro 2461:
     · campioni: «CAMPIONI DEL MONDO» con i coriandoli · il cammino intero coi risultati · i tuoi numeri del torneo · i messaggi;
     · finale persa: la medaglia d'argento · il cammino · i numeri · il CT «a testa alta»;
     · eliminazione: «Fuori ai quarti» (o ai gironi) · il cammino · i numeri · il CT.
   I numeri sono quelli veri (gare, gol e voti di questa edizione, natHistory + la gara appena finita). Rosso __CPM_NO_G2464. */
function _g2464(){return _g2461()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2464);}
function chiusura2464(p,em,result,esito,fuoriFase){try{if(!_g2464()||!p||!em)return null;const t=em.type||"Torneo";if(!emGrande4140(t))return null;
  const nation=p.nation||"Italia",nd=NAT_DATA[nation]||{flag:"🏳️",col:"#1e3a8a",col2:"#ffffff"};
  const flagDi=o=>(NAT_DATA[o]||{}).flag||((typeof NAT_CLUB_DATA!=="undefined"&&NAT_CLUB_DATA[o])||{}).nat||"🏳️";
  const r0=result||{},gm=(em.groupMatches||[]).slice(),ko=(em.koResults||[]).slice(),isGrp=fuoriFase==="group";
  if(isGrp)gm.push({opp:r0.opponent,won:r0.won,drew:r0.drew,homeScore:r0.homeScore,awayScore:r0.awayScore,goals:r0.goals||0});
  else ko.push({phase:em.koPhase||"r16",opp:r0.opponent,won:esito==="campione",homeScore:r0.homeScore,awayScore:r0.awayScore,goals:r0.goals||0,penalties:!!r0.drew});
  const pts=gm.reduce((a,r)=>a+(r.won?3:r.drew?1:0),0);
  const cammino=isGrp?gm.map(r=>({et:"Girone",f:flagDi(r.opp),o:r.opp||"",d:(r.homeScore|0)+"-"+(r.awayScore|0),ok:!!(r.won||r.drew)})):[{et:"Girone",d:pts+" punti",ok:true}];
  ko.forEach(r=>{if(!r)return;cammino.push({et:_FASI2462[r.phase]||"Turno",f:flagDi(r.opp||r.opponent),o:r.opp||r.opponent||"",d:(r.homeScore|0)+"-"+(r.awayScore|0)+(r.penalties?" (rig.)":""),ok:!!r.won});});
  const gare=gm.length+ko.length,gol=[...gm,...ko].reduce((a,r)=>a+((r&&r.goals)|0),0);
  const ss=p.season||1,voti=(p.natHistory||[]).filter(x=>x&&x.season===ss&&typeof x.comp==="string"&&x.comp.indexOf(t)===0&&!/Qualif/.test(x.comp)&&x.rating!=null).map(x=>+x.rating);
  if(r0.rating!=null&&!r0.simulated)voti.push(+r0.rating);
  const voto=voti.length?(voti.reduce((a,b)=>a+b,0)/voti.length):null;
  const ct=(typeof ctDiNazione==="function"&&ctDiNazione(nation,ss))||null;
  const fase=isGrp?"ai gironi":({r16:"agli ottavi",quarti:"ai quarti",semi:"in semifinale",final:"in finale"})[em.koPhase]||"";
  const titoloGrande=esito==="campione"?(t==="Mondiale"?"Campioni del mondo":t===SUD4140?"Campioni del Sudamerica":"Campioni d'Europa"):esito==="finale"?"Finale persa":"Fuori "+fase;
  const frase=esito==="campione"?"Ve lo ricorderete per tutta la vita. E io con voi. Grazie.":esito==="finale"?"Fa male, e deve far male. Ma a testa alta: siamo arrivati dove quasi nessuno arriva.":
    isGrp?"Non era il nostro torneo. Si riparte domani, dal primo allenamento.":t===SUD4140?"Siamo usciti lottando. Da qui si costruisce la prossima "+t+".":"Siamo usciti lottando. Da qui si costruisce il prossimo "+t+".";
  const padre=p.famiglia&&p.famiglia.padre&&p.famiglia.padre.nome?String(p.famiglia.padre.nome):null;
  const msg=esito==="campione"?[[padre?"Tuo padre · "+padre:"La tua famiglia","Non riusciamo a smettere di piangere. Sei nella storia."],["La curva",gol>0?gol+" gol e una coppa. Eroe nazionale!":"Campioni! Questa notte non dorme nessuno!"]]:
    esito==="finale"?[[padre?"Tuo padre · "+padre:"La tua famiglia","Siamo fieri di te. Sempre."],["La curva","Grazie ragazzi. Ci avete fatto sognare."]]:
    [[padre?"Tuo padre · "+padre:"La tua famiglia","Torna a casa, ti aspettiamo. Siamo con te."],["La curva",gol>1?"I tuoi "+gol+" gol non bastavano. Alla prossima.":gol===1?"Il tuo gol non è bastato. Alla prossima.":"Testa alta, ci rifaremo."]];
  const titolo=t===SUD4140?(esito==="campione"?"Fine della "+t+" · trionfo":esito==="finale"?"Fine della "+t+" · argento":"Fine della "+t):(esito==="campione"?"Fine del "+t+" · trionfo":esito==="finale"?"Fine del "+t+" · argento":"Fine del "+t)+(em.host?" in "+em.host:"");
  return{titolo,punteggio:nd.flag+" "+nation,avversario:titoloGrande,facce:[{eroe:true,id:p.avatarId||0}],voci:[],k848:1,dopo:"dashboard",
    scena2461:{tipo:"chiusura",esito,torneo:t,...(t===SUD4140?{del:"della "+t,al:"in "+t}:{}),host:em.host||null,titoloGrande,nation,flag:nd.flag,col:nd.col||"#1e3a8a",col2:nd.col2||"#ffffff",
      ct:(ct&&ct.name)||"Il CT",frase,tifosi:msg,cammino,gare,gol,voto:voto!=null?voto.toFixed(1):null,eroe:p.name||"Tu",
      opp:r0.opponent||"",oppFlag:flagDi(r0.opponent),n:0,gruppi:[],rep:"C",num:p.jerseyNum||10,caps:p.nationalCaps||0,girone:[]}};}catch(_e){return null;}}
if(typeof window!=='undefined'){window.__CPM_CHIUSURA2464=chiusura2464;}
/* [giro 2513 · PO-2740 / giro 2514 · PO-2741, seguito di PO-2688] LE FINALI DI COPPA COL CLUB. Misurato su main: prima della finale di
   Coppa Nazionale o di una coppa europea (Champions, Europa, Conference) c'erano solo il capitolo del diario «La vigilia della finale»,
   la conferenza e il discorso del mister; dopo, la premiazione in campo SOLO se vinta, e per la finale persa un avviso di una riga.
   Ora, con la scena dei giri 2461-2464 (una sola, nessun doppione):
     · 2513 vigilia (prima del discorso del mister, solo partita giocata, una volta per finale): notte prima · cammino coi risultati
       veri · il mister · i messaggi coi fatti della carriera;
     · 2514 chiusura (solo gara giocata): finale persa = argento · cammino · numeri · messaggi; finale vinta = la premiazione c'e' gia',
       quindi niente titolo: solo cammino, numeri e messaggi.
   Rossi __CPM_NO_G2513 / __CPM_NO_G2514. */
function _g2513(){return _g2461()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2513);}
function _g2514(){return _g2461()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2514);}
const _NOMI2513={UCL:"Korward Champions Cup",UEL:"Korward Europa Cup",UECL:"Korward Conference Cup"};
const _FASIC2513={r16:"Ottavi",quarti:"Quarti",sf:"Semifinale",semi:"Semifinale",final:"Finale"};
function _finaleClub2513(md){return !!(md&&((md.type==="cup"&&(md.cupRound===4||/^\s*finale\s*$/i.test(md.cupRoundName||"")))||(md.type==="euro"&&md.euroPhase==="final")));}
function _datiClub2513(p,tipo,extra){const ss=p.season||1,club=p.club||{},eu=p.euro||{};
  const torneo=tipo==="cup"?"Coppa Nazionale":(_NOMI2513[eu.competition]||"Coppa europea");
  const cammino=[];
  if(tipo==="cup")((p.cup&&p.cup.results)||[]).forEach(r=>{if(!r)return;cammino.push({et:r.name&&r.name.length<12?r.name:(["","Ottavi","Quarti","Semifinale","Finale"][r.round|0]||"Turno"),o:r.opponent||"",d:(r.homeScore|0)+"-"+(r.awayScore|0)+(r.penalties?" (rig.)":""),ok:!!r.won});});
  else{const gr=eu.groupResults||[];if(gr.length)cammino.push({et:"Girone",d:gr.reduce((a,r)=>a+(r.won?3:r.drew?1:0),0)+" punti",ok:true});
    (eu.koResults||[]).forEach(r=>{if(!r)return;cammino.push({et:_FASIC2513[r.phase]||"Turno",o:r.opp||r.opponent||"",d:(r.homeScore|0)+"-"+(r.awayScore|0)+(r.penalties?" (rig.)":""),ok:!!r.won});});}
  if(extra)cammino.push(extra);
  const hist=(p.matchHistory||[]).filter(m=>m&&(m.season==null||m.season===ss)&&(tipo==="cup"?m.cup:m.euro));
  const padre=p.famiglia&&p.famiglia.padre&&p.famiglia.padre.nome?String(p.famiglia.padre.nome):null;
  return{ss,club,torneo,cammino,hist,padre,del:tipo==="cup"?"della Coppa Nazionale":"della "+torneo,tuo:"La tua "+torneo,al:"in "+torneo,
    col:club.c||"#1e3a8a",col2:club.c2||"#ffffff",mister:(p.coach&&p.coach.name)||"Il mister",nome:club.n||"La tua squadra"};}
function vigiliaClub2513(p,md,opp){try{if(!_g2513()||!p||!_finaleClub2513(md))return null;const tipo=md.type==="cup"?"cup":"euro";
  const D=_datiClub2513(p,tipo,null),chiave="club|"+D.ss+"|"+tipo;
  if(((p.convocazioni848||{}).tornei||[]).includes(chiave))return null;
  const oppN=(opp&&opp.n)||md.opponentName||"Avversario";
  const golT=D.hist.reduce((a,m)=>a+((m.goals)|0),0);
  const h=(typeof _mix32==="function"?_mix32(hashStr(chiave+"|"+(p.name||""))):hashStr(chiave))>>>0;
  const FR=tipo==="cup"?["Un trofeo vero, a novanta minuti da noi. Giochiamola come se fosse l'ultima.","Ci siamo arrivati battendo tutti. Domani ci prendiamo il resto.","Le finali non si giocano, si vincono. Testa e cuore."]
    :["Tutta l'Europa ci guarda. Domani giocate per chi vi ha portato fin qui.","Una notte così capita una volta nella vita. Prendetevela.","Domani nessuno ricorderà come ci siamo arrivati. Ricorderanno chi l'ha alzata."];
  const tifosi=[D.padre?["Tuo padre · "+D.padre,"Domani ti guardo io dal divano, come facevi tu con me. Goditela."]:["La tua famiglia","Tutti davanti alla TV domani. Siamo fieri di te, comunque vada."],
    golT>0?["La curva",golT+(golT===1?" gol":" gol")+" in questa "+D.torneo+". Domani ne vogliamo un altro!"]:["La curva","Il gol arriva quando conta. Siamo tutti con te!"],
    p.isCaptain?["Lo spogliatoio","Capitano, domani ti seguiamo. Guidaci tu."]:(p.season|0)>=3?["Il tuo primo allenatore","Ricordati da dove sei partito. Divertiti."]:["Un bambino di 9 anni","Domani gioco anch'io con la tua maglia!"]];
  return{chiave,dati:{titolo:"Vigilia della finale · "+D.torneo,punteggio:D.nome,avversario:"Domani contro "+oppN,facce:[{eroe:true,id:p.avatarId||0}],voci:[],k848:1,
    scena2461:{tipo:"vigilia",fase:"final",club:true,torneo:D.torneo,del:D.del,tuo:D.tuo,al:D.al,host:null,opp:oppN,oppFlag:"",nation:D.nome,flag:"",col:D.col,col2:D.col2,
      ct:D.mister,frase:FR[h%FR.length],tifosi,cammino:D.cammino,golT,capitano:!!p.isCaptain,eroe:p.name||"Tu",n:0,gruppi:[],rep:"C",num:p.jerseyNum||10,caps:0,girone:[]}}};}catch(_e){return null;}}
function chiusuraClub2514(p,tipo,result,vinta){try{if(!_g2514()||!p||!result||result.simulated)return null;const r0=result;
  const fase=tipo==="cup"?"Finale":"Finale";
  const D=_datiClub2513(p,tipo,{et:fase,o:r0.opponent||"",d:(r0.homeScore|0)+"-"+(r0.awayScore|0)+(r0.drew?" (rig.)":""),ok:!!vinta});
  const gm=D.hist.slice();gm.push({goals:r0.goals|0,rating:r0.rating});
  const gare=gm.length,gol=gm.reduce((a,m)=>a+((m.goals)|0),0),voti=gm.filter(m=>m.rating!=null).map(m=>+m.rating);
  const voto=voti.length?(voti.reduce((a,b)=>a+b,0)/voti.length):null;
  const frase=vinta?"Questa coppa è vostra. Ve la siete presa partita dopo partita.":"Fa male, e deve far male. Ma ci siamo arrivati, e ci torneremo.";
  const msg=vinta?[[D.padre?"Tuo padre · "+D.padre:"La tua famiglia","Abbiamo urlato così forte che ci hanno sentito i vicini. Bravo."],["La curva",gol>0?gol+(gol===1?" gol":" gol")+" e una coppa. Questa notte non dorme nessuno!":"Campioni! Questa notte non dorme nessuno!"]]
    :[[D.padre?"Tuo padre · "+D.padre:"La tua famiglia","Siamo fieri di te. Sempre."],["La curva","Grazie ragazzi. Ci avete fatto sognare. L'anno prossimo ci riprendiamo tutto."]];
  const titoloGrande=vinta?"Coppa alzata":"Finale persa";
  return{titolo:"Fine della "+D.torneo+(vinta?" · trionfo":" · argento"),punteggio:D.nome,avversario:titoloGrande,facce:[{eroe:true,id:p.avatarId||0}],voci:[],k848:1,dopo:"dashboard",
    scena2461:{tipo:"chiusura",club:true,premiata:!!vinta,esito:vinta?"campione":"finale",torneo:D.torneo,del:D.del,tuo:D.tuo,al:D.al,host:null,titoloGrande,nation:D.nome,flag:"",col:D.col,col2:D.col2,
      ct:D.mister,frase,tifosi:msg,cammino:D.cammino,gare,gol,voto:voto!=null?voto.toFixed(1):null,eroe:p.name||"Tu",opp:r0.opponent||"",oppFlag:"",n:0,gruppi:[],rep:"C",num:p.jerseyNum||10,caps:0,girone:[]}};}catch(_e){return null;}}
if(typeof window!=='undefined'){window.__CPM_VIGILIA2513=vigiliaClub2513;window.__CPM_CHIUSURA2514=chiusuraClub2514;}
function _g2461(){return !(typeof window!=='undefined'&&window.__CPM_NO_G2461);}
const _C2461={fondo:"#040812",testo:"#f3f6fb",fioco:"#a9b6ca",oro:"#fcd34d",oroScuro:"#3b2a05",rosso:"#c81e3a",riga:"rgba(255,255,255,0.10)"};
function _nomeCorto2461(n){const s=String(n||"").trim().split(/\s+/);if(s.length<2)return s[0]||"";return s[0].charAt(0)+". "+s.slice(1).join(" ");}
/* [giro 3243 · grafica, Antonio 27/12 «le convocazioni dei compagni ed ex compagni di squadra deve essere più carina» · «non una
   scritta buttata lì»] CHI C'E' CON TE SI VEDE IN FACCIA. Stessi dati di convocati3243 (src/09), mostrati coi volti veri del catalogo
   (Volto2797), lo stemma del club che avete in comune e una riga di storia vera (club, stagioni insieme). Tre misure:
     · grande: Ritrovo3243 a schermo intero, SOLO la prima volta che ritrovi qualcuno in Nazionale (p.ritrovi3243, campo pigro), e
       dentro la scena dei convocati (prima chiamata / fase finale) come quadro «Facce conosciute»;
     · card: la pagina del diario porta volti e stemmi (r3243 sulla voce);
     · l'ex compagno comprato dal club: Arrivo3244 a schermo intero (una volta per stagione al massimo) e card nel mercato.
   Rosso window.__CPM_NO_G3243V: tornano la scritta e l'avviso di prima. */
/* [giro 4025 · PO-4252, Antonio 31/12 13:02 «Mi devi dare il tempo di leggere ritrovi x ex compagni»] i quadri da leggere (lista, reparto, facce conosciute, chi ritrovi) restano fermi
   finche' il giocatore tocca «Avanti»: niente tempo che scade, e un tocco qualunque non li chiude. Nei primi 0,7 s il tasto non risponde: e' il tocco dato alla scena prima.
   Vale anche per Ritrovo3243 e Arrivo3244. Rosso __CPM_NO_G4025. */
function _gLeggi(){return !(typeof window!=='undefined'&&window.__CPM_NO_G4025);}
const _ARMA_LEGGI=700;
function useArmato(chiave){const r=useRef(0);React.useLayoutEffect(()=>{r.current=performance.now();},[chiave]);return()=>!_gLeggi()||performance.now()-r.current>=_ARMA_LEGGI;}
/* il quadro fermo scorre se i nomi non ci stanno (telefono piccolo, testo grande), e dice che c'e' altro sotto */
function Leggi({children}){const rif=useRef(null),[altro,setAltro]=useState(false);
  const nato=useRef(performance.now());/* finche' i nomi entrano (animazione) l'invito non lampeggia */
  const vedi=()=>{const e=rif.current;if(e&&performance.now()-nato.current>850)setAltro(e.scrollHeight-e.clientHeight-e.scrollTop>6);};
  useEffect(()=>{const tm=setTimeout(vedi,950),e=rif.current,ro=e&&typeof ResizeObserver!=="undefined"?new ResizeObserver(vedi):null;if(ro){ro.observe(e);if(e.firstElementChild)ro.observe(e.firstElementChild);}return()=>{clearTimeout(tm);if(ro)ro.disconnect();};},[]);// eslint-disable-line
  return(<div style={{flex:1,minHeight:0,position:"relative",display:"flex",flexDirection:"column",margin:"0 -"+SP.lg+"px"}}>
    <div ref={rif} data-cpm="leggi" className="cpm-leggi" onScroll={vedi} onAnimationEnd={vedi} style={{flex:1,minHeight:0,overflowY:"auto",overflowX:"hidden",padding:"0 "+SP.lg+"px",display:"flex",flexDirection:"column"}}>{children}</div>
    {altro&&<div data-cpm="leggi-altro" aria-hidden style={{position:"absolute",left:0,right:0,bottom:0,height:52,display:"flex",alignItems:"flex-end",justifyContent:"center",pointerEvents:"none",background:"linear-gradient(rgba(4,8,18,0),rgba(4,8,18,.95))",color:_C2461.oro,fontSize:FS.small,fontWeight:FW.bold}}>Scorri, ce ne sono altri</div>}
  </div>);}
function _g3243v(){return !(typeof window!=='undefined'&&window.__CPM_NO_G3243V);}
function _club3243(id,n){try{return CLUBS.find(c=>c&&!c.isU18&&((id&&c.id===id)||(!id&&n&&c.n===n)))||null;}catch(_e){return null;}}
function _cog3243(n){const s=String(n||"").trim().split(/\s+/);return s.length>1?s.slice(1).join(" "):s[0]||"";}
/* la riga di storia: quanto e dove siete stati insieme */
function storia3243(x){const c=x.club||"";
  if(x.tipo==="compagno")return(x.anni>1?"Con te "+artClub1426(c,"a")+" da "+x.anni+" stagioni":"Tuo compagno "+artClub1426(c,"a"));
  return(x.anni>1?x.anni+" stagioni insieme ":"Una stagione insieme ")+artClub1426(c,"a");}
/* le persone da mostrare (massimo tre: prima i compagni di club, poi gli ex) e chi ritrovi per la prima volta */
function ritrovo3243(p){try{const C=convocati3243(p);const visti=new Set((p&&p.ritrovi3243)||[]);
  const nc=Math.min(C.club.length,C.ex.length?2:3);/* sempre almeno un ex, se c'e' */
  const L=C.club.slice(0,nc).map(x=>({...x,tipo:"compagno"})).concat(C.ex.slice(0,3-nc).map(x=>({...x,tipo:"ex"}))).map(x=>({n:x.nome,tipo:x.tipo,club:x.club,id:x.id||null,anni:x.anni||1,nuovo:!visti.has(x.nome)}));
  const vis=new Set(L.map(x=>x.n)),altri=_gLeggi()?C.club.concat(C.ex).map(x=>x.nome).filter(n=>!vis.has(n)):[];/* oltre i tre volti: gli altri si leggono per nome */
  return{persone:L,altri,nuovi:L.filter(x=>x.nuovo),tutti:C.club.length+C.ex.length};}catch(_e){return{persone:[],nuovi:[],tutti:0};}}
function segnaRitrovo3243(p,nomi){const v=(p.ritrovi3243||[]).slice();(nomi||[]).forEach(n=>{if(n&&!v.includes(n))v.push(n);});return{...p,ritrovi3243:v.slice(-60)};}
/* la frase di chi ritrovi: scelta dal seme, mai a caso */
function battuta3243(p,x){const h=Math.abs(hashStr((p&&p.name||"x")+"|bt3243|"+x.n+"|"+((p&&p.season)||1)));const c=x.club||"";
  const L=x.tipo==="compagno"?["Allora si parte insieme anche qui. Stessa stanza in ritiro?","Facciamoci vedere: poi domenica si torna "+artClub1426(c,"a")+".","Ci alleniamo insieme tutta la settimana, qui sappiamo già come trovarci."]
    :["Quanto tempo! Dai tempi "+artClub1426(c,"di")+" non sei cambiato per niente.","Ti ricordi "+artClub1426(c,"a")+"? Adesso giochiamo per tutto il Paese.","Finalmente di nuovo nella stessa squadra."];
  return L[h%L.length];}
/* compagni ed ex nella scena dei convocati (stessa forma di ritrovo3243) */
function compagniConvocati(p){try{return ritrovo3243(p).persone;}catch(_e){return[];}}
/* un volto con lo stemma del club che avete in comune */
function Faccia3243({x,h,eroe,solo}){const club=_club3243(x.id,x.club);const b=Math.max(22,Math.round(h*0.3));
  return(<div data-cpm="faccia3243" style={{position:"relative",width:h,flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center"}}>
    <div style={{position:"relative",width:h,height:h}}>
      <Volto2797 sagoma tipo="giocatore" chiave={x.n} voltoId={eroe&&eroe.voltoId} tinta="#2a3346" h={h} style={{WebkitMaskImage:"linear-gradient(#000 80%,transparent)",maskImage:"linear-gradient(#000 80%,transparent)"}}/>
      {club&&<div style={{position:"absolute",right:-2,bottom:Math.round(h*0.06),filter:"drop-shadow(0 3px 6px rgba(0,0,0,.55))"}}><TeamBadge team={club} size={b}/></div>}
    </div>
    {!solo&&<div style={{marginTop:2,maxWidth:h+16,...fsTV(FS.small,FW.bold),letterSpacing:"0.04em",textTransform:"uppercase",color:TINTE.testo,textAlign:"center",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",padding:"1px 8px",borderRadius:RAD.pill,background:"rgba(10,12,18,0.62)"}}>{_cog3243(x.n)}</div>}
  </div>);}
/* i volti uno accanto all'altro, alti quanto lo spazio che c'e' */
function Facce3243({persone,max=210}){const rif=useRef(null),[h,setH]=useState(0);const n=Math.max(1,persone.length);
  React.useLayoutEffect(()=>{const e=rif.current;if(!e)return;const f=()=>setH(Math.max(0,Math.min(max,e.clientHeight-(n>1?26:4),(e.clientWidth-(n-1)*12)/n)));f();if(typeof ResizeObserver==="undefined")return;const ro=new ResizeObserver(f);ro.observe(e);return()=>ro.disconnect();},[n,max]);
  return(<div ref={rif} data-cpm="facce3243" style={{flex:"1 1 0",minHeight:0,width:"100%",display:"flex",alignItems:"flex-end",justifyContent:"center",gap:12}}>
    {h>40&&persone.map(x=><Faccia3243 key={x.n} x={x} solo={n===1} h={Math.round(h)}/>)}</div>);}
/* una riga per persona: stemma, nome, storia */
function Righe3243({persone,chiaro}){return(<div data-cpm="righe3243" style={{marginTop:SP.sm}}>
  {persone.map(x=>{const club=_club3243(x.id,x.club);return(<div key={x.n} style={{display:"flex",alignItems:"center",gap:SP.md,padding:"8px 0",borderTop:"1px solid "+(chiaro?TINTE.bordo:"rgba(255,255,255,0.14)")}}>
    <span style={{flexShrink:0,width:34,display:"flex",justifyContent:"center"}}>{club?<TeamBadge team={club} size={32}/>:null}</span>
    <span style={{minWidth:0,flex:1}}><b style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.25,color:TINTE.testo,overflowWrap:"anywhere"}}>{x.n}</b>
      <span style={{display:"block",fontSize:FS.body,lineHeight:1.35,color:chiaro?TINTE.sec:TINTE.testo,overflowWrap:"anywhere"}}>{storia3243(x)}</span></span>
    <span style={{flexShrink:0,...fsTV(FS.caption,FW.bold),letterSpacing:"0.06em",textTransform:"uppercase",color:x.tipo==="ex"?TINTE.oro:TINTE.sec}}>{x.tipo==="ex"?"Ex":"Club"}</span>
  </div>);})}</div>);}
function Altri3243({altri}){return altri&&altri.length?(<div data-cpm="altri3243" style={{fontSize:FS.body,lineHeight:1.4,padding:"8px 0",borderTop:"1px solid rgba(255,255,255,0.14)",color:TINTE.testo,overflowWrap:"anywhere"}}><b style={{color:TINTE.oro}}>E poi</b> <span data-nomi>{altri.join(", ")}</span></div>):null;}
/* la frase detta da chi ritrovi, col suo volto piccolo */
function Battuta3243({x,testo}){return(<div data-cpm="battuta3243" style={{display:"flex",gap:10,alignItems:"flex-start",marginTop:SP.sm,padding:"10px 12px",borderRadius:RAD.lg,background:"rgba(16,20,29,0.72)",border:"1px solid rgba(255,255,255,0.14)"}}>
  <span style={{width:40,height:40,flexShrink:0,borderRadius:RAD.pill,overflow:"hidden",background:"#2a3346",display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 tipo="giocatore" chiave={x.n} tinta="#2a3346" h={40}/></span>
  <span style={{minWidth:0}}><b style={{display:"block",fontSize:FS.small,color:TINTE.oro,lineHeight:1.3}}>{_cog3243(x.n)}</b><span style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.35,color:TINTE.testo}}>«{testo}»</span></span></div>);}
/* LA PRIMA VOLTA CHE TI RITROVI CON LORO IN NAZIONALE: schermata intera, un tocco per andare al raduno */
function Ritrovo3243({player,persone,onChiudi}){const nation=(player&&player.nation)||"Italia",nd=(typeof NAT_DATA!=="undefined"&&NAT_DATA[nation])||{col:"#1e3a8a",col2:"#ffffff"};
  const armato=useArmato(0);const fatto=useRef(false);const chiudi=()=>{if(fatto.current||!armato())return;fatto.current=true;try{onChiudi&&onChiudi();}catch(_e){}};
  const uno=persone.length===1,x0=persone.find(x=>x.tipo==="ex")||persone[0];
  const titolo=uno?(persone[0].tipo==="ex"?"Ritrovi "+_cog3243(persone[0].n):"Con te c'è "+_cog3243(persone[0].n)):"Facce conosciute";
  useEffect(()=>{try{window.__CPM_RITROVO3243={n:persone.length,nomi:persone.map(x=>x.n)};}catch(_e){}},[]);// eslint-disable-line
  return(<Scena3000 cpm="ritrovo3243" z={9998} luogo="campo" club={{c:nd.col||"#1e3a8a",c2:nd.col2||"#ffffff"}} indietro={chiudi}
    sopra={<Facce3243 persone={persone}/>} occhiello={"Raduno della Nazionale · "+nation} titolo={titolo}
    piede={<Tasto3000 cpm="ritrovo3243-avanti" onClick={chiudi}>Al raduno</Tasto3000>}>
    <Righe3243 persone={persone}/><Altri3243 altri={ritrovo3243(player).altri}/>
    {x0&&<Battuta3243 x={x0} testo={battuta3243(player,x0)}/>}
  </Scena3000>);}
/* L'EX COMPAGNO CHE IL CLUB HA COMPRATO: schermata intera al centro sportivo */
function Arrivo3244({player,a,onChiudi}){const club=(player&&player.club)||{};const c={c:club.c||club.col||"#8e1f33",c2:club.c2||club.col2||"#f4f1ea"};
  const armato=useArmato(0);const fatto=useRef(false);const chiudi=()=>{if(fatto.current||!armato())return;fatto.current=true;try{onChiudi&&onChiudi();}catch(_e){}};
  const da=_club3243(a.daId,a.da),ins=_club3243(null,a.insieme);const x={n:a.nome,tipo:"ex",club:a.insieme,id:ins&&ins.id,anni:a.anni||1};
  const riga=(cl,t,s)=><div style={{display:"flex",alignItems:"center",gap:SP.md,padding:"8px 0",borderTop:"1px solid rgba(255,255,255,0.14)"}}><span style={{flexShrink:0,width:34,display:"flex",justifyContent:"center"}}>{cl?<TeamBadge team={cl} size={32}/>:null}</span><span style={{minWidth:0}}><b style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.25}}>{t}</b><span style={{display:"block",fontSize:FS.body,lineHeight:1.35}}>{s}</span></span></div>;
  const torna=!a.gia&&!!club.n&&a.insieme===club.n;/* «Torna» solo se ha gia' giocato in QUESTO club */
  const battuta=a.gia?"Guarda chi si rivede! Stavolta lo spogliatoio è lo stesso.":"Quando ho saputo che c'eri tu non ci ho pensato due volte.";
  useEffect(()=>{try{window.__CPM_ARRIVO3244={nome:a.nome};}catch(_e){}},[]);// eslint-disable-line
  return(<Scena3000 cpm="arrivo3244" z={9998} luogo="campo" club={c} indietro={chiudi}
    sopra={<Facce3243 persone={[{...x,id:(da&&da.id)||x.id,club:a.da||a.insieme}]} max={230}/>} occhiello={a.gia?"Spogliatoio · "+(club.n||""):"Centro sportivo · nuovo acquisto"} titolo={a.gia?"Di nuovo insieme":(torna?"Torna ":"Ritrovi ")+_cog3243(a.nome)}
    piede={<Tasto3000 cpm="arrivo3244-avanti" onClick={chiudi}>{a.gia?"Allo spogliatoio":torna?"Bentornato":"Benvenuto"}</Tasto3000>}>
    <div style={{marginTop:SP.sm}}>
      {!a.gia&&riga(da,"Arriva "+artClub1426(a.da,"da"),a.nome+(a.eta?", "+a.eta+" anni":"")+(a.da===a.insieme?" · "+((a.anni||1)>1?a.anni+" stagioni":"una stagione")+" insieme lì":""))}
      {(a.gia||a.da!==a.insieme)&&riga(ins,storia3243(x),a.gia?"Adesso giocate di nuovo insieme "+artClub1426(club.n||"","a")+".":"Da questa settimana è in rosa con te.")}
    </div>
    <Battuta3243 x={x} testo={battuta}/>
  </Scena3000>);}
/* la card piccola (diario, mercato): volti in fila e la riga di storia */
function Card3243({persone,testo}){if(!persone||!persone.length)return null;
  return(<div data-cpm="card3243" style={{display:"flex",flexDirection:"column",alignItems:"stretch",gap:6,marginTop:6,boxSizing:"border-box",width:"100%",minWidth:0,padding:"8px 10px",borderRadius:RAD.lg,background:TINTE.sup,border:"1px solid "+TINTE.bordo}}>
    <span style={{display:"flex",flexShrink:0,alignSelf:"flex-start"}}>{persone.slice(0,3).map((x,i)=>{return(<span key={x.n} style={{position:"relative",width:44,height:44,marginLeft:i?-10:0,borderRadius:RAD.pill,overflow:"hidden",background:"#2a3346",border:"2px solid "+TINTE.bordo,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
      <Volto2797 tipo="giocatore" chiave={x.n} tinta="#2a3346" h={44}/></span>);})}</span>
    <span style={{minWidth:0,flex:1}}>{persone.slice(0,3).map(x=>{const cl=_club3243(x.id||x.c,x.club);return(<span key={x.n} style={{display:"flex",alignItems:"flex-start",gap:6,minWidth:0,lineHeight:1.3,marginTop:2}}>
      {cl&&<span style={{flexShrink:0,display:"flex",marginTop:1}}><TeamBadge team={cl} size={16}/></span>}
      <span style={{minWidth:0,fontSize:FS.small,color:TINTE.testo,overflowWrap:"anywhere"}}><b>{x.n}</b>{testo?"":<span style={{color:TINTE.sec}}>{" · "+storia3243(x)}</span>}</span></span>);})}
      {testo&&<span style={{display:"block",fontSize:FS.small,color:TINTE.sec,lineHeight:1.35,marginTop:2}}>{testo}</span>}</span></div>);}
if(typeof window!=='undefined'){try{window.__CPM_RITROVO3243F={ritrovo:ritrovo3243,segna:segnaRitrovo3243,storia:storia3243,battuta:battuta3243};}catch(_e){}}
/* [giro 3988 · PO-4215, 3989 · PO-4216, 3990 · PO-4217, Antonio 31/12 «Anche le convocazioni all'europeo devono essere spettacolari, non solo ai
   mondiali, mentre per le altre competizioni tipo la Coppa delle Nazioni meno spettacolari ma sempre carine. Non deve partire una competizione
   senza la diramazione delle convocazioni e soprattutto quali compagni o ex compagni di squadra incontrerò nella competizione.»]
     · EUROPEO E MONDIALE: la stessa scena grande (salotto, lista, maglia, girone) apre ora con la sigla del torneo, ognuno la sua (stelle d'oro
       sul blu l'Europeo, il globo il Mondiale), e chiude con «chi ritrovi»: i compagni di oggi e gli ex nelle Nazionali che incontri;
     · VERSIONE BREVE (circa dieci secondi): Coppa delle Nazioni e prima gara di ogni ciclo di qualificazione. Apertura, il tuo reparto col tuo
       nome, chi parte con te, le avversarie in ordine con chi ritrovi. Agli ottavi e ai quarti solo il quadro di chi ritrovi, se c'e' qualcuno;
     · SEMPRE: la lista esce anche se la gara si simula, se sei infortunato (senza di te, col motivo) e, in estate, se non sei stato chiamato.
   Una volta per edizione, con le chiavi del giro 848 (convocazioni848.tornei): nessun campo nuovo. Le amichevoli restano un avviso.
   Sul banco (?cpmtest=1) la versione breve si accende con window.__CPM_SCENE3988: i controlli che giocano la Nazionale misurano altro.
   Rosso window.__CPM_NO_G3988 = com'era. */
function _g3988(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G3988);}catch(_e){return true;}}
function _breve3988(){return _g3988()&&_g848()&&_g2461()&&!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&!window.__CPM_SCENE3988);}
const COMP3988={Europeo:{sigla:"EURO",col:"#1b4fc0",tipo:"europeo"},Mondiale:{sigla:"MND",col:"#f5c542",tipo:"mondiale"},"Coppa delle Nazioni":{sigla:"CdN",col:"#12a08f",tipo:"nazioni"},"Coppa del Sudamerica":{sigla:"SUD",col:"#f5c542",tipo:"sudamerica"},"Qualificazioni Europeo":{sigla:"Q·EUR",col:"#6f78e0",tipo:"nazioni"},"Qualificazioni Mondiale":{sigla:"Q·MND",col:"#6f78e0",tipo:"nazioni"}};
const EU3988=["Italia","Spagna","Francia","Germania","Inghilterra","Portogallo","Olanda","Belgio"];
/* le gare che restano, con l'etichetta della giornata */
function _gare3988(L){return(L||[]).filter(Boolean).slice(0,4).map((n,i)=>({n,gara:(i+1)+"ª gara"}));}
/* chi potresti trovare piu' avanti: solo le Nazionali che possono ancora capitare nei turni a eliminazione */
function dopo3989(p,tipo,gruppo){try{const c=p.cammino440,via=new Set([p.nation||"Italia",...(gruppo||[]),...((c&&c.tipo===tipo&&c.sT===(p.season||1)&&c.squadre)||[])]);
  return incroci3989(p,(tipo==="Europeo"?EU3988:tipo===SUD4140?POOL4140:Object.keys(NAT_DATA).filter(n=>n===p.nation||!_SOLOSA4140.includes(n))).filter(n=>!via.has(n))).filter(x=>x.persone.length);}catch(_e){return[];}}
/* la competizione che comincia adesso con la sua lista breve, o null. Pura */
function breve3988(p,k,senza){try{if(!_breve3988()||!p||(p.proStatus||"u18")!=="pro")return null;const s=p.season||1,fatte=(p.convocazioni848||{}).tornei||[];let comp=null,chiave=null,avv=[],solo=false,turno="";
  if(k.tipo==="nationsCup"){const q=p.nationsCupQueue||{};if((q.matchIdx||0)>0)return null;comp="Coppa delle Nazioni";chiave=comp+"|"+(q.season||s);avv=_gare3988((q.opponents||[]).slice(0,3));}
  else if(k.tipo==="euroMondiale"){const em=p.euroMondiale||{},t=em.type;if(!emGrande4140(t))return null;
    if(em.phase==="qualificazioni"){comp="Qualificazioni "+t;chiave=comp+"|"+(em.season||s);avv=_gare3988([...new Set((em.qualOpponents||[]).slice(em.qualMatchIdx||0))]);}
    else if(em.phase==="group"){if(!senza)return null;comp=t;chiave=t+"|"+(em.season||s)+"|senza";avv=_gare3988((em.groupOpponents||[]).slice(em.groupMatchIdx||0));}
    else{if(senza||(em.koPhase!=="r16"&&em.koPhase!=="quarti"))return null;comp=t;solo=true;turno=em.koPhase==="r16"?"Ottavi di finale":"Quarti di finale";chiave=t+"|"+(em.season||s)+"|"+em.koPhase;avv=[{n:k.opp||em.koOpponent,gara:turno}];if(!incroci3989(p,avv)[0].persone.length)return null;}}
  else if(k.tipo==="national"){const md=(p.calendar||[]).find(m=>m&&m.type==="national"&&!m.played&&m.week===(p.week||1)&&m.q440);if(!md)return null;const c=p.cammino440||{},t=(/(Mondiale|Europeo)/.exec(md.competition||"")||[])[1]||c.tipo;if(t!=="Europeo"&&t!=="Mondiale")return null;
    comp="Qualificazioni "+t;chiave=comp+"|"+(c.sT||s);const w=p.week||1;avv=_gare3988([...new Set((c.turni||[]).filter(x=>x&&!x.ris&&(x.s>s||(x.s===s&&x.w>=w))).map(x=>x.avv))]);if(!avv.length)avv=[{n:k.opp,gara:"1ª gara"}];}
  if(!chiave||fatte.includes(chiave))return null;return{comp,chiave,avv,solo,turno};}catch(_e){return null;}}
const _SOLOSA4140=["Ecuador","Paraguay","Perù","Venezuela","Bolivia"];/* non sono fra le 32 del Mondiale */
const PER3988={Europeo:"l'Europeo",Mondiale:"il Mondiale","Coppa del Sudamerica":"la Coppa del Sudamerica","Coppa delle Nazioni":"la Coppa delle Nazioni","Qualificazioni Europeo":"le qualificazioni all'Europeo","Qualificazioni Mondiale":"le qualificazioni al Mondiale",Amichevoli:"la sosta delle Nazionali"};
function _per3988(comp){return PER3988[comp]||comp;}
/* i dati della scena breve: gli stessi della scena grande (rosa vera, CT, compagni), piu' le avversarie con chi ritrovi */
function dati3988(p,b,opp,senza){const base=scena2461(p,{opp:opp||""},{torneo:null,comp:b.comp,...(senza?{fuori:1,motivo:senza}:{})});if(!base)return null;
  return{titolo:b.solo?b.comp+" · "+b.turno:senza?"Lista per "+_per3988(b.comp)+": senza di te":"Convocato per "+_per3988(b.comp),k848:1,
    scena2461:{...base,tipo:"breve",nome:b.comp,solo:b.solo?1:0,turno:b.turno||"",incroci:senza?[]:incroci3989(p,b.avv),avversarie:senza?0:b.avv.length}};}
/* chi non c'e' e perche': infortunato, senza squadra, oppure la regola vera del CT */
function motivo3988(p,minimo){const soglia=(NAT_CALL_LEVEL_1485[p.nation||"Italia"]||72)-8,o=Math.round(p.ovr||60),caps=p.nationalCaps||0;
  if(assente1482(p))return"Sei infortunato: il CT parte senza di te. Prima guarisci, poi ti aspetta.";if(p.contractExpired)return"Sei senza squadra: il CT chiama solo chi gioca in un club.";
  if(o<soglia)return"Al CT serve un valore di almeno "+soglia+": tu sei a "+o+".";
  if(caps<minimo)return(caps?"Hai solo "+caps+(caps===1?" presenza":" presenze")+" in Nazionale":"Non hai ancora presenze in Nazionale")+": il CT ha scelto chi ne ha di più.";return"Il CT ha scelto altri: fagli cambiare idea sul campo.";}
/* in estate il torneo comincia e tu non sei nel gruppo: la lista esce lo stesso, una volta per edizione. Dove c'e' la scena del salotto
   (fuoriLista3247: la convocazione era alla portata) vale quella; qui tutti gli altri professionisti. Mai dopo l'addio alla Nazionale */
function fuoriBreve3988(p){try{if(!_breve3988()||!p||(p.proStatus||"u18")!=="pro"||(p.week||1)<=38||p.addioNaz441)return null;const s=p.season||1,nat=p.nation||"Italia";if(!NAT_CLUB_DATA[nat])return null;const t=natTorneo706(s,nat);if(!t)return null;
  const cdn=t==="Coppa delle Nazioni",em=p.euroMondiale,q=p.nationsCupQueue,wm=p.worldMemory||[],k=t+"|"+s+"|fuori";if(((p.convocazioni848||{}).tornei||[]).includes(k))return null;
  if(cdn){if((q&&(q.season||s)===s)||wm.some(m=>m&&m.type==="nations_cup"&&m.season===s))return null;if((p.nationalCaps||0)>=2&&!p.contractExpired&&!assente1482(p))return null;}
  else if(t===SUD4140){if((em&&em.season===s)||(q&&(q.season||s)===s)||wm.some(m=>m&&(m.type==="euro_mondiale"||m.type==="nations_cup")&&m.season===s))return null;if((p.nationalCaps||0)>=3&&!p.contractExpired)return null;}/* [giro 4140] niente qualificazioni: il gruppo lo decide solo il CT */
  else{const c=p.cammino440;if((em&&em.season===s)||wm.some(m=>m&&m.type==="euro_mondiale"&&m.season===s))return null;if(!c||c.sT!==s||!c.fatto||!(c.esito&&c.esito.q)||c.tipo!==t)return null;}
  const motivo=motivo3988(p,cdn?2:3),dati=dati3988(p,{comp:t,avv:[]},"",motivo);return dati?{chiavi:["t:"+k],torneo:t,motivo,dati}:null;}catch(_e){return null;}}
/* [giro 4026 · PO-4253, Antonio 31/12 «prima della scena della convocazione, già c'era gioca partita X e quello è uno spoiler»] FINCHÉ LA LISTA NON È USCITA NIENTE LA RIVELA.
   attesa4026: la lista che sta per uscire ({nome,per,pronta,fuori?,r}) per chi e' chiamato e per chi non lo e', con le stesse parole. vela4026: il giocatore come lo si puo' mostrare
   prima della lista (senza la gara e senza il torneo): la leggono la Home, il calendario, le schede, il commento e i racconti della settimana. Tutto puro. Rosso __CPM_NO_G4026. */
function _g4026(){try{return _breve3988()&&!(typeof window!=='undefined'&&window.__CPM_NO_G4026)&&!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&!window.__CPM_SCENE4026);}catch(_e){return false;}}
const _viste4026=p=>((p&&p.convocazioni848)||{}).tornei||[];
/* la gara della Nazionale in calendario che la lista non ha ancora annunciato: la prima di un ciclo di qualificazione, o la prima chiamata di sempre */
function coperta4026(p,m){if(!m||m.type!=="national"||m.played)return false;if(!(p.nationalCaps||0)&&!(p.convocazioni848||{}).prima)return true;if(!m.q440)return false;
  const t=(/(Mondiale|Europeo)/.exec(m.competition||"")||[])[1]||(p.cammino440||{}).tipo;return !!t&&!_viste4026(p).includes("Qualificazioni "+t+"|"+(m.s440||(p.cammino440||{}).sT||p.season||1));}
/* la sosta di questa settimana aspetta la sua lista? {comp,chiave} o null. chiamato: la gara va in calendario; altrimenti al massimo una lista senza di te per ciclo (o per stagione) */
function sosta4026(p,w,chiamato){if(!_g4026())return null;const s=p.season||1,V=_viste4026(p),em=p.euroMondiale,c=p.cammino440,t=typeof turnoSosta440==='function'?turnoSosta440(p,s,w):null;
  if(t&&c){const comp="Qualificazioni "+c.tipo,k=comp+"|"+c.sT;if(V.includes(k)||(!chiamato&&(V.includes(k+"|fuori")||(em&&em.active&&!em.done&&em.phase==="qualificazioni"))))return null;return{comp,chiave:k+(chiamato?"":"|fuori")};}
  if((p.nationalCaps||0)>0||(p.convocazioni848||{}).prima)return null;const k="Amichevoli|"+s+"|fuori";return !chiamato&&V.includes(k)?null:{comp:"Amichevoli",chiave:k};}
const _mem4026=new WeakMap();
function _calc4026(p){try{if(!_g4026()||!p||(p.proStatus||"u18")!=="pro")return null;const w=p.week||1,s=p.season||1,est=w>38,viva=est||!!p.weekLived,q=p.nationsCupQueue,em=p.euroMondiale;
  const chiama=(tipo,opp,nome)=>{const r=convocazione848(p,{tipo,opp:opp||"Avversario"});return r&&r.grande&&r.dati&&r.dati.scena2461?{tipo,opp,nome,per:_per3988(nome),r,pronta:viva}:null;};
  if(q&&q.active&&!q.done){if((q.matchIdx||0)>0||_viste4026(p).includes("Coppa delle Nazioni|"+(q.season||s)))return null;return _ncqInAttesa(q,p)?null:chiama("nationsCup",(q.opponents||[])[0],"Coppa delle Nazioni");}
  if(em&&em.active&&!em.done&&!_emInAttesa(em,p)){const k=(em.phase==="qualificazioni"?"Qualificazioni ":"")+em.type+"|"+(em.season||s),V=_viste4026(p);
    if((em.phase!=="qualificazioni"&&em.phase!=="group")||V.includes(k)||V.includes(k+"|senza"))return null;
    return em.phase==="group"?chiama("euroMondiale",(em.groupOpponents||[])[em.groupMatchIdx||0],em.type):chiama("euroMondiale",(em.qualOpponents||[])[em.qualMatchIdx||0],"Qualificazioni "+em.type);}
  if(est){const r=fuoriLista3247(p)||fuoriBreve3988(p);return r?{fuori:1,nome:r.torneo,per:_per3988(r.torneo),r,pronta:true}:null;}
  if(p.injured)return null;
  const m=(p.calendar||[]).find(x=>x&&x.week===w&&coperta4026(p,x));if(m){const t=m.q440&&(/(Mondiale|Europeo)/.exec(m.competition||"")||[])[1];return chiama("national",m.opponentName,t?"Qualificazioni "+t:"Amichevoli");}
  const L=p.lista4026;if(L&&L.motivo&&L.s===s&&L.w===w&&!_viste4026(p).includes(L.chiave)){const dati=dati3988(p,{comp:L.comp,avv:[]},"",L.motivo);return dati?{fuori:1,nome:L.comp,per:_per3988(L.comp),pronta:viva,r:{chiavi:["t:"+L.chiave],torneo:L.comp,per:_per3988(L.comp),motivo:L.motivo,dati}}:null;}
  return null;}catch(_e){return null;}}
function attesa4026(p){if(!p||!_g4026())return null;if(!_mem4026.has(p))_mem4026.set(p,{});const M=_mem4026.get(p);if(M.a===undefined)M.a=_calc4026(p);return M.a;}
function vela4026(p){if(!p||!_g4026()||(p.proStatus||"u18")!=="pro")return p;try{const a=attesa4026(p),M=_mem4026.get(p);if(M.v)return M.v;const w=p.week||1,s=p.season||1,em=p.euroMondiale,V=_viste4026(p),sua=t=>!!a&&!a.fuori&&a.tipo===t;
    const cal=(p.calendar||[]).filter(m=>!(coperta4026(p,m)&&((m.week||0)>w||((m.week||0)===w&&sua("national"))))),n={};if(cal.length!==(p.calendar||[]).length)n.calendar=cal;
    if(sua("nationsCup"))n.nationsCupQueue=null;
    /* la fase finale qualificata ma ancora lontana: che la nazione ci va si sa, che ci vai tu no */
    if(sua("euroMondiale")||(em&&em.active&&!em.done&&_emInAttesa(em,p)&&(em.phase==="group"||(em.phase==="qualificazioni"&&em.qualDone&&em.qualQualified))&&!V.includes(em.type+"|"+(em.season||s)))||(em&&em.active&&!em.done&&_emInAttesa(em,p)&&em.phase==="qualificazioni"&&!em.qualDone&&!(em.qualMatchIdx||0)&&!V.includes("Qualificazioni "+em.type+"|"+(em.season||s))))n.euroMondiale=null;
    M.v=Object.keys(n).length?{...p,...n}:p;_mem4026.set(M.v,{a,v:M.v});return M.v;}catch(_e){return p;}}
/* la lista si e' aperta: la riga di registro rimasta in attesa si scrive adesso, e in campo non si ripete l'avviso */
/* [giro 4088 · PO-4315, Antonio 01/01 «la parata con i tifosi del club, dopo una stagione di trofei, deve avvenire prima della competizione con la nazionale
   e non dopo, altrimenti non ha senso»] Prima la parata viveva solo nella fine stagione, che si chiude DOPO l'estate: negli anni con Europeo, Mondiale o Coppa
   delle Nazioni l'ordine era campionato → lista del CT → torneo → parata. Ora alla W.39, se il club ha vinto (stesse regole della fine stagione: primo in
   classifica o coppa europea; da svincolato niente) e il torneo della Nazionale deve ancora cominciare (la lista e' in attesa, o nessuna gara giocata), il
   tasto grande porta prima alla parata; vista, p.parata4088 = stagione e la fine stagione non la ripete. Torneo gia' cominciato (salvataggi di prima): la
   parata resta a fine stagione, come prima. Negli anni senza torneo niente cambia. Rosso __CPM_NO_G4088. */
function _g4088(){return !(typeof window!=='undefined'&&window.__CPM_NO_G4088);}
function vista4088(p,s){return _g4088()&&!!p&&p.parata4088!=null&&p.parata4088===(s==null?(p.season||1):s);}
function parata4088(p){try{if(!_g4088()||!p||(p.proStatus||"u18")!=="pro"||(p.week||1)<=38)return null;const sn=p.season||1;
    if((p.seasonClosedAt||0)===sn||vista4088(p,sn)||(typeof svincAnno1353==='function'&&svincAnno1353(p,sn)))return null;
    const st=ordinaClassifica259(p.standings||[],(a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf),c=p.club||{},i=st.findIndex(t=>t.id===(c.id||c.n)||(t.n||t.name)===(c.n||c.name));
    const camp=i===0&&st.some(t=>(t.played||0)>0),eu=!!(p.euro&&p.euro.champion);if(!camp&&!eu)return null;
    const q=p.nationsCupQueue,em=p.euroMondiale;let t=null;
    if(q&&q.active&&!q.done){if(!(q.matchIdx||0))t="la Coppa delle Nazioni";}
    else if(em&&em.active&&!em.done){if(em.phase==="group"&&!(em.groupMatchIdx||0)&&!(em.matches||[]).length&&!_emInAttesa(em,p))t=(em.type==="Mondiale"?"il Mondiale":em.type===SUD4140?"la Coppa del Sudamerica":"l'Europeo");}/* torneo gia' cominciato: la parata resta a fine stagione */
    else{const a=typeof attesa4026==='function'?attesa4026(p):null;if(a&&a.nome)t=/Mondiale/.test(a.nome)?"il Mondiale":/Europeo/.test(a.nome)?"l'Europeo":/Sudamerica/.test(a.nome)?"la Coppa del Sudamerica":/Nazioni/.test(a.nome)?"la Coppa delle Nazioni":"il torneo della Nazionale";}
    if(!t)return null;
    const di={"l'Europeo":"dell'Europeo","il Mondiale":"del Mondiale","la Coppa delle Nazioni":"della Coppa delle Nazioni","la Coppa del Sudamerica":"della Coppa del Sudamerica"}[t]||"del torneo della Nazionale";
    return{season:sn,club:c,camp,euroWin:eu,torneo:t,di,isChampion:camp,euro:eu?p.euro:null};}catch(_e){return null;}}
/* la parata vista: la riga di registro e il diario dicono che e' venuta prima della partenza */
function fatta4088(p,d){if(!d)return p;const n=(d.club&&(d.club.n||d.club.name))||"club",sn=d.season||p.season||1,cosa=d.camp&&d.euroWin?"scudetto e coppa europea":d.euroWin?"la coppa europea":"lo scudetto";
  return{...p,parata4088:sn,log:[`🚌 Parata con i tifosi del ${n} per ${cosa}: adesso ${d.torneo}.`,...(p.log||[])].slice(0,60),
    diary:capDiary([...(p.diary||[]),{season:sn,week:39,type:"parata4088",e:"🚌",headline:"La città in festa",body:`Parata del ${n} per ${cosa}, prima di partire per ${d.torneo}.`,color:TH.goldText}])};}
function rivela4026(p){const L=p.lista4026,n={...p,vista4026:(p.season||1)+"|"+(p.week||1)};delete n.lista4026;return L&&L.log?{...n,log:[L.log,...(p.log||[])].slice(0,60)}:n;}
/* nella Home, al posto della prossima partita: la stessa carta per tutti */
function Lista4026({player,per,nome}){const nd=NAT_DATA[player.nation||"Italia"]||{flag:"🏳️"};
  return(<section data-cpm="lista4026" style={{marginBottom:_sb(SP.md),padding:"18px 18px 16px",borderRadius:RAD.xl,background:TINTE.sup,border:"1px solid "+TINTE.bordo,display:"flex",flexDirection:"column",gap:SP.sm}}>
    <span style={{display:"flex",alignItems:"center",gap:SP.md}}><span aria-hidden="true" style={{fontSize:44,lineHeight:1}}>{nd.flag}</span><span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",fontSize:FS.small,color:TINTE.sec,lineHeight:1.3}}>{nome}</span><span style={{display:"block",...fsTV(FS.display,FW.black),lineHeight:1.05,color:TINTE.testo,overflowWrap:"anywhere"}}>Sta per uscire la lista del CT</span></span></span>
    <span style={{fontSize:FS.body,color:TINTE.testo,lineHeight:1.4}}>{"Il CT annuncia chi va e chi resta a casa per "+per+". Ci sarà il tuo nome?"}</span>
  </section>);}
/* i volti di chi si vedra' si preparano prima: mai un volto che manca */
function scaldaVolti3988(S){try{if(!S)return;const L=[...(S.compagni||[]),...[].concat(...(S.incroci||[]).concat(S.dopo||[]).map(x=>x.persone))].slice(0,14);if(!L.length)return;
  const vai=()=>{VOLTI23.ascolta.delete(vai);L.forEach(x=>{const u=voltoUrl("giocatore",x.n);if(u){prendiVolto3003(u);ritaglia2797(u,"#2a3346",undefined,1).catch(()=>{});}});};
  if(VOLTI23.idx)vai();else{VOLTI23.ascolta.add(vai);_caricaVolti23();}}catch(_e){}}
function Emblema3988({nome,size=150}){const r=React.useRef(null);React.useEffect(()=>{const c=r.current;if(!c)return;try{const g=c.getContext("2d");g.clearRect(0,0,320,320);emblemaComp1360(g,160,160,146,COMP3988[nome]||COMP3988["Coppa delle Nazioni"]);}catch(_e){}},[nome]);
  return <_CANVAS3981 ref={r} data-cpm="emblema3988" width={320} height={320} style={{width:size,height:size,display:"block",filter:"drop-shadow(0 14px 30px rgba(0,0,0,.55))"}}/>;}
/* la sigla del torneo: l'Europeo e' una corona di dodici stelle d'oro che si compone sul blu, il Mondiale un globo con le orbite d'oro */
function Sigla3988({S}){const eu=S.torneo==="Europeo",su=S.torneo===SUD4140,oro="#f5c542",R=122,naz=(eu?EU3988:su?SA4140:["Brasile","Argentina","Francia","Spagna","Giappone","Marocco","Stati Uniti","Senegal","Australia"]).filter(n=>n!==S.nation);
  const st="M0-10 2.5-3.2 9.5-3.1 3.9 1.2 5.9 8.1 0 4 -5.9 8.1 -3.9 1.2 -9.5-3.1 -2.5-3.2Z";
  return(<div data-cpm="sigla3988" data-torneo={S.torneo} style={{position:"relative",width:300,height:300,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,...((typeof window!=="undefined"&&window.innerHeight<700)?{transform:"scale(.78)",margin:"-44px 0 -30px"}:{})}}>
    <span style={{position:"absolute",inset:-90,borderRadius:RAD.pill,background:"radial-gradient(circle,"+(eu?"rgba(46,108,240,.75)":su?"rgba(30,170,90,.7)":"rgba(245,197,66,.42)")+" 0%,"+(eu?"rgba(18,48,140,.45)":su?"rgba(8,84,44,.45)":"rgba(140,96,20,.25)")+" 42%,rgba(4,8,18,0) 70%)",animation:"cpm2461In .8s ease-out both"}}/>
    {Array.from({length:10},(_, i)=><span key={"r"+i} style={{position:"absolute",left:"50%",top:"50%",width:4,height:230,marginLeft:-2,transformOrigin:"50% 0",transform:"rotate("+i*36+"deg)",background:"linear-gradient(180deg,"+(eu?"rgba(150,190,255,.0)":"rgba(255,226,140,0)")+" 30%,"+(eu?"rgba(150,190,255,.35)":"rgba(255,226,140,.32)")+" 60%,rgba(255,255,255,0))",animation:"cpm3988Raggio 2.6s ease-in-out "+(i%5)*0.16+"s infinite alternate"}}/>)}
    <svg width="300" height="300" viewBox="-150 -150 300 300" aria-hidden style={{position:"absolute",inset:0,overflow:"visible"}}>
      {su?<g style={{animation:"cpm3988Gira 40s linear infinite",transformOrigin:"0 0"}}>{/* [giro 4140] il sole che gira: sedici raggi, uno lungo e uno corto */}{Array.from({length:16},(_, i)=><g key={i} transform={"rotate("+i*22.5+")"}><path d={i%2?"M-5 -94 L0 -116 L5 -94Z":"M-8 -94 L0 -134 L8 -94Z"} fill={oro} style={{animation:"cpm3988Stella .55s cubic-bezier(.2,.9,.3,1.3) "+(0.15+i*0.06).toFixed(2)+"s both"}}/></g>)}</g>
        :eu?<g style={{animation:"cpm3988Gira 26s linear infinite",transformOrigin:"0 0"}}>{Array.from({length:12},(_, i)=>{const a=i*Math.PI/6-Math.PI/2;return <g key={i} transform={"translate("+(Math.cos(a)*R).toFixed(1)+" "+(Math.sin(a)*R).toFixed(1)+")"}><path d={st} fill={oro} style={{animation:"cpm3988Stella .55s cubic-bezier(.2,.9,.3,1.3) "+(0.15+i*0.09).toFixed(2)+"s both"}}/></g>;})}</g>
        :[[0,"26s"],[60,"32s"],[120,"38s"]].map(([g,d],i)=><g key={i} transform={"rotate("+g+")"}><ellipse rx={138} ry={52} fill="none" stroke={oro} strokeWidth="1.6" strokeDasharray="700" opacity=".8" style={{animation:"cpm3988Orbita 1.3s ease-out "+(0.2+i*0.25)+"s both"}}/><circle r="5" fill={oro}><animateMotion dur={(3+i*0.7)+"s"} repeatCount="indefinite" path="M-138 0A138 52 0 1 1 138 0A138 52 0 1 1 -138 0"/></circle></g>)}
    </svg>
    <div style={{position:"relative",animation:"cpm2461Flip .9s cubic-bezier(.2,0,0,1) .35s both"}}><Emblema3988 nome={S.torneo} size={156}/></div>
    <div style={{position:"absolute",left:0,right:0,bottom:-44,display:"flex",justifyContent:"center",gap:7}}>{naz.slice(0,8).map((n,i)=><span key={n} style={{fontSize:FS.h,lineHeight:1,animation:"cpm2461In .4s ease-out "+(0.9+i*0.09).toFixed(2)+"s both"}}>{(NAT_DATA[n]||{}).flag}</span>)}</div>
  </div>);}
/* una persona che ritrovi: volto, stemma del club in comune, storia */
function Persona3989({x,i=0,stretta}){const cl=_club3243(x.id,x.club),f=stretta?34:46;return(<div data-cpm="persona3989" data-nome={x.n} data-naz={x.naz} style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0,animation:"cpm2461In .4s ease-out "+(0.35+i*0.18).toFixed(2)+"s both"}}>
  <span style={{width:f,height:f,flexShrink:0,borderRadius:RAD.pill,overflow:"hidden",background:"#2a3346",border:"2px solid "+(x.tipo==="ex"?_C2461.oro:"#7dd3fc"),display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo="giocatore" chiave={x.n} tinta="#2a3346" h={f}/></span>
  <span style={{minWidth:0,flex:1,textAlign:"left"}}><b style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.2,color:_C2461.testo,overflowWrap:"anywhere"}}>{x.n}</b>
    <span style={{display:"block",fontSize:FS.small,lineHeight:1.3,color:_C2461.testo,...(stretta?{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}:{overflowWrap:"anywhere"})}}>{storia3243(x)}</span></span>
  {cl&&<span style={{flexShrink:0,display:"flex"}}><TeamBadge team={cl} size={stretta?22:28}/></span>}
</div>);}
/* le avversarie nell'ordine delle gare, sotto ognuna chi ritrovi */
function Avversarie3989({S,tutte}){const L=(S.incroci||[]).filter(x=>tutte||x.persone.length),g=L.filter(x=>x.persone.length).length,n=L.reduce((a,x)=>a+x.persone.length,0),per=_gLeggi()?99:g===1?3:n>4?1:2/* [giro 4025] il quadro aspetta e scorre: tutti col volto, il nome intero e la storia */,st=typeof window!=="undefined"&&window.innerHeight<700&&g>1,_a=st?5:SP.sm;let j=0;/* schermi bassi: righe piu' strette */
  return(<div data-cpm="avversarie3989" style={{display:"flex",flexDirection:"column",gap:_a,maxWidth:380,width:"100%",margin:"0 auto"}}>
    {L.map((x,i)=>(<div key={x.n} style={{padding:_a+"px "+SP.md+"px",borderRadius:RAD.md,background:"rgba(6,11,24,0.82)",border:"1px solid "+(x.persone.length?"rgba(252,211,77,0.55)":_C2461.riga),animation:"cpm2461In .4s ease-out "+(0.12+i*0.22).toFixed(2)+"s both"}}>
      <div style={{display:"flex",alignItems:"center",gap:SP.sm}}><span style={{fontSize:FS.h,lineHeight:1}}>{x.f}</span><b style={{flex:1,minWidth:0,textAlign:"left",fontSize:FS.bodyLg,color:_C2461.testo,overflowWrap:"anywhere"}}>{x.n}</b>{x.gara&&!S.solo&&<span style={{fontSize:FS.caption,fontWeight:FW.black,color:_C2461.oro,textTransform:"uppercase",whiteSpace:"nowrap"}}>{x.gara}</span>}</div>
      {x.persone.length>0&&<div style={{display:"flex",flexDirection:"column",gap:_a,marginTop:_a,paddingTop:_a,borderTop:"1px solid "+_C2461.riga}}>{x.persone.slice(0,per).map(y=><Persona3989 key={y.n} stretta={st} x={y} i={i+(j++)}/>)}{x.persone.length>per&&<span data-cpm="anche3989" style={{fontSize:FS.small,lineHeight:1.35,color:_C2461.testo,textAlign:"left",overflowWrap:"anywhere"}}><b style={{color:_C2461.oro}}>E poi</b> <span data-nomi>{x.persone.slice(per).map(y=>_cog3243(y.n)).join(", ")}</span></span>}</div>}
    </div>))}
  </div>);}
function _quanti3989(S){return(S&&S.incroci||[]).reduce((a,x)=>a+x.persone.length,0);}
function _titolo3989(S){const L=[].concat(...(S.incroci||[]).map(x=>x.persone)),n=L.length;if(n===1)return"Ritrovi "+_cog3243(L[0].n)+" da avversario";return L.every(x=>x.tipo==="ex")?"Ritrovi "+n+" ex compagni":L.every(x=>x.tipo==="compagno")?n+" compagni diventano avversari":"Ritrovi "+n+" facce conosciute";}
if(typeof window!=='undefined'){window.__CPM_F3988={breve:breve3988,fuori:fuoriBreve3988,incroci:(p,a)=>incroci3989(p,a),dopo:dopo3989};}
function scena2461(p,k,info){try{if(!_g2461()||!p)return null;
  const nation=p.nation||"Italia",nd=NAT_DATA[nation]||{flag:"🏳️",col:"#1e3a8a",col2:"#ffffff"};
  const club=(typeof NAT_CLUB_DATA!=="undefined"&&NAT_CLUB_DATA[nation])||{id:"xx-nt",nat:nd.flag};
  let ros=[];try{ros=generateTeamRoster(club,p.season||1,true)||[];}catch(_e){ros=[];}
  const rep0=_rep947(p.position||"Attaccante"),rep=(typeof window!=='undefined'&&window.__CPM_NO_GRUOLO3990)?(rep0==="J"?"C":rep0):"A";/* [Antonio 31/12 «non sono mai un centrocampista ma un attaccante!»] l'eroe sta sempre fra gli attaccanti: una sigla non riconosciuta («ATT») cadeva fra i centrocampisti */
  const G={P:[],D:[],C:[],A:[]};
  ros.forEach(q=>{if(!q||!q.name||q.name===p.name)return;const r=_rep947(q.role);G[r==="J"?"C":r].push({n:q.name,c:q.club||""});});
  if(info.fuori){/* [giro 3247] fuori dalla lista: la rosa resta intera, il suo posto e' di un altro */}else{if(G[rep].length){let via=G[rep].length-1;if(!(typeof window!=='undefined'&&window.__CPM_NO_GRUOLO3990)){const amici=new Set((compagniConvocati(p)||[]).map(x=>x.n||x.name));while(via>0&&amici.has(G[rep][via].n))via--;if(amici.has(G[rep][via].n))via=G[rep].length-1;}G[rep].splice(via,1);}/* il posto dell'eroe: la lista resta della sua lunghezza; non esce chi e' «con te in Nazionale» (M. Sodano mancava dalla lista e compariva sotto) */
  const meta=Math.floor(G[rep].length/2);G[rep].splice(meta,0,{n:p.name||"Tu",c:(p.club&&p.club.n)||"",eroe:true});}
  const ct=(typeof ctDiNazione==="function"&&ctDiNazione(nation,p.season||1))||null;
  const nomiOpp=(info.gruppo||[]).map(o=>typeof o==="string"?o:(o&&(o.n||o.name))||"").filter(Boolean).slice(0,3);
  return{...(info.avv3989?{incroci:incroci3989(p,info.avv3989),dopo:info.dopo3989?dopo3989(p,info.dopo3989,(info.gruppo||[])):[]}:{}),compagni:compagniConvocati(p),altri3243:ritrovo3243(p).altri||[],...(info.fuori?{fuori:1,motivo:info.motivo||""}:{}),tipo:info.torneo?"torneo":"prima",torneo:info.torneo||null,host:info.host||null,comp:info.comp||"",opp:k.opp||"Avversario",
    nation,flag:nd.flag,col:nd.col||"#1e3a8a",col2:nd.col2||"#ffffff",ct:(ct&&ct.name)||"Il CT",
    gruppi:[["P","Portieri"],["D","Difensori"],["C","Centrocampisti"],["A","Attaccanti"]].map(([r,t])=>({r,t,l:G[r]})),
    rep,n:ros.length||23,num:p.jerseyNum||10,idx:info.idx|0,eroe:p.name||"Tu",caps:p.nationalCaps||0,
    girone:nomiOpp.map(o=>({n:o,f:(NAT_DATA[o]||{}).flag||((typeof NAT_CLUB_DATA!=="undefined"&&NAT_CLUB_DATA[o])||{}).nat||"🏳️"}))};}catch(_e){return null;}}
const _CSS2461=".cpm-leggi>div{flex:1 0 auto!important;min-height:auto!important}.cpm-leggi [data-cpm=facce3243]{contain:size;min-height:104px!important}.cpm-leggi [data-cpm=persona3989] *{white-space:normal!important}"+"@keyframes cpm2461In{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}"+
  "@keyframes cpm2461Flash{0%{opacity:0;transform:scale(.4)}12%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.6)}}"+
  "@keyframes cpm2461Ticker{from{transform:translateX(8px)}to{transform:translateX(-100%)}}"+
  "@keyframes cpm2461Zoom{0%{opacity:0;transform:scale(1.18);letter-spacing:5px}100%{opacity:1;transform:none;letter-spacing:2px}}"+
  "@keyframes cpm2461Eroe{0%{box-shadow:0 0 0 0 rgba(252,211,77,0.9)}60%{box-shadow:0 0 0 10px rgba(252,211,77,0)}100%{box-shadow:0 0 22px 2px rgba(252,211,77,0.45)}}"+"@keyframes cpm2461Lampo{0%{opacity:.85}100%{opacity:0}}"+
  "@keyframes cpm2461Flip{0%{transform:perspective(700px) rotateY(88deg);opacity:0}60%{opacity:1}100%{transform:perspective(700px) rotateY(0deg)}}"+
  "@keyframes cpm2461Luce{from{transform:translateX(0px)}to{transform:translateX(150px)}}"+
  "@keyframes cpm2461Squillo{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(6deg)}}"+
  "@keyframes cpm2461Onda{0%{transform:scale(.6);opacity:.7}100%{transform:scale(2.2);opacity:0}}"+
  "@keyframes cpm3988Gira{to{transform:rotate(360deg)}}@keyframes cpm3988Stella{from{opacity:0;transform:scale(5) rotate(-140deg)}to{opacity:1;transform:scale(1.35) rotate(0)}}@keyframes cpm3988Orbita{from{stroke-dashoffset:700;opacity:0}to{stroke-dashoffset:0;opacity:.8}}@keyframes cpm3988Raggio{from{opacity:.15}to{opacity:1}}";
const _PASSO2461=_gLeggi()?150:95,_SOSTA2461=1500;
function Convocati2461({dati,onChiudi}){
  const S=dati&&dati.scena2461;const torneo=!!S&&S.tipo==="torneo",bre=!!S&&S.tipo==="breve",vig=!!S&&S.tipo==="vigilia",chi=!!S&&S.tipo==="chiusura";
  /* le righe della lista nell'ordine di lettura; nella prima chiamata solo il tuo reparto */
  const righe=React.useMemo(()=>{const o=[];if(!S)return o;S.gruppi.forEach(g=>{if(!torneo&&g.r!==S.rep)return;g.l.forEach(x=>o.push({...x,r:g.r}));});return o;},[S,torneo]);
  const iE=righe.findIndex(x=>x.eroe);
  const durLista=righe.length*_PASSO2461+_SOSTA2461+900;
  const rit3243=(_g3243v()&&S&&Array.isArray(S.compagni)&&S.compagni.length&&S.compagni[0]&&S.compagni[0].tipo)?[["ritrovo",4600]]:[];/* [giro 3243 grafica] le facce conosciute fra i convocati */
  const velo3988=<span aria-hidden style={{position:"absolute",inset:"0 -40px",zIndex:-1,background:"linear-gradient(180deg,rgba(4,8,18,0),rgba(4,8,18,.72) 18%,rgba(4,8,18,.72) 88%,rgba(4,8,18,0))",pointerEvents:"none"}}/>;/* le scritte non stanno mai sulla folla chiara */
  /* [giro 3989] chi ritrovi da avversario: un quadro suo quando c'e' qualcuno (nella versione breve anche senza, con le gare in ordine) */
  const n3989=_quanti3989(S),inc3989=n3989||(S&&(S.dopo||[]).length)?[["incroci",Math.min(7600,4200+n3989*700)]]:[];
  useEffect(()=>{if(_g3988())scaldaVolti3988(S);},[]);// eslint-disable-line
  const beats=bre?(S.solo?[["incroci",5200]]:[["apertura",2700],["reparto",S.fuori?4600:Math.max(2600,righe.length*110+1500)],...(rit3243.length?[["ritrovo",3400]]:[]),...(S.avversarie?[["incroci",Math.min(7600,3800+n3989*700)]]:[])]):chi?[...(S.premiata?[]:[["fine",3200]]),["cammino",1100+(S.cammino||[]).length*450+1500],["numeri",3600],["tifosi",4400]]:vig?[["notte",3000],["cammino",1100+(S.cammino||[]).length*450+1900],["ct",4300],...(S.notte2804?[]:[["tifosi",4600]])/* [giro 2804] i messaggi si leggono nella camera */]:torneo?[...(S.dopoSalotto?(_g3988()?[["sigla",3400]]:[]):[["annuncio",_g3988()?3400:2700]]),["lista",S.dopoSalotto?((S.compagni||[]).length?5200:3600):durLista],...rit3243,["maglia",2900],["girone",5200],...inc3989]/* [giro 3246] dopo il salotto la lista e' gia' stata letta: si rivede intera */:[["telefono",2700],["lista",durLista],...rit3243,["maglia",3400],...inc3989];
  const[b,setB]=React.useState(0);const[t,setT]=React.useState(0);
  const fatto=React.useRef(false);const chiudi=()=>{if(fatto.current)return;fatto.current=true;try{onChiudi&&onChiudi();}catch(_e){}};
  const fermo=i=>_gLeggi()&&["lista","reparto","ritrovo","incroci"].includes(beats[i][0]);
  const corri=React.useRef(0),armato=useArmato(b),armatoS=useArmato(0);
  const avanti=()=>{if(b>=beats.length-1)chiudi();else{setB(b+1);setT(0);}};
  const tocca=()=>{if(!fermo(b))return avanti();if(armato()&&beats[b][0]==="lista"&&!S.dopoSalotto)corri.current=1e6;};/* sul quadro fermo il tocco non passa oltre: sulla lista che scorre la mostra tutta */
  React.useEffect(()=>{corri.current=0;let t0=performance.now(),id=setInterval(()=>{const dt=performance.now()-t0+corri.current;setT(dt);
      if(dt>=beats[b][1]){clearInterval(id);if(fermo(b))return;if(b>=beats.length-1)chiudi();else{setB(v=>v+1);setT(0);}}},50);
    try{if(typeof window!=='undefined')window.__CPM_SCENA2461={tipo:S&&S.tipo,beat:beats[b][0],nBeat:beats.length,righe:righe.length,iEroe:iE};}catch(_e){}
    return()=>clearInterval(id);},[b]);// eslint-disable-line
  /* [giro 3514] la lista si legge sui tamburi, coi fotografi in sala; la sigla parte quando il lettore arriva al tuo nome */
  useTema2696(S&&_g3514()?(chi?'vita':vig?'notte':'riunione'):null);useAmbiente3494(S&&_g3514()&&!vig&&!chi?'sala':null);
  useMomento3514(S&&((beats[b][0]==='lista'&&t>=(iE+1)*_PASSO2461)||(beats[b][0]==='reparto'&&!S.fuori&&t>400))?'career.callup':null);
  if(!S)return null;
  const k=beats[b][0];
  /* lista: un nome ogni _PASSO2461 ms, sul tuo nome la lista si ferma _SOSTA2461 ms */
  let visti=righe.length,sosta=false;
  if(k==="lista"&&!S.dopoSalotto){const tE=(iE+1)*_PASSO2461;if(t<tE)visti=Math.floor(t/_PASSO2461)+1;else if(t<tE+_SOSTA2461){visti=iE+1;sosta=true;}else visti=Math.min(righe.length,iE+1+Math.floor((t-tE-_SOSTA2461)/_PASSO2461));}
  const flash=(n,seme)=>Array.from({length:n},(_, i)=>{const x=((i*53+seme*17)%86)+6,y=((i*31+seme*29)%60)+8,d=((i*7+seme)%10)/10;
    return <span key={"fl"+seme+i} style={{position:"absolute",left:x+"%",top:y+"%",width:34,height:34,borderRadius:RAD.pill,pointerEvents:"none",
      background:"radial-gradient(circle,rgba(255,255,255,0.95) 0%,rgba(255,255,255,0.35) 32%,rgba(255,255,255,0) 70%)",opacity:0,
      animation:"cpm2461Flash .55s ease-out "+(d*1.6).toFixed(2)+"s 2"}}/>;});
  const occh={fontSize:FS.caption,fontWeight:FW.black,letterSpacing:1.6,textTransform:"uppercase"};
  const _giu=_quadri2797()?"flex-end":"center";/* [giro 2797] il disegno sopra, le parole sotto */
  const fondo=_quadri2797()?sfondo2797("stadio",{c:S.col,c2:S.col2},_C2461.fondo):"radial-gradient(120% 60% at 50% 0%,"+S.col+"b0 0%,"+_C2461.fondo+" 64%),radial-gradient(90% 40% at 50% 100%,"+S.col+"55 0%,"+_C2461.fondo+" 70%)";
  let corpo=null;
  if(k==="sigla"||(k==="annuncio"&&_g3988()))corpo=(<div key="si" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",gap:SP.md,position:"relative",minHeight:0}}>
      {flash(9,1)}
      <Sigla3988 S={S}/>
      <div style={{height:_corto4045()?18:44,flexShrink:0}}/>{/* [giro 4045] su un iPhone piccolo in Safari l'ultima riga finiva sotto i pallini */}
      <div style={{fontSize:FS.displayLg,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.05,animation:"cpm2461Zoom .9s cubic-bezier(.2,0,0,1) .5s both",textTransform:"uppercase"}}>{S.torneo}</div>
      {S.host&&<div style={{fontSize:FS.subhead,fontWeight:FW.bold,color:_C2461.oro,animation:"cpm2461In .5s ease-out .9s both"}}>Fase finale · {S.host}</div>}
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,maxWidth:320,lineHeight:1.35,animation:"cpm2461In .5s ease-out 1.2s both"}}>{k==="sigla"?<>{S.flag} {S.nation}: adesso si fa sul serio.</>:<>{S.ct} sta per annunciare i {S.n} convocati.</>}</div>
    </div>);
  else if(k==="apertura")corpo=(<div key="ap" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",gap:SP.md,position:"relative",zIndex:0}}>
      {velo3988}{flash(5,2)}
      <div style={{animation:"cpm2461Flip .8s cubic-bezier(.2,0,0,1) both"}}><Emblema3988 nome={S.nome} size={148}/></div>
      <div style={{fontSize:FS.display,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.1,animation:"cpm2461Zoom .8s cubic-bezier(.2,0,0,1) .2s both",textTransform:"uppercase",overflowWrap:"anywhere"}}>{S.nome}</div>
      <div style={{fontSize:FS.subhead,fontWeight:FW.bold,color:_C2461.oro,animation:"cpm2461In .5s ease-out .6s both"}}>{S.flag} {S.nation}</div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,maxWidth:320,lineHeight:1.35,animation:"cpm2461In .5s ease-out .9s both"}}>{S.ct} ha scelto i {S.n} convocati.</div>
      {(S.incroci||[]).length>0&&<div style={{display:"flex",justifyContent:"center",gap:SP.sm,marginTop:SP.xs}}>{S.incroci.map((x,i)=><span key={x.n} style={{fontSize:FS.display,lineHeight:1,animation:"cpm2461Flip .6s cubic-bezier(.2,0,0,1) "+(1.1+i*0.16).toFixed(2)+"s both"}}>{x.f}</span>)}</div>}
    </div>);
  else if(k==="reparto"){const g=S.gruppi.find(x=>x.r===S.rep)||{l:[],t:""};
    corpo=(<div key="re" data-cpm="reparto3988" style={{position:"relative",zIndex:0,flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:SP.md,minHeight:0,maxWidth:380,width:"100%",margin:"0 auto"}}>
      {velo3988}<div style={{...occh,color:_C2461.fioco,textAlign:"center"}}>I convocati · {g.t}</div>
      <div style={{display:"flex",flexDirection:"column",gap:6,padding:SP.md,borderRadius:RAD.lg,background:"rgba(6,11,24,0.82)",border:"1px solid "+_C2461.riga}}>
        {g.l.map((x,i)=><div key={x.n+i} data-cpm={x.eroe?"eroe2461":undefined} style={{display:"flex",alignItems:"center",gap:SP.sm,minWidth:0,padding:x.eroe?"8px "+SP.sm+"px":"4px "+SP.sm+"px",borderRadius:RAD.sm,background:x.eroe?_C2461.oro:"transparent",animation:"cpm2461In .3s ease-out "+(0.1+i*0.11).toFixed(2)+"s both"}}>
          <span style={{flex:1,minWidth:0,fontSize:x.eroe?FS.subhead:FS.bodyLg,fontWeight:x.eroe?FW.black:FW.semibold,color:x.eroe?_C2461.oroScuro:_C2461.testo,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.n}</span>
          {x.c&&<span style={{flexShrink:1,minWidth:0,fontSize:FS.small,color:x.eroe?_C2461.oroScuro:_C2461.fioco,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.c}</span>}</div>)}
      </div>
      <div style={{textAlign:"center",animation:"cpm2461In .4s ease-out "+(0.3+g.l.length*0.11).toFixed(2)+"s both"}}>
        <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.2}}>{S.fuori?"Stavolta tu non ci sei":"C'è il tuo nome"}</div>
        {S.fuori&&<div data-cpm="motivo3988" style={{fontSize:FS.bodyLg,color:_C2461.testo,lineHeight:1.35,marginTop:SP.xs}}>{S.motivo}</div>}</div>
    </div>);}
  else if(k==="incroci")corpo=(<div key="in" data-cpm="incroci3989" style={{position:"relative",zIndex:0,flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:SP.md,textAlign:"center",minHeight:0}}>{velo3988}
      <div><div style={{...occh,color:_C2461.oro}}>{S.solo?S.turno:bre?"Le tue avversarie":S.torneo?"Chi ritrovi al torneo":"Chi ritrovi in campo"}</div>
        <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.2,marginTop:SP.xs}}>{n3989?_titolo3989(S):bre?"Si comincia contro "+((S.incroci[0]||{}).n||S.opp):"Nel girone nessuno, più avanti forse"}</div></div>
      <Avversarie3989 S={S} tutte={bre}/>
      {bre&&!n3989&&<div data-cpm="nessuno3989" style={{fontSize:FS.bodyLg,color:_C2461.testo,lineHeight:1.35,maxWidth:340,margin:"0 auto"}}>{S.avversarie===1?"Con loro non gioca nessun tuo compagno, di ieri o di oggi.":"Fra le avversarie non c'è nessun tuo compagno, di ieri o di oggi."}</div>}
      {(S.dopo||[]).length>0&&n3989<=6&&<div data-cpm="dopo3989" style={{maxWidth:380,width:"100%",margin:"0 auto",textAlign:"left",animation:"cpm2461In .4s ease-out 1.2s both"}}><div style={{...occh,color:_C2461.fioco,marginBottom:SP.xs}}>Più avanti potresti trovare</div>
        {[].concat(...S.dopo.map(x=>x.persone.slice(0,2).map(y=>({...y,f:x.f})))).slice(0,n3989>2?2:3).map(y=><div key={y.n} style={{fontSize:FS.body,lineHeight:1.4,color:_C2461.testo,overflowWrap:"anywhere"}}>{y.f} <b>{y.n}</b> · {storia3243(y)}</div>)}</div>}
    </div>);
  else if(k==="annuncio")corpo=(<div key="an" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.md,position:"relative"}}>
      {flash(9,1)}
      <div style={{...occh,color:_C2461.fioco,animation:"cpm2461In .4s ease-out"}}>Sala stampa della Federazione · {S.nation}</div>
      <div style={{fontSize:FS.displayLg,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.05,animation:"cpm2461Zoom .9s cubic-bezier(.2,0,0,1) .2s both",textTransform:"uppercase"}}>{S.torneo}</div>
      {S.host&&<div style={{fontSize:FS.subhead,fontWeight:FW.bold,color:_C2461.oro,animation:"cpm2461In .5s ease-out .7s both"}}>Fase finale · {S.host}</div>}
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,maxWidth:320,lineHeight:1.35,animation:"cpm2461In .5s ease-out 1.1s both"}}>{S.ct} sta per annunciare i {S.n} convocati.</div>
    </div>);
  else if(k==="telefono")corpo=(<div key="te" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.lg}}>
      <div style={{position:"relative",width:120,height:120,display:"flex",alignItems:"center",justifyContent:"center"}}>
        {[0,1].map(i=><span key={"o"+i} style={{position:"absolute",inset:0,borderRadius:RAD.pill,border:"2px solid "+_C2461.oro,animation:"cpm2461Onda 1.2s ease-out "+(i*0.6)+"s infinite"}}/>)}
        <div style={{width:84,height:84,borderRadius:RAD.pill,background:S.col,border:"3px solid "+S.col2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.display,animation:"cpm2461Squillo .7s ease-in-out infinite"}}>📞</div>
      </div>
      <div style={{...occh,color:_C2461.fioco}}>Chiamata in arrivo</div>
      <div style={{fontSize:FS.h,fontWeight:FW.black,color:_C2461.testo}}>{S.ct}</div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,opacity:t>1300?1:0,transition:"opacity .4s",maxWidth:320,lineHeight:1.35}}>«Ti voglio con noi. Sei nella lista della Nazionale.»</div>
    </div>);
  else if(k==="lista"){const perGruppo=S.gruppi.filter(g=>torneo||g.r===S.rep);let pos=0;
    /* [giro 3246] dopo il salotto i nomi stanno su un fondo scuro: sui puntini della folla si leggevano male */const _scuro3246=S.dopoSalotto||_gLeggi()?{background:"rgba(4,8,18,0.84)",boxShadow:"0 0 18px 14px rgba(4,8,18,0.84)",borderRadius:RAD.sm}:null;
    corpo=(<div key="li" style={{flex:1,display:"flex",flexDirection:"column",minHeight:0,position:"relative",..._scuro3246}}>
      {sosta&&flash(7,3)}{sosta&&<span style={{position:"absolute",inset:-40,background:"#ffffff",pointerEvents:"none",opacity:0,animation:"cpm2461Lampo .7s ease-out"}}/>}
      <div style={{...occh,color:_C2461.fioco,textAlign:"center",marginBottom:SP.sm}}>{torneo?"La lista dei "+S.n+" convocati":"I convocati · "+perGruppo[0].t}</div>
      <div style={{display:"grid",gridTemplateColumns:torneo?"minmax(0,1fr) minmax(0,1fr)":"minmax(0,1fr)",gap:SP.sm+"px "+SP.md+"px",alignContent:"center",flex:1,minHeight:0}}>
        {(torneo?[[perGruppo[0],perGruppo[1]],[perGruppo[2],perGruppo[3]]]:[[perGruppo[0]]]).map((col,ci)=>(
          <div key={"c"+ci} style={{display:"flex",flexDirection:"column",gap:SP.sm,minWidth:0}}>
            {col.filter(Boolean).map(g=>{const da=pos;pos+=g.l.length;return(
              <div key={g.r} style={{minWidth:0}}>
                <div style={{...occh,color:S.col2==="#fff"||S.col2==="#ffffff"?_C2461.oro:S.col2,borderBottom:"1px solid "+_C2461.riga,paddingBottom:2,marginBottom:2}}>{g.t}</div>
                {g.l.map((x,j)=>{const i=da+j,on=i<visti;const io=!!x.eroe;return(
                  <div key={g.r+j} data-cpm={io?"eroe2461":undefined} style={{display:"flex",alignItems:"center",gap:SP.xs,minWidth:0,
                    padding:io?"3px "+SP.xs+"px":(torneo?"2px 0":"4px 0"),borderRadius:RAD.xs,opacity:on?1:0,transform:on?"none":"translateX(-10px)",transition:"opacity .18s,transform .18s",
                    background:io&&on?_C2461.oro:"transparent",animation:io&&on?"cpm2461Eroe .6s ease-out both":"none",transformOrigin:"left center"}}>
                    <span style={{fontSize:torneo?FS.body:FS.subhead,fontWeight:io?FW.black:FW.semibold,color:io?_C2461.oroScuro:_C2461.testo,
                      overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",minWidth:0}}>{torneo?_nomeCorto2461(x.n):x.n}</span>
                    {!torneo&&x.c&&<span style={{fontSize:FS.caption,color:io?_C2461.oroScuro:_C2461.fioco,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginLeft:"auto"}}>{x.c}</span>}
                  </div>);})}
              </div>);})}
          </div>))}
      </div>
      <div style={{minHeight:64,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center"}}>
        {!sosta&&torneo&&(S.compagni||[]).length>0&&visti>=righe.length?<div key="amici3246" data-cpm="amici3246" style={{animation:"cpm2461In .35s ease-out"}}>
          <div style={{...occh,color:_C2461.oro}}>Con te in Nazionale</div>
          {S.compagni.slice(0,3).map(c=><div key={c.n} style={{fontSize:FS.body,lineHeight:1.35,color:_C2461.testo}}><b>{_nomeCorto2461(c.n)}</b> · {c.frase||c.club}</div>)}
        </div>:(sosta||visti>iE)&&<div key="tuo" style={{animation:"cpm2461In .35s ease-out"}}>
          <div style={{...occh,color:_C2461.oro}}>C'è il tuo nome</div>
          <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo}}>{S.eroe}</div>
        </div>}
      </div>
    </div>);}
  else if(k==="ritrovo")corpo=(<div key="ri" data-cpm="ritrovo2461" style={{flex:1,display:"flex",flexDirection:"column",minHeight:0,animation:"cpm2461In .45s ease-out"}}>
      <Facce3243 persone={S.compagni}/>
      {(()=>{const tit=<>
        <div style={{...occh,color:_C2461.oro,marginTop:SP.md}}>Facce conosciute</div>
        <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.15}}>{S.fuori?"A rappresentare il tuo spogliatoio":S.compagni.length===1?"Con te c'è anche "+_cog3243(S.compagni[0].n):"Non parti da solo"}</div>
        <Righe3243 persone={S.compagni}/></>;
        return _gLeggi()?<div style={{margin:SP.sm+"px -"+SP.sm+"px 0",padding:"0 "+SP.sm+"px "+SP.xs+"px",borderRadius:RAD.lg,background:"rgba(6,11,24,0.86)",overflow:"hidden",flexShrink:0}}>{tit}<Altri3243 altri={S.altri3243}/></div>:tit;})()}
    </div>);
  else if(k==="maglia"){const cog=String(S.eroe).trim().split(/\s+/).slice(-1)[0].toUpperCase().slice(0,12);
    corpo=(<div key="ma" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.md}}>
      <div style={{position:"relative",animation:"cpm2461Flip .9s cubic-bezier(.2,0,0,1) both",filter:"drop-shadow(0 18px 30px rgba(0,0,0,0.55))"}}>
        <svg width="210" height="236" viewBox="0 0 92 104" aria-hidden>
          <defs><clipPath id="sag2461"><path d="M23 13 Q11 16 7 26 L2 47 L21 49 L21 92 L71 92 L71 49 L90 47 L85 26 Q81 16 69 13 Q59 7 46 6 Q33 7 23 13Z"/></clipPath>
            <linearGradient id="luce2461" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".42"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
          <path d="M23 13 Q11 16 7 26 L2 47 L21 49 L21 92 L71 92 L71 49 L90 47 L85 26 Q81 16 69 13 Q59 7 46 6 Q33 7 23 13Z" fill={S.col} stroke={S.col2} strokeWidth="1.4"/>
          <path d="M33 10 Q46 15 59 10" fill="none" stroke={S.col2} strokeWidth="1.6"/>
          <text x="46" y="34" textAnchor="middle" fill={S.col2} fontSize={cog.length>8?7:9} fontWeight="900" fontFamily="inherit" letterSpacing=".6">{cog}</text>
          <text x="46" y="72" textAnchor="middle" fill={S.col2} fontSize="34" fontWeight="900" fontFamily="inherit">{S.num}</text>
          <g clipPath="url(#sag2461)"><rect x="-30" y="0" width="26" height="104" fill="url(#luce2461)" style={{animation:"cpm2461Luce 1.2s ease-in-out .8s both"}}/></g>
        </svg>
      </div>
      <div style={{...occh,color:_C2461.oro,animation:"cpm2461In .4s ease-out .6s both"}}>{torneo?"La tua maglia per "+(S.torneo==="Mondiale"?"il Mondiale":S.torneo===SUD4140?"la Coppa del Sudamerica":"l'Europeo"):"La tua prima maglia della Nazionale"}</div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,animation:"cpm2461In .4s ease-out .9s both"}}>{S.flag} {S.nation} · numero {S.num} · presenza n. {S.caps+1}</div>
    </div>);}
  else if(k==="notte")corpo=(<div key="no" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.md,position:"relative"}}>
      {Array.from({length:28},(_, i)=><span key={"st"+i} style={{position:"absolute",left:((i*37+i*i*7)%96+2)+"%",top:((i*17+i*i*3)%48+2)+"%",width:i%5?2:3,height:i%5?2:3,borderRadius:RAD.pill,background:"#ffffff",opacity:.25+((i*13)%6)/10,pointerEvents:"none"}}/>)}
      <div style={{...occh,color:_C2461.fioco,animation:"cpm2461In .4s ease-out"}}>{S.torneo}{S.host?" · "+S.host:""} · la notte prima</div>
      <div style={{fontSize:FS.displayLg,fontWeight:FW.black,color:_C2461.testo,lineHeight:1.05,textTransform:"uppercase",animation:"cpm2461Zoom .9s cubic-bezier(.2,0,0,1) .2s both"}}>{S.fase==="final"?"Finale":"Semifinale"}</div>
      <div style={{display:"flex",alignItems:"center",gap:SP.md,fontSize:FS.h,fontWeight:FW.black,color:_C2461.testo,animation:"cpm2461In .5s ease-out .8s both"}}>
        <span>{S.flag}</span><span style={{fontSize:FS.bodyLg}}>{S.nation}</span><span style={{fontSize:FS.small,color:_C2461.oro}}>contro</span><span style={{fontSize:FS.bodyLg}}>{S.opp}</span><span>{S.oppFlag}</span></div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.oro,fontWeight:FW.bold,animation:"cpm2461In .5s ease-out 1.3s both"}}>{S.fase==="final"?"Domani si gioca per il titolo":"Domani c'è in palio la finale"}</div>
    </div>);
  else if(k==="fine"){const oro=S.esito==="campione",arg=S.esito==="finale";
    corpo=(<div key="fi" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.md,position:"relative"}}>
      {oro&&Array.from({length:26},(_, i)=><span key={"cf"+i} style={{position:"absolute",left:((i*37)%100)+"%",top:"-6%",width:5+(i*7)%4,height:(5+(i*7)%4)*1.6,borderRadius:RAD.xs,
        background:["#fcd34d","#f8fafc",S.col,S.col2,"#16a34a","#38bdf8"][i%6],animation:"cpmFesta942 "+(2.2+((i*13)%16)/10).toFixed(2)+"s linear infinite",animationDelay:(-((i*29)%40)/10).toFixed(2)+"s",pointerEvents:"none"}}/>)}
      {oro&&flash(8,5)}
      <div style={{fontSize:FS.hero,lineHeight:1,color:oro?_C2461.oro:"#d7dde6",animation:"cpm2461Zoom .8s cubic-bezier(.2,0,0,1) both"}}>{oro?"🏆":arg?(_quadri2797()?"🏅":"🥈"):S.flag}</div>
      <div style={{...occh,color:_C2461.fioco}}>{S.torneo}{S.host?" · "+S.host:""}</div>
      <div style={{fontSize:FS.display,fontWeight:FW.black,lineHeight:1.1,maxWidth:"80%",margin:"0 auto",overflowWrap:"anywhere",textTransform:"uppercase",color:oro?_C2461.oro:arg?"#d7dde6":_C2461.testo,animation:"cpm2461Zoom .9s cubic-bezier(.2,0,0,1) .3s both"}}>{S.titoloGrande}</div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,animation:"cpm2461In .5s ease-out 1s both"}}>{S.flag} {S.nation}{S.opp?(oro?" batte ":" contro ")+S.opp+" "+S.oppFlag:""}</div>
    </div>);}
  else if(k==="numeri")corpo=(<div key="nu" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,gap:SP.lg,textAlign:"center"}}>
      <div style={{...occh,color:_C2461.fioco}}>{S.tuo||("Il tuo "+S.torneo)}</div>
      <div style={{display:"flex",justifyContent:"center",gap:SP.md}}>
        {[[S.gare,S.gare===1?"gara":"gare"],[S.gol,"gol"],[S.voto||"–","voto medio"]].map((v,i)=>(<div key={"nm"+i} style={{flex:1,maxWidth:104,padding:SP.md+"px "+SP.xs+"px",borderRadius:RAD.md,
          background:"rgba(255,255,255,0.07)",border:"1px solid "+_C2461.riga,animation:"cpm2461In .4s ease-out "+(0.2+i*0.3).toFixed(2)+"s both"}}>
          <div style={{fontSize:FS.display,fontWeight:FW.black,color:i===1&&S.gol>0?_C2461.oro:_C2461.testo,fontVariantNumeric:"tabular-nums"}}>{v[0]}</div>
          <div style={{fontSize:FS.caption,color:_C2461.fioco,textTransform:"uppercase",letterSpacing:.6}}>{v[1]}</div></div>))}
      </div>
      <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo}}>{S.ct}</div>
      <div style={{fontSize:FS.subhead,lineHeight:1.4,color:_C2461.testo,maxWidth:330,margin:"0 auto",fontStyle:"italic",animation:"cpm2461In .6s ease-out 1s both"}}>«{S.frase}»</div>
    </div>);
  else if(k==="cammino")corpo=(<div key="ca" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,gap:SP.sm,maxWidth:320,width:"100%",margin:"0 auto"}}>
      <div style={{...occh,color:_C2461.fioco,textAlign:"center"}}>Il cammino fin qui</div>
      {(S.cammino||[]).map((x,i)=>(<div key={"cm"+i} style={{display:"flex",alignItems:"center",gap:SP.md,padding:SP.sm+"px "+SP.md+"px",borderRadius:RAD.md,
        background:"rgba(255,255,255,0.06)",border:"1px solid "+_C2461.riga,animation:"cpm2461In .4s ease-out "+(0.3+i*0.45).toFixed(2)+"s both"}}>
        <span style={{fontSize:FS.caption,fontWeight:FW.black,color:_C2461.oro,textTransform:"uppercase",minWidth:78}}>{x.et}</span>
        {x.f&&<span style={{fontSize:FS.subhead,lineHeight:1}}>{x.f}</span>}
        <span style={{fontSize:FS.bodyLg,fontWeight:FW.semibold,color:_C2461.testo,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.o||""}</span>
        <span style={{fontSize:FS.bodyLg,fontWeight:FW.black,color:chi&&!x.ok?"#fca5a5":_C2461.testo,fontVariantNumeric:"tabular-nums"}}>{x.d}</span></div>))}
      {vig&&<div style={{display:"flex",alignItems:"center",gap:SP.md,padding:SP.sm+"px "+SP.md+"px",borderRadius:RAD.md,background:_C2461.oro,
        animation:"cpm2461In .4s ease-out "+(0.3+(S.cammino||[]).length*0.45).toFixed(2)+"s both"}}>
        <span style={{fontSize:FS.caption,fontWeight:FW.black,color:_C2461.oroScuro,textTransform:"uppercase",minWidth:78}}>{S.fase==="final"?"Finale":"Semifinale"}</span>
        <span style={{fontSize:FS.subhead,lineHeight:1}}>{S.oppFlag}</span>
        <span style={{fontSize:FS.bodyLg,fontWeight:FW.black,color:_C2461.oroScuro,flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{S.opp}</span>
        <span style={{fontSize:FS.bodyLg,fontWeight:FW.black,color:_C2461.oroScuro}}>domani</span></div>}
      {vig&&S.golT!=null&&!(typeof window!=='undefined'&&window.__CPM_NO_G2463)&&<div data-cpm="gol2463" style={{textAlign:"center",fontSize:FS.bodyLg,fontWeight:FW.bold,color:_C2461.testo,marginTop:SP.xs,
        animation:"cpm2461In .4s ease-out "+(0.6+(S.cammino||[]).length*0.45).toFixed(2)+"s both"}}>{S.golT>0?"I tuoi gol nel torneo: "+S.golT:"Il tuo primo gol nel torneo può arrivare domani"}{S.capitano?" · con la fascia al braccio":""}</div>}
    </div>);
  else if(k==="ct")corpo=(<div key="ct" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,alignItems:"center",textAlign:"center",gap:SP.lg}}>
      <div style={{...occh,color:_C2461.fioco}}>Riunione tecnica · albergo della squadra</div>
      <div style={{width:72,height:72,borderRadius:RAD.pill,background:S.col,border:"3px solid "+S.col2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.display}}>📋</div>
      <div style={{fontSize:FS.title,fontWeight:FW.black,color:_C2461.testo}}>{S.ct}</div>
      <div style={{fontSize:FS.subhead,lineHeight:1.4,color:_C2461.testo,maxWidth:330,fontStyle:"italic",animation:"cpm2461In .6s ease-out .5s both"}}>«{S.frase}»</div>
    </div>);
  else if(k==="tifosi")corpo=(<div key="tf" style={{flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,gap:SP.md,maxWidth:330,width:"100%",margin:"0 auto"}}>
      <div style={{...occh,color:_C2461.fioco,textAlign:"center"}}>{chi?"Sul tuo telefono, dopo il fischio":"Sul tuo telefono, a mezzanotte"}</div>
      {(S.tifosi||[]).map((x,i)=>(<div key={"tf"+i} style={{alignSelf:i%2?"flex-end":"flex-start",maxWidth:"86%",padding:SP.sm+"px "+SP.md+"px",borderRadius:RAD.lg,
        background:i%2?S.col:"rgba(255,255,255,0.10)",border:"1px solid "+(i%2?S.col2:_C2461.riga),animation:"cpm2461In .45s ease-out "+(0.3+i*0.9).toFixed(2)+"s both"}}>
        <div style={{fontSize:FS.caption,fontWeight:FW.black,color:i%2?(S.col2==="#fff"?"#ffffff":S.col2):_C2461.oro}}>{x[0]}</div>
        <div style={{fontSize:FS.bodyLg,color:_C2461.testo,lineHeight:1.35}}>{x[1]}</div></div>))}
      <div style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:_C2461.oro,textAlign:"center",animation:"cpm2461In .4s ease-out "+(chi?"2.2s":"3s")+" both"}}>{chi?(S.esito==="campione"?"Una notte da ricordare per sempre.":"Si torna al club. La maglia resta tua."):"Spegni il telefono. Domani tocca a te."}</div>
    </div>);
  else if(k==="girone")corpo=(<div key="gi" style={{position:"relative",zIndex:0,flex:1,display:"flex",flexDirection:"column",justifyContent:_giu,gap:SP.md,textAlign:"center"}}>{_g3988()&&velo3988}
      <div style={{...occh,color:_C2461.fioco}}>{S.torneo}{S.host?" · in "+S.host:""}</div>
      <div style={{fontSize:FS.h,fontWeight:FW.black,color:_C2461.testo}}>Il tuo girone</div>
      <div style={{display:"flex",flexDirection:"column",gap:SP.sm,maxWidth:300,width:"100%",margin:"0 auto"}}>
        {[{n:S.nation,f:S.flag,io:true},...S.girone].map((x,i)=>(
          <div key={"g"+i} style={{display:"flex",alignItems:"center",gap:SP.md,padding:SP.sm+"px "+SP.md+"px",borderRadius:RAD.md,
            background:x.io?S.col:"rgba(255,255,255,0.06)",border:"1px solid "+(x.io?S.col2:_C2461.riga),animation:"cpm2461In .4s ease-out "+(0.15+i*0.25).toFixed(2)+"s both"}}>
            <span style={{fontSize:FS.h,lineHeight:1}}>{x.f}</span>
            <span style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:x.io?(S.col2==="#fff"?"#ffffff":S.col2):_C2461.testo}}>{x.n}</span>
            {x.n===S.opp&&<span style={{marginLeft:"auto",fontSize:FS.caption,fontWeight:FW.black,color:_C2461.oro,textTransform:"uppercase"}}>{S.idx>0?"Prossima":"Prima partita"}</span>}
          </div>))}
      </div>
      <div style={{fontSize:FS.bodyLg,color:_C2461.testo,animation:"cpm2461In .4s ease-out 1.4s both"}}>{S.idx>0?"La prossima è contro "+S.opp+".":"Si comincia contro "+S.opp+"."}</div>
      {_g3988()&&S.incroci&&!inc3989.length&&<div data-cpm="nessuno3989" style={{fontSize:FS.body,color:_C2461.testo,lineHeight:1.35,animation:"cpm2461In .4s ease-out .9s both"}}>Fra le avversarie non c'è nessun tuo compagno, di ieri o di oggi.</div>}
    </div>);
  const ultimo=b>=beats.length-1;
  return(
    <div data-cpm="festa2461" data-fermo={fermo(b)?k:undefined} onClick={tocca} style={{position:"fixed",inset:0,zIndex:9997,background:fondo,color:_C2461.testo,display:"flex",flexDirection:"column",
      padding:"calc(env(safe-area-inset-top,0px) + "+SP.md+"px) "+SP.lg+"px calc(env(safe-area-inset-bottom,0px) + "+SP.lg+"px)",boxSizing:"border-box",overflow:"hidden",cursor:"pointer",userSelect:"none"}}>
      <style>{_CSS2461}</style>
      <div style={{display:"flex",alignItems:"center",gap:SP.sm,minHeight:44}}>
        <div style={{...occh,letterSpacing:1,color:_C2461.oro,flex:1,minWidth:0,lineHeight:1.3}}>{_g4026()&&["annuncio","apertura","reparto","lista"].includes(k)?"La lista del CT"/* [giro 4026] il titolo non dice com'e' andata prima dei nomi */:dati.titolo}</div>
        <button data-cpm="salta2461" onClick={e=>{e.stopPropagation();if((!S.dopoSalotto||armatoS())/* il «Salta» del salotto sta nello stesso punto */&&(!fermo(b)||armato()))chiudi();}} style={{minHeight:44,minWidth:64,padding:"0 "+SP.md+"px",borderRadius:RAD.pill,
          border:"1px solid rgba(255,255,255,0.28)",background:"rgba(0,0,0,0.35)",color:_C2461.testo,fontSize:FS.small,fontWeight:FW.bold,cursor:"pointer"}}>Salta</button>
      </div>
      {(torneo||vig||chi)&&<div style={{display:"flex",alignItems:"stretch",borderRadius:RAD.xs,overflow:"hidden",marginBottom:SP.sm,height:24}}>
        <div style={{background:_C2461.rosso,color:"#ffffff",fontSize:FS.caption,fontWeight:FW.black,padding:"0 "+SP.sm+"px",display:"flex",alignItems:"center",letterSpacing:1}}>ULTIM'ORA</div>
        <div style={{flex:1,background:_quadri2797()?"rgba(8,12,24,0.88)":"rgba(255,255,255,0.08)",overflow:"hidden",position:"relative"}}>
          <span style={{position:"absolute",display:"block",whiteSpace:"nowrap",top:4,fontSize:FS.caption,fontWeight:FW.bold,color:_C2461.testo,animation:"cpm2461Ticker 9s linear infinite"}}>
            {chi?(S.flag+" "+S.nation+" · "+S.titoloGrande.toLowerCase()+" "+(S.al||("al "+S.torneo))+(S.host?" in "+S.host:"")+(S.gol>0?" · "+S.gol+" gol per "+S.eroe:"")):vig?(S.flag+" "+S.nation+" – "+S.opp+" "+S.oppFlag+" · "+(S.fase==="final"?"finale":"semifinale")+" "+(S.del||("del "+S.torneo))+" domani"+(S.host?" in "+S.host:"")+" · "+S.ct+" ha deciso la formazione"):<>{S.flag} {S.nation} · {S.ct} ha scelto i {S.n} per {S.torneo==="Europeo"?"l'":S.torneo===SUD4140?"la ":"il "}{S.torneo}{S.host?" in "+S.host:""}{_g4026()&&["annuncio","apertura","reparto","lista"].includes(k)?"":<> · c'è anche {S.eroe}</>}</>}</span>
        </div>
      </div>}
      {fermo(b)?<Leggi key={"l"+b}>{corpo}</Leggi>:corpo}
      <div style={{display:"flex",justifyContent:"center",gap:SP.xs,marginTop:SP.sm}}>
        {beats.map((x,i)=><span key={"p"+i} style={{width:i===b?22:8,height:6,borderRadius:RAD.pill,background:i<=b?_C2461.oro:"rgba(255,255,255,0.25)",transition:"width .25s"}}/>)}
      </div>
      {fermo(b)&&!ultimo&&<button data-cpm="avanti-leggi" disabled={k==="lista"&&visti<righe.length} onClick={e=>{e.stopPropagation();if(armato())avanti();}} style={{marginTop:SP.md,minHeight:48,flexShrink:0,borderRadius:RAD.md,border:"none",visibility:k==="lista"&&visti<righe.length?"hidden":"visible",
        background:_C2461.oro,color:_C2461.oroScuro,fontSize:FS.bodyLg,fontWeight:FW.black,cursor:"pointer",animation:"cpm2461In .4s ease-out"}}>Avanti</button>}
      {ultimo&&<button data-cpm="vai2461" onClick={e=>{e.stopPropagation();if(!fermo(b)||armato())chiudi();}} style={{marginTop:SP.md,minHeight:48,borderRadius:RAD.md,border:"none",
        background:_C2461.oro,color:_C2461.oroScuro,fontSize:FS.bodyLg,fontWeight:FW.black,cursor:"pointer",animation:"cpm2461In .4s ease-out"}}>{chi?"Torna al club":bre&&S.fuori?"Avanti":vig?(S.notte2804?"In camera, è quasi mezzanotte":S.fase==="final"?"Verso la finale":"Verso la semifinale"):torneo?(S.idx>0?"Verso la partita":"Verso la prima partita"):"Verso la partita"}</button>}
    </div>);
}
if(typeof window!=='undefined'){window.__CPM_SCENA2461F=scena2461;}
function _NationalCallupScreenOld235({data,onPlay}){
  const{nation,isFirst,newCaps,opp:dataOpp}=data;
  const nd=NAT_DATA[nation]||{flag:"🏳",col:"#1e40af",col2:"#fff",opp:"Avversario"};
  const{flag,col,col2}=nd;
  const opp=dataOpp||nd.opp||"Avversario";
  const oppNd=NAT_DATA[opp]||{flag:"🏳",col:"#888",col2:"#fff"};
  const[shown,setShown]=React.useState(false);
  React.useEffect(()=>{const t=setTimeout(()=>setShown(true),60);return()=>clearTimeout(t);},[]);
  return(
    <div style={{width:"100%",background:`linear-gradient(160deg,${col}30 0%,#050810 55%)`,minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",padding:"24px 16px 32px",boxSizing:"border-box",opacity:shown?1:0,transition:"opacity 0.45s",overflowY:"auto"}}>
      {isFirst&&<div style={{background:`${TH.accent}20`,border:`1px solid ${TH.accent}55`,borderRadius:RAD.sm,padding:"7px 18px",marginBottom:18,fontSize:FS.caption,color:TH.accentText,letterSpacing:2,textTransform:"uppercase",fontWeight:800,textAlign:"center"}}>★ Traguardo di Carriera — Prima Convocazione ★</div>}
      <div style={{fontSize:54,marginBottom:4,lineHeight:1}}>{flag}</div>
      <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:2.5,textTransform:"uppercase",marginBottom:4,fontWeight:_W1380}}>Convocazione Nazionale</div>
      <div style={{fontSize:FS.h,fontWeight:900,color:"#fff",marginBottom:2}}>Nazionale {nation}</div>
      <div style={{fontSize:FS.small,color:TH.muted,marginBottom:22}}>Cap #{newCaps} · Amichevole Internazionale</div>
      {/* Jersey */}
      <div style={{marginBottom:22,filter:`drop-shadow(0 0 20px ${col}99)`}}>
        <svg width="92" height="104" viewBox="0 0 92 104">
          <defs>
            <linearGradient id="ng" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={col}/>
              <stop offset="100%" stopColor={col} stopOpacity="0.75"/>
            </linearGradient>
          </defs>
          <path d="M23 13 Q11 16 7 26 L2 47 L21 49 L21 92 L71 92 L71 49 L90 47 L85 26 Q81 16 69 13 Q59 7 46 6 Q33 7 23 13Z" fill="url(#ng)" stroke={col2} strokeWidth="1.6"/>
          <path d="M31 13 Q38 22 46 22 Q54 22 61 13" fill="none" stroke={col2} strokeWidth="1.4"/>
          <text x="46" y="65" textAnchor="middle" fill={col2} fontSize="21" fontWeight="900" fontFamily="Arial,sans-serif">10</text>
        </svg>
      </div>
      {/* Pre-match info */}
      <Card style={{width:"100%",maxWidth:360,padding:"7px 12px",marginBottom:20}}>
        <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:2,textTransform:"uppercase",textAlign:"center",marginBottom:9,fontWeight:_W1380}}>Prossima Partita</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8}}>
          <div style={{textAlign:"center",flex:1}}>
            <div style={{fontSize:FS.h,lineHeight:1,marginBottom:4}}>{flag}</div>
            <div style={{fontSize:FS.caption,fontWeight:700,color:TH.text}}>{nation}</div>
          </div>
          <div style={{textAlign:"center",padding:"8px 14px",background:"rgba(255,255,255,0.05)",borderRadius:RAD.sm}}>
            <div style={{fontSize:FS.h,fontWeight:900,color:TH.muted}}>VS</div>
          </div>
          <div style={{textAlign:"center",flex:1}}>
            <div style={{fontSize:FS.h,lineHeight:1,marginBottom:4}}>{oppNd.flag}</div>
            <div style={{fontSize:FS.caption,fontWeight:700,color:TH.text}}>{opp}</div>
          </div>
        </div>
      </Card>
      {/* Boosts preview */}
      <Card style={{width:"100%",maxWidth:360,padding:"9px 14px",marginBottom:24}}>
        <div style={{fontSize:FS.caption,color:TH.muted,letterSpacing:2,textTransform:"uppercase",marginBottom:8,fontWeight:_W1380}}>Bonus dopo la partita</div>
        <div style={{display:"flex",justifyContent:"space-around"}}>
          {[{l:"Popolarità",v:"+8",e:"📈",c:TH.success},{l:"Valore",v:"+€0.15M",e:"💶",c:TH.warning},{l:"Morale",v:"+12",e:"😊",c:TH.accent}].map(b=>(
            <div key={b.l} style={{textAlign:"center"}}>
              <div style={{fontSize:FS.bodyLg,marginBottom:2}}>{b.e}</div>
              <div style={{fontSize:FS.bodyLg,fontWeight:800,color:legCol944(b.c)}}>{b.v}</div>
              <div style={{fontSize:FS.caption,color:TH.muted}}>{b.l}</div>
            </div>
          ))}
        </div>
      </Card>
      <Btn onClick={onPlay} v="green" fw style={{padding:"14px",fontSize:FS.bodyLg,maxWidth:360,fontWeight:800}}>
        🏟️ Gioca la Partita
      </Btn>
    </div>
  );
}

/* ========================================
   RETIREMENT UTILITIES + CAREER END SCREEN  (Sprint 9)
======================================== */
/* [giro 155 · PO-358, decisione PO 10/11 «tetto ai trofei»] il Legacy Score sommava 80 punti per trofeo SENZA tetto: con 6 trofei
   qualunque carriera lunga toccava 1000 (verifica D18 del giro 140). Ora ogni voce ha il suo massimo e i massimi sommano esattamente
   1000: il punteggio pieno e' solo di chi e' al tetto su TUTTE le voci. Il punteggio non e' salvato (si calcola dal giocatore), quindi
   i salvataggi esistenti si ricalcolano da soli. Rosso __CPM_NO_G155_L358. */
const LEGACY_PER_TROFEO159=14;
const LEGACY_TETTI358={gol:300,assist:100,trofei:140,nazionale:150,ovr:150,stagioni:100,patrimonio:60};
function calcLegacyScore(p){
  const goals=p.totalGoals||0;
  const assists=p.totalAssists||0;
  const trophies=(p.trophies||[]).length;
  const caps=p.nationalCaps||0;
  const history=p.history||[];
  const peakOvr=history.reduce((mx,h)=>Math.max(mx,h.ovr||0),p.ovr||60);
  const seasons=Math.max(0,(p.season||1)-1);
  let score=0;
  score+=Math.min(goals*2,300);
  score+=Math.min(assists,100);
  /* [giro 159 · PO-358, decisione PO 11/11 «14 punti a trofeo fino a 10»] con 80 a trofeo il tetto 140 si toccava al 2° trofeo: ora 14 a
     trofeo, tetto 140 raggiunto al 10°. Rosso __CPM_NO_G159_L358 (80 a trofeo col tetto, come la 190). */
  score+=_g155("L358")?trophies*80:(_g159("L358")?Math.min(trophies*80,LEGACY_TETTI358.trofei):Math.min(trophies*LEGACY_PER_TROFEO159,LEGACY_TETTI358.trofei));
  score+=Math.min(caps*10,150);
  score+=clamp((peakOvr-65)*5,0,150);
  score+=Math.min(seasons*5,100);
  try{score+=legacyPatrimonio24(p).pts;}catch(_e){}/* [7.992.0 Patrimonio F4] il patrimonio conta nell'eredità (max +60) */
  return Math.round(clamp(score,0,1000));
}
/* [giro 1854 · PO-2081] a fine carriera il gradino piu' basso diceva «Inizio Promettente» (MISURATO: ritiro vero a 34 anni, Francia/FC Cremona,
   «🌱 Inizio Promettente · 133/1000» in testa al tributo). Con `fine` la carriera chiusa ha un nome da carriera chiusa. Rosso __CPM_NO_G1854. */
function getLegacyGrade(score,fine){
  if(fine&&score<200&&!(typeof window!=="undefined"&&window.__CPM_NO_G1854))return{label:"Carriera di Mestiere",e:"🛠️",color:"#6b7280"};
  if(score>=900)return{label:"Leggenda Assoluta",e:"👑",color:TH.accentText};
  if(score>=750)return{label:"Campione",e:"🏆",color:TH.txAmber};
  if(score>=600)return{label:"Professionista Eccellente",e:"⭐",color:TH.txBlue};
  if(score>=400)return{label:"Onesta Carriera",e:"✅",color:TH.txGreen};
  if(score>=200)return{label:"Carriera Solida",e:"💪",color:"#4b5563"};
  return{label:"Inizio Promettente",e:"🌱",color:"#6b7280"};
}
function generateRetirementBio(p,legacyScore){
  const name=p.name||"Il giocatore";
  /* [giro 1852 · PO-2079] al ritiro l'ultima stagione e' gia' nello storico ma `season` non e' andata avanti: proCareerOf la saltava.
     MISURATO (carriera vera, Italia/FC Felsineo dai 32 ai 34 anni): testata «3 stagioni · 1 club · ritirato a 34 anni», biografia «ha
     disputato 2 stagioni da professionista, realizzando 55 gol» (i gol erano di tutte e tre). Ora contano anche le stagioni da
     professionista dello storico. Rosso __CPM_NO_G1852. */
  const seasons=(typeof window!=="undefined"&&window.__CPM_NO_G1852)?proCareerOf(p).seasons:Math.max(proCareerOf(p).seasons,(()=>{try{return new Set((p.history||[]).filter(h=>h&&h.season!=null&&!_isYouthClubName(h.club)).map(h=>h.season)).size;}catch(_e){return 0;}})());
  const goals=p.totalGoals||0;
  const matches=proCareerOf(p).matches/* [7.272.0] presenze pro, Primavera esclusa */;
  const trophies=(p.trophies||[]).length;
  const caps=p.nationalCaps||0;
  const clubs=[...new Set((p.history||[]).map(h=>h.club).filter(Boolean))];
  const lastClub=p.club?.n||clubs[clubs.length-1]||"–";
  const grade=getLegacyGrade(legacyScore,true);
  let bio=`${name} ha disputato ${seasons} stagioni da professionista, realizzando ${goals} gol in ${matches} presenze.`;
  /* [7.453.0 collaudo PO «scrivi meglio questo box, istituzionali che significa??»] La riga diceva
     «Ha conquistato 33 titolo istituzionali»: due guasti in una riga sola. (1) Il plurale di «titolo» non
     e' mai stato scritto — il ternario che doveva produrlo restituiva stringa vuota in ENTRAMBI i rami,
     quindi restava «titolo» anche con 33. (2) «istituzionali» non vuol dire niente: in bacheca ci sono
     campionati, coppe nazionali, trofei europei e titoli con la Nazionale, che sono cose diverse e vanno
     dette per nome. Il tipo e' gia' su ogni trofeo (type: int/euro/cup, altrimenti campionato), lo stesso
     che il diario usa per ordinare i momenti di una vita: qui si limita a leggerlo. */
  if(trophies>0){
    const _tr453=p.trophies||[];
    const _n453=(f)=>_tr453.filter(f).length;
    const _naz=_n453(t=>t&&(t.type==="int"||t.isNational)),_eur=_n453(t=>t&&t.type==="euro"),
          _cop=_n453(t=>t&&t.type==="cup"),_cam=trophies-_naz-_eur-_cop;
    const _voci=[];
    if(_cam>0)_voci.push(`${_cam} campionat${_cam>1?"i":"o"}`);
    if(_cop>0)_voci.push(`${_cop} copp${_cop>1?"e":"a"} nazional${_cop>1?"i":"e"}`);
    if(_eur>0)_voci.push(`${_eur} ${_eur>1?"trofei europei":"trofeo europeo"}`);
    if(_naz>0)_voci.push(`${_naz} titol${_naz>1?"i":"o"} con la Nazionale`);
    const _elenco=_voci.length>1?_voci.slice(0,-1).join(", ")+" e "+_voci[_voci.length-1]:_voci[0];
    bio+=trophies===1?` In bacheca ${_elenco}.`:` In bacheca ${trophies} trofei: ${_elenco}.`;
  }
  if(caps>0)bio+=t1665(` ${caps} presenz${caps>1?"e":"a"} con la Nazionale.`,` ${caps} cap${caps>1?"s":""} con la Nazionale.`);
  if(clubs.length>1)bio+=` Ha vestito la maglia di ${clubs.slice(-3).join(", ")}.`;
  const _g2566=crescita2566(p);if(_g2566&&_g2566.punti>=12)bio+=` Con lui ${lastClub} è salito da ${_g2566.da} a ${_g2566.ora} di prestigio.`;/* [giro 2566] */
  bio+=` Ultima squadra: ${lastClub}. ${t1665("Punteggio di carriera","Legacy score")}: ${legacyScore} — "${grade.label}".`;
  return bio;
}

/* [giro 94 D21 collaudo 177-3 «17 stagioni» per una carriera S1→S18] le stagioni giocate sono quelle archiviate nello storico (la
   schermata riceve il giocatore con la stagione appena chiusa gia' dentro `history`); `season-1` valeva solo dopo il passaggio d'anno. */
function stagioniGiocate94(p){const a=Math.max(0,((p&&p.season)||1)-1);try{const n=new Set(((p&&p.history)||[]).map(h=>h&&h.season).filter(x=>x!=null)).size;return Math.max(a,n);}catch(_e){return a;}}
/* [giro 155 B11, collaudo 177: «17 stagioni» nella lettera, «St. 18» nell'intestazione] la lettera d'addio contava season-1, l'intestazione
   stagioniGiocate94 (giro 94): nella stessa cerimonia due numeri. Ora la lettera usa lo stesso conto. Rosso __CPM_NO_G155_B11. */
function stagioniLettera155(p){return _g155("B11")?Math.max(1,((p&&p.season)||1)-1):Math.max(1,stagioniGiocate94(p));}
/* [giro 159 · B11, decisione PO 11/11 «presenze in Primavera contate a parte»] la lettera d'addio scriveva le presenze totali, Primavera
   compresa (collaudo 177: 701). Ora le presenze da professionista (proCareerOf, lo stesso scorporo della biografia) e accanto
   «Primavera: X presenze». Rosso __CPM_NO_G159_B11 (un numero solo, Primavera compresa). */
function presenzeLettera159(p){const tot=(p&&(p.totalMatches||p.matches))||0;if(_g159("B11"))return{pro:tot,primavera:0,testo:tot+" presenze"};
  let pro=tot;try{pro=proCareerOf(p).matches;}catch(_e){}const pr=Math.max(0,tot-pro);
  return{pro:pro,primavera:pr,testo:pro+" presenze"+(pr>0?" (Primavera: "+pr+" presenze)":"")};}
/* [giro 1138 · PO-382, «Sì, falla» di Antonio 21/12 09:07] «LE TUE LEGGENDE»: albo delle carriere concluse, con nome, club, trofei, gol e figurina dell'addio,
   da confrontare a due a due. Vive FUORI dal salvataggio (chiave cpm-leggende, nessun SAVE bump): una carriera si iscrive quando si apre la schermata dell'addio
   (anche rivivendo il finale da un salvataggio gia' ritirato), una volta sola per carriera (id nome|stagione|gol). Si apre dalla Home e dall'Almanacco.
   Rosso __CPM_NO_G382 = nessuna iscrizione. Guardiano leggende-382. */
const LEGG382_KEY="cpm-leggende";
function leggendeLeggi382(){try{const a=JSON.parse(safeLS.get(LEGG382_KEY)||"[]");return Array.isArray(a)?a.filter(x=>x&&x.id):[];}catch(_e){return[];}}
function leggendaDa382(p,score){const h=p.history||[];const tr=p.trophies||[];const gr=getLegacyGrade(score,true);
  const gol=p.totalGoals||p.goals||0;
  return{id:(p.name||"?")+"|"+(p.season||1)+"|"+gol,nome:p.name||"Giocatore",nat:p.nation||"",club:(p.club&&(p.club.n||p.club.name))||"",clubs:[...new Set(h.map(x=>x&&x.club).filter(Boolean))].slice(0,8),
    stagioni:stagioniLettera155(p),gol,assist:p.totalAssists||0,presenze:p.totalMatches||p.matches||0,trofei:tr.length,ovr:h.reduce((m,x)=>Math.max(m,(x&&x.ovr)||0),p.ovr||0),
    punti:score,grado:gr.label,gradoE:gr.e,eta:p.age||0};}
function leggendaRegistra382(p,score){if(typeof window!=="undefined"&&window.__CPM_NO_G382)return;try{const r=leggendaDa382(p,score);const a=leggendeLeggi382().filter(x=>x.id!==r.id);a.push(r);safeLS.set(LEGG382_KEY,JSON.stringify(a.slice(-40)));}catch(_e){}}
function LeggendeCorpo382({lista}){const[sel,setSel]=useState([]);const ord=[...lista].sort((a,b)=>(b.punti||0)-(a.punti||0));
  const tocca=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s.slice(-1),id]);
  const A=ord.find(x=>x.id===sel[0]),B=ord.find(x=>x.id===sel[1]);
  const righe=[["Gol","gol"],["Assist","assist"],["Presenze","presenze"],["Trofei","trofei"],["Stagioni","stagioni"],["OVR massimo","ovr"],["Eredità","punti"]];
  return(<div data-cpm="leggende-382-corpo">
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.sm}}>{ord.length} carrier{ord.length===1?"a conclusa":"e concluse"}. Tocca due leggende per confrontarle.</div>
    {ord.map(x=>(<div key={x.id} data-cpm="leggenda-382" data-sel={sel.includes(x.id)?"1":"0"} onClick={()=>tocca(x.id)} style={{display:"flex",gap:SP.md,alignItems:"center",padding:"9px 8px",borderRadius:RAD.sm,marginBottom:4,cursor:"pointer",border:"1px solid "+(sel.includes(x.id)?TH.goldText:TH.cardBorder)}}>
      <Figurina tipo="giocatore" chiave={x.nome} larg={40}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{x.nome}</div>
        <div style={{fontSize:FS.caption,color:TH.muted}}>{_renameClub6(x.club)} · {x.stagioni} stagioni · {x.gol} gol · {x.trofei} trofei</div>
        <div style={{fontSize:FS.caption,color:TH.goldText}}>{x.gradoE} {x.grado}</div>
      </div></div>))}
    {A&&B&&<div data-cpm="leggende-382-confronto" style={{marginTop:SP.md,borderTop:"1px solid "+TH.cardBorder,paddingTop:SP.sm}}>
      <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:6,fontSize:FS.caption,color:TH.muted,marginBottom:4,textAlign:"center"}}><b style={{color:TH.text}}>{A.nome}</b><span/><b style={{color:TH.text}}>{B.nome}</b></div>
      {righe.map(([t,k])=>{const a=A[k]||0,b=B[k]||0;return(<div key={k} data-riga={k} style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:6,fontSize:FS.small,padding:"3px 0",textAlign:"center"}}>
        <span style={{fontWeight:a>b?FW.black:FW.regular,color:a>b?TH.goldText:TH.text}}>{a}</span><span style={{color:TH.muted,fontSize:FS.caption}}>{t}</span><span style={{fontWeight:b>a?FW.black:FW.regular,color:b>a?TH.goldText:TH.text}}>{b}</span></div>);})}
    </div>}
  </div>);}
function BottoneLeggende382({style}){const[ap,setAp]=useState(false);const lista=leggendeLeggi382();if(!lista.length)return null;
  return(<><Btn data-cpm="leggende-382-apri" onClick={()=>setAp(true)} v="secondary" fw style={style}>🏛️ Le tue leggende ({lista.length})</Btn>
    {ap&&<Modal z={9996} cpm="leggende-382" title="🏛️ Le tue leggende" onClose={()=>setAp(false)} footer={<Btn onClick={()=>setAp(false)} fw>Chiudi</Btn>}><LeggendeCorpo382 lista={lista}/></Modal>}</>);}
/* [giro 1138 · PO-383, «Sì, falla» di Antonio 21/12 09:08] «BENTORNATO» e CARTOLINA DI FINE STAGIONE.
   Bentornato: se riapri il gioco dopo almeno 2 giorni un riquadro ti ricorda dove eri (stagione, prossima partita, classifica). L'ultima visita sta in
   localStorage `cpm-ultima-visita` (fuori dal salvataggio). Cartolina: alla chiusura di ogni stagione (effect su player.season, un solo punto per tutti i
   percorsi di rollover) si scrive in player.cartoline383 (campo FACOLTATIVO, nessun SAVE bump, ultime 40) un riassunto con gol, assist, presenze, trofei,
   momento migliore e compagni; resta nel Profilo. La «foto di squadra» e' lo stemma + i compagni noti: le immagini non entrano nel salvataggio.
   Rosso __CPM_NO_G383 = niente Bentornato ne' cartoline. Guardiano bentornato-383. */
const BENT383_KEY="cpm-ultima-visita";
function bentornatoGiorni383(){try{const prev=+(safeLS.get(BENT383_KEY)||0);return prev>0?Math.floor((Date.now()-prev)/86400000):0;}catch(_e){return 0;}}
function bentornatoSegna383(){try{safeLS.set(BENT383_KEY,String(Date.now()));}catch(_e){}}
function BentornatoCorpo383({player,md,giorni}){const st=ordinaClassifica259(player.standings||[],null);const nome=player.club&&player.club.n;const pos=st.findIndex(t=>t&&(t.n===nome||t.name===nome||t.id===(player.club&&player.club.id)));const me=pos>=0?st[pos]:null;
  return(<div data-cpm="bentornato-383-corpo" style={{display:"flex",flexDirection:"column",gap:SP.sm}}>
    <div style={{fontSize:FS.body,color:TH.text}}>Eri via da {giorni} giorni. Ti ricordi dove eravamo rimasti:</div>
    <div style={{fontSize:FS.small,color:TH.muted}}>📍 Stagione {player.season||1} · settimana {player.week||1}/38 · {nome||"il tuo club"}</div>
    <div data-cpm="bentornato-383-prossima" style={{fontSize:FS.small,color:TH.text}}>{md?("⚽ Prossima partita: "+(md.isHome?"in casa contro ":"in trasferta contro ")+(md.opponentName||"l'avversario")):"⚽ Questa settimana non c'è una partita da giocare."}</div>
    <div data-cpm="bentornato-383-classifica" style={{fontSize:FS.small,color:TH.text}}>{me&&me.played>0?("📊 Classifica: "+(pos+1)+"° posto con "+(me.pts||0)+" punti"):"📊 Il campionato deve ancora cominciare."}</div>
  </div>);}
function cartolina383(p,s){const h=(p.history||[]).find(x=>x&&x.season===s);if(!h)return null;
  const tr=(p.trophies||[]).filter(t=>t&&t.season===s).map(t=>t.league||t.type||"Trofeo");
  const d=(p.diary||[]).filter(e=>e&&e.season===s&&(e.type==="milestone"||e.type==="story"||e.type==="award"));const m=d[d.length-1];
  return{s,club:h.club||"",clubId:h.clubId||"",gol:h.goals||0,ast:h.assists||0,pres:h.matches||0,ovr:h.ovr||0,trofei:tr.slice(0,4),
    momento:m?(m.headline||""):"",compagni:(p.teammates||[]).slice(0,4).map(t=>t&&(t.name||t.n)).filter(Boolean)};}
function CardCartoline383({player}){const v=(player.cartoline383||[]);if(!v.length||(typeof window!=="undefined"&&window.__CPM_NO_G383))return null;
  return(<Card data-cpm="cartoline-383" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:SP.sm,fontWeight:_W1380}}>📮 Cartoline di fine stagione</div>
    {v.slice().reverse().slice(0,6).map(c=>(<div key={c.s} data-cartolina={c.s} style={{padding:"9px 0",borderTop:"1px solid "+TH.cardBorder}}>
      <div style={{display:"flex",gap:SP.md,alignItems:"center"}}>
        <TeamBadge team={[...CLUBS,...U18_CLUBS,...U18_CLUBS_P2].find(x=>x.id===c.clubId||x.n===c.club)||{n:c.club,a:"",c:"#475569",c2:"#fff"}} size={30}/>
        <div style={{flex:1,minWidth:0}}><div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text}}>Stagione {c.s} · {_renameClub6(c.club)}</div>
          <div style={{fontSize:FS.caption,color:TH.muted}}>{c.gol} gol · {c.ast} assist · {c.pres} presenze · OVR {c.ovr}</div></div></div>
      {c.trofei.length>0&&<div style={{fontSize:FS.caption,color:TH.goldText,marginTop:3}}>🏆 {c.trofei.join(" · ")}</div>}
      {c.momento&&<div style={{fontSize:FS.caption,color:TH.text,marginTop:3}}>⭐ {c.momento}</div>}
      {c.compagni.length>0&&<div style={{fontSize:FS.caption,color:TH.muted,marginTop:3}}>📸 In squadra con {c.compagni.join(", ")}</div>}
    </div>))}
  </Card>);}
function CareerEndScreen({retData,onNewGame,onNewGamePlus}){
  const{player:p,legacyScore}=retData;
  const grade=getLegacyGrade(legacyScore,true);
  useEffect(()=>{leggendaRegistra382(p,legacyScore);},[]);/* [giro 1138 · PO-382] iscrizione fra Le tue leggende */
  // [6.58.0] CERIMONIA DI RITIRO — tributo d'addio animato (flash-safe) prima del riepilogo. Saltata con reduced-motion.
  const _reduceCer=(typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [cer,setCer]=useState(!_reduceCer);
  useRitiro3516(cer);/* [giro 3516] */
  const [cer2,setCer2]=useState(false);// [7.20.0] atto II: la lettera d'addio + maglia ritirata
  const bio=generateRetirementBio(p,legacyScore);
  /* [7.20.0 L'ADDIO AL CALCIO — backlog favola] atto II della cerimonia: LETTERA D'ADDIO in prima persona
     (derivata dai fatti VERI della carriera) + MAGLIA RITIRATA dal club dove sei stato bandiera (≥5 stagioni
     e ≥60 gol con la stessa maglia — stesso criterio dell'arco «La bandiera» 7.18). Zero campi save. */
  const _flagClub=(()=>{try{const by={};(p.history||[]).forEach(h=>{if(!h||!h.clubId)return;by[h.clubId]=by[h.clubId]||{id:h.clubId,n:h.club,seasons:0,goals:0};by[h.clubId].seasons++;by[h.clubId].goals+=(h.goals||0);});const best=Object.values(by).sort((a,b)=>(b.seasons*100+b.goals)-(a.seasons*100+a.goals))[0];if(best){const _db56=(typeof CLUBS!=="undefined")&&CLUBS.find(c=>c.id===best.id);if(_db56)best.n=_db56.n;}/* [7.257.0 screenshot PO «squadra sbagliata!»] le stagioni U18 condividono l'id del club madre e il nome veniva dalla PRIMA entry dello storico («FC Salernum Primavera», quella del provino): il club del cuore e la maglia ritirata sono del club SENIOR — nome risolto dal DB per id */return best&&best.seasons>=5&&best.goals>=60?best:null;}catch(_e){return null;}})();
  const _firstClub=(p.history||[])[0]?.club||p.club?.n||"il mio primo club";
  /* [giro 1514d] «le notti prima di una finale» solo a chi una finale l'ha vinta (coppa, coppa europea, torneo con la Nazionale): i trofei
     sono l'unica traccia salvata delle finali; a chi ha solo campionati o niente, «una partita che contava». Rosso __CPM_NO_G1514. */
  const _finale1514=(typeof window!=="undefined"&&window.__CPM_NO_G1514)||(p.trophies||[]).some(t=>t&&(t.isNational||/^(cup|euro|int)$/.test(String(t.type||""))));
  const _totG=p.totalGoals||p.goals||0,_totM=p.totalMatches||p.matches||0,_totS=stagioniLettera155(p);
  const trophies=p.trophies||[];
  const history=p.history||[];
  const bestSeason=history.reduce((best,h)=>(!best||h.goals>best.goals)?h:best,null);
  const clubs=[...new Set(history.map(h=>h.club).filter(Boolean))];
  const pct=Math.round((legacyScore/1000)*100);
  // Sprint 58: extra career data
  const pAwards=p.playerAwards||{palloneOros:[],scarpaOros:[],youngYears:[],seasonRecords:[],leagueMvpYears:[],leagueTopScorerYears:[],teamOfYearYears:[]};
  const hasPrizes=(pAwards.palloneOros.length+pAwards.scarpaOros.length+pAwards.youngYears.length+(pAwards.leagueMvpYears||[]).length+(pAwards.leagueTopScorerYears||[]).length+(pAwards.teamOfYearYears||[]).length)>0;
  // Pick up to 5 most important diary moments
  /* [7.257.0 screenshot PO «non credo siano questi i momenti indimenticabili»] su una carriera lunga il diario
     (cap 80) conserva solo l'ultima stagione, e il bucket «milestone» portava dentro legami/verifiche
     trimestrali: i momenti di una vita ora vengono PRIMA dai TROFEI persistenti (p.trophies, mai sfrattati —
     nazionale > europei > titoli > coppe) e poi dai soli tipi FORTI del diario. */
  const diaryMoments=(()=>{try{const out=[];
    const _wT=t=>t&&t.type==="int"?5:(t&&t.type==="euro"?4:(t&&t.type==="cup"?2:3));
    const _tr=[...(p.trophies||[])].sort((a,b)=>_wT(b)-_wT(a)||(a.season||0)-(b.season||0));
    _tr.slice(0,3).forEach(t=>out.push({_t2002:t,e:"🏆",color:TH.goldText,headline:`${compLbl(t.league)||"Titolo"}${t.isNational?" con la Nazionale":""}`/* [giro 357 · PO-654] la chiave interna UCL/UEL/UECL passa da compLbl (era «UEL · FC Rotterdam · S.3») */,body:`${t.club||""} · S.${t.season||"?"}`}));
    const _dS=(p.diary||[]).filter(d=>["pallone_oro","scarpa_oro","cup_trophy","euro_mondiale_trophy","first_national","first_goal","hattrick"].includes(d.type)).slice(-5).reverse();
    /* [giro 2002 · PO-2229, coordinatore 24/12 «fine carriera»] il trofeo gia' in elenco non torna come pagina di diario: carriera vera
       ritirata a 35 anni, «Coppa · FC Felsineo · S.3» e subito sotto «Campione di Coppa Nazionale! · S.3», lo stesso trofeo due volte.
       Rosso __CPM_NO_G2002. */
    const _dop2002=d=>!(typeof window!=="undefined"&&window.__CPM_NO_G2002)&&out.some(o=>o._t2002&&o._t2002.season===d.season&&((d.type==="cup_trophy"&&o._t2002.type==="cup")||(d.type==="euro_mondiale_trophy"&&o._t2002.isNational)));
    for(const d of _dS){if(out.length>=5)break;if(_dop2002(d))continue;out.push(d);}
    return out.slice(0,5);}catch(_e){return (p.diary||[]).slice(-5).reverse();}})();
  // Hall of Fame: find last known league from history
  const lastLg=history.length>0?history[history.length-1].league||history[history.length-1].lg||history[history.length-1].club:null;/* [6.74.0 QA-16] le entry di history salvano `league`, non `lg` → il lookup falliva sempre e la Hall of Fame confrontava un bomber di qualsiasi lega coi record della PRIMA lega del DB */
  const lgRecord=lastLg?(Object.entries(LEAGUE_RECORDS).find(([k])=>k===lastLg||history.some(h=>(h.league||h.lg)===k))||[null,null])[1]:null;
  const lgRecordAuto=lgRecord||Object.values(LEAGUE_RECORDS)[0]||null;
  /* [giro 1854] il titolo diceva «Hall of Fame — Lega» (il record non porta il nome della lega) e chi stava sotto i primi cinque risultava
     «#6 nella storia» anche con 25 gol (MISURATO, ritiro vero FC Cremona). Ora il nome vero della lega, e sotto la lista si dice «fuori». */
  const _g1854=!(typeof window!=="undefined"&&window.__CPM_NO_G1854);
  const lgNome1854=(lgRecordAuto&&(Object.entries(LEAGUE_RECORDS).find(([,v])=>v===lgRecordAuto)||[])[0])||null;
  const hofScorers=lgRecordAuto?[...lgRecordAuto.topScorers,{name:p.name,goals:p.totalGoals||0,isPlayer:true}].sort((a,b)=>b.goals-a.goals):[];
  const hofPos=hofScorers.findIndex(s=>s.isPlayer);
  // Journalist final verdicts
  const journalists=p.journalists||[];
  const jVerdict=(j,ji)=>{
    /* [7.259.0 screenshot PO «stesso giudizio al ritiro!»] due fix sul 7.257.0: (1) la variante per-NOME
       collide (3 bucket hash su 3 firme ≈ 78% di doppioni — Ferretti ed Esposito uscivano identici) → ora
       l'indice del giornalista entra nel seed: 3 firme = 3 varianti DISTINTE per costruzione; (2) la fascia
       era keyed SOLO sulla fiducia → una LEGGENDA (612 gol, Mondiale+Europeo) liquidata come «un buon
       giocatore»: la carriera fa da PAVIMENTO (legacy≥600 → mai sotto la fascia «solida», ≥400 → mai
       sotto la media) — la fiducia bassa può raffreddare il tono, non riscrivere i fatti. */
    const t=Math.max(j.trust||50,legacyScore>=600?68:legacyScore>=400?48:0);
    const _vi=(Math.abs(hashStr("jv|"+(p.name||"")))+(ji||0))%3;const B=(a,b,c)=>[a,b,c][_vi];
    if(t>=80)return{txt:B(`"${p.name} è stato un privilegio da raccontare. Una carriera straordinaria."`,`"Uno di quelli che segnano un'epoca. Le sue notti resteranno negli archivi."`,`"Ho consumato la penna a scrivere di lui. Un fuoriclasse vero."`),color:TH.txGreen};
    if(t>=65)return{txt:B(`"Carriera solida, tanti momenti memorabili. Un giocatore che ha onorato la maglia."`,`"Professionista esemplare: quando contava, c'era quasi sempre."`,`"Il pubblico si fidava di lui. Una firma affidabile del nostro calcio."`),color:TH.txBlue};
    if(t>=45)return{txt:B(`"Nel complesso una carriera di buon livello. Non sempre costante, ma con picchi notevoli."`,`"Alti e bassi, come tutte le storie vere. I picchi però erano da grande."`,`"Un buon giocatore che a tratti è sembrato un campione."`),color:"#ca8a04"};
    if(t>=30)return{txt:B(`"Poteva dare di più. Il talento c'era, la continuità meno."`,`"Il potenziale era superiore ai numeri. Resta un po' di rammarico."`,`"Le premesse erano da top: il rendimento, non sempre."`),color:TH.txAmber};
    return{txt:B(`"Una carriera travagliata. I numeri parlano chiaro — poteva andare meglio."`,`"Tra infortuni e polemiche, non è mai davvero decollato."`,`"Il talento non basta: serviva più fame."`),color:"#dc2626"};
  };
  // [6.58.0] CERIMONIA DI RITIRO — overlay celebrativo (tap-to-continue); riusa keyframes esistenti (flash-safe)
  if(cer){const _f43=_F2794();
    const _tCount=Math.min(8,(p.trophies||[]).length);const _tTot94=(p.trophies||[]).length;
    const _cSeasons=stagioniGiocate94(p);
    const _cGoals=p.totalGoals||p.goals||0,_cMatches=p.totalMatches||p.matches||0;
    /* [giro 1514d] col carattere di sistema al 200% il tributo usciva dallo schermo: sopra la scarpa tagliata, ai lati il grado e la
       frase, sotto «Continua» irraggiungibile (misurato a 360x800: 6 testi tagliati, il tasto 73 px fuori). Ora si scorre, si centra
       solo quando ci sta (margin auto) e il grado va a capo. Rosso __CPM_NO_G1514. */
    const _fit1514=!(typeof window!=="undefined"&&window.__CPM_NO_G1514);
    const _conf=Array.from({length:16},(_,i)=>({left:(i*61+13)%100,delay:((i%8)*0.24).toFixed(2),dur:(2.6+(i%5)*0.4).toFixed(2),col:["#f0b33a","#a3263a","#e0526a","#ffffff"][i%4]}));
    return(
      <div style={{position:"fixed",inset:0,zIndex:60,background:_f43?fondo2797(p.club):"radial-gradient(circle at 50% 40%,#5e0f1d 0%,#2b0810 82%)",display:"flex",...(_fit1514?{overflowX:"hidden",overflowY:"auto"}:{alignItems:"center",justifyContent:"center",overflow:"hidden"}),padding:24,fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"}}>
        {_conf.map((c,i)=><div key={i} style={{position:"absolute",top:"-8vh",left:c.left+"%",width:9,height:14,borderRadius:3,background:c.col,opacity:0,animation:`confettiFall ${c.dur}s linear ${c.delay}s infinite`}}/>)}
        <div style={{position:"absolute",width:380,height:380,borderRadius:"50%",background:"radial-gradient(circle,rgba(240,179,58,0.20),transparent 70%)",animation:"trophyGlow 3.2s ease-in-out infinite",pointerEvents:"none"}}/>
        <div style={{position:"relative",textAlign:"center",maxWidth:440,...(_fit1514?{margin:"auto",minWidth:0,width:"100%"}:{})}}>
          <div style={{fontSize:64,lineHeight:1,animation:"trophyRise 1s ease-out both"}}>👟</div>
          <div style={{fontSize:FS.small,letterSpacing:6,color:"#f0b33a",fontWeight:800,marginTop:8,animation:"celebTitle .8s ease-out .3s both"}}>FINE DI UN'ERA</div>
          <div style={{fontSize:30,fontWeight:900,color:"#fff",marginTop:6,animation:"celebTitle .8s ease-out .5s both"}}>Grazie, {p.name}</div>
          <div style={{fontSize:FS.body,color:"rgba(255,255,255,0.82)",marginTop:8,animation:"celebTitle .8s ease-out .7s both"}}>{_cSeasons} stagion{_cSeasons===1?"e":"i"} · {_cGoals} gol · {_cMatches} presenze{(p.age||0)?` · ${p.age} anni`:""}</div>
          <div style={{marginTop:12,display:"inline-flex",alignItems:"center",gap:8,padding:"8px 16px",...(_fit1514?{flexWrap:"wrap",justifyContent:"center",maxWidth:"100%",boxSizing:"border-box"}:{}),borderRadius:RAD.pill,background:grade.color+"22",border:`1.5px solid ${grade.color}`,animation:"celebTitle .8s ease-out .9s both"}}>
            <span style={{fontSize:FS.title}}>{grade.e}</span>
            <span style={{fontSize:FS.body,fontWeight:900,color:"#fff"}}>{grade.label}</span>{/* [giro 94 D21] viola su viola: l'etichetta in bianco, il colore resta nel bordo */}
            <span style={{fontSize:FS.caption,color:"rgba(255,255,255,0.65)"}}>· {legacyScore}/1000</span>
          </div>
          {_tCount>0&&<div style={{marginTop:18,display:"flex",gap:7,justifyContent:"center",flexWrap:"wrap"}}>
            {Array.from({length:_tCount}).map((_,i)=><span key={i} style={{fontSize:FS.h,animation:`trophyRise .7s ease-out ${(1.1+i*0.12).toFixed(2)}s both`}}>🏆</span>)}
            {_tTot94>_tCount&&<span style={{fontSize:FS.bodyLg,fontWeight:900,color:"#f0b33a",alignSelf:"center"}}>+{_tTot94-_tCount}</span>}{/* [giro 94 D21] le icone si fermano a 8: il numero vero si legge */}
          </div>}
          <div style={{marginTop:_tCount>0?18:22,fontSize:FS.small,color:"rgba(255,255,255,0.7)",fontStyle:"italic",lineHeight:1.5,animation:"celebTitle .8s ease-out 1.25s both"}}>“{p.name} lascia il calcio giocato. Lo stadio è in piedi: un ultimo giro di campo, sotto una pioggia di applausi.”</div>
          <div style={{marginTop:20,animation:"celebTitle .8s ease-out 1.5s both"}}>
            <button onClick={()=>{setCer(false);setCer2(true);}} style={{padding:"13px 30px",borderRadius:RAD.md,border:"none",background:"linear-gradient(135deg,#a3263a,#5e0f1d)",color:"#fff",fontSize:FS.bodyLg,fontWeight:800,cursor:"pointer",boxShadow:"0 8px 26px rgba(0,0,0,0.45)"}}>Continua →</button>
          </div>
        </div>
      </div>
    );
  }
  if(cer2){/* [7.20.0] ATTO II — la lettera d'addio (+ maglia ritirata se bandiera) */
    return(
      <div style={{position:"fixed",inset:0,zIndex:60,background:_F2794()?fondo2797(p.club):"radial-gradient(circle at 50% 30%,#141b2e 0%,#070a14 78%)",display:"flex",alignItems:"center",justifyContent:"center",padding:22,overflow:"auto",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif"}}>
        <div style={{maxWidth:460,width:"100%",textAlign:"center",padding:"18px 0"}}>
          <div style={{fontSize:FS.caption,letterSpacing:5,color:"#93c5fd",fontWeight:800,marginBottom:8,animation:"celebTitle .7s ease-out both"}}>✍️ LA LETTERA D'ADDIO</div>
          <div style={{textAlign:"left",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:RAD.md,padding:"11px 15px",animation:"celebTitle .8s ease-out .2s both"}}>
            <div style={{fontSize:FS.small,color:"rgba(255,255,255,0.88)",lineHeight:1.75,fontStyle:"italic"}}>
              «Cari tifosi,<br/>
              tutto è cominciato con un pallone e un provino al {_firstClub}. Da quel giorno sono passate {_totS} stagioni, {presenzeLettera159(p).testo} e {_totG} gol — ma i numeri non raccontano gli abbracci, i cori sotto la curva, le notti in cui non riuscivo a dormire prima di {_finale1514?"una finale":"una partita che contava"}.<br/>
              {(_flagClub?`Al ${_flagClub.n} lascio il pezzo più grande del mio cuore: ${_flagClub.seasons} stagioni e ${_flagClub.goals} gol insieme non si dimenticano. `:"A ogni maglia che ho vestito lascio un pezzo di cuore. ")}
              {(p.life&&(p.life.stage==="sposato"||p.life.stage==="genitore"))?`Il grazie più grande va ${(/^[aA]/.test(String(p.life.name||""))&&!(typeof window!=="undefined"&&window.__CPM_NO_G2002))?"ad":"a"} ${p.life.name}${p.life.stage==="genitore"?" e a nostro figlio":""}: le notti difficili le avete vinte voi, prima di me. `:""}{/* [7.29.0 ONDA 4 §S14] payoff della vita privata */}
              Oggi appendo le scarpette al chiodo. Grazie di tutto — siete stati voi la mia carriera.»
            </div>
            <div style={{fontSize:FS.small,color:"#93c5fd",fontWeight:800,marginTop:10,textAlign:"right"}}>— {p.name}</div>
          </div>
          {_flagClub&&(
            <div style={{marginTop:10,background:"linear-gradient(135deg,#3b2a07,#5b420c)",border:"1px solid #d4a017",borderRadius:RAD.md,padding:"7px 12px",animation:"celebTitle .8s ease-out .55s both"}}>
              <div style={{fontSize:34,marginBottom:4}}>👕</div>
              <div style={{fontSize:FS.body,fontWeight:900,color:"#fde68a"}}>Il {_flagClub.n} RITIRA la maglia numero {p.jerseyNum||10}</div>
              <div style={{fontSize:FS.caption,color:"rgba(253,230,138,0.75)",marginTop:4}}>Nessuno la vestirà più: il tuo numero sale nella storia del club, accanto alle bandiere di sempre.</div>
            </div>
          )}
          <div style={{marginTop:18,animation:"celebTitle .8s ease-out .8s both"}}>
            <button onClick={()=>setCer2(false)} style={{padding:"13px 30px",borderRadius:RAD.md,border:"none",background:"linear-gradient(135deg,#1d4ed8,#172554)",color:"#fff",fontSize:FS.bodyLg,fontWeight:800,cursor:"pointer",boxShadow:"0 8px 26px rgba(0,0,0,0.45)"}}>Rivivi la carriera →</button>
          </div>
        </div>
      </div>
    );
  }
  return(
    <div style={{width:"100%",paddingBottom:40}}>
      {/* [PO-302 tappa 2b · V2FineCarriera] L'ADDIO: occhiello oro, nome in carattere TV, stagioni · club · eta' del ritiro, giudizio
          della carriera con il Legacy Score; poi i totali a tessere (gol e trofei in oro) e IL PERCORSO club per club con la barra delle
          stagioni. Stessi dati dell'intestazione, del riquadro Legacy e delle «Statistiche Carriera» di prima: nessuno tolto. */}
      {(()=>{const _nm=String(p.name||"").trim().split(/\s+/),_nome=_nm.length>1?_nm.slice(0,-1).join(" "):"",_cogn=_nm[_nm.length-1]||"";
        /* il percorso: stagioni consecutive con lo stesso club diventano un tratto */
        const _tr=[];(history||[]).forEach(h=>{if(!h)return;const k=h.clubId||h.club;const u=_tr[_tr.length-1];if(u&&u.k===k){u.to=h.season;u.n++;}else _tr.push({k,club:h.club||"\u2013",clubId:h.clubId,from:h.season,to:h.season,n:1});});
        const _max=Math.max(1,..._tr.map(t=>t.n));const _col=id=>{try{const c=(CLUBS||[]).find(x=>x.id===id);return (c&&c.c)||TH.primary;}catch(_e){return TH.primary;}};
        const _tot=[{l:"Presenze",v:p.totalMatches||0},{l:"Gol",v:p.totalGoals||0,oro:1},{l:"Assist",v:p.totalAssists||0},{l:"Trofei",v:trophies.length,oro:1},{l:"Stagioni",v:stagioniGiocate94(p)},{l:t1665("Presenze Naz.","Caps Naz."),v:p.nationalCaps||0},...((p.nationalCaps||0)>0?[{l:"Gol Naz.",v:p.nationalGoals||0}]:[])];
        return(<>
        <section data-cpm="finecarriera-v2" style={{display:"flex",flexDirection:"column",gap:4,padding:"20px 2px 4px",...(_F2794()?{padding:"20px 16px 16px",margin:"0 -10px",background:scena2797(p.club),borderBottom:"1px solid "+TINTE.bordo}:{}),marginBottom:_sb(SP.sm)}}>
          <span style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:"0.18em",textTransform:"uppercase",color:TH.goldText}}>👟 Fine di un'era</span>
          <h1 style={{margin:0,display:"flex",flexDirection:"column",textTransform:"uppercase",letterSpacing:"0.02em",color:TH.text,overflowWrap:"anywhere"}}>
            {_nome&&<span style={fsTV(FS.h,FW.bold)}>{_nome}</span>}<span style={fsTV(FS.displayLg,FW.bold)}>{_cogn}</span></h1>
          <span style={{fontSize:FS.body,color:_F2794()?TINTE.testo:TH.muted}}>{stagioniGiocate94(p)} stagioni · {clubs.length||1} club · ritirato a {p.age} anni</span>
          <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginTop:8}}>
            <span style={{display:"inline-flex",alignItems:"center",gap:6,minHeight:32,padding:"4px 12px",borderRadius:RAD.pill,background:TH.card,border:"1px solid "+TH.cardBorder,fontSize:FS.small,fontWeight:FW.bold,color:TH.goldText}}>{grade.e} {grade.label}</span>
            <span className="cpm-num" style={{fontSize:FS.small,color:_F2794()?TINTE.testo:TH.muted}}>{t1665("Punteggio di carriera","Legacy Score")}: {legacyScore} / 1000</span>
          </div>
          <div style={{background:TH.track,borderRadius:RAD.pill,height:6,overflow:"hidden",marginTop:4}}><div style={{width:`${pct}%`,height:"100%",background:TH.goldText,borderRadius:RAD.pill}}/></div>
        </section>
        <section data-cpm="finecarriera-totali-v2" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(96px,1fr))",gap:SP.sm,marginBottom:_sb(SP.sm)}}>
          {_tot.map(k=>(<div key={k.l} style={{background:TH.card,border:"1px solid "+TH.cardBorder,borderRadius:RAD.lg,padding:"12px 6px",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <span className="cpm-num" style={{...fsTV(FS.display,FW.bold),color:k.oro?TH.goldText:TH.text}}>{k.v}</span>
            <span style={{fontSize:FS.caption,fontWeight:FW.semibold,letterSpacing:"0.12em",textTransform:"uppercase",color:TH.muted}}>{k.l}</span></div>))}
        </section>
        {bestSeason&&<div style={{background:TH.card,border:"1px solid "+TH.cardBorder,borderLeft:"3px solid "+TH.goldText,borderRadius:RAD.md,padding:"8px 12px",fontSize:FS.small,color:TH.text,marginBottom:_sb(SP.sm)}}>⭐ Miglior stagione: S.{bestSeason.season} con {bestSeason.goals} gol{bestSeason.ovr!=null?" · Livello "+bestSeason.ovr:""}</div>}
        {_tr.length>0&&<section data-cpm="percorso-v2" style={{background:TH.card,border:"1px solid "+TH.cardBorder,borderRadius:RAD.lg,padding:"12px 14px",marginBottom:_sb(SP.sm),display:"flex",flexDirection:"column",gap:10}}>
          <span style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:"0.14em",textTransform:"uppercase",color:TH.muted}}>Il percorso</span>
          {_tr.map((t,i)=>(<div key={i} style={{display:"flex",flexDirection:"column",gap:4}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:10,alignItems:"baseline"}}><span style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,overflowWrap:"anywhere"}}>{t.club}</span>
              <span className="cpm-num" style={{fontSize:FS.small,color:TH.muted,flexShrink:0}}>{t.from===t.to?"St. "+t.from:"St. "+t.from+"\u2013"+t.to}</span></div>
            <div role="img" aria-label={t.n+(t.n===1?" stagione":" stagioni")} style={{height:8,borderRadius:RAD.pill,background:TH.track,overflow:"hidden"}}><div data-cpm="barra-percorso-v2" style={{width:(t.n/_max*100)+"%",height:"100%",borderRadius:RAD.pill,background:_col(t.clubId)}}/></div>
          </div>))}
        </section>}
        </>);})()}

      {/* [7.992.0 Patrimonio F4] l'eredità fuori dal campo */}
      {(function(){var lp=legacyPatrimonio24(p);var ac=p.academy24,bn=(p.beni24||[]);if(!lp.netto&&!ac&&!bn.length)return null;
        var k=function(v){return v>=1000000?String(Math.round(v/100000)/10).replace(".",",")+"M€":Math.round(v/1000)+"k€";};
        return(<Card style={{marginBottom:9,padding:"7px 12px"}}><div data-cpm="eredita24" data-pts={lp.pts}>
          <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:8,fontWeight:_W1380}}>🏛️ L'eredità fuori dal campo · +{lp.pts} al Legacy</div>
          <div style={{display:"flex",flexDirection:"column",gap:4,fontSize:FS.small,color:TH.text}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span>Patrimonio netto</span><b className="cpm-num">{k(lp.netto)} · +{lp.ric}</b></div>
            {ac&&<div style={{display:"flex",justifyContent:"space-between"}}><span>{ac.name||"Accademia"}: {ac.tot|0} ragazzi usciti</span><b className="cpm-num">+{lp.rag}</b></div>}
            {bn.indexOf("fondazione")>=0&&<div style={{display:"flex",justifyContent:"space-between"}}><span>🤝 Fondazione benefica</span><b className="cpm-num">+{lp.fond}</b></div>}
            {bn.length>0&&<div style={{fontSize:FS.caption,color:TH.muted}}>Beni: {beniCatalogo759().filter(function(d){return bn.indexOf(d.k)>=0;}).map(function(d){return d.e+" "+d.l;}).join(" · ")}</div>}
          </div></div></Card>);})()}

      {/* Sprint 58: Premi vinti */}
      {hasPrizes&&(
        <Fisarmonica id="ritiro-premi-e-riconoscimenti" titolo="🏅 Premi e Riconoscimenti" aperta={true}><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px"}}>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {/* Premi Europei */}
            {pAwards.palloneOros.map(s=><div key={"po"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.bgAmber,borderRadius:RAD.sm,border:"1px solid #fde68a"}}><span style={{fontSize:FS.title}}>🏆</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.txAmber}}>Trofeo d'Oro</div><div style={{fontSize:FS.caption,color:TH.txAmber}}>Stagione {s} — miglior calciatore d'Europa</div></div></div>)}
            {pAwards.scarpaOros.map(s=><div key={"so"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.lossBg,borderRadius:RAD.sm,border:"1px solid #fca5a5"}}><span style={{fontSize:FS.title}}>👟</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.lossFg}}>Re dei Bomber</div><div style={{fontSize:FS.caption,color:TH.lossFg}}>{(!_no4114()&&(pAwards.pariScarpa4114||{})[s])?"Stagione "+s+" — capocannoniere d'Europa a pari merito con "+nomi4114(pAwards.pariScarpa4114[s]):"Stagione "+s+" — capocannoniere d'Europa"}</div></div></div>)}
            {/* Premi di Lega (Sprint 134) */}
            {(pAwards.leagueMvpYears||[]).map(s=><div key={"lm"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:"#eef2ff",borderRadius:RAD.sm,border:"1px solid #c7d2fe"}}><span style={{fontSize:FS.title}}>🏅</span><div><div style={{fontSize:FS.small,fontWeight:800,color:"#4338ca"}}>MVP della Stagione</div><div style={{fontSize:FS.caption,color:"#3730a3"}}>Stagione {s} — miglior calciatore del campionato</div></div></div>)}
            {(pAwards.leagueTopScorerYears||[]).map(s=><div key={"lt"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.bgGreen,borderRadius:RAD.sm,border:"1px solid "+TH.bdGreen}}><span style={{fontSize:FS.title}}>⚽</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.txGreen}}>Capocannoniere del Campionato</div><div style={{fontSize:FS.caption,color:TH.txGreen}}>{(!_no4114()&&(pAwards.pariCapo4114||{})[s])?"Stagione "+s+" — bomber dell'anno a pari merito con "+nomi4114(pAwards.pariCapo4114[s]):"Stagione "+s+" — bomber dell'anno"}</div></div></div>)}
            {/* [giro 200 · PO-448 p.11] «Giovane dell'Anno» ripetuto sei volte: una riga sola col numero delle volte e le stagioni. Rosso __CPM_NO_G200 = una riga per anno */}
            {(_g200x()&&pAwards.youngYears.length>1)?(<div data-cpm="giovane200" style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.bgPurple,borderRadius:RAD.sm,border:"1px solid "+TH.bdPurple}}><span style={{fontSize:FS.title}}>💎</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.txPurple}}>{"Giovane dell'Anno ×"+pAwards.youngYears.length}</div><div style={{fontSize:FS.caption,color:TH.txPurple}}>{"Stagioni "+[...pAwards.youngYears].sort((a,b)=>a-b).join(", ")+" — miglior Under 23 del campionato"}</div></div></div>):
pAwards.youngYears.map(s=><div key={"yy"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.bgPurple,borderRadius:RAD.sm,border:"1px solid "+TH.bdPurple}}><span style={{fontSize:FS.title}}>💎</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.txPurple}}>Giovane dell'Anno</div><div style={{fontSize:FS.caption,color:TH.txPurple}}>Stagione {s} — miglior Under 23 del campionato</div></div></div>)}
            {(pAwards.teamOfYearYears||[]).map(s=><div key={"ty"+s} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 8px",background:TH.bgBlue,borderRadius:RAD.sm,border:"1px solid "+TH.bdBlue}}><span style={{fontSize:FS.title}}>📋</span><div><div style={{fontSize:FS.small,fontWeight:800,color:TH.txBlue}}>Squadra dell'Anno</div><div style={{fontSize:FS.caption,color:TH.txBlue}}>Stagione {s} — selezionato nell'XI ideale della lega</div></div></div>)}
          </div>
        </Card></Fisarmonica>
      )}

      {/* Sprint 58: Hall of Fame */}
      {lgRecordAuto&&hofPos>=0&&(
        <Fisarmonica id="ritiro-hall-of-fame" titolo={<>🏟️ Hall of Fame — {(_g1854&&lgNome1854)||lgRecordAuto.league||"Lega"}</>}><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px",background:"linear-gradient(135deg,#1e1b4b 0%,#312e81 100%)",border:"1px solid rgba(99,102,241,0.3)"}}>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {hofScorers.slice(0,Math.min(8,hofPos+2)).map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 8px",borderRadius:RAD.sm,background:s.isPlayer?"rgba(99,102,241,0.25)":"rgba(0,0,0,0.2)",border:s.isPlayer?"1px solid rgba(99,102,241,0.5)":"none"}}>
                <div style={{width:24,textAlign:"center",fontSize:s.isPlayer?14:11,fontWeight:900,color:i===0?"#fbbf24":i===1?"#9ca3af":i===2?"#b45309":"rgba(165,180,252,0.6)"}}>{i+1}</div>
                <div style={{flex:1,fontSize:FS.small,fontWeight:s.isPlayer?900:600,color:s.isPlayer?"#e0e7ff":"rgba(165,180,252,0.7)"}}>{s.name}{s.isPlayer?" 👈":""}</div>
                <div style={{fontSize:FS.body,fontWeight:900,color:s.isPlayer?"#818cf8":"rgba(165,180,252,0.6)"}}>{s.goals}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:8,textAlign:"center",fontSize:FS.caption,color:"rgba(165,180,252,0.7)",fontWeight:700}}>
            {hofPos===0?"🥇 Sei il capocannoniere di tutti i tempi della lega!":hofPos<=2?`🥈 #${hofPos+1} nella storia della lega — straordinario!`:(_g1854&&hofPos>=((lgRecordAuto.topScorers||[]).length))?`Fuori dai primi ${(lgRecordAuto.topScorers||[]).length} della storia della lega, con ${p.totalGoals||0} gol in carriera`:`#${hofPos+1} nella storia con ${p.totalGoals||0} gol in carriera`}
          </div>
        </Card></Fisarmonica>
      )}

      {/* Sprint 58: Momenti indimenticabili */}
      {diaryMoments.length>0&&(
        <Fisarmonica id="ritiro-momenti-indimenticabili" titolo="✨ Momenti Indimenticabili" aperta={true}><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px"}}>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {diaryMoments.map((d,i)=>(
              <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <div style={{width:28,height:28,borderRadius:"50%",background:(d.color||"#6b7280")+"22",border:`1.5px solid ${d.color||"#6b7280"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,flexShrink:0}}>{d.e||"📌"}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:FS.small,fontWeight:800,color:TH.text}}>{d.headline}</div>
                  <div style={{fontSize:FS.caption,color:TH.muted}}>{d.body}</div>
                </div>
              </div>
            ))}
          </div>
        </Card></Fisarmonica>
      )}

      {/* [giro 1853 · PO-2080] la stagione d'addio promette premio e festa «alla cerimonia di fine stagione» (diario type addio), ma la
          cerimonia non li nominava (MISURATO, due ritiri veri: Italia/FC Felsineo e Francia/FC Cremona, nessuna delle tre pagine). Qui
          diventano fatti: il premio consegnato, la festa fatta, l'attestato del rivale. Rosso __CPM_NO_G1853. */}
      {(()=>{if(typeof window!=="undefined"&&window.__CPM_NO_G1853)return null;
        const _rs=(p.retireAnnounced||p.season||0);const _ad=(p.diary||[]).filter(d=>d&&d.type==="addio"&&d.season===_rs);
        const _v=[];const _h=k=>_ad.find(d=>String(d.headline||"").indexOf(k)===0);
        const _pr=_h("Premio alla carriera");if(_pr)_v.push({e:"🎖️",t:"Premio alla carriera",d:"Consegnato alla cerimonia di fine stagione: sei il primo a riceverlo da giocatore in attività."});
        const _pa=_h("Il paese ti aspetta");if(_pa)_v.push({e:"🎺",t:"La festa in paese",d:"Piazza chiusa al traffico, la banda e il sindaco: il paese ti ha festeggiato come aveva promesso."});
        const _at=_h("L'attestato di");if(_at)_v.push({e:"🤝",t:_at.headline,d:String(_at.body||"").replace(/\s*·\s*S\.\d+$/,"")});
        if(!_v.length)return null;
        return(<Fisarmonica id="ritiro-ultimo-saluto" titolo="🎖️ L'ultimo saluto" aperta={true}><Card data-cpm="ultimo-saluto1853" style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px"}}>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {_v.map((x,i)=>(<div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:TH.goldText+"22",border:`1.5px solid ${TH.goldText}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,flexShrink:0}}>{x.e}</div>
              <div style={{flex:1}}><div style={{fontSize:FS.small,fontWeight:800,color:TH.text}}>{x.t}</div><div style={{fontSize:FS.caption,color:TH.muted}}>{x.d}</div></div>
            </div>))}
          </div>
        </Card></Fisarmonica>);})()}
      {/* Sprint 58: Verdetto dei giornalisti */}
      {journalists.length>0&&(
        <Fisarmonica id="ritiro-verdetto-della-stampa" titolo="📰 Verdetto della Stampa" aperta={true}><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px"}}>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {journalists.map((j,i)=>{
              const v=jVerdict(j,i);/* [7.259.0] l'indice garantisce 3 voci distinte */
              return(
                <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                  <div style={{fontSize:FS.title,flexShrink:0}}>{j.icon||"📰"}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:FS.caption,fontWeight:800,color:TH.text}}>{j.name} <span style={{color:j.color||TH.muted,fontWeight:400,fontSize:FS.caption}}>· {j.paper}</span></div>
                    <div style={{fontSize:FS.caption,color:v.color,fontStyle:"italic",lineHeight:1.5,marginTop:2}}>{v.txt}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card></Fisarmonica>
      )}

      {/* Sprint 58: Rivale finale */}
      {p.rival&&(()=>{
        const r=p.rival;
        const isAhead=(p.totalGoals||0)>(r.totalGoals||0);const isTie=(p.totalGoals||0)===(r.totalGoals||0);/* [7.462.0] tre esiti, non due */
        return(
          <Fisarmonica id="ritiro-il-verdetto-finale-tu-vs" titolo={<>🆚 Il Verdetto Finale — Tu vs {r.name}</>} aperta={true}><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"7px 12px",background:"linear-gradient(135deg,#1e1b4b,#312e81)",border:"1px solid rgba(99,102,241,0.3)"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"center",textAlign:"center"}}>
              <div style={{background:"rgba(0,0,0,0.3)",borderRadius:RAD.sm,padding:"10px 6px"}}>
                <div style={{fontSize:FS.caption,color:"rgba(74,222,128,0.7)",marginBottom:2}}>TU</div>
                <div style={{fontSize:FS.h,fontWeight:900,color:isAhead?"#4ade80":"#f87171"}}>{p.totalGoals||0}</div>
                <div style={{fontSize:FS.caption,color:"rgba(165,180,252,0.4)"}}>GOL CARRIERA</div>
              </div>
              <div style={{fontSize:FS.subhead,color:"rgba(165,180,252,0.4)"}}>⚔️</div>
              <div style={{background:"rgba(0,0,0,0.3)",borderRadius:RAD.sm,padding:"10px 6px"}}>
                <div style={{fontSize:FS.caption,color:"rgba(99,102,241,0.7)",marginBottom:2}}>{r.name.split(" ")[0].toUpperCase()}</div>
                <div style={{fontSize:FS.h,fontWeight:900,color:isTie?"#fbbf24":(!isAhead?"#4ade80":"#f87171")}}>{r.totalGoals||0}</div>
                <div style={{fontSize:FS.caption,color:"rgba(165,180,252,0.4)"}}>GOL CARRIERA</div>
              </div>
            </div>
            <div style={{marginTop:10,textAlign:"center",fontSize:FS.small,fontWeight:800,color:isTie?"#fbbf24":(isAhead?"#4ade80":"#f87171")}}>
              {isTie?`🤝 Finita in parità con ${r.name}: ${r.totalGoals||0} gol a testa. Nessuno dei due ha ceduto.`:isAhead?`✅ Hai vinto la sfida con ${r.name}. Sarai ricordato come il migliore.`:`😤 ${r.name} ti ha superato. Ma che battaglia incredibile.`}
            </div>
            <div style={{marginTop:4,textAlign:"center",fontSize:FS.caption,color:"rgba(165,180,252,0.5)"}}>
              Relazione: {({sconosciuto:"Sconosciuto",rivale:"🔥 Rivalità accesa",rispettato:"🤝 Rispetto reciproco",amico:"👥 Amicizia"})[r.relationship||"sconosciuto"]}
            </div>
          </Card></Fisarmonica>
        );
      })()}

      {/* Clubs */}
      {clubs.length>0&&(
        <Fisarmonica id="ritiro-club-della-carriera" titolo="🏟️ Club della Carriera"><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"9px 12px"}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {clubs.map((c,i)=><div key={i} style={{padding:"4px 10px",borderRadius:RAD.xl,background:TH.bg,border:`1px solid ${TH.cardBorder}`,fontSize:FS.caption,color:TH.text}}>{c}</div>)}
          </div>
        </Card></Fisarmonica>
      )}

      {/* Trophies */}
      {trophies.length>0&&(
        <Fisarmonica id="ritiro-albo-d-oro" titolo="🏆 Albo d'Oro"><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:9,padding:"9px 12px"}}>
          {trophies.map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"4px 0",borderBottom:i<trophies.length-1?"1px solid "+TH.cardBorder:"none"}}>
              <span style={{fontSize:FS.bodyLg}}>🏆</span>
              <div><div style={{fontSize:FS.caption,fontWeight:700,color:TH.text}}>S.{t.season} · {_renameClub6(t.club)}</div><div style={{fontSize:FS.caption,color:TH.muted}}>{compLbl(t.league)}</div></div>
            </div>
          ))}
        </Card></Fisarmonica>
      )}

      {/* [giro 857] la famiglia accanto all'Albo d'Oro */}
      {!_no857()&&<Famiglia857 player={p} id="ritiro-famiglia857"/>}

      {/* Biography */}
      <Fisarmonica id="ritiro-biografia" titolo="📖 Biografia"><Card style={{borderRadius:"0 0 "+RAD.xs+"px "+RAD.xs+"px",borderTop:"none",marginBottom:12,padding:"7px 12px"}}>
        <p style={{fontSize:FS.caption,color:TH.text,lineHeight:1.6,margin:0}}>{bio}</p>
      </Card></Fisarmonica>

      {(()=>{/* [PO-438] «Un anno dopo»: la pagina la scrive la scelta del dopo fatta nella stagione d'addio */const d=(typeof paginaDopo438==="function")?paginaDopo438(p):null;if(!d)return null;
        return(<Card data-cpm="annodopo-438" style={{marginBottom:12,padding:"12px 14px"}}>
          <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:4,fontWeight:_W1380}}>Un anno dopo</div>
          <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text,marginBottom:4}}>{d.e} {d.t} · {d.dove}</div>
          <p style={{fontSize:FS.small,color:TH.text,lineHeight:1.5,margin:0}}>{d.testo}</p>
        </Card>);})()}

      {/* Actions */}
      <Btn onClick={()=>{const txt=buildCareerCard(p);if(navigator.clipboard){navigator.clipboard.writeText(txt).then(()=>alert("📋 Riepilogo copiato negli appunti!")).catch(()=>alert(txt));}else{alert(txt);}}}/* [6.45.0 RC] .catch: una clipboard bloccata non deve generare una promise rejection non gestita → fallback al testo */ v="ghost" fw style={{padding:"12px",fontSize:FS.body,marginBottom:8}}>
        📋 Copia Riepilogo Carriera
      </Btn>
      {onNewGamePlus&&(()=>{const bonus=legacyScore>=600?{statBoost:3,label:"Leggenda",moraleBoost:15}:legacyScore>=400?{statBoost:2,label:"Veterano",moraleBoost:10}:legacyScore>=200?{statBoost:1,label:"Esperienza",moraleBoost:5}:null;return bonus?(<Btn onClick={()=>onNewGamePlus(bonus)} v={_F2794()?"ghost":undefined} fw style={{padding:"13px",fontSize:FS.body,marginBottom:8,...(_F2794()?{}:{background:"linear-gradient(135deg,#7c3aed,#4f46e5)",color:"#fff",border:"none"})}}>🌟 Nuova Partita+ — Bonus {bonus.label} (+{bonus.statBoost} stats)</Btn>):null;})()}
      {onNewGamePlus&&!_no850()&&(<Btn data-cpm="figlio850" onClick={()=>onNewGamePlus({statBoost:legacyScore>=100?1:0,label:"Eredità Familiare",moraleBoost:8,generation:true,parentName:p.name,parentTotalGoals:p.totalGoals||0,famiglia:famigliaDaPadre850(p,legacyScore)})} fw style={{padding:"14px",minHeight:54,fontSize:FS.bodyLg,marginBottom:8,background:TINTE.testo,color:TINTE.bg,border:"none",fontWeight:800}}>👨‍👦 Inizia la carriera di tuo figlio</Btn>)}{/* [giro 850 · PO-954] sempre, dopo l'addio: si riparte dagli U18 col figlio */}
      {onNewGamePlus&&_no850()&&legacyScore>=100&&(<Btn onClick={()=>onNewGamePlus({statBoost:1,label:"Eredità Familiare",moraleBoost:8,generation:true,parentName:p.name,parentTotalGoals:p.totalGoals||0})} v="ghost" fw style={{padding:"12px",fontSize:FS.body,marginBottom:8,border:`1.5px solid #16a34a`,color:TH.txGreen}}>👨‍👦 Gioca come figlio/a di {p.name}</Btn>)}
      <Btn onClick={onNewGame} v={_F2794()&&onNewGamePlus&&!_no850()?"ghost":"primary"} fw style={{padding:"16px",fontSize:FS.bodyLg}}>
        🏠 Torna al Menu Principale
      </Btn>
    </div>
  );
}

/* ========================================
   SPRINT 19-20 — Challenges, Locale, Career Export
======================================== */
/* [giro 3775 · PO-4002] Le regole fanno quello che dice il testo. Prima: «La Scalata» non aveva limite di stagione (un titolo della stagione 6
   valeva ancora) e contava la Primavera; «Scalata Rapida» contava anche i trofei da Primavera e, col primo trofeo alla 4ª stagione da pro,
   restava sospesa fino al ritiro; «Fedele» scattava una stagione tardi (le stagioni del club si contano al passaggio, dopo il controllo).
   Ora: titolo e trofeo valgono solo se da PRO (stagione dopo le Primavera: season > u18Seasons) e dentro la finestra; scaduta la finestra la sfida
   e' fallita nel controllo di quella stessa fine stagione; Fedele conta anche la stagione che si chiude. Le sfide gia' completate o fallite
   nei salvataggi non si toccano (si valutano solo quelle ancora aperte). Rosso __CPM_NO_G3775 = regole di prima. Guardiano sfide-3775. */
/* [giro 3775 · seconda parte · scelte di Antonio 29/12 «Riduci pure le sfide ma devono essere molto sensate, coerenti ed interessanti» e «Fai tu»]
   Restano 5 sfide, una per asse: squadra (Campione in 5 anni), gol (Bomber Puro 35), crescita (Talento Puro OVR 85), Nazionale (Centurione),
   gioco di squadra (Assist Machine 60). Tolte dalla SCELTA (`ritirata:true`) ma NON dal gioco: Fedele (4 carriere su 4 la chiudevano senza
   fare nulla), Sempreverde (17 stagioni da pro), Scalata Rapida (stessa idea di Campione in 5 anni, nome confuso). Chi le ha gia' nel
   salvataggio le continua con le regole di sempre. Le soglie scendono soltanto (misura su 11 carriere simulate: massimo 36 gol a stagione,
   OVR 85 a 25 anni in 2 carriere su 11): nessuna sfida aperta peggiora. Rosso __CPM_NO_G3775B = elenco e soglie di prima. */
const _no3775b=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G3775B;
const SFIDE_SOGLIE3775={bomber:()=>_no3775b()?50:35,talento:()=>_no3775b()?90:85,assist:()=>_no3775b()?75:60};
const sfideScelta3775=()=>CHALLENGES.filter(c=>_no3775b()||!c.ritirata);
const _no3775=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G3775;
const _pro3775=p=>(p.proStatus||"u18")==="pro";
const _titoloPro3775=(p,max)=>(p.trophies||[]).some(t=>t&&!t.type&&!t.isNational&&(t.season||0)>(p.u18Seasons||0)&&(t.season||0)<=max);
const _fedele3775=p=>(p.fanLegend||[]).some(f=>f&&(f.seasons||0)>=5)||(_pro3775(p)&&(p.fanLegend||[]).some(f=>f&&f.clubId===(p.club&&(p.club.id||p.club.n))&&(f.seasons||0)+1>=5));
const _rapida3775=p=>(p.trophies||[]).some(t=>t&&(t.season||0)>(p.u18Seasons||0)&&(t.season||0)<=(p.u18Seasons||0)+3);
const CHALLENGES=[
  {id:"scalata",icon:"🏔️",name:_no3775b()?"La Scalata":"Campione in 5 anni",desc:"Vinci il campionato entro la stagione 5.",
   /* [7.999.50 PO «la regola»] contava QUALUNQUE trofeo (coppa, Europa, Nazionale): ora solo il campionato, che e' il trofeo
      senza `type` e non della Nazionale (src/18 r.~4117). Rosso __CPM_NO_SCALATA50 = regola di prima. */
   check:p=>(typeof window!=='undefined'&&window.__CPM_NO_SCALATA50)||_no3775()?(p.trophies||[]).some(t=>(typeof window!=='undefined'&&window.__CPM_NO_SCALATA50)||(!t.type&&!t.isNational)):(_pro3775(p)&&_titoloPro3775(p,5)),
   fail:p=>_no3775()?((p.season||1)>5&&!(p.trophies||[]).some(t=>(typeof window!=='undefined'&&window.__CPM_NO_SCALATA50)||(!t.type&&!t.isNational))):((p.season||1)>=5&&!_titoloPro3775(p,5)),
   perche:"Il titolo non e' arrivato entro la stagione 5.",reward:"🏆 Scalatore Nato"},
  {id:"bomber",icon:"🔥",name:"Bomber Puro",desc:_no3775b()?"Segna 50 gol in una singola stagione.":"Segna 35 gol in una singola stagione.",
   check:p=>(p.goals||0)>=SFIDE_SOGLIE3775.bomber(),fail:()=>false,reward:"⚽ Macchina da Gol"},
  {id:"talento",icon:"💎",name:"Talento Puro",desc:_no3775b()?"Raggiungi OVR 90 prima dei 26 anni.":"Porta il tuo livello (OVR) a 85 prima dei 26 anni.",
   check:p=>(p.ovr||60)>=SFIDE_SOGLIE3775.talento()&&(p.age||17)<26,fail:p=>(p.age||17)>=26&&(p.ovr||60)<SFIDE_SOGLIE3775.talento(),perche:"A 26 anni l'OVR non era arrivato a "+SFIDE_SOGLIE3775.talento()+".",reward:"🌟 Predestinato"},
  // Sprint 61 — nuove sfide
  {id:"fedele",ritirata:true,icon:"❤️",name:"Fedele per Sempre",desc:"Gioca almeno 5 stagioni nello stesso club.",
   check:p=>_no3775()?(p.fanLegend||[]).some(f=>f.seasons>=5):_fedele3775(p),fail:()=>false,reward:"🏟️ Bandiera del Club"},
  {id:"nazionale_star",icon:"🌍",name:"Centurione",desc:"Raggiungi 20 presenze in Nazionale.",
   check:p=>(p.nationalCaps||0)>=20,fail:()=>false,reward:"🌟 Capitano Azzurro"},
  {id:"sempreverde",ritirata:true,icon:"🎂",name:"Sempreverde",desc:"Gioca ancora a 34 anni o oltre.",
   check:p=>(p.age||17)>=34&&(p.matches||0)>0&&(p.proStatus||"u18")==="pro",fail:()=>false,reward:"🏅 Immortale"},
  {id:"assist_machine",icon:"🎯",name:"Assist Machine",desc:_no3775b()?"Totalizza 75 assist in carriera.":"Totalizza 60 assist in carriera.",
   check:p=>(p.totalAssists||0)>=SFIDE_SOGLIE3775.assist(),fail:()=>false,reward:"🎯 Playmaker Leggendario"},
  {id:"scalata_rapida",ritirata:true,icon:"🚀",name:"Scalata Rapida",desc:"Vinci un trofeo nelle prime 3 stagioni da professionista.",
   check:p=>_no3775()?(()=>{const proStart=(p.u18Seasons||0)+1;return(p.trophies||[]).some(t=>(t.season||0)<=proStart+2);})():(_pro3775(p)&&_rapida3775(p)),
   fail:p=>_no3775()?(((p.season||1)-(p.u18Seasons||0))>3&&(p.trophies||[]).length===0):(_pro3775(p)&&((p.season||1)-(p.u18Seasons||0))>=3&&!_rapida3775(p)),perche:"Nessun trofeo nelle prime 3 stagioni da pro.",reward:"⚡ Meteora d'Oro"},
];
const LOCALE={
  IT:{
    tabs:{dashboard:"Home",calendar:"Calendario",standings:"Classifica",training:"Allena",profile:"Profilo"},
    agent:"Affari",/* [7.990.0 PO «staff anziché agente»] [7.999.0 PO «staff non mi convince, visti i contenuti»: scelto «Affari» dal questionario — soldi, contratto, mercato, procuratore, investimenti] id interno resta "agente" */
    liveWeek:"⚡ Vivi la Settimana",startSeason:"🏁 Avvia Stagione",startSeasonSub:"ritiro, raduno e presentazioni",rehab:"🏥 Sessione Riabilitazione",weekLived:"✅ Settimana vissuta",advanceWeek:"⏭️ Avanza Settimana",
    season:"Stagione",week:"Settimana",matches:"Partite",goals:"Gol",assists:"Assist",
    morale:"Morale",form:"Forma",coachTrust:"Fiducia mister",popularity:"Popolarità",fatigue:"Fatica",
    contract:"Contratto",salary:"Stipendio",expires:"Scade stagione",
    biography:"Biografia",attributes:"Attributi",careerHistory:"Timeline Stagioni",
    train:"Allena",trainSub:"Migliora i tuoi attributi",skillPts:"Punti crescita",
    standings:"Classifica",topScorer:"Capocannoniere",
    advanceWeekConfirm:"Avanzare alla settimana successiva?",
    noMatchThisWeek:"Nessuna partita questa settimana",
    injuryStop:"settimane di stop",
    playMatch:"Gioca",simulateMatch:"Simula",cancel:"Annulla",
    talkCoach:"Parla col Mister",singleActions:"Azioni singole",
    export:"Esporta salvataggio JSON",toggleDark:"Scuro",toggleLight:"Chiaro",
    langChanged:"Lingua: Italiano 🇮🇹",
    backToCareer:"← Home",backToDashboard:_no190("A")?"🏟️ Torna alla Dashboard":"🏟️ Torna alla Home",
    postMatch:"POST MATCH",
    goalLabel:"Gol",assistLabel:"Assist",ratingLabel:"Voto",
    shots:"Tiri",possession:"Possesso",fouls:"Falli",corners:"Corner",
    ratingExcellent:"Eccellente!",ratingGood:"Buona partita",ratingSufficient:"Sufficiente",ratingPoor:"Da migliorare",
    pressReview:"📰 Rassegna Stampa",
    liveWeekSub:"allenamento, eventi e crescita",
    homeMatch:"Casa",awayMatch:"Trasferta",cup:"Coppa",
    rehabWeeksLeft:"sett. rimanenti",stopWeeksLeft:"sett. di stop rimanenti",stopWeekLeft:"sett. di stop rimanente",rehabWeekLeft:"sett. rimanente",
    advanceInjured:"⏭️ Avanza (infortunato)",
    matchPromptTitle:"Hai una partita!",matchPromptCup:"Gara di Coppa!",matchPromptWhat:"cosa vuoi fare?",
    understood:"✅ Capito",cannotPlayInjured:"Non puoi giocare (infortunato)",
    skipAndRecover:"⏭️ Salta e recupera settimana",cancelStay:_no190("A")?"rimani in dashboard":"resta nella Home",
    weekHeader:"Settimana",thisWeek:"Questa settimana",arriva4032:"Sta per cominciare una scena",
    weekLivedNote:"Settimana vissuta. Ora gioca la partita o passa alla prossima settimana col pulsante in Home.",/* [7.999.49 parte A] niente «Clicca» ne' «Avanza» (pulsante che in Home non c'e') */
    rehabCompletedNote:"Sessione completata. Passa alla prossima settimana col pulsante in Home per continuare il recupero.",
  },
  EN:{
    tabs:{dashboard:"Home",calendar:"Calendar",standings:"Standings",training:"Training",profile:"Profile"},
    agent:"Affairs",
    liveWeek:"⚡ Live Week",startSeason:"🏁 Start Season",startSeasonSub:"camp, gathering and presentations",rehab:"🏥 Rehab Session",weekLived:"✅ Week Lived",advanceWeek:"⏭️ Advance Week",
    season:"Season",week:"Week",matches:"Matches",goals:"Goals",assists:"Assists",
    morale:"Morale",form:"Form",coachTrust:"Coach Trust",popularity:"Popularity",fatigue:"Fatigue",
    contract:"Contract",salary:"Salary",expires:"Expires season",
    biography:"Biography",attributes:"Attributes",careerHistory:"Season Timeline",
    train:"Train",trainSub:"Improve your attributes",skillPts:"Skill Points",
    standings:"Standings",topScorer:"Top Scorer",
    advanceWeekConfirm:"Advance to next week?",
    noMatchThisWeek:"No match this week",
    injuryStop:"weeks out",
    playMatch:"Play",simulateMatch:"Simulate",cancel:"Cancel",
    talkCoach:"Talk to Coach",singleActions:"Single Actions",
    export:"Export save JSON",toggleDark:"Dark",toggleLight:"Light",
    langChanged:"Language: English 🇬🇧",
    backToCareer:"← Home",backToDashboard:_no190("A")?"🏟️ Back to Dashboard":"🏟️ Back to Home",
    postMatch:"POST MATCH",
    goalLabel:"Goals",assistLabel:"Assists",ratingLabel:"Rating",
    shots:"Shots",possession:"Possession",fouls:"Fouls",corners:"Corners",
    ratingExcellent:"Excellent!",ratingGood:"Good game",ratingSufficient:"Sufficient",ratingPoor:"Needs work",
    pressReview:"📰 Press Review",
    liveWeekSub:"training, events and growth",
    homeMatch:"Home",awayMatch:"Away",cup:"Cup",
    rehabWeeksLeft:"weeks left",stopWeeksLeft:"weeks out remaining",
    advanceInjured:"⏭️ Advance (injured)",
    matchPromptTitle:"You have a match!",matchPromptCup:"Cup Match!",matchPromptWhat:"what do you want to do?",
    understood:"✅ Got it",cannotPlayInjured:"Can't play (injured)",
    skipAndRecover:"⏭️ Skip and recover week",cancelStay:_no190("A")?"stay on dashboard":"stay on Home",
    weekHeader:"Week",thisWeek:"This week",arriva4032:"A scene is about to start",
    weekLivedNote:"Week completed. Click 'Advance' to go to the next or play the match first.",
    rehabCompletedNote:"Session completed. Click 'Advance Week' to continue your recovery.",
  },
};
const buildCareerCard=(p)=>{
  const sc=calcLegacyScore(p);const g=getLegacyGrade(sc);
  const seasons=Math.max(0,(p.season||1)-1);
  const clubs=[...new Set((p.history||[]).map(h=>h.club).filter(Boolean))];
  return[
    `⚽ KORWARD ELITE`,
    `${g.e} ${g.label}`,
    `${p.name} · ${p.nation} · ${p.age} anni`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `Stagioni: ${seasons}  Presenze: ${p.totalMatches||0}`,
    `Gol: ${p.totalGoals||0}  Assist: ${p.totalAssists||0}`,
    `Trofei: ${(p.trophies||[]).length}  Cap Naz.: ${p.nationalCaps||0}`,
    `Livello: ${p.ovr||60}  Carriera: ${sc}/1000`,
    `━━━━━━━━━━━━━━━━━━━━`,
    clubs.length>0?`Club: ${clubs.join(" → ")}`:"",
    `#KorwardElite #FootballCareerSimulator`,
  ].filter(Boolean).join("\n");
};

/* ========================================
   CAREER APP  (req #9,#10,#12,#13,#14)
======================================== */

// Sprint 52: simulate all non-player cup bracket matches for a given round
const _simCupOtherMatches=(cup,playerClubId,opponentId,playerWon,homeScore,awayScore)=>{
  const cupRound=cup.round||1;
  const roundKey=["r16","quarters","semi","final"][cupRound-1]||`r${cupRound}`;
  const survivors=cup.cupSurvivors||(cup.bracket||[]);
  const otherIds=survivors.filter(id=>id!==playerClubId&&id!==opponentId);
  const getClub=id=>CLUBS.find(c=>c.id===id||c.n===id)||{id,n:String(id||"?"),p:70,c:"#888",a:String(id||"?").slice(0,3).toUpperCase()};
  const bracketMatches=[];
  for(let i=0;i<otherIds.length;i+=2){
    if(!otherIds[i+1])break;
    const hc=getClub(otherIds[i]);const ac=getClub(otherIds[i+1]);
    const _cSd=hashStr(String(cup.season||0)+"|"+cupRound+"|"+String(hc.id)+"|"+String(ac.id))>>>0;// [5.76.0 BUG-6] bracket riproducibile
    const sr=simulateMatch(hc,ac,70,true,_cSd);
    const mWon=sr.won||(sr.drew&&(hashStr("tb|"+_cSd)%1000)/1000<0.55);
    bracketMatches.push({home:otherIds[i],away:otherIds[i+1],homeScore:sr.homeScore,awayScore:sr.awayScore,winner:mWon?otherIds[i]:otherIds[i+1]});
  }
  bracketMatches.push({home:playerClubId,away:opponentId,homeScore,awayScore,winner:playerWon?playerClubId:opponentId,isPlayer:true});
  const nextSurvivors=[...(playerWon?[playerClubId]:[opponentId]),...bracketMatches.filter(m=>!m.isPlayer).map(m=>m.winner)];/* [6.74.0 QA-20] se PERDI, il club che ti elimina deve restare tra i sopravvissuti (prima spariva: survivors dispari, tabellone incoerente) */
  return{roundKey,bracketMatches,nextSurvivors};
};

// [6.74.0 QA-23] dopo l'eliminazione del giocatore il tabellone di Coppa si CONGELAVA a quel turno per tutta
// la stagione (quarti/semi/finale mai simulati, nessun campione → Tab Coppe monco). Questo helper simula i
// turni RESTANTI in modo deterministico (stessi seed di _simCupOtherMatches) e ritorna bracket completo + campione.
const _simCupRemainder=(cup)=>{
  const ROUND_KEYS=["r16","quarters","semi","final"];
  let survivors=[...(cup.cupSurvivors||[])];
  let round=cup.round||1; // round già avanzato oltre quello appena giocato
  const bm={...(cup.cupBracketMatches||{})};
  const getClub=id=>CLUBS.find(c=>c.id===id||c.n===id)||{id,n:String(id||"?"),p:70,c:"#888",a:String(id||"?").slice(0,3).toUpperCase()};
  let guard=0;
  while(survivors.length>1&&round<=4&&guard++<6){
    const rk=ROUND_KEYS[round-1]||("r"+round);
    const ms=[];const nxt=[];
    for(let i=0;i<survivors.length;i+=2){
      if(!survivors[i+1]){nxt.push(survivors[i]);break;}
      const hc=getClub(survivors[i]);const ac=getClub(survivors[i+1]);
      const _cSd=hashStr(String(cup.season||0)+"|"+round+"|"+String(hc.id)+"|"+String(ac.id))>>>0;
      const sr=simulateMatch(hc,ac,70,true,_cSd);
      const mWon=sr.won||(sr.drew&&(hashStr("tb|"+_cSd)%1000)/1000<0.55);
      ms.push({home:survivors[i],away:survivors[i+1],homeScore:sr.homeScore,awayScore:sr.awayScore,winner:mWon?survivors[i]:survivors[i+1]});
      nxt.push(mWon?survivors[i]:survivors[i+1]);
    }
    bm[rk]=ms;survivors=nxt;round++;
  }
  return{cupBracketMatches:bm,winnerId:survivors[0]||null};
};

const CAREER_MILESTONES=[
  {id:"g10",check:p=>(p.totalGoals||0)>=10,txt:"⚽ 10 gol in carriera raggiunti!",color:TH.txGreen},
  {id:"g25",check:p=>(p.totalGoals||0)>=25,txt:"🔥 25 gol in carriera! Bomber in ascesa.",color:TH.goldText},
  {id:"g50",big:true,check:p=>(p.totalGoals||0)>=50,txt:"💥 CINQUANTA GOL! Leggenda nascente.",color:"#ef4444",sub:"Traguardo straordinario — sei entrato nella storia del club."},
  {id:"g100",big:true,check:p=>(p.totalGoals||0)>=100,txt:"👑 CENTO GOL! Sei nella storia del calcio.",color:TH.accentText,sub:"Pochi calciatori raggiungono questa vetta. Sei uno di loro."},
  {id:"m25",check:p=>(p.totalMatches||0)>=25,txt:"👟 25 presenze in carriera!",color:"#0891b2"},
  {id:"m50",check:p=>proCareerOf(p).matches>=50/* [7.272.0] pro-only: la Primavera non conta */,txt:"⚡ 50 partite da professionista!",color:"#0891b2"},
  {id:"m100",big:true,check:p=>(p.totalMatches||0)>=100,txt:"💎 100 PRESENZE! Una carriera vera.",color:TH.accentText,sub:"Cento battaglie. Cento storie. Una carriera che merita rispetto."},
  {id:"ovr75",check:p=>(p.ovr||60)>=75,txt:"📈 Livello 75 — Giocatore solido e affidabile!",color:"#059669"},
  {id:"ovr80",check:p=>(p.ovr||60)>=80,txt:"🌟 Livello 80 — TOP PLAYER!",color:TH.txAmber},
  {id:"ovr90",big:true,check:p=>(p.ovr||60)>=90,txt:"✨ Livello 90 — FUORICLASSE assoluto!",color:TH.accentText,sub:"Hai raggiunto la vetta del calcio mondiale. Rispettato da tutti."},
  // [7.8.21 collaudo tester «crea nuove milestone»] tier superiori + assist
  {id:"g150",gol:150,big:true,check:p=>(p.totalGoals||0)>=150,txt:"🔱 CENTOCINQUANTA GOL! Bomber leggendario.",color:"#be123c",sub:"Un totale che ti mette tra i più grandi realizzatori di sempre."},
  /* [giro 1137 · PO-435] tappe fino a 500 gol: messaggio, maglia celebrativa, voce nell'albo del Profilo, festa dei tifosi (vedi aggiungiTappa435) */
  {id:"g200",gol:200,big:true,check:p=>(p.totalGoals||0)>=200,txt:"🎽 DUECENTO GOL! Una bandiera del gol.",color:"#be123c",sub:"Duecento volte hai fatto alzare lo stadio."},
  {id:"g300",gol:300,big:true,check:p=>(p.totalGoals||0)>=300,txt:"🏅 TRECENTO GOL! Entri tra i grandissimi.",color:TH.accentText,sub:"Trecento reti: i numeri di un campione che resta."},
  {id:"g400",gol:400,big:true,check:p=>(p.totalGoals||0)>=400,txt:"🌟 QUATTROCENTO GOL! Quasi irraggiungibile.",color:TH.goldText,sub:"Pochissimi nella storia del calcio sono arrivati fin qui."},
  {id:"g500",gol:500,big:true,check:p=>(p.totalGoals||0)>=500,txt:"👑 CINQUECENTO GOL! Sei una leggenda.",color:TH.goldText,sub:"Cinquecento gol. Il tuo nome resta scritto per sempre."},
  {id:"m200",big:true,check:p=>(p.totalMatches||0)>=200,txt:"🏛️ 200 PRESENZE! Una carriera monumentale.",color:TH.accentText,sub:"Duecento partite di dedizione. Una bandiera vivente."},
  {id:"a10",check:p=>(p.totalAssists||0)>=10,txt:"🎯 10 assist in carriera — sai far giocare la squadra!",color:"#0891b2"},
  {id:"a25",check:p=>(p.totalAssists||0)>=25,txt:"🎨 25 assist in carriera! Rifinitore di classe.",color:TH.goldText},
  {id:"a50",big:true,check:p=>(p.totalAssists||0)>=50,txt:"🖌️ CINQUANTA ASSIST! Un regista offensivo raro.",color:TH.accentText,sub:"Non solo gol: illumini il gioco per i tuoi compagni."},
  {id:"ovr95",big:true,check:p=>(p.ovr||60)>=95,txt:"🚀 Livello 95 — TRA I MIGLIORI DI SEMPRE!",color:"#be123c",sub:"Pochissimi hanno mai toccato questa vetta. Sei tra loro."},
];
/* [giro 1137 · PO-390] SFIDE DA GRANDE. Dalla 5ª stagione da professionista arrivano quattro sfide piu' grandi di quelle d'inizio carriera
   (decisione di Antonio 21/12, «Si, falla»). Nessun contatore nuovo: ogni sfida si LEGGE dai dati che il gioco ha gia' (trofei, fascia,
   presenze in Nazionale, club di partenza). Salvato solo p.sfide390={aperte:stagione,fatte:[{id,season}]} (facoltativo: assente = niente).
   «Estero» = titolo di campionato vinto con un club di una nazione (bandiera) diversa da quella del primo club da professionista.
   «Club piccolo» = prestigio <=72. Rosso: window.__CPM_NO_G390 (nessuna sfida, nessuna card). */
const SFIDE390=[
  {id:"estero",e:"🌍",t:"Vincere un campionato all'estero",d:"Un titolo di lega con un club di un altro paese.",premio:{pop:6,mor:6},
   prog:p=>{const o=_origine390(p);if(!o)return{v:0,m:1};return{v:(p.trophies||[]).some(t=>t&&!t.type&&_natClub390(t.club)&&_natClub390(t.club)!==o)?1:0,m:1};}},
  {id:"capitano",e:"🎖️",t:"Diventare capitano",d:"La fascia al braccio, per merito.",premio:{pop:5,mor:6},
   prog:p=>({v:p.isCaptain===true?1:0,m:1})},
  {id:"coppa_piccolo",e:"⭐",t:"Vincere una coppa europea con un club piccolo",d:"Una coppa europea con un club di prestigio 72 o meno.",premio:{pop:8,mor:7},
   prog:p=>({v:(p.trophies||[]).some(t=>{if(!t||t.type!=="euro")return false;const c=CLUBS.find(x=>x.n===t.club);return !!c&&prestigioAlbo2564(c.id,c.p||99)<=72;/* [giro 2564] il prestigio d'albo: chi l'ha fatto diventare grande non perde la sfida */})?1:0,m:1})},
  {id:"caps100",e:"🛡️",t:"100 presenze in Nazionale",d:"Cento volte con la maglia della tua Nazionale.",premio:{pop:7,mor:6},
   prog:p=>({v:Math.min(100,p.nationalCaps||0),m:100})}
];
const _natClub390=n=>{const c=CLUBS.find(x=>x.n===n);return c?c.nat:null;};
const _origine390=p=>{const h=(p.history||[]).find(x=>x&&!/Primavera/i.test(String(x.league||""))&&x.clubId);const c=h?CLUBS.find(x=>x.id===h.clubId):null;return c?c.nat:(p.club&&_natClub390(p.club.n))||null;};
const sfide390Attive=p=>{if(typeof window!=="undefined"&&window.__CPM_NO_G390)return[];if((p.proStatus||"u18")!=="pro"||(p.season||1)<5)return[];
  const f=((p.sfide390&&p.sfide390.fatte)||[]);return SFIDE390.map(d=>{const g=f.find(x=>x.id===d.id),r=d.prog(p);return{...d,fatta:!!g||r.v>=r.m,season:g&&g.season,v:r.v,m:r.m};});};
/* [giro 1514] l'annuncio delle sfide elenca solo quelle ancora da fare: una fascia gia' al braccio non e' un'impresa che «ti aspetta»
   (misurato: capitano dalla 4ª stagione, alla 5ª il diario diceva «ti aspettano ... la fascia» e subito «Sfida compiuta»). Rosso __CPM_NO_G1514. */
const _NOMI1514={estero:"titolo all'estero",capitano:"la fascia",coppa_piccolo:"una coppa europea con un club piccolo",caps100:"cento presenze in Nazionale"};
function corpoSfide1514(at){const V="Dopo anni di carriera ti aspettano quattro imprese più grandi: titolo all'estero, la fascia, una coppa europea con un club piccolo, cento presenze in Nazionale.";
  try{if(typeof window!=="undefined"&&window.__CPM_NO_G1514)return V;const da=(at||[]).filter(a=>!a.fatta),gia=(at||[]).filter(a=>a.fatta);if(!gia.length)return V;
    const el=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l[l.length-1];const N=["","una","due","tre","quattro"];
    if(!da.length)return "Dopo anni di carriera le imprese più grandi le hai già compiute tutte: "+el(gia.map(a=>_NOMI1514[a.id]))+".";
    return "Dopo anni di carriera ti "+(da.length===1?"aspetta un'impresa più grande: ":"aspettano "+N[da.length]+" imprese più grandi: ")+el(da.map(a=>_NOMI1514[a.id]))+". "+(gia.length===1?"Una":N[gia.length].replace(/^./,c=>c.toUpperCase()))+" l'hai già fatt"+(gia.length===1?"a":"e")+": "+el(gia.map(a=>_NOMI1514[a.id]))+".";}catch(_e){return V;}}
/* UN passo: apre le sfide alla 5ª stagione e chiude quelle compiute (premio: popolarita', morale, voce nel diario). Ritorna {p,msgs} o null se nulla cambia. */
const passoSfide390=p=>{const at=sfide390Attive(p);if(!at.length)return null;const s0=p.sfide390||{aperte:0,fatte:[]};const msgs=[];let q=p,fatte=s0.fatte||[];let aperte=s0.aperte||0;
  if(!aperte){aperte=p.season||5;msgs.push("🎯 Nuove sfide da grande: apri il Profilo.");q={...q,diary:capDiary([...(q.diary||[]),{season:p.season||1,week:p.week||1,type:"story",e:"🎯",headline:"Nuove sfide da grande",body:corpoSfide1514(at),color:TH.goldText}])};}
  at.forEach(a=>{if(a.fatta&&!fatte.some(x=>x.id===a.id)){fatte=[...fatte,{id:a.id,season:p.season||1}];msgs.push(a.e+" Sfida compiuta: "+a.t+"!");
    q={...q,popularity:clamp((q.popularity||20)+a.premio.pop,0,100),morale:clamp((q.morale||70)+a.premio.mor,0,100),diary:capDiary([...(q.diary||[]),{season:p.season||1,week:p.week||1,type:"milestone",e:a.e,headline:"Sfida compiuta: "+a.t,body:"S."+(p.season||1)+" · "+a.d,color:TH.goldText}])};}});
  if(aperte===s0.aperte&&fatte.length===(s0.fatte||[]).length)return null;
  return{p:{...q,sfide390:{aperte,fatte}},msgs};};
function CardSfide390({player}){const at=sfide390Attive(player);if(!at.length)return null;const n=at.filter(a=>a.fatta).length;
  /* [giro 2648 · PO-2875] «200 presenze in carriera / Duecento partite giocate…»: la riga sotto diceva il titolo con altre parole. Resta solo cio' che aggiunge
     (club di prestigio 72 o meno), il conto e la stagione. Rosso __CPM_NO_G2648. */
  const _v2648=via2549(2648),_sotto=(a,...p)=>[(_v2648&&a.id!=="coppa_piccolo")?"":(_v2648?"Prestigio del club 72 o meno":a.d),...p].filter(Boolean).join(" · ");
  return(<Card data-cpm="sfide-390" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>Sfide da grande</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.sm}}>{n} su {at.length} compiute{_v2648?"":" · aperte dalla stagione 5"}</div>
    {at.map(a=>(<div key={a.id} data-sfida={a.id+(a.fatta?":ok":"")} style={{padding:"8px 0",borderTop:"1px solid "+TH.cardBorder}}>
      <div style={{fontSize:FS.small,fontWeight:FW.bold,color:a.fatta?TH.txGreen:TH.text}}>{a.e} {a.t}{a.fatta?" ✓":""}</div>
      {(t=>t?<div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>{t}</div>:null)(_sotto(a,a.m>1&&!a.fatta?a.v+"/"+a.m:"",a.fatta&&a.season?(_v2648?"Stagione "+a.season:"compiuta nella stagione "+a.season):""))}
      {a.m>1&&!a.fatta&&<div style={{height:4,borderRadius:RAD.pill,background:TH.cardBorder,marginTop:6}}><div style={{width:Math.round(100*a.v/a.m)+"%",height:4,borderRadius:RAD.pill,background:TH.accentText}}/></div>}
    </div>))}
    {(()=>{const x=sfide2434Attive(player),fa=x.filter(a=>a.fatta),ap=x.filter(a=>!a.fatta).slice(0,3);/* [giro 2434] niente muro di righe: le raggiunte in UNA riga, solo le prossime tre ancora aperte */return(<React.Fragment>
      {fa.length>0&&<div data-cpm="sfide2433-fatte" style={{padding:"8px 0",borderTop:"1px solid "+TH.cardBorder,fontSize:FS.caption,color:TH.txGreen,fontWeight:FW.bold}}>✓ Da campione: {fa.length} su {x.length} · {fa.map(a=>a.t).join(" · ")}</div>}
      {ap.map(a=>(<div key={a.id} data-sfida2433={a.id} style={{padding:"8px 0",borderTop:"1px solid "+TH.cardBorder}}>
        <div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}>{a.e} {a.t}</div>
        <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>{_sotto(a,a.v+"/"+a.m)}</div>
        <div style={{height:4,borderRadius:RAD.pill,background:TH.cardBorder,marginTop:6}}><div style={{width:Math.round(100*a.v/a.m)+"%",height:4,borderRadius:RAD.pill,background:TH.accentText}}/></div>
      </div>))}
    </React.Fragment>);})()}
  </Card>);}
/* [giro 2434 · PO-2661] SFIDE DA CAMPIONE, la seconda ondata delle «Sfide da grande» (corsa intera sulla 7.999.707: un eroe nel grande club sta 1°-4° ogni anno
   e le quattro sfide del 390 per lui sono fuori portata — «coppa con un club piccolo» e «titolo all'estero» non si possono fare dal club in cui sta — o lontane,
   cento presenze in Nazionale a 4 l'anno). Otto tappe (presenze 200/300/400/500, titoli 3/5, coppe europee 2/3: nella corsa lunga cadono verso le stagioni 5, 6, 7, 9, 11 e 12) che crescono con la carriera vincente, dalle stesse liste (trofei, presenze), stesso passo, stesso premio
   e stessa voce nel diario; salvate in p.sfide2433={fatte:[{id,season}]}. Mostrate in coda alla card «Sfide da grande». Rosso __CPM_NO_G2434. */
const SFIDE2434=[
  {id:"pres200",e:"🛡️",t:"200 presenze in carriera",d:"Duecento partite giocate, col club e con la Nazionale.",premio:{pop:4,mor:5},prog:p=>({v:Math.min(200,p.totalMatches||0),m:200})},
  {id:"euro2",e:"⭐",t:"2 coppe europee",d:"Due coppe europee vinte in carriera.",premio:{pop:5,mor:5},prog:p=>({v:Math.min(2,(p.trophies||[]).filter(t=>t&&t.type==="euro").length),m:2})},
  {id:"pres300",e:"🛡️",t:"300 presenze in carriera",d:"Trecento partite giocate, col club e con la Nazionale.",premio:{pop:5,mor:5},prog:p=>({v:Math.min(300,p.totalMatches||0),m:300})},
  {id:"titoli3",e:"🏆",t:"3 titoli di lega",d:"Tre campionati vinti in carriera.",premio:{pop:5,mor:6},prog:p=>({v:Math.min(3,(p.trophies||[]).filter(t=>t&&!t.type).length),m:3})},
  {id:"pres400",e:"🛡️",t:"400 presenze in carriera",d:"Quattrocento partite giocate, col club e con la Nazionale.",premio:{pop:5,mor:6},prog:p=>({v:Math.min(400,p.totalMatches||0),m:400})},
  {id:"titoli5",e:"🏆",t:"5 titoli di lega",d:"Cinque campionati vinti in carriera.",premio:{pop:6,mor:6},prog:p=>({v:Math.min(5,(p.trophies||[]).filter(t=>t&&!t.type).length),m:5})},
  {id:"euro3",e:"👑",t:"3 coppe europee",d:"Tre coppe europee vinte in carriera.",premio:{pop:7,mor:7},prog:p=>({v:Math.min(3,(p.trophies||[]).filter(t=>t&&t.type==="euro").length),m:3})},
  {id:"pres500",e:"🛡️",t:"500 presenze in carriera",d:"Cinquecento partite giocate: una carriera da leggenda.",premio:{pop:8,mor:8},prog:p=>({v:Math.min(500,p.totalMatches||0),m:500})}
];
const sfide2434Attive=p=>{if(typeof window!=="undefined"&&(window.__CPM_NO_G2434||window.__CPM_NO_G390))return[];if((p.proStatus||"u18")!=="pro"||(p.season||1)<5)return[];
  const f=((p.sfide2433&&p.sfide2433.fatte)||[]);return SFIDE2434.map(d=>{const g=f.find(x=>x.id===d.id),r=d.prog(p);return{...d,fatta:!!g||r.v>=r.m,season:g&&g.season,v:r.v,m:r.m};});};
const passoSfide2434=p=>{const at=sfide2434Attive(p);if(!at.length)return null;let fatte=(p.sfide2433&&p.sfide2433.fatte)||[];const msgs=[];let q=p;
  at.forEach(a=>{if(a.fatta&&!fatte.some(x=>x.id===a.id)){fatte=[...fatte,{id:a.id,season:p.season||1}];msgs.push(a.e+" Sfida compiuta: "+a.t+"!");
    q={...q,popularity:clamp((q.popularity||20)+a.premio.pop,0,100),morale:clamp((q.morale||70)+a.premio.mor,0,100),diary:capDiary([...(q.diary||[]),{season:p.season||1,week:p.week||1,type:"milestone",e:a.e,headline:"Sfida compiuta: "+a.t,body:"S."+(p.season||1)+" · "+a.d,color:TH.goldText}])};}});
  if(!msgs.length)return null;return{p:{...q,sfide2433:{fatte}},msgs};};
/* [giro 1137 · PO-435] TRAGUARDI DI GOL FINO A 500 (decisione di Antonio 21/12, «Si, falla»). A 150/200/300/400/500 gol di carriera:
   messaggio (modale del traguardo), MAGLIA CELEBRATIVA nei colori del club del momento, VOCE NELL'ALBO (card del Profilo + diario) e FESTA DEI TIFOSI
   (popolarita' e morale). Salvato p.golTappe435=[{gol,season,week,club,c,c2,msg}] (facoltativo; idempotente per gol). Rosso: __CPM_NO_G435. */
const FESTA435={150:["{c}: lo stadio canta il tuo nome. Centocinquanta gol, e la curva non smette più.","Centocinquanta reti con questa maglia: i tifosi di {c} ti aspettano fuori per ringraziarti."],
 200:["Duecento gol! Lo stadio di {c} si ferma per applaudirti e la curva srotola uno striscione solo per te.","I tifosi di {c} accendono i fumogeni colorati: sono duecento gol e ognuno è una festa."],
 300:["Trecento gol: la città ti dedica un coro nuovo e {c} ti consegna la maglia celebrativa davanti a tutto lo stadio.","Lo stadio di {c} si ferma. Trecento gol e un boato che non finisce più."],
 400:["Quattrocento gol! I tifosi di {c} riempiono il campo di sciarpe e ti portano in trionfo.","{c} ti dedica un murale: quattrocento gol sono storia, non statistica."],
 500:["Cinquecento gol! {c} e tutta la città in piazza per te: è la festa più grande che si ricordi.","Mezzo migliaio di gol. {c} ti consegna la maglia d'oro, e i tifosi cantano fino a notte."]};
const festaMsg435=(p,gol)=>{if(typeof window!=="undefined"&&window.__CPM_NO_G435)return"";const L=FESTA435[gol];if(!L)return"";const cl=(p.club&&(p.club.n||p.club.name))||"club";return L[hashStr(String(p.name||"")+"|"+gol)%L.length].replace("{c}",cl);};
function Maglia435({c="#16a34a",c2="#ffffff",gol,size=64}){return(<svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={"Maglia celebrativa dei "+gol+" gol"}>
  <path d="M30 8 L8 24 L19 43 L28 37 L28 92 L72 92 L72 37 L81 43 L92 24 L70 8 Q50 24 30 8Z" fill={c} stroke={c2} strokeWidth="2.5" strokeLinejoin="round"/>
  <path d="M28 52 H72 V62 H28Z" fill={c2} opacity="0.35"/>
  <path d="M38 8 Q50 20 62 8" fill="none" stroke={c2} strokeWidth="3"/>
  <text x="50" y="50" textAnchor="middle" fontSize="20" fontWeight="800" fill={c2} fontFamily="inherit">{gol}</text>
  <circle cx="50" cy="76" r="6" fill="#d4af37"/></svg>);}
/* aggiunge UNA tappa all'albo (idempotente) e dà la festa: popolarita', morale, voce nel diario. p -> p */
const aggiungiTappa435=(p,m)=>{if(typeof window!=="undefined"&&window.__CPM_NO_G435)return p;const gol=(m&&m.gol)|0;if(!gol)return p;const v=p.golTappe435||[];if(v.some(t=>t.gol===gol))return p;
  const cl=p.club||{},msg=festaMsg435(p,gol),t={gol,season:p.season||1,week:p.week||1,club:cl.n||cl.name||"",c:cl.c||"#16a34a",c2:cl.c2||"#ffffff",msg};
  return{...p,golTappe435:[...v,t],popularity:clamp((p.popularity||20)+(gol>=400?8:gol>=300?6:4),0,100),morale:clamp((p.morale||70)+6,0,100),
    diary:capDiary([...(p.diary||[]),{season:t.season,week:t.week,type:"milestone",e:"🎽",headline:"Maglia dei "+gol+" gol",body:msg,color:TH.goldText}])};};
function CardGolTappe435({player}){const v=(player.golTappe435||[]);if(!v.length||(typeof window!=="undefined"&&window.__CPM_NO_G435))return null;
  return(<Card data-cpm="gol-tappe-435" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>Albo dei gol</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.sm}}>{player.totalGoals||0} gol in carriera · {v.length} maglie celebrative</div>
    {v.slice().reverse().map(t=>(<div key={t.gol} data-tappa={t.gol} style={{display:"flex",gap:SP.md,alignItems:"center",padding:"8px 0",borderTop:"1px solid "+TH.cardBorder}}>
      <div style={{flex:"0 0 56px"}}><Maglia435 c={t.c} c2={t.c2} gol={t.gol} size={56}/></div>
      <div style={{minWidth:0}}><div style={{fontSize:FS.small,fontWeight:FW.bold,color:TH.text}}>{t.gol} gol · S.{t.season}</div>
        <div style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.4,marginTop:2}}>{t.msg||t.club}</div></div></div>))}
  </Card>);}
/* [giro 4067 · PO-4294] LA TARGA DEI TIFOSI a 50 e 100 partite in prima squadra con lo stesso club (Antonio 31/12: «i tifosi che regalano una targa al
   giocatore dopo 50 partite con la squadra, 100 partite»). A quei due traguardi prende il posto della maglia celebrativa del club, che resta a 200 e 300:
   una cerimonia sola, non due uguali. Stessa chiave di prima (trib50_/trib100_): chi ha gia' avuto la maglia non riceve la targa arretrata, e fuori dalla
   finestra di quindici partite (un salto di otto settimane con le coppe ne gioca una dozzina) non arriva niente. Contano le partite in prima squadra: quelle in Primavera no, o il cinquantesimo cadrebbe all'esordio.
   La porta il capo curva del club (giro 873b), l'incisione e' nella lingua del club (giro 2945) e la chiusura guarda la storia vera: promessa mancata,
   gol che non arrivano, prestito, targa di un altro club. Salvato p.targhe4067=[{n,cid,club,c,c2,season,week,capo,u,iscr}] (facoltativo). Rosso __CPM_NO_G4067. */
const _g4067=()=>!(typeof window!=="undefined"&&window.__CPM_NO_G4067);
function prima4067(p,cid){const gio=((p&&p.history)||[]).filter(h=>h&&h.clubId===cid&&(h.youthHalf323||/^Primavera/.test(h.league||""))).reduce((s,h)=>s+(h.matches||0),0);return{m:colClub1964(p,cid).m-gio,gio};}
function targa4067(p,lega){
  const cl=p.club||{},cid=cl.id,seen=p.arcSeen||{};if(!_g4067()||!cid||p.contractExpired)return null;
  const gia=p.targhe4067||[],{m,gio}=prima4067(p,cid),n=[100,50].find(t=>m>=t&&m<t+15);
  if(!n||seen["trib"+n+"_"+cid]||(n===50&&seen["trib100_"+cid])||gia.some(t=>t.cid===cid&&t.n===n))return null;
  const capo=capoCurva872(cid),u=cognome872(p.name).toUpperCase(),iscr=frase2945(n===50?"uno":"grazie",cl.nat,u),pt=p.patto872,
    tradito=!!(pt&&pt.stato==="tradito"&&pt.cid===cid&&(pt.s||0)===(p.season||1)),altra=gia.filter(t=>t.n===n&&t.cid!==cid).slice(-1)[0];
  let body;
  if(n===50){
    const secco=(p.position||"Attaccante")==="Attaccante"&&(lega||[]).length>=7&&(lega||[]).slice(-7).every(x=>!x.goals);
    const cosa=["Dentro c'è una targa di legno con le lettere un po' storte, incise la sera dopo il lavoro","Dentro c'è una targa di legno ricavata da una vecchia panca della curva","Dentro c'è una targa di legno pagata con la colletta al bar dello stadio, una moneta a testa"][(hashStr(String(p.name||"")+"|targa4067")+gia.filter(t=>t.n===50).length)%3];
    body=(p.injured||p.injury?"Esci dall'infermeria":"Finito l'allenamento")+`, al cancello trovi ${capo} con una dozzina di tifosi e un pacco avvolto in una sciarpa. ${cosa}: «${iscr}». `
      +(tradito?"La promessa che non hai mantenuto se la ricordano, ma cinquanta partite sono cinquanta partite.":secco?"Non segni da sette partite, e sono venuti lo stesso.":p.loan?"Sei qui in prestito, ma per loro non cambia niente."
        :altra?`A casa la metti accanto a quella di ${altra.club}.`:gio>=10?"Cinquanta partite in prima squadra, e qualcuno di loro ti guardava già in Primavera.":"Cinquanta partite con questa maglia, e loro le hanno viste tutte.");
  }else body=`Al cancello del centro sportivo ti aspettano in cento, uno per ogni partita. ${capoM872(capo)} ha in mano una targa di ottone: «${iscr}». `
      +(gia.some(t=>t.cid===cid&&t.n===50)?"Sul retro ci sono le firme di chi era al cancello il giorno della prima. ":"Sul retro ci sono le firme di tutta la curva, strette strette per farcele stare. ")
      +(tradito?"Nessuno fa finta di aver dimenticato la promessa mancata, ma oggi sono venuti tutti.":altra?`Anche la curva di ${altra.club} te ne aveva data una: due città ti hanno aspettato a un cancello.`:"Poi uno attacca il coro, e per un quarto d'ora non va a casa nessuno.");
  return{key:"trib"+n+"_"+cid,e:"🏅",title:n===50?"Una targa dai tifosi":"Cento partite, e la curva lo sa",body,fx:{morale:4,popularity:3},
    breve:`${n} partite con ${cl.n||"il club"}: i tifosi ti hanno regalato una targa.`,targa:{n,cid,club:cl.n||cl.name||"",c:cl.c||"",c2:cl.c2||"",season:p.season||1,week:p.week||1,capo,u,iscr}};}
/* p -> campi da scrivere quando la targa viene ritirata (una volta sola per club e traguardo) */
const prendiTarga4067=(p,t)=>!t||(p.targhe4067||[]).some(x=>x.cid===t.cid&&x.n===t.n)?{}:{targhe4067:[...(p.targhe4067||[]),t]};
/* la targa disegnata: legno a 50, ottone a 100, con la sciarpa del club sotto */
function Targa4067({t,size=112}){const o=t.n>=100,id="tg4067"+t.n+String(t.cid).replace(/\W/g,""),ink=o?"#3b2606":"#f3dfb8",r=String(t.iscr||""),u=String(t.u||""),k=u?r.indexOf(u):-1,
    righe=(k<0?[r]:[r.slice(0,k),u,r.slice(k+u.length)]).map(x=>x.trim()).filter(Boolean),fs=x=>Math.min(x===u?19:13,Math.floor(218/Math.max(1,x.length)));
  return(<svg viewBox="0 0 160 112" width={size} height={size*0.7} role="img" aria-label={"Targa dei tifosi per le "+t.n+" partite"}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1">{(o?["#fbe7a1","#d9a441","#a87420","#f0cf7c"]:["#8a5a33","#6b4222","#7d4f2b","#5a361a"]).map((c,i)=><stop key={i} offset={i/3} stopColor={c}/>)}</linearGradient></defs>
    <path d="M4 82q76 24 152 0v16q-76 24-152 0z" fill={t.c||TINTE.bordo}/><path d="M4 88q76 24 152 0v5q-76 24-152 0z" fill={t.c2||TINTE.testo}/>
    <rect x="10" y="4" width="140" height="92" rx="7" fill={"url(#"+id+")"} stroke="#0006" strokeWidth="1.500"/>
    {!o&&<path d="M12 24q60-8 136 2M12 50q70 9 136-3M12 78q50-7 136 4" fill="none" stroke="#0003" strokeWidth="1.500"/>}
    <rect x="16" y="10" width="128" height="80" rx="4" fill="none" stroke={ink} strokeOpacity=".55"/>
    {[[21,15],[139,15],[21,85],[139,85]].map((q,i)=><circle key={i} cx={q[0]} cy={q[1]} r="2.200" fill={ink} opacity=".8"/>)}
    <text x="80" y="47" textAnchor="middle" fontFamily="'Barlow Condensed',Arial,sans-serif" fontWeight="800" fontSize="40" fill={ink}>{t.n}</text>
    {righe.slice(0,2).map((x,i,a)=><text key={i} x="80" y={a.length>1?64+i*17:72} textAnchor="middle" fontFamily="'Barlow Condensed',Arial,sans-serif" fontWeight="700" fontSize={fs(x)} letterSpacing=".5" fill={ink}>{x}</text>)}</svg>);}
function CardTarghe4067({player}){const v=(player.targhe4067||[]);if(!v.length||!_g4067())return null;
  return(<Card data-cpm="targhe-4067" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:SP.sm,fontWeight:_W1380}}>Le targhe dei tifosi</div>
    {v.slice().reverse().map((t,i)=>(<div key={t.cid+t.n} data-targa={t.n+"_"+t.cid} style={{display:"flex",gap:SP.md,alignItems:"center",padding:"8px 0",borderTop:i?"1px solid "+TH.cardBorder:"none"}}>
      <div style={{flex:"0 0 112px"}}><Targa4067 t={t}/></div>
      <div style={{minWidth:0}}><div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text}}>{t.n} partite</div>
        <div style={{fontSize:FS.small,color:TH.text,marginTop:2}}>{t.club}</div>
        <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>Stagione {t.season}</div></div></div>))}
  </Card>);}
/* [giro 1137 · PO-447] «DIECI ANNI DI TE» (decisione di Antonio 21/12, «Si, falla»). Alla chiusura della 10ª e della 15ª stagione un riassunto con
   i numeri del decennio (da p.history: gol/assist/presenze/club), le stagioni migliori, i trofei, i compagni piu' importanti (legame piu' alto) e un
   messaggio del club e dei tifosi. Salvato p.dieciAnni447=[{season,...,visto}] (facoltativo). Le «stagioni migliori» sono per gol di stagione:
   il gioco non registra ogni singolo gol, quindi non si inventano gol «piu' belli». Rosso: __CPM_NO_G447. */
const MSG_CLUB447=["{n}, in {k} anni sei diventato una parte di questa storia. Grazie da tutto il club: porta aperta, sempre.","Il presidente: «{k} anni di {n}. Dire grazie è poco: qui sarai sempre di casa.»","{k} stagioni, {g} gol: il club ti dedica questo riconoscimento. Orgogliosi di averti avuto."];
const MSG_TIFOSI447=["La curva: «{n}, {k} anni di emozioni. Ti abbiamo cantato nei giorni belli e brutti, e continueremo.»","I tifosi ti scrivono: «Grazie per ogni gol, ogni corsa, ogni sorriso. {k} anni insieme non si scordano.»","Uno striscione in curva: «{k} ANNI DI TE». Sotto, migliaia di firme."];
const riassuntoDecennio447=(p,k)=>{const H=(p.history||[]).filter(h=>h&&(h.season|0)<=k);if(!H.length)return null;
  const somma=c=>H.reduce((x,h)=>x+(h[c]|0),0),gol=somma("goals"),ast=somma("assists"),pr=somma("matches");
  const migliori=H.slice().sort((a,b)=>(b.goals|0)-(a.goals|0)||(a.season|0)-(b.season|0)).slice(0,3).map(h=>({season:h.season|0,club:h.club||"",goals:h.goals|0,assists:h.assists|0}));
  const club=[];H.forEach(h=>{if(h.club&&!club.includes(h.club))club.push(h.club);});
  const tr=(p.trophies||[]).filter(t=>t&&(t.season|0)<=k).map(t=>({season:t.season|0,club:t.club||"",league:t.league||"",type:t.type||"lega"}));
  const comp=(p.teammates||[]).slice().sort((a,b)=>(b.bond||0)-(a.bond||0)).slice(0,3).map(t=>({name:t.name,archetype:t.archetype||"",bond:t.bond||0}));
  const hat=(p.diary||[]).filter(d=>d&&d.type==="hattrick"&&(d.season|0)<=k).length;
  const sd=hashStr(String(p.name||"")+"|447|"+k),sub=m=>m.replace(/\{n\}/g,p.name||"").replace(/\{k\}/g,String(k)).replace(/\{g\}/g,String(gol));
  return{season:k,gol,ast,pr,stagioni:H.length,migliori,club,trofei:tr,compagni:comp,hattrick:hat,striscia:p.bestGoalStreak|0,
    msgClub:sub(MSG_CLUB447[sd%MSG_CLUB447.length]),msgTifosi:sub(MSG_TIFOSI447[(sd>>>3)%MSG_TIFOSI447.length]),visto:false};};
/* UN passo: alla chiusura della stagione 10/15 scrive il riassunto (una volta). Ritorna il player nuovo o null. */
const passoDieciAnni447=p=>{if(typeof window!=="undefined"&&window.__CPM_NO_G447)return null;const sc=p.seasonClosedAt|0,fatte=p.dieciAnni447||[];
  const k=[10,15].find(x=>x<=sc&&!fatte.some(f=>f.season===x));if(!k)return null;const r=riassuntoDecennio447(p,k);if(!r)return null;
  return{...p,dieciAnni447:[...fatte,r],diary:capDiary([...(p.diary||[]),{season:p.season||1,week:38,type:"story",e:"🎞️",headline:"Dieci anni di te".replace("Dieci",k===15?"Quindici":"Dieci"),body:r.gol+" gol, "+r.ast+" assist, "+r.pr+" presenze in "+r.stagioni+" stagioni.",color:TH.goldText}])};};
function DieciAnniCorpo447({r}){const R=r;const riga=(l,v)=>(<div style={{display:"flex",justifyContent:"space-between",gap:SP.sm,fontSize:FS.small,padding:"4px 0"}}><span style={{color:TH.muted}}>{l}</span><span style={{color:TH.text,fontWeight:FW.bold,textAlign:"right"}}>{v}</span></div>);
  const T=R.trofei.length;return(<div data-cpm="dieci-anni-corpo-447">
    <div style={{display:"flex",gap:SP.sm,marginBottom:SP.sm}}>{[[R.gol,"gol"],[R.ast,"assist"],[R.pr,"presenze"]].map(([v,l])=>(<div key={l} style={{flex:1,textAlign:"center",background:TH.cardBorder,borderRadius:RAD.md,padding:"8px 4px"}}><div style={{fontSize:FS.title,fontWeight:FW.black,color:TH.text}}>{v}</div><div style={{fontSize:FS.caption,color:TH.muted}}>{l}</div></div>))}</div>
    {riga("Stagioni",R.stagioni+(R.club.length?" · "+R.club.length+" club":""))}
    {R.striscia>0&&riga("Serie di gol più lunga",R.striscia+" partite")}{R.hattrick>0&&riga("Triplette",R.hattrick)}
    {R.migliori.length>0&&<div style={{marginTop:SP.sm}}><div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,marginBottom:2,fontWeight:_W1380}}>Le stagioni migliori</div>{R.migliori.map(m=>riga("S."+m.season+" · "+m.club,m.goals+" gol · "+m.assists+" assist"))}</div>}
    <div style={{marginTop:SP.sm}}><div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,marginBottom:2,fontWeight:_W1380}}>Trofei ({T})</div>
      {T?R.trofei.slice(-6).map((t,i)=>riga("S."+t.season+" · "+t.club,t.league)):(_g1260()?<Stato1260 compatto tipo="vuoto" icona="🏆" titolo="Nessun trofeo ancora" testo="Il meglio può venire."/>:<div style={{fontSize:FS.small,color:TH.muted}}>Nessun trofeo ancora: il meglio può venire.</div>)}</div>
    {R.compagni.length>0&&<div style={{marginTop:SP.sm}}><div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.2,marginBottom:2,fontWeight:_W1380}}>I compagni più importanti</div>{R.compagni.map(c=>riga(c.name,"legame "+c.bond+"%"))}</div>}
    <div style={{marginTop:SP.md,fontSize:FS.small,color:TH.text,lineHeight:1.5,fontStyle:"italic"}}>🏟️ {R.msgClub}</div>
    <div style={{marginTop:SP.sm,fontSize:FS.small,color:TH.text,lineHeight:1.5,fontStyle:"italic"}}>🎺 {R.msgTifosi}</div></div>);}
function CardDieciAnni447({player,onApri}){const v=(player.dieciAnni447||[]);if(!v.length||(typeof window!=="undefined"&&window.__CPM_NO_G447))return null;const u=v[v.length-1];
  return(<Card data-cpm="dieci-anni-447" style={{padding:"12px 14px"}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>{u.season===15?"Quindici":"Dieci"} anni di te</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:SP.sm}}>{u.gol} gol · {u.ast} assist · {u.pr} presenze · {u.trofei.length} trofei</div>
    <Btn v="outline" fw onClick={()=>onApri&&onApri(u)}>Rivedi il riassunto</Btn></Card>);}
/* Sprint 59 — Classifica Marcatori Live (Sprint 81: fix week guard + name dedup) */
/* [giro 2247 · PO-2474] IL DUELLO C'E' FINCHE' SI PUO' VINCERE. La card «Duello capocannoniere» usciva a qualunque distacco (visto «a -13»), e
   guardava solo chi sta un posto sopra, non il primo. Ora conta il distacco dal PRIMO contro le giornate di campionato che restano: al massimo
   un gol da rosicchiare ogni tre giornate (chi segna per primo continua a segnare). A pari gol o davanti la card resta sempre.
   Rosso __CPM_NO_G2247. */
function giornateResta2247(p){const c=(p&&p.calendar)||[];const w=(p&&p.week)||1;const L=c.filter(m=>m&&(!m.type||m.type==="league")&&(m.matchday||0)<900);/* coppe e Nazionale hanno giornate da 900 in su */
  return L.length?L.filter(m=>!m.played&&!m.result&&(m.week||0)>=w).length:Math.max(0,34-Math.max(0,((p&&p.week)||1)-1));}
function duelloAperto2247(p,tb){if(typeof window!=='undefined'&&window.__CPM_NO_G2247)return true;const io=(tb||[]).find(x=>x&&x.isPlayer);if(!io||!tb[0])return true;
  const d=(tb[0].goals||0)-(io.goals||0);return d<=0||d<=Math.ceil(giornateResta2247(p)/3);}
function rivale1483(p){try{const wk=p.week||1;const now=generateLeagueScorers(p,{week:wk,all:true})||[];
  if(typeof window!=='undefined'&&window.__CPM_NO_G1483){const o=now.filter(x=>!x.isPlayer)[0];return o?{n:o.name,g:o.goals||0}:{n:"il capocannoniere",g:0};}
  const fin=(generateLeagueScorers(p,{week:38,all:true})||[]).filter(x=>!x.isPlayer)[0];if(!fin)return{n:"il capocannoniere",g:0};
  const o=now.find(x=>!x.isPlayer&&x.name===fin.name&&x.club===fin.club);return{n:fin.name,g:o?(o.goals||0):0};}catch(_e){return{n:"il capocannoniere",g:0};}}
const NAT_CALL_LEVEL_1485={"Brasile":92,"Francia":91,"Argentina":90,"Spagna":89,"Inghilterra":89,"Germania":87,"Portogallo":87,"Italia":86,"Olanda":85,"Belgio":84};/* [7.999.49 parte A] livello della nazionale: soglia OVR di convocazione = livello - 8 (nazioni minori 72) */
/* [giro 1485 · PO-1715] «La Telefonata del CT» («Non sei nella lista per il prossimo torneo») partiva anche col giocatore sopra la
   soglia del CT: tre settimane dopo giocava la qualificazione (sonda misura-racconti-1480, carriera C stagione 3: telefonata alla 3ª,
   «Italia 3-2 Francia (con te in campo)» alla 9ª). Ora parte solo se sei davvero fuori dalla lista: OVR sotto la soglia di convocazione,
   la stessa che usano la convocazione e la scheda Nazionale. Rosso __CPM_NO_G1485 = la telefonata anche sopra la soglia. */
/* [giro 1511, PO-1733] POPOLARITA' PIU' LENTA IN ALTO (scelta di Antonio 23/12 10:04 ora di Roma, «Più lenta in alto»): fino a 72
   cresce come prima; sopra 72 ogni rialzo vale la meta'; oltre il tetto del merito non sale piu'. Il tetto parte da 72 e sale con
   le stagioni forti (miglior stagione da 15 gol +6, da 22 +12) e coi trofei (+4 l'uno, al massimo +16): a 82 arriva chi ha fatto
   una stagione da 22 gol, o una da 15 e un trofeo, o tre trofei. Le fonti di popolarita' sono decine (eventi, premi, partite):
   il freno si applica a ogni cambio (settimana o popolarita': anche i premi di fine stagione) rispetto all'ultimo valore frenato (popRif1511).
   Salvataggi gia' oltre il tetto: niente calo di colpo, -1 ogni due settimane fino al tetto. Rosso __CPM_NO_G1511 = come prima. */
function tettoPop1511(p){const H=(p&&p.history)||[];let best=(p&&p.goals)||0;for(const h of H)if(h&&(h.goals||0)>best)best=h.goals||0;
  const tr=((p&&p.trophies)||[]).length;return Math.min(100,72+(best>=22?12:best>=15?6:0)+Math.min(16,tr*4));}
function frenoPop1511(p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G1511)return p;}catch(_e){}
  if(!p||p.proStatus!=='pro')return p;const cur=p.popularity||0;const prev=typeof p.popRif1511==='number'?p.popRif1511:cur;
  let v=cur;if(v>prev&&v>72){const lo=Math.max(prev,72);v=lo+Math.round((v-lo)/2);}
  const T=tettoPop1511(p);if(v>T)v=Math.max(T,Math.min(prev,v));
  const wk=(p.season||1)*100+(p.week||1);let cal=p.popCalo1511||0;
  if(v>T&&prev>T&&((p.week||1)%2===0)&&cal!==wk){v=Math.max(T,v-1);cal=wk;}/* una volta sola per settimana */
  if(v===cur&&p.popRif1511===v&&(p.popCalo1511||0)===cal)return p;return {...p,popularity:v,popRif1511:v,popCalo1511:cal};}
/* [giro 2099] FIDUCIA DEL MISTER DAI RISULTATI (in prova, scheda ad Antonio 24/12 «Le parole col mister devono poter portare la fiducia a
   100 senza risultati?», consigliata «No, tetto dai risultati»). Misurato su tre carriere con risposte miste: in due stagioni +85 di fiducia
   dalle risposte alle finestre e -6 dalle partite; una punta da 48 al Torino Athletic passa da 30 a 100 con 0 gol in 31 gare e la scelta
   «convocazioni dalla forza» (giro 2098) vale solo il primo anno. Ora le risposte alzano la fiducia solo fino al tetto dei risultati:
   55 senza voti, poi 55 + 30 per decimo di voto medio sopra 6,3 nelle ultime 6 gare con voto + 5 a gol in quelle gare, fra 55 e 100.
   I cali passano sempre; chi e' gia' sopra il tetto (salvataggi, periodo no) scende di 1 a settimana. Rosso __CPM_NO_G2099 = come prima. */
function tettoFid2099(p){const M=((p&&p.matchHistory)||[]).filter(m=>m&&m.rating!=null&&!m.nonConvocato&&!m.squalificato).slice(-6);
  if(!M.length)return 55;const avg=M.reduce((a,m)=>a+(+m.rating||0),0)/M.length,g=M.reduce((a,m)=>a+(m.goals||0),0);
  return Math.max(55,Math.min(100,Math.round(55+(avg-6.3)*30+g*5)));}
/* [giro 2437 · PO-2664] I VOTI MUOVONO LA FIDUCIA, PIANO (scelta di Antonio 25/12 20:08 «Voti e posto minimo»). Misurato sulla 7.999.719:
   in 19 settimane di partite con voti 7,1-7,3 la fiducia del mister restava ferma (64,4) e un ovr 91 in un club da 99 e' finito «primavera»
   a fiducia 5: la fiducia saliva solo con le risposte. Ora ogni partita NUOVA col voto sposta la fiducia: [ritarato] >=7,5 +0,6 · >=7,0 +0,25 · 6,0-7,0 nulla ·
   <=6,0 -0,3 · <=5,5 -0,8 · <=5,0 -1,2 (tetto dei risultati del giro 2099 invariato: frenoFid2099 lo applica a ogni rialzo). Si legge da
   matchHistory, quindi vale per partita dal vivo, simulata e della Nazionale, senza toccare i punti in cui la partita si chiude. Al primo
   passaggio (salvataggi vecchi) si contano solo le partite gia' presenti come viste: niente arretrati. Rosso __CPM_NO_G2437 = come prima. */
/* [giro 2884 · PO-3111, scelta del coordinatore] dopo un cambio di club (prestito compreso) niente altre offerte di trasferimento fino alla finestra successiva
   (finestre: sett. 1-5 e 19-23; «fase» = stagione*2 + (sett>=19)). Il cambio si riconosce dal club visto l'ultima volta (`clubVisto2884`): un salvataggio
   senza il campo lo scrive e non blocca nulla. Spento con window.__CPM_NO_G2884. Ritorna {blocca, patch}. */
function bloccoCambio2884(p,wk){try{if(typeof window!=='undefined'&&window.__CPM_NO_G2884)return {blocca:false,patch:null};
  const id=p&&p.club&&(p.club.id||p.club.n);if(!id)return {blocca:false,patch:null};
  const s=p.season||1,w=wk||p.week||1,fase=s*2+(w>=19?1:0);const v=p.clubVisto2884;
  if(!v)return {blocca:false,patch:{clubVisto2884:{id,fase:-1}}};
  if(v.id!==id)return {blocca:true,patch:{clubVisto2884:{id,fase}}};
  return {blocca:v.fase===fase,patch:null};}catch(_e){return {blocca:false,patch:null};}}
function votiFid2437(p){try{if(typeof window!=='undefined'&&(window.__CPM_NO_G2437||window.__CPM_NO_G2437V))return p;}catch(_e){}
  if(!p||p.proStatus!=='pro')return p;const H=p.matchHistory||[];const s=p.season||1;const n=H.length;const f=p.fidN2437;
  if(!f||f.s!==s){return {...p,fidN2437:{s,n}};}
  if(f.n===n)return p;if(n<f.n)return {...p,fidN2437:{s,n}};
  let d=0;for(let i=f.n;i<n;i++){const m=H[i];if(!m||m.rating==null||m.nonConvocato||m.squalificato||m.svincolato)continue;/* [giro 1325 · scelta di Antonio 30/12 «Niente»] chi resta in panchina tutta la gara (minuti 0, voto 0) non perde fiducia: sale o scende solo quando gioca. Prima il voto 0 contava come un 5 o meno (−1,2). Rosso __CPM_NO_G2437N */if(!(typeof window!=='undefined'&&window.__CPM_NO_G2437N)&&(m.minutesPlayed===0||!(+m.rating>0)))continue;const r=+m.rating||0;
    d+=r>=7.5?0.6:r>=7?0.25:r<=5?-1.2:r<=5.5?-0.8:r<=6?-0.3:0;/* [ritaratura 25/12: il voto neutro del guardiano difficolta-156 e' ~6,75 e non deve spostare nulla] */}
  const cur=+p.coachTrust||0;const v=Math.max(0,Math.min(100,Math.round((cur+d)*10)/10));
  return {...p,coachTrust:v,fidN2437:{s,n}};}
function frenoFid2099(p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G2099)return p;}catch(_e){}
  if(!p||p.proStatus!=='pro')return p;const cur=+p.coachTrust||0;const prev=typeof p.fidRif2099==='number'?p.fidRif2099:cur;
  const T=tettoFid2099(p);let v=cur;if(v>prev&&v>T)v=Math.max(T,prev);
  const wk=(p.season||1)*100+(p.week||1);let cal=p.fidCalo2099||0;
  if(v>T&&prev>T&&cal!==wk){v=Math.max(T,v-1);cal=wk;}/* una volta sola per settimana */
  if(v===cur&&p.fidRif2099===v&&(p.fidCalo2099||0)===cal)return p;return {...p,coachTrust:v,fidRif2099:v,fidCalo2099:cal};}
/* [giro 2100] SVINCOLATO = SENZA SQUADRA (coordinatore 25/12, dal thread «Trovare errori giocando carriere intere» sulla 7.999.698).
   Misurato: svincolato dopo un rinnovo rifiutato (fiducia bassa), «Fermati un anno» → «Vivi la settimana» proponeva il torneo di padel
   coi compagni, «L'Ultimatum» del mister («o a gennaio saluti») e la Home «Gioca vs …» del club lasciato, che apriva il prompt e
   registrava una gara simulata «non schierato». Chi e' svincolato non ha mister ne' compagni: la settimana vissuta e' una settimana
   da solo (SVINC2100, solo testo, nessun effetto), i momenti di carriera e le saghe del club non partono, e la Home dice «Avanza»
   (il campionato del vecchio club va avanti senza di te, come col tasto Avanza di prima). La Nazionale resta com'e' (gia' esclusa
   da svincolato). Rosso window.__CPM_NO_G2100. */
function svincolato2100(p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G2100)return false;
  return !!p&&!!p.contractExpired&&(p.proStatus||"u18")==="pro"&&!p.loan&&!p.retired;}catch(_e){return false;}}
const SVINC2100=[
  {e:"🏃",t:"Corsa al parco all'alba, da solo. Nessun preparatore a contare le ripetute: le conti tu."},
  {e:"🏋",t:"Palestra di quartiere: pesi, elastici e un vecchio sacco. Ti tieni in forma come puoi."},
  {e:"⚽",t:"Partitella del giovedì con gli amici di sempre. Ti riconoscono, ma qui nessuno ti chiede niente."},
  {e:"📺",t:"Guardi le partite in TV, quaderno sulle ginocchia. Segni i movimenti degli attaccanti che ti piacciono."},
  {e:"🧘",t:"Stretching, sonno, cibo pulito. Senza un club la disciplina la metti tu, ogni giorno."},
  {e:"🎯",t:"Un campo comunale libero e una rete di sacchi di palloni. Tiri in porta finché fa buio."},
  {e:"📞",t:"Il telefono resta muto quasi tutta la settimana. Ti alleni lo stesso: quando chiameranno, devi farti trovare pronto."},
];
function settSvinc2100(p){const s=(p&&p.season)||1,w=(p&&p.week)||1;const ul=p&&p.svinc2100;
  let i=Math.abs(hashStr("sv2100|"+s+"|"+w+"|"+((p&&p.name)||"")))%SVINC2100.length;if(ul===i)i=(i+1)%SVINC2100.length;return{i,...SVINC2100[i]};}
if(typeof window!=='undefined'){window.svincolato2100=svincolato2100;window.settSvinc2100=settSvinc2100;}
/* [giro 1510, PO-1732] gol della stagione segnati col club attuale: nella stagione del trasferimento si tolgono quelli segnati
   prima col club lasciato (gPrima1510 sulla memoria ex_club). Salvataggio vecchio senza il dato: 0 (non si sa, quindi nessun
   «record col club»). Rosso __CPM_NO_G1510: tutti i gol della stagione, come prima. */
function golColClub1510(p){const g=(p&&p.goals)||0;try{if(typeof window!=='undefined'&&window.__CPM_NO_G1510)return g;}catch(_e){}
  const ex=((p&&p.worldMemory)||[]).filter(m=>m&&m.type==='ex_club'&&m.season===p.season);if(!ex.length)return g;
  const u=ex[ex.length-1];return typeof u.gPrima1510==='number'?Math.max(0,g-u.gPrima1510):0;}
/* [giro 1964 · PO-2191] gol e presenze CON UN CLUB (tributo «N volte questa maglia», «La bandiera», tifo della curva). Contavano lo
   storico + la stagione intera in corso: nella stagione di un trasferimento (o di un prestito) entravano anche gol e presenze fatti
   prima col club lasciato (MISURATO: firma a gennaio con 16 presenze, 30 presenze a fine stagione → «30 presenze con» il club nuovo,
   che ne aveva viste 14). Ora la stagione in corso conta solo dalla firma (gPrima1510/mPrima1964 sulla memoria ex_club) e lo storico
   usa la parte col club scritta a fine stagione (gClub1964/mClub1964), se c'e'. Salvataggi senza il dato: come prima.
   Rosso __CPM_NO_G1964. */
function _no1964(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G1964;}catch(_e){return false;}}
function parteClub1964(p){const g=(p&&p.goals)||0,m=(p&&p.matches)||0;if(_no1964())return{g,m,d:false};
  const ex=((p&&p.worldMemory)||[]).filter(x=>x&&x.type==='ex_club'&&x.season===p.season);if(!ex.length)return{g,m,d:false};const u=ex[ex.length-1];
  return{g:typeof u.gPrima1510==='number'?Math.max(0,g-u.gPrima1510):g,m:typeof u.mPrima1964==='number'?Math.max(0,m-u.mPrima1964):m,d:true};}
function colClub1964(p,cid){const hs=((p&&p.history)||[]).filter(h=>h&&h.clubId===cid);const no=_no1964();
  let g=hs.reduce((s,h)=>s+(!no&&typeof h.gClub1964==='number'?h.gClub1964:(h.goals||0)),0),m=hs.reduce((s,h)=>s+(!no&&typeof h.mClub1964==='number'?h.mClub1964:(h.matches||0)),0);
  if(p&&p.club&&(p.club.id||p.club.n)===cid){const c=parteClub1964(p);g+=c.g;m+=c.m;}return{g,m,s:hs.length};}
/* [giro 1964] campi dello storico: la parte di stagione col club di fine stagione, solo se la stagione ha avuto un cambio di club */
function storico1964(p){const c=parteClub1964(p);return c.d?{gClub1964:c.g,mClub1964:c.m}:{};}
function fuoriCT1485(p){if(typeof window!=='undefined'&&window.__CPM_NO_G1485)return true;
  return (p&&p.ovr||70)<(NAT_CALL_LEVEL_1485[p&&p.nation]||72)-8;}
/* [giro 4149 · PO-4376] «Non sei nella lista per il prossimo torneo» arrivava anche prima della lista, mentre la Home dice ancora «Segui le convocazioni»: uno
   spoiler (Antonio 31/12, giro 4026). Ora il CT telefona solo dopo una lista di questa stagione, o di questo ciclo di qualificazione, gia' vista e senza di te.
   Rosso __CPM_NO_G4149. */
function dopoLista4149(p){if(!p||!_g4026()||(typeof window!=='undefined'&&window.__CPM_NO_G4149))return true;if(attesa4026(p))return false;const s=p.season||1,sT=(p.cammino440||{}).sT;
  return _viste4026(p).some(k=>{const m=/^(.*)\|(\d+)\|(fuori|senza)$/.exec(k);return !!m&&(+m[2]===s||(/^Qualificazioni/.test(m[1])&&+m[2]===sT));});}
/* [giro 1961 · PO-2188] COGNOMI UNICI NELLA CLASSIFICA MARCATORI. Quindici cognomi per diciassette club: due «Schmidt» o «Costa»
   nella stessa lega erano certi (misurato: Victor, Robert e Lucas Schmidt ai primi tre posti della Lega A). Ora, nell'ordine degli id
   dei club, chi trova il cognome gia' preso passa al primo libero della lista di riserva (stesso seme): nessun cognome ripetuto e
   nessun nome cambiato per chi era gia' unico. Le carriere salvate restano coerenti: la regola vale dalla stagione segnata in
   player.nomi1961 (campo pigro, scritto da CareerApp: stagione corrente a inizio stagione, la successiva a stagione in corso),
   quindi la classifica di una stagione gia' cominciata non cambia nomi a meta'. Rosso __CPM_NO_G1961. */
const LNAMES_RIS1961=["Lindqvist","Kowalski","Marchetti","Duarte","Okafor","Van Dijkman","Hoffer","Rinaldi","Sorensen","Mendes","Kaminski","Brandt","Lefevre","Ivanov","Esposti","Navarro","Halvorsen","Dubois","Gallo","Varga"];
const cognomiUnici1961=(player,rows,lns)=>{try{if((typeof window!=="undefined"&&window.__CPM_NO_G1961)||!rows.length)return rows;
  const da=(player&&typeof player.nomi1961==="number")?player.nomi1961:1;if((player&&player.season||1)<da)return rows;
  const ord=rows.map((r,i)=>i).sort((x,y)=>String(rows[x].id).localeCompare(String(rows[y].id)));const used=new Set();
  for(const i of ord){const r=rows[i];if(!used.has(r.ln)){used.add(r.ln);continue;}
    for(let k=0;k<LNAMES_RIS1961.length;k++){const c=LNAMES_RIS1961[(r.s2+k)%LNAMES_RIS1961.length];if(!used.has(c)){used.add(c);r.name=r.fn+" "+c;r.ln=c;break;}}}
  return rows;}catch(_e){return rows;}};
/* [giro 4114 · PO-4341, richiesta PO 1/1 «premiare entrambi»] A PARI GOL NON SI SORTEGGIA, SI PREMIANO TUTTI I PRIMI. Le classifiche
   marcatori si ordinavano per gol con l'eroe aggiunto in fondo: a pari gol un ordinamento stabile lo lasciava DIETRO, e il premio andava
   al primo della lista (misurato: 15 stagioni su 15 con l'eroe a pari gol col primo, premio sempre all'altro). Ora a pari gol l'eroe sta
   davanti (solo ordine: nessun gol cambia), il posto e' quello dei gol (due a 25 sono entrambi 1°) e chi e' a pari col primo divide il
   titolo. Vale per campionato (ogni divisione e Primavera), Coppa, Europa, Re dei Bomber e Miglior assistman. Voti e punteggi con i
   decimali (MVP, Trofeo d'Oro) restano com'erano: non sono parita'. Rosso __CPM_NO_G4114 = ordine e premi di prima. */
function _no4114(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G4114;}catch(_e){return false;}}
function ordina4114(l,k){k=k||"goals";return l.sort((a,b)=>((b[k]||0)-(a[k]||0))||(_no4114()?0:((b.isPlayer?1:0)-(a.isPlayer?1:0))));}
/* il posto (0 = primo) di l[i]: quanti hanno piu' gol di lui */
function posto4114(l,i,k){k=k||"goals";const c=(l||[])[i];if(!c||_no4114())return i;return (l||[]).filter(x=>x&&(x[k]||0)>(c[k]||0)).length;}
/* i primi a pari merito (almeno uno se la lista non e' vuota; col primo a zero nessuna parita') */
function primi4114(l,k){k=k||"goals";const r=(l||[]).filter(Boolean);if(!r.length)return[];const t=r[0][k]||0;if(_no4114()||t<=0)return[r[0]];return r.filter(x=>(x[k]||0)===t);}
/* con chi l'eroe divide il primo posto ([] se e' primo da solo o non e' primo) */
function con4114(l,k){const p=primi4114(l,k);return p.some(x=>x.isPlayer)?p.filter(x=>!x.isPlayer):[];}
/* «A», «A e B», «A, B e C» */
function nomi4114(l,salva){const n=(l||[]).map(x=>typeof x==="string"?x:(x&&x.name)).filter(Boolean);/* a schermo in inglese «and»; nel salvataggio sempre italiano */
  const e=(!salva&&typeof window!=="undefined"&&window.__CPM_LANG==="en")?" and ":" e ";return n.length<2?(n[0]||""):n.slice(0,-1).join(", ")+e+n[n.length-1];}
/* [giro 4114] riga dell'albo: «A ⭐ (club) e B (club)»; c[4] sono gli altri primi a pari gol (salvataggi vecchi: non c'e', una persona sola) */
function capPari4114(c){return !_no4114()&&!!c&&Array.isArray(c[4])&&c[4].length>0;}
function capNomi4114(c){if(!c)return"";const L=[[c[0],c[1],c[3]],...(capPari4114(c)?c[4]:[])];return nomi4114(L.map(x=>(x[0]||"–")+(x[2]?" ⭐":"")+(x[1]?" ("+x[1]+")":"")));}
if(typeof window!=='undefined'){window.primi4114=primi4114;window.posto4114=posto4114;window.con4114=con4114;}
const generateLeagueScorers=(player,opts)=>{
  const week=Math.min((opts&&opts.week)||player.week||1,38);/* [7.9.2 collaudo PO] opts.week → i PREMI leggono la classifica a W38 */
  const season=player.season||1;
  const league=player.club?.lg;
  // Sprint 81: hide until at least 1 matchday played
  if(!league||week<=1)return[];
  const rivals=CLUBS.filter(c=>c.lg===league&&c.id!==player.club?.id).slice(0,17);
  const FNAMES=["Luca","Marco","Diego","Carlos","Ahmed","Kai","Lucas","Leon","Robert","Daniel","Victor","Andre","Erik","Tomas","Marko"];
  const LNAMES=["Gomez","Silva","Bauer","Romano","Moretti","Andersson","Novak","Costa","Laurent","Fischer","Moreau","Nielsen","Ferreira","Petrov","Schmidt"];
  const scorers=rivals.map(c=>{
    const seed=hashStr(c.id+"_"+season+"_s59");
    const seed2=hashStr(c.id+"_ln_"+season+"_s59"); // Sprint 81: separate seed for last name → no duplicates
    const rate=0.30+(c.p||60)/99*0.45;
    // [7.120.0 audit economia] cap alle gare REALI di lega (doppio girone di 18 = 34 giornate). Prima usava
    //   week-1 = 37 a W38 → rivali gonfiati ~9% (≈+2-3 gol) → l'eroe capocannoniere veniva scavalcato in volata.
    const played=Math.min(Math.max(0,week-1),34); // games actually played (cap stagione di lega)
    const goals=Math.max(0,Math.round(rate*played)+((seed%3)-1)); // ±1 swing (was ±2)
    const name=FNAMES[seed%FNAMES.length]+" "+LNAMES[seed2%LNAMES.length];
    return{name,club:(opts&&opts.fullClub)?(c.n||c.a):(c.a||c.n),goals,isPlayer:false,id:c.id,fn:FNAMES[seed%FNAMES.length],ln:LNAMES[seed2%LNAMES.length],s2:seed2};/* [7.9.2] fullClub → nomi estesi per la cerimonia premi */
  });
  cognomiUnici1961(player,scorers);scorers.forEach(r=>{delete r.id;delete r.fn;delete r.ln;delete r.s2;});
  scorers.push({name:player.name,club:(opts&&opts.fullClub)?(player.club?.n||player.club?.a||"–"):(player.club?.a||player.club?.n||"–"),goals:leagueGoalsOf(player),isPlayer:true});/* [7.8.28 QA] SOLO gol di lega (i rivali sono stimati su week-1 gare di LEGA; i gol di coppa/europa hanno le loro classifiche 7.8.18) */
  const _sorted=ordina4114(scorers);/* [giro 4114] a pari gol l'eroe davanti */
  return (opts&&opts.all)?_sorted:_sorted.slice(0,12);/* [7.9.2] all → lista intera per i premi (l'eroe può essere oltre il 12°) */
};
/* [giro 340 PO-569/570] MARCATORI DI QUALSIASI LEGA. La lega dell'eroe resta su generateLeagueScorers (con i suoi gol veri);
   per le altre leghe la STESSA formula e gli STESSI semi per club (hashStr(id_stagione_s59)), sui club che la carriera
   mette davvero in quella lega (leagueOverrides, come calcWorldStandings). Nessun campo salvato: e' una derivazione
   deterministica della stagione, identica a ogni apertura. */
const marcatoriLega340=(player,lg,opts)=>{
  const my=player&&player.club&&player.club.lg;
  if(!lg||lg===my)return generateLeagueScorers(player,opts);
  const week=Math.min((opts&&opts.week)||player.week||1,38);
  if(week<=1)return[];
  const season=player.season||1,ov=player.leagueOverrides||{};
  const clubs=CLUBS.filter(c=>c&&!c.isU18&&((ov[c.id])||c.lg)===lg).slice(0,18);
  if(clubs.length<2)return[];
  const FNAMES=["Luca","Marco","Diego","Carlos","Ahmed","Kai","Lucas","Leon","Robert","Daniel","Victor","Andre","Erik","Tomas","Marko"];
  const LNAMES=["Gomez","Silva","Bauer","Romano","Moretti","Andersson","Novak","Costa","Laurent","Fischer","Moreau","Nielsen","Ferreira","Petrov","Schmidt"];
  const played=Math.min(Math.max(0,week-1),2*(clubs.length-1));
  let sc=clubs.map(c=>{
    const seed=hashStr(c.id+"_"+season+"_s59"),seed2=hashStr(c.id+"_ln_"+season+"_s59");
    const rate=0.30+(c.p||60)/99*0.45;
    const goals=Math.max(0,Math.round(rate*played)+((seed%3)-1));
    return{name:FNAMES[seed%FNAMES.length]+" "+LNAMES[seed2%LNAMES.length],club:(opts&&opts.fullClub)?(c.n||c.a):(c.a||c.n),goals,isPlayer:false,id:c.id,fn:FNAMES[seed%FNAMES.length],ln:LNAMES[seed2%LNAMES.length],s2:seed2};
  });cognomiUnici1961(player,sc);sc.forEach(r=>{delete r.id;delete r.fn;delete r.ln;delete r.s2;});sc.sort((a,b)=>b.goals-a.goals);
  return(opts&&opts.all)?sc:sc.slice(0,12);
};
/* [giro 340 PO-569/570] FOTOGRAFIA DI FINE STAGIONE, scritta al rollover in player.albo340 (campo FACOLTATIVO: assente = []
   nei salvataggi vecchi, nessuna migration). Per OGNI lega: podio, numero di squadre e capocannoniere, dalle STESSE sorgenti
   che il gioco mostra (classifica dell'eroe ordinata; calcWorldStandings a G38 con gli spostamenti della stagione per le altre).
   Riga compatta: {s,lg,podio:[1°,2°,3°],n,cap:[nome,club,gol,eroe?]}. */
/* [giro 4114] riga del capocannoniere per l'albo: [nome,club,gol,eroe?] e, se il titolo e' diviso, al quinto posto gli altri [[nome,club,eroe?],…] */
function cap4114(sc){const c=sc&&sc[0];if(!c)return null;const r=[c.name,c.club,c.goals|0,c.isPlayer?1:0];const a=primi4114(sc).filter(x=>x!==c);if(a.length)r.push(a.map(x=>[x.name,x.club,x.isPlayer?1:0]));return r;}
const fotoLeghe340=(p,sortedHero)=>{try{
  const ov=p.leagueOverrides||{},s=p.season||1,my=p.club&&p.club.lg,pro=(p.proStatus||"u18")==="pro";
  const leghe=[...new Set(CLUBS.filter(c=>c&&!c.isU18).map(c=>(ov[c.id])||c.lg).filter(Boolean))];
  if(pro&&my&&!leghe.includes(my))leghe.push(my);
  return leghe.map(lg=>{
    const st=(pro&&lg===my&&sortedHero&&sortedHero.length)?sortedHero:calcWorldStandings(lg,s,39,ov)/* [giro 633] 39 = fine stagione, tutte le giornate */;
    if(!st||st.length<2)return null;
    const sc=(pro||lg!==my)?marcatoriLega340(p,lg,{week:38,fullClub:true,all:true}):[];
    const c=sc&&sc[0];
    return{s,lg,podio:st.slice(0,3).map(t=>t.n||t.name||""),n:st.length,cap:c?cap4114(sc):null};
  }).filter(Boolean);
}catch(_e){return[];}};
/* vincitore europeo derivato: STESSA formula dell'«Ultimi vincitori» del Tab Coppe (7.35.1), cosi' le due viste non divergono */
/* [giro coppe-francesi] indice del vincitore derivato dell'albo. hashStr (djb2 con xor finale) su chiavi che differiscono solo per
   l'ultima cifra della stagione da' hash VICINI: mod N finivano su club ADIACENTI nella lista (stessa nazione: misurato UEL stagioni
   2-7 tutte francesi, UECL 8-11 francesi). Si passa dal mixer a valanche; rosso __CPM_NO_G_ALBOMIX = vecchio indice. */
const _idxAlbo=(ec,s,n)=>{const h=hashStr(ec+"|albo|"+s);return((typeof window!=="undefined"&&window.__CPM_NO_G_ALBOMIX)?Math.abs(h):_mix32(h>>>0))%n;};
const vincitoreEuro340=(ec,s)=>{const _band={UCL:[84,99],UEL:[72,86],UECL:[62,78]}[ec]||[70,90];
  const pool=CLUBS.filter(c=>c&&c.lg&&!c.isU18&&c.p>=_band[0]&&c.p<=_band[1]);
  return pool.length?pool[_idxAlbo(ec,s,pool.length)].n:null;};
/* Coppe: per la coppa nazionale della lega dell'eroe vincitore/finale/capocannoniere dal tabellone VERO (cup.cupBracketMatches,
   completato dal simulatore quando l'eroe esce); per le tre europee il vincitore (l'eroe se l'ha vinta, altrimenti la
   derivazione qui sopra), la finale solo se l'ha giocata l'eroe, il capocannoniere solo della coppa giocata dall'eroe.
   Riga: {s,cup:{lg,w,f:[casa,ospite,gc,go]|null,cap},eu:{UCL:{w,f,cap},UEL:{…},UECL:{…}}}. */
const fotoCoppe340=(p)=>{try{
  const s=p.season||1,out={s};if((p.proStatus||"u18")!=="pro")return null;
  const nm=id=>{const c=CLUBS.find(c=>c.id===id||c.n===id);return c?c.n:(id?String(id):null);};
  const cup=p.cup;
  if(cup){const f=((cup.cupBracketMatches||{}).final||[])[0];const cs=(typeof generateCupScorers==="function")?generateCupScorers(p,"cup"):[];const c=cs&&cs[0];
    const w=cup.champion?(p.club&&p.club.n):(cup.winnerId?nm(cup.winnerId):(f&&f.winner?nm(f.winner):null));
    out.cup={lg:(cup.club&&p.club&&cup.club!==p.club.id)?null:(p.club&&p.club.lg)||null,w,f:f?[nm(f.home),nm(f.away),f.homeScore,f.awayScore]:null,cap:c&&(c.goals|0)>0?cap4114(cs):null};}
  const eu=p.euro,mine=eu&&eu.active&&eu.competition;out.eu={};
  ["UCL","UEL","UECL"].forEach(ec=>{
    const won=mine===ec&&eu.champion;const r={w:won?(p.club&&p.club.n):vincitoreEuro340(ec,s),f:null,cap:null};
    if(mine===ec){const fin=(eu.koResults||[]).find(k=>k&&k.phase==="final");/* stessa forma del Tab Coppe: {phase,opp,homeScore,awayScore,won} */
      if(fin&&fin.opp)r.f=[p.club&&p.club.n,fin.opp,fin.homeScore,fin.awayScore];
      const cs=(typeof generateCupScorers==="function")?generateCupScorers(p,"euro"):[];const c=cs&&cs[0];if(c&&(c.goals|0)>0)r.cap=cap4114(cs);}
    out.eu[ec]=r;});
  return out;
}catch(_e){return null;}};
/* [7.8.18 collaudo tester «le classifiche cannonieri devono essere divise per competizione, i marcatori delle
   coppe consultabili nella relativa sezione»] marcatori di COPPA (nazionale) / EUROPA, deterministici. I gol
   dell'EROE sono REALI, sommati dalle voci di matchHistory marcate (m.cup / m.euro) → stagionali, coerenti con
   la competizione. Gli avversari sono stimati dal prestigio (i club forti vanno avanti nel tabellone → più gare
   → più gol), seedati per stagione. Nessun nuovo campo salvato. */
const generateCupScorers=(player,kind)=>{
  const season=player.season||1,isEuro=kind==="euro",league=player.club?.lg;
  const pool=isEuro
    ?CLUBS.filter(c=>c.p>=68&&c.id!==player.club?.id).sort((a,b)=>b.p-a.p).slice(0,24)
    :CLUBS.filter(c=>c.lg===league&&c.id!==player.club?.id).sort((a,b)=>b.p-a.p).slice(0,16);
  const FNAMES=["Luca","Marco","Diego","Carlos","Ahmed","Kai","Lucas","Leon","Robert","Daniel","Victor","Andre","Erik","Tomas","Marko"];
  const LNAMES=["Gomez","Silva","Bauer","Romano","Moretti","Andersson","Novak","Costa","Laurent","Fischer","Moreau","Nielsen","Ferreira","Petrov","Schmidt"];
  const myG=(player.matchHistory||[]).filter(m=>m&&(isEuro?m.euro:(m.cup&&!m.euro))).reduce((s,m)=>s+(m.goals||0),0);
  // [7.8.20 collaudo tester «la competizione deve ancora iniziare, già così tanti gol?? deve essere realistica»]
  //   i marcatori devono ACCUMULARE col progresso del torneo (come la lega usa week-1), non partire da un totale
  //   fisso. rounds = turni EFFETTIVAMENTE disputati: coppa nazionale = da cup.round/results (R16 non giocato ⇒ 0);
  //   europa = gare di girone + KO giocate. Se 0 turni ⇒ [] (la card non si mostra: «torneo non ancora iniziato»).
  let rounds=0;
  if(isEuro){rounds=((player.euro?.groupResults||[]).length)+((player.euro?.koResults||[]).length)*1.5;}
  else{const _cr=player.cup?.round||1,_played=(player.cup?.results||[]).length;rounds=Math.max(_played,_cr-1);}
  if(rounds<=0)return[];// torneo non ancora iniziato → nessun marcatore
  const scorers=pool.map(c=>{
    const seed=hashStr(c.id+"_"+season+(isEuro?"_eusc18":"_cupsc18")),seed2=hashStr(c.id+"_ln_"+season+(isEuro?"_eu18":"_cup18"));
    // gol ∝ prestigio × turni disputati (i club forti vanno avanti = più gare = più gol). Coppa ~1.6/turno top · Euro ~1.3/turno top
    const rate=(isEuro?0.4:0.5)+(c.p/99)*(isEuro?0.95:1.15);
    const g=Math.max(0,Math.round(rate*rounds)+(rounds>1?((seed%3)-1):0));
    return{name:FNAMES[seed%FNAMES.length]+" "+LNAMES[seed2%LNAMES.length],club:c.a||c.n,goals:g,isPlayer:false,id:c.id,fn:FNAMES[seed%FNAMES.length],ln:LNAMES[seed2%LNAMES.length],s2:seed2};
  });
  cognomiUnici1961(player,scorers);scorers.forEach(r=>{delete r.id;delete r.fn;delete r.ln;delete r.s2;});/* [giro 1961] anche marcatori di coppa ed Europa */
  scorers.push({name:player.name,club:player.club?.a||player.club?.n||"–",goals:myG,isPlayer:true});
  return ordina4114(scorers).slice(0,10);/* [giro 4114] a pari gol l'eroe davanti */
};
/* [6.8.2] COPPA EUROPEA — classifica girone: UNICA fonte per DISPLAY (Tab Coppe) e DECISIONE di
   qualificazione. Prima il display mostrava "Top 2 passano" (posizione) ma la qualificazione era
   decisa da una soglia PUNTI (pts>=5) → un 3° posto con 11pt "passava" comunque. Ora entrambi usano
   questa stessa tabella (riga reale dell'eroe da groupResults + avversari stimati deterministici) →
   qualificato ⟺ TOP 2, coerente con ciò che l'utente vede. */
/* [7.290.0 collaudo PO «le differenze reti sono sballate»] Lo erano, e in modo dimostrabile: la stima degli
   avversari decideva PRIMA l'esito della partita e POI, separatamente, i gol fatti e subiti — due sorteggi
   scollegati. Cosi' una VITTORIA poteva essere registrata con 2 gol fatti e 7 subiti, un PAREGGIO 3-8 e una
   SCONFITTA 9-1. Nello screenshot: Marsiglia 1V·1N con differenza −2 (impossibile: una vittoria piu' un
   pareggio non puo' dare un saldo negativo) e Torino 0V·1N·1S con +3 (impossibile all'opposto). E il girone
   non tornava nemmeno come sistema: la somma delle differenze reti faceva −5 invece di 0, perche' ogni
   squadra veniva inventata per conto suo, senza un avversario dall'altra parte del campo.
   Ora il girone e' un SISTEMA CHIUSO. Si simulano le PARTITE, non le classifiche: per ogni giornata il
   risultato VERO dell'eroe viene accreditato anche a chi l'ha subito (specchiato), e le altre due squadre si
   affrontano fra loro con un punteggio seedato — dal quale l'esito DERIVA, invece di precederlo. Per
   costruzione: nessuna riga incoerente, somma delle differenze reti sempre zero, vittorie totali = sconfitte
   totali, e tutti con le stesse partite giocate. */
const euroGroupTable=(euro,playerClub)=>{
  const _ec=euro?.competition||"UCL";const gr=euro?.groupResults||[];const groupOpps=euro?.groupOpponents||[];
  const _row=(o,isP)=>({fullName:(isP?(playerClub?.n||playerClub?.a):(o?.n||o?.a))||"?",n:(isP?(playerClub?.a||playerClub?.n):(o?.a||o?.n))||"?",nat:(isP?playerClub?.nat:o?.nat)||"",w:0,d:0,l:0,gf:0,ga:0,pts:0,isPlayer:!!isP});
  const me=_row(null,true),rows=groupOpps.map(o=>_row(o,false));
  const _add=(r,gf,ga)=>{if(!r)return;r.gf+=gf;r.ga+=ga;if(gf>ga){r.w++;r.pts+=3;}else if(gf===ga){r.d++;r.pts+=1;}else r.l++;};
  /* i GOL sono la sorgente, l'esito e' la conseguenza: 0 gol 30% · 1 32% · 2 21% · 3 11% · 4 4% · 5 2%,
     inclinato dal divario di prestigio */
  /* ⚠️ avalanche OBBLIGATORIA: `hashStr%100` su seed quasi identici (…|A / …|B, giornate adiacenti) e'
     CLUSTERATO — le due squadre finivano nello stesso secchio e il girone usciva con 16 pareggi su 24.
     Terza ricorrenza della stessa trappola dopo i nomi degli ultras (7.174.0) e i gol del rivale (7.285.0). */
  const _goals=(seed,edge)=>{const _v=hashStr(seed),r=((typeof _mix32==="function")?_mix32(_v):Math.abs(_v))%100,sh=clamp(Math.round(edge*3),-14,14);
    const t=[30,62,83,94,98].map(v=>clamp(v-sh,3,99));
    for(let i=0;i<t.length;i++)if(r<t[i])return i;return 5;};
  gr.forEach((res,k)=>{
    const hs=res.hs||0,as=res.as||0;
    _add(me,hs,as);
    let oi=groupOpps.findIndex(o=>o&&(o.n===res.opp||o.a===res.opp||o.id===res.opp));
    if(oi<0&&groupOpps.length)oi=k%groupOpps.length;/* salvataggi vecchi senza il nome dell'avversario */
    if(oi>=0)_add(rows[oi],as,hs);/* il risultato vero vale anche per chi l'ha subito */
    const altri=groupOpps.map((_,i)=>i).filter(i=>i!==oi);
    for(let j=0;j+1<altri.length;j+=2){
      const A=groupOpps[altri[j]],B=groupOpps[altri[j+1]];
      const sd=_ec+"|"+(A?.id||A?.n||"a")+"|"+(B?.id||B?.n||"b")+"|"+k;
      const ed=(((A?.p)||70)-((B?.p)||70))/20;
      const gA=_goals(sd+"|A",ed),gB=_goals(sd+"|B",-ed);
      _add(rows[altri[j]],gA,gB);_add(rows[altri[j+1]],gB,gA);
    }
  });
  return[me,...rows].sort((a,b)=>b.pts-a.pts||((b.gf-b.ga)-(a.gf-a.ga))||b.gf-a.gf);
};
const euroPlayerTop2=(euro,playerClub)=>{const t=euroGroupTable(euro,playerClub);const i=t.findIndex(r=>r.isPlayer);return i>=0&&i<=1;};
if(_CPM_TEST&&typeof window!=='undefined'){window.euroGroupTable=euroGroupTable;}/* [7.290.0] hook test-only per la probe group-table (spento in store build) */
/* [7.15.0 BUG PESANTE collaudo PO «ottavi di finale mai giocati!»] La transizione girone→KO viveva SOLO in
   doAdvanceWeek (check a W15+/W17+, per giunta DOPO l'early-return di fine stagione): se la 6ª gara del girone
   veniva risolta dal path LIVE (onMatchEnd), da SIMULA (simulateAndAdvance) o dall'auto-sim/infortunio, e le
   settimane restanti non passavano mai dal path principale di doAdvanceWeek, la fase restava "group" per sempre
   → «Qualificati alla fase successiva» a fine stagione ma OTTAVI MAI PROGRAMMATI (zombie). Stessa classe dei bug
   STAB 6.32→6.37 (frammentazione dei path settimanali). UNICA logica condivisa, chiamata da TUTTI i path che
   risolvono una gara di girone + heal in migration. Puro e DETERMINISTICO (avversario/sede seedati da club+stagione
   — «nulla è casuale»); ritorna null se il girone non è completo, altrimenti il patch {calendar?,euro,log}. */
const euroGroupKOPatch=(p)=>{
  try{
    if((p.proStatus||"u18")==="u18"||!p.euro||!p.euro.active||p.euro.phase!=="group")return null;
    const total=((p.euro.groupOpponents||[]).length*2)||6;
    const played=Math.max((p.euro.groupResults||[]).length,(p.calendar||[]).filter(m=>m.type==="euro_group"&&m.played).length);// [6.8.2] conteggio robusto
    if(played<total)return null;
    const sig=euroSig(p.euro.competition);
    if(!euroPlayerTop2(p.euro,p.club))return{euro:{...p.euro,phase:"eliminated",eliminated:true,qualified:false},log:[`❌ ${sig}: eliminato dalla fase a gironi (${p.euro.pts||0} pt).`,...(p.log||[])].slice(0,60)};
    const euroQ={...p.euro,phase:"r16",qualified:true,eliminated:false};
    if((p.calendar||[]).some(m=>m.type==="euro"&&!m.played&&m.euroPhase==="r16"))return{euro:euroQ};// dedup: R16 già in calendario
    const used=(p.euro.groupOpponents||[]).map(o=>o.id);
    const minP=p.euro.competition==="UCL"?82:p.euro.competition==="UEL"?65:52;
    const pool=CLUBS.filter(c=>((((p.leagueOverrides||{})[c.id])||c.lg)!==(p.club?.lg||"Lega A"))&&!c.isU18&&c.p>=minP&&!used.includes(c.id))/* [7.162.0 CAL-F9] override-aware */;
    const sd=Math.abs(hashStr((p.club?.id||"club")+"|r16|"+(p.season||1)));
    const opp=pool.length?pool[sd%pool.length]:(CLUBS.find(c=>c.lg!==(p.club?.lg||"Lega A"))||CLUBS[0]);
    const wk=Math.max(23,(p.week||1)+2);
    if(!opp||wk>37)return{euro:euroQ,log:[`🌍 ${sig}: qualificato agli Ottavi, ma la stagione è al termine — il torneo riprenderà per altri club.`,...(p.log||[])].slice(0,60)};// niente spazio: fase onesta, il rollover chiude
    return{calendar:[...(p.calendar||[]),{matchday:995,week:wk,opponentId:opp.id,opponentName:opp.n,isHome:(sd>>>3)%2===0,played:false,result:null,type:"euro",competition:p.euro.competition,euroPhase:"r16",cupRoundName:"Ottavi di Finale",opponentData:opp}],euro:euroQ,log:[`⭐ ${sig}: qualificato agli OTTAVI DI FINALE! Sfida a ${opp.n} (Settimana ${wk}).`,...(p.log||[])].slice(0,60)};
  }catch(e){return null;}
};
// [6.62.0 collaudo PO «Tab Nazionale — classifica girone»] classifica del girone NAZIONALE (Europeo/Mondiale/Coppa
//   Nazioni): riga reale dell'eroe da groupMatches + avversari stimati deterministicamente (come euroGroupTable),
//   ordinata per pts/DR/GF. `matches` accetta sia {homeScore,awayScore} (euroMondiale) sia {hs,as} (nationsCup).
/* [giro 1254 · PO-1481] «chi ha fatto 2 partite, chi 5»: anche qui ogni avversaria era INVENTATA per conto suo (vittorie e gol
   estratti riga per riga): punti e gol non tornavano fra loro. Ora il girone e' un sistema chiuso come euroGroupTable: a ogni
   giornata il tuo risultato vero vale anche per chi l'ha subito, le altre due si affrontano fra loro (gol seedati col prestigio).
   Stesse partite per tutti dopo ogni giornata, somma delle differenze reti zero. Rosso __CPM_NO_G1254. */
const natGroupTable=(natName,groupOpponents,matches,tag)=>{
  if(!_no1254()){try{
    const gms=matches||[],nomi=(groupOpponents||[]).map(o=>typeof o==='string'?o:(o?.n||o?.name||"?"));
    const _hs=m=>m.homeScore??m.hs??0,_as=m=>m.awayScore??m.as??0;
    const mk=(nm,io)=>({name:nm,w:0,d:0,l:0,gf:0,ga:0,pts:0,isPlayer:!!io});
    const me=mk(natName,true),rows=nomi.map(nm=>mk(nm,false));
    const add=(r,gf,ga)=>{if(!r)return;r.gf+=gf;r.ga+=ga;if(gf>ga){r.w++;r.pts+=3;}else if(gf===ga){r.d++;r.pts++;}else r.l++;};
    gms.forEach((m,k)=>{
      const f=_hs(m),g=_as(m);add(me,f,g);
      let oi=nomi.indexOf(m.opp||m.opponent||"");if(oi<0)oi=k<nomi.length?k:-1;
      if(oi>=0)add(rows[oi],g,f);
      const altri=nomi.map((_,i)=>i).filter(i=>i!==oi);
      for(let j=0;j+1<altri.length;j+=2){const A=nomi[altri[j]],B=nomi[altri[j+1]];
        const r=_rng440((tag||"nat")+"|1254|"+A+"|"+B+"|"+k);const sc=_gol440(r,A,B);
        add(rows[altri[j]],sc[0],sc[1]);add(rows[altri[j+1]],sc[1],sc[0]);}
    });
    return[me,...rows].sort((a,b)=>b.pts-a.pts||((b.gf-b.ga)-(a.gf-a.ga))||b.gf-a.gf||(forza440(b.name)-forza440(a.name)));
  }catch(_e){}}
  const gms=matches||[],gopps=groupOpponents||[];
  const _hs=m=>m.homeScore??m.hs??0,_as=m=>m.awayScore??m.as??0;
  const _p={w:0,d:0,l:0,gf:0,ga:0,pts:0};
  gms.forEach(m=>{if(m.won){_p.w++;_p.pts+=3;}else if(m.drew){_p.d++;_p.pts+=1;}else{_p.l++;}_p.gf+=_hs(m);_p.ga+=_as(m);});
  const played=gms.length;
  const est=(nm,slot)=>{const h=n=>Math.abs(hashStr((tag||"nat")+"|"+nm+"|"+slot+"|"+n))%10;let w=0,d=0,l=0,gf=0,ga=0;for(let i=0;i<played;i++){const r=h(i*7+3);if(r<4){w++;gf+=h(i*3+1)+1;ga+=h(i*5);}else if(r<6){d++;gf+=h(i*3)+1;ga+=h(i*5)+1;}else{l++;gf+=h(i*3);ga+=h(i*5+2)+1;}}return{name:nm,w,d,l,gf,ga,pts:w*3+d,isPlayer:false};};
  return[{name:natName,w:_p.w,d:_p.d,l:_p.l,gf:_p.gf,ga:_p.ga,pts:_p.pts,isPlayer:true},...gopps.map((o,i)=>est(typeof o==='string'?o:(o?.n||o?.name||"?"),"g"+i))].sort((a,b)=>b.pts-a.pts||((b.gf-b.ga)-(a.gf-a.ga))||b.gf-a.gf);
};
/* [giro 1254] la fase finale si passa da PRIMA o SECONDA del girone vero (la stessa classifica che vedi), non piu' con «4 punti»
   mentre la tabella diceva un'altra cosa. Rosso __CPM_NO_G1254 = la soglia dei 4 punti di prima. */
const qualGirone1254=(nat,gopps,gms,tag)=>{
  if(_no1254()){const pts=(gms||[]).reduce((a,m)=>a+(m.won?3:m.drew?1:0),0);return pts>=4;}
  const t=natGroupTable(nat,gopps,gms,tag);const i=t.findIndex(r=>r&&r.isPlayer);return i>=0&&i<=1;};
/* Sprint 62 — Notizie della Lega · [7.31.1 collaudo PO «le notizie sono inventate! devono essere reali!»]
   RISCRITTE: niente più template con club a caso («FC Genova a due punti dalla vetta» quando non era vero) —
   ogni voce è DERIVATA dalla classifica REALE (player.standings) e dalla classifica marcatori REALE
   (generateLeagueScorers): capolista/lotta al titolo, miglior attacco/difesa, crisi dell'ultima, top scorer,
   la TUA posizione. 3 voci ruotate per settimana, tutte vere per costruzione. LEAGUE_NEWS_TEMPLATES resta
   inutilizzata come riferimento storico. */
const generateLeagueNews=(player)=>{
  const league=player.club?.lg;
  if(!league||(player.proStatus||"u18")==="u18")return[];
  const wk=player.week||1;if(wk<=2)return[];
  const sd=ordinaClassifica259(player.standings||[],(a,b)=>((b.pts||0)-(a.pts||0))||(((b.gf||0)-(b.ga||0))-((a.gf||0)-(a.ga||0))));
  if(sd.length<4||!((sd[0].played||0)>0))return[];
  const myId=player.club?.id||player.club?.n;
  const nm=t=>t.n||t.name||t.id||"—";
  const items=[];
  const lead=sd[0],sec=sd[1];
  const gap=Math.max(0,(lead.pts||0)-(sec.pts||0));
  /* [giro 2489] in 3 carriere da due stagioni «Miglior attacco» uscì 108 volte, «La difesa più solida» 101, «Momento nero» 92, sempre
     con la stessa frase: ora tre forme ciascuna dal seme della settimana, e una notizia su di te (marcatori, digiuno) quando c'e' il
     fatto. Rosso window.__CPM_NO_G2489: le frasi di prima. */
  const _no2489=typeof window!=="undefined"&&!!window.__CPM_NO_G2489;const _f2489=(k,arr)=>_no2489?arr[0]:arr[Math.abs(hashStr(`${player.season||1}_${wk}_${k}_n2489`))%arr.length];
  items.push({e:"🏆",txt:gap<=2?`Lotta al titolo apertissima: ${nm(sec)} ${gap===0?"a pari punti con":`a ${gap===1?"un punto":gap+" punti"} da`} ${nm(lead)}.`:`${nm(lead)} capolista a quota ${lead.pts||0} punti: +${gap} su ${nm(sec)}.`});
  const bestAtk=[...sd].sort((a,b)=>(b.gf||0)-(a.gf||0))[0];
  if(bestAtk&&(bestAtk.gf||0)>0)items.push({e:"⚽",txt:_f2489("atk",[`Miglior attacco della lega: ${nm(bestAtk)} con ${bestAtk.gf} gol fatti.`,`Nessuno segna come ${artClub1426(nm(bestAtk),"")}: ${bestAtk.gf} gol in ${quanti1426(bestAtk.played||0,"giornata","giornate")}.`,`${cap1426(artClub1426(nm(bestAtk),""))} ha l'attacco più prolifico: ${bestAtk.gf} reti finora.`])});
  const bestDef=[...sd].sort((a,b)=>(a.ga||0)-(b.ga||0))[0];
  if(bestDef){const _ga=bestDef.ga||0,_gs=_no2489?`${_ga} gol subiti`:quanti1426(_ga,"gol subito","gol subiti");items.push({e:"🧤",txt:_f2489("def",[`La difesa più solida è ${artClub1426(nm(bestDef),"di")}: ${_gs} in ${quanti1426(bestDef.played||0,"giornata","giornate")}.`,`Muro ${artClub1426(nm(bestDef),"di")}: solo ${_gs} in ${quanti1426(bestDef.played||0,"giornata","giornate")}.`,`Contro ${artClub1426(nm(bestDef),"")} si segna poco: ${_gs}, la miglior difesa della lega.`])});}
  const last=sd[sd.length-1];
  if(last&&last.id!==myId&&(last.played||0)>3)items.push({e:"📉",txt:_f2489("ult",[`Momento nero per ${nm(last)}: ultimo posto a ${quanti1426(last.pts||0,"punto","punti")} dopo ${quanti1426(last.played||0,"giornata","giornate")}.`,`${cap1426(artClub1426(nm(last),""))} è in fondo alla classifica: ${quanti1426(last.pts||0,"punto","punti")} in ${quanti1426(last.played||0,"giornata","giornate")}.`,`Ultimo posto per ${nm(last)}, fermo a ${quanti1426(last.pts||0,"punto","punti")}.`])});
  try{const sc=(typeof generateLeagueScorers==="function")?generateLeagueScorers(player):null;const top=sc&&sc[0];
    if(top&&top.name&&(top.goals||0)>0)items.push({e:"🎯",txt:(top.isPlayer||top.name===player.name)?(con4114(sc).length?`Classifica marcatori: in vetta ci sei TU con ${top.goals} reti, insieme a ${nomi4114(con4114(sc))}!`:`Classifica marcatori: in vetta ci sei TU con ${top.goals} reti!`):`${top.name} guida la classifica marcatori con ${top.goals} reti.`});
  }catch(_e){}
  const mineIx=sd.findIndex(t=>t.id===myId||(t.n||t.name)===player.club?.n);
  if(mineIx>=0){const m=sd[mineIx];items.push({e:"📊",txt:`${nm(m)} ${mineIx===0?"in vetta alla classifica":`${alPosto1426(mineIx+1)} posto`} con ${quanti1426(m.pts||0,"punto","punti")} (${m.wins||0}V ${m.draws||0}N ${m.losses||0}P).`});}
  if(!items.length)return[];
  const s0=Math.abs(hashStr(`${player.season||1}_${wk}_ln731`));
  const out=[];for(let i=0;i<Math.min(3,items.length);i++)out.push(items[(s0+i*2)%items.length]);
  /* [giro 2489] la notizia su di te va per prima quando c'e' il fatto: posto fra i marcatori (2°-5°) o digiuno di almeno 3 gare giocate di campionato */
  if(!_no2489)try{const S=String(player.name||"").split(" ").slice(-1)[0];const sc=(typeof generateLeagueScorers==="function")?generateLeagueScorers(player):null;let me=null;
    const ix=sc?sc.findIndex(x=>x&&(x.isPlayer||x.name===player.name)):-1;
    if(ix>=1&&ix<=4&&(sc[ix].goals||0)>0){const d=(sc[0].goals||0)-(sc[ix].goals||0);me=`${S} è ${["","secondo","terzo","quarto","quinto"][ix]} fra i marcatori con ${quanti1426(sc[ix].goals,"rete","reti")}${d>0?", a "+quanti1426(d,"rete","reti")+" da "+sc[0].name:", a pari con "+sc[0].name}.`;}
    if(!me){const MH=(player.matchHistory||[]).filter(m=>m&&!m.cup&&!m.euro&&!m.national&&!m.injured&&(typeof giocata2488!=="function"||giocata2488(m)));let z=0;for(let i=MH.length-1;i>=0&&!((MH[i].goals)|0);i--)z++;
      if(z>=3&&z<MH.length)me=_f2489("dig",[`${S} non segna in campionato da ${z} partite.`,`Digiuno per ${S}: ${z} partite di campionato senza gol.`,`${z} gare a secco in campionato per ${S}: la piazza aspetta il suo gol.`]);}
    if(me&&S){out.unshift({e:"🗞️",txt:me,k:"eroe2489"});out.length=Math.min(out.length,3);}}catch(_e){}
  /* [PO-394] con la lotta salvezza aperta la prima notizia e' della piazza: tifosi in ansia o in contestazione, con i punti veri */
  try{const L=typeof lottaSalvezza394==="function"?lottaSalvezza394(player,wk):null;
    if(L&&L.attiva){const club=player.club?.n||"la squadra",d=L.distanza,pt=x=>x===1?"un punto":x+" punti";
      const TIF={contestazione:[`Contestazione sotto la sede: i tifosi ${artClub1426(club,"di")} chiedono «tirate fuori gli attributi», la salvezza è a ${pt(d)}.`,`Striscione al campo d'allenamento: «Questa maglia non si retrocede». ${cap1426(artClub1426(club,""))} è a ${pt(d)} dalla salvezza.`],
        preoccupati:[`Piazza in ansia: ${artClub1426(club,"")} è in zona retrocessione${d>0?", a "+pt(d)+" dalla salvezza":" a pari punti con chi si salva"}. Allenamento a porte aperte per il sostegno dei tifosi.`,`I tifosi ${artClub1426(club,"di")} scrivono alla squadra: «Ci crediamo fino all'ultima giornata». Si è ${alPosto1426(L.pos)} posto, in zona retrocessione.`],
        "fiato sospeso":[`Fiato sospeso in città: ${artClub1426(club,"")} è appena sopra la zona retrocessione${d>0?", con "+pt(d)+" di margine":", a pari punti"}.`,`Radio locali in fermento: «Ogni partita ora è una finale». ${cap1426(artClub1426(club,""))} ${d>0?"ha "+pt(d)+" sulla terzultima":"è a pari punti con la terzultima"}.`]}[L.umore]||[];
      if(TIF.length){out.unshift({e:L.umore==="contestazione"?"📢":"🆘",txt:TIF[s0%TIF.length],k:"tifosi394"});out.length=Math.min(out.length,3);}}}catch(_e){}
  return out.filter((x,i)=>out.findIndex(y=>y.txt===x.txt)===i);
};
/* Sprint 128 — Risultati Internazionali (altri campionati, seeded) */
const generateWorldResults=(player)=>{
  const playerLg=player.club?.lg||"Lega A";
  const TOP_LGS=["Premier Division","Liga Ibérica","Deutsche Liga","Ligue Nationale","Lega A","Liga Oranje"].filter(lg=>lg!==playerLg).slice(0,3);
  const wk=player.week||1;const ss=player.season||1;
  const out=[];
  TOP_LGS.forEach(lg=>{
    const lc=CLUBS.filter(c=>c.lg===lg&&!c.isU18);
    if(lc.length<2)return;
    const _usati=new Set();/* [7.999.49 parte A] un club gioca UNA partita per giornata: la seconda gara salta i club della prima */
    for(let mi=0;mi<2;mi++){
      let s=Math.abs(hashStr(`wr128_${ss}_${wk}_${lg}_${mi}`));
      let hi=s%lc.length;s=(s*1664525+1013904223)&0x7fffffff;
      let ai=(hi+1+s%Math.max(1,lc.length-1))%lc.length;
      if(lc.length-_usati.size<2)break;
      for(let g=0;g<lc.length&&_usati.has(hi);g++)hi=(hi+1)%lc.length;
      for(let g=0;g<lc.length&&(_usati.has(ai)||ai===hi);g++)ai=(ai+1)%lc.length;
      _usati.add(hi);_usati.add(ai);
      const h=lc[hi];const a=lc[ai];
      s=(s*1664525+1013904223)&0x7fffffff;
      const pd=(h.p||60)/(((h.p||60)+(a.p||60))||120);
      const hg=Math.min(6,Math.round(pd*2.8+(s%4)*0.35));
      s=(s*1664525+1013904223)&0x7fffffff;
      const ag=Math.min(6,Math.round((1-pd)*2.8+(s%4)*0.35));
      out.push({lg,h:h.a||h.n,a:a.a||a.n,hg,ag});
    }
  });
  return out;
};
/* Sprint 129 (Vita dinamica 9.9) — Voci di Mercato settimanali, seeded (stabili per settimana, niente flicker su re-render) */
const MARKET_NEWS_TPL=[
  "💰 {A} prepara un'offerta importante per un big del {B}.",
  "🔄 Si scalda l'asse di mercato {A}–{B}: contatti in corso.",
  "✍️ {A} lavora al rinnovo del proprio capitano.",
  "🎯 {A} cerca un rinforzo per puntare in alto in {LG}.",
  "🔥 Colpo a sorpresa? {A} sogna il fuoriclasse del {B}.",
  "🔭 Gli osservatori del {A} seguono un giovane talento emergente.",
  "📈 {A} valuta una cessione pesante per finanziare il mercato.",
  "🤝 Summit di mercato tra {A} e l'entourage di un obiettivo dichiarato.",
  "⏳ {A} ha fretta di chiudere prima della sfida col {B}.",
];
const generateMarketNews=(player)=>{
  /* [7.31.1 collaudo PO «le notizie sono inventate! devono essere reali!»] via i template che INVENTAVANO
     trattative tra club a caso e l'interesse su di te senza nulla dietro. Ora: la voce PERSONALE esce SOLO
     con un segnale VERO (transferSaga della stagione — col club REALE della saga — o transferListed); le
     voci di lega sono LETTURE di mercato derivate dalla classifica reale (l'ultima cerca rinforzi, la
     capolista blinda, il miglior attacco fa gola) — opinioni fondate sui fatti, mai fatti inventati. */
  const ss=player.season||1,wk=player.week||1;
  const out=[];
  const sg=player.transferSaga;
  if(sg&&sg.season===ss&&sg.club)out.push({txt:`🔭 ${sg.club} ha chiesto informazioni su di te: contatti confermati dal tuo agente.`,col:"#f59e0b",personal:true});
  else if(player.transferListed)out.push({txt:`📋 Sei ufficialmente sulla lista di mercato: il tuo agente sta raccogliendo le proposte.`,col:"#f59e0b",personal:true});
  const sd=ordinaClassifica259(player.standings||[],(a,b)=>((b.pts||0)-(a.pts||0))||(((b.gf||0)-(b.ga||0))-((a.gf||0)-(a.ga||0))));
  if(sd.length>=6&&(sd[0].played||0)>0){
    const nm=t=>t.n||t.name||"—";
    const inWin=(wk>=1&&wk<=5)||(wk>=19&&wk<=23);
    const lead=sd[0],last=sd[sd.length-1],pen=sd[sd.length-2];
    const atk=[...sd].sort((a,b)=>(b.gf||0)-(a.gf||0))[0];
    const pool=[
      {txt:`💼 ${nm(last)}, ultimo a ${quanti1426(last.pts||0,"punto","punti")}: la piazza chiede rinforzi ${inWin?"in questa finestra":"per gennaio"}.`,col:"#64748b"},
      {txt:`🛡️ ${nm(lead)} capolista lavora per blindare i suoi titolari: nessuna cessione all'orizzonte.`,col:"#3b82f6"},
      {txt:`🔥 I bomber ${artClub1426(nm(atk),"di")} — miglior attacco con ${atk.gf||0} gol — fanno gola alle big.`,col:"#ef4444"},
      {txt:`📉 ${nm(pen)} in zona rossa (${quanti1426(pen.pts||0,"punto","punti")}): il DS valuta correttivi sul mercato.`,col:"#b45309"},
    ];
    const s0=Math.abs(hashStr(`mn731_${ss}_${wk}`));
    for(let i=0;i<3;i++)out.push(pool[(s0+i)%pool.length]);
  }
  return out.filter((x,i)=>out.findIndex(y=>y.txt===x.txt)===i).slice(0,4);
};
/* Sprint 66 — Striscia Vittorie helper */
const getWinStreak=(history)=>{
  const recent=[...(history||[])].filter(m=>!m.simulated).reverse();
  if(!recent.length)return{count:0,type:null};
  const t0=recent[0].won?'win':recent[0].drew?'draw':'loss';
  let count=0;
  for(const m of recent){const t=m.won?'win':m.drew?'draw':'loss';if(t!==t0)break;count++;}
  return{count,type:t0};
};
/* Sprint 60 — Verifica Trimestrale del Mister */
const MONTHLY_COACH_REVIEWS=[
  {perf:"excellent",lines:[/* [7.107.0 collaudo PO «dialoghi mister ripetitivi, sempre le stesse risposte»] battute ampliate + choicePool ruotato (3 su ~10) */
    "Sei in un momento di forma straordinaria. Continua così e questa stagione sarà memorabile.",
    "I numeri parlano chiaro: sei tra i migliori in questo momento. Il club è orgoglioso di te.",
    "Non potrei chiedere di meglio. Stai dimostrando ogni settimana chi sei davvero.",
    "Le altre squadre hanno iniziato a studiarti apposta. Nel calcio non esiste complimento più grande.",
    "Ti guardo in allenamento e vedo un altro passo. Chi lavora così trascina tutto lo spogliatoio.",
    "Il presidente mi ha chiesto di te. Gli ho detto una cosa sola: è il nostro faro.",
    "C'è poco da correggere e molto da custodire: gestisci le energie, al resto pensiamo noi.",
    "Quando il pallone scotta lo vuoi tu. È questa la differenza tra un buon giocatore e un leader.",
    "Gli osservatori delle grandi in tribuna ci sono per te. Ma la tua testa deve restare qui, su questa maglia.",
    "Ti dico una cosa da allenatore navigato: questi momenti durano se non smetti di lavorare. Mai.",
    "I compagni ti guardano diverso, ora. Il peso della squadra inizia a passare dai tuoi piedi.",
    "Non ricordo un giocatore così determinante da quando alleno. Godiamocelo, ma con la fame di sempre.",
    "La stampa ti incorona ogni domenica. Io ti chiedo solo di non leggere i giornali e di ascoltare me.",
    "Sei l'esempio che porto ai giovani del vivaio. Sappi che questo, per un tecnico, vale più di dieci gol.",
  ],choicePool:[
    {txt:"💪 Grazie, mister. Non mi fermo qui.",ef:{coachTrust:8,morale:9,form:4}},
    {txt:"😊 È il lavoro di squadra che fa la differenza.",ef:{coachTrust:6,morale:6,popularity:4}},
    {txt:"🔥 Voglio fare ancora meglio da qui alla fine.",ef:{coachTrust:4,morale:7,form:6}},/* [7.273.0 collaudo PO «la frase del girone di ritorno non ha senso se siamo già alla 28ª partita»] la verifica del mister esce a ogni trimestre: una risposta che nomina una FASE precisa della stagione è sbagliata in tre casi su quattro → formula valida sempre */
    {txt:"🎯 Merito anche del suo lavoro. Mi ha reso un giocatore migliore.",ef:{coachTrust:10,morale:5},nonNuovo421:true},/* [giro 421 PO-684] un mister appena arrivato non puo' averti «reso migliore» */
    {txt:"🎯 Sto cercando di entrare subito nelle sue idee, mister.",ef:{coachTrust:9,morale:4},soloNuovo421:true},/* [giro 421] la sua gemella per chi il mister lo conosce da poco */
    {txt:"😌 Resto coi piedi per terra: conta solo la prossima partita.",ef:{coachTrust:7,morale:4,form:3}},/* [7.273.0] stessa classe: «la stagione è ancora lunga» è falso alla 34ª */
    {txt:"🏆 Se continuo così, punto a qualcosa di grande quest'anno.",ef:{coachTrust:3,morale:8,popularity:5,form:4}},
    {txt:"🙏 I complimenti mi caricano, ma non voglio montarmi la testa.",ef:{coachTrust:8,morale:6}},
    {txt:"⚡ Sto benissimo fisicamente, posso reggere ritmi ancora più alti.",ef:{coachTrust:5,form:7,fatigue:4}},
    {txt:"🤝 Dedico tutto ai tifosi: senza di loro non spingerei così.",ef:{coachTrust:4,morale:5,popularity:7}},
    {txt:"🧊 Le voci di mercato non mi toccano. Penso solo alla prossima gara.",ef:{coachTrust:9,morale:3},cond:p=>{/* [7.470.0 collaudo PO «dopo un recente trasferimento e' fuori luogo»] NON SI RISPONDE ALLE VOCI DI MERCATO DUE SETTIMANE DOPO AVER FIRMATO. La risposta era sempre nel mazzo, quindi capitava anche a chi si era appena trasferito — e li' non ci sono voci a cui non farsi toccare: c'e' un giocatore che deve ancora ambientarsi. Serve almeno una stagione piena con questo club, la stessa misura d'anzianita' usata per l'impulso di leadership. */try{const _cid=p.club&&p.club.id;return (p.history||[]).filter(h=>h&&h.clubId===_cid).length>=1;}catch(_e){return true;}}},
  ]},
  {perf:"medium",lines:[
    "Non è il tuo momento migliore, ma vedo impegno. Dobbiamo lavorare insieme per sbloccarti.",
    "I numeri sono nella media. So che puoi fare di più — cosa ti frena in questo periodo?",
    "Sei solido, affidabile. Ma non possiamo accontentarci. Il prossimo mese voglio di più.",
    "Il potenziale lo vedo ogni giorno. Ma le partite si vincono con la continuità, non a sprazzi.",
    "Nessun dramma, ma nemmeno alibi: da te mi aspetto un gradino in più a ogni verifica.",
    "A tratti illumini, a tratti sparisci. Trova il modo di restare dentro la partita per 90 minuti.",
    "Ho difeso le tue scelte davanti alla squadra. Ora tocca a te ripagare la fiducia.",
    "La condizione va e viene, la testa no: voglio vederti comandare anche nelle giornate storte.",
    "Ti manca l'ultimo passo, quello che separa il buon giocatore dal titolare inamovibile. Cerchiamolo insieme.",
    "Non voglio l'assistman timido. Voglio quello che si prende la responsabilità di sbagliare per vincere.",
    "In allenamento sei tra i primi. In partita ti nascondi. Perché? Questa è la domanda della settimana.",
    "Ti sto valutando, come valuto tutti. Dammi tre buone gare di fila e cambia tutto, per te.",
    "La media è un posto comodo, ma pericoloso. Da lì si scivola in panchina senza accorgersene.",
    "Ho parlato col preparatore: le gambe ci sono. Manca la scintilla. Quella la metti solo tu.",
  ],choicePool:[
    {txt:"💪 Ha ragione. Alzo il ritmo da domani.",ef:{coachTrust:7,form:5,morale:4}},
    {txt:"😐 Sto trovando il ritmo giusto. Ci vuole pazienza.",ef:{coachTrust:3,morale:3}},
    {txt:"🧠 Ho idee per migliorare. Mi dia fiducia.",ef:{coachTrust:5,form:3,morale:5}},
    {txt:"🔧 Lavorerò sui dettagli che mi chiede. Voglio quel gradino in più.",ef:{coachTrust:8,form:4}},
    {txt:"🗣️ Se mi dà più responsabilità, le dimostro chi sono.",ef:{coachTrust:-2,morale:7,form:4}},
    {txt:"😤 So di poter fare di più. Non la deluderò.",ef:{coachTrust:6,morale:5}},
    {txt:"🤝 Mi metta dove serve alla squadra: io rispondo presente.",ef:{coachTrust:9,morale:2}},
    {txt:"⏳ Mi dia qualche partita e la musica cambia, glielo garantisco.",ef:{coachTrust:4,morale:6,form:3}},
    {txt:"🏋️ Resto dopo gli allenamenti a lavorare sui miei limiti.",ef:{coachTrust:7,form:6,fatigue:6}},
    {txt:"🎧 Ascolto tutto quello che mi dice. Voglio crescere qui.",ef:{coachTrust:8,morale:4}},
  ]},
  {perf:"bad",lines:[
    "Devo essere diretto: questo non è il tuo livello. Dobbiamo parlare seriamente.",
    "Non posso ignorare le ultime settimane. Sei lontano da ciò che mi aspetto. Cosa succede?",
    "Sono preoccupato. Se non cambia qualcosa, dovrò prendere decisioni difficili.",
    "Ti ho tolto dai titolari in qualche gara e non mi è piaciuto farlo. Dammi un motivo per rimetterti.",
    "Lo spogliatoio ha bisogno di te, ma io devo scegliere chi mi dà garanzie. Oggi non me ne dai.",
    "Non guardo il nome sulla maglia, guardo il campo. E il campo ultimamente dice poco.",
    "C'è qualcosa fuori dal campo che ti pesa? Se sì, parliamone. Se no, alza il livello.",
    "Le attenuanti sono finite. Da qui alla prossima verifica voglio fatti, non promesse.",
    "Il presidente mi chiede conto delle prestazioni. Non voglio fare il tuo nome in senso negativo.",
    "Ti ho voluto io in questa rosa. Non farmi passare per quello che ha sbagliato valutazione.",
    "In questo momento un ragazzo della Primavera mi darebbe le stesse garanzie. È dura da sentire, lo so.",
    "Il talento non basta più. Serve fame, corsa, sacrificio. Le tre cose che ultimamente non vedo.",
    "Non ti mollo, ma non posso nemmeno aspettarti in eterno. Il tempo nel calcio è tiranno.",
    "Guardami: io in te credo ancora. Ma devi darmi qualcosa a cui aggrapparmi, e presto.",
  ],choicePool:[
    {txt:"🙏 Ha ragione. Mi allenerò il doppio.",ef:{coachTrust:9,form:5,fatigue:8,morale:-4}},
    {txt:"😤 Sono in un momento difficile ma tornerò.",ef:{coachTrust:2,morale:5}},
    {txt:"🗣️ Ho bisogno di più spazio per esprimermi.",ef:{coachTrust:-4,morale:8,fatigue:-6}},
    {txt:"😔 Mi assumo le mie responsabilità. Cambio marcia.",ef:{coachTrust:8,morale:-2,form:4}},
    {txt:"💬 C'è qualcosa che mi pesa fuori dal campo. Ne parliamo?",ef:{coachTrust:5,morale:6}},
    {txt:"🔥 Mi dia una chance da titolare e le ricambio la fiducia.",ef:{coachTrust:-2,morale:7,form:3},cond:p=>(typeof _g372==="function"&&!_g372())||["titolare","leader"].indexOf(p.squadRole||"")<0/* [giro 372] chi e' titolare non chiede la chance da titolare */},
    {txt:"🧊 Resto tranquillo: le difficoltà fanno parte del percorso.",ef:{coachTrust:-3,morale:4}},
    {txt:"🏋️ Lavoro extra in palestra e sul campo. Nessun alibi.",ef:{coachTrust:7,form:6,fatigue:10,morale:-3}},
    {txt:"🤝 Non voglio deluderla. Mi dica esattamente cosa cambiare.",ef:{coachTrust:10,morale:-2,form:3}},
    {txt:"😑 Il campo dirà chi ha ragione. Parlo con i fatti.",ef:{coachTrust:-2,morale:6,form:4}},
  ]},
];
// [7.93.0 collaudo PO «biografia non allineata con le vere statistiche + nuove considerazioni (bandiera e capitano
//   della squadra X, 8 stagioni unica squadra della carriera, ecc.)»] biografia DERIVATA dai FATTI REALI: numeri
//   esatti (gol/assist/presenze/stagioni) — via il «Cento gol» generico — + considerazioni identitarie dedotte:
//   BANDIERA (≥5 stagioni nello stesso club + contributo), CAPITANO (isCaptain), FEDELTÀ a un solo club, trofei,
//   presenze in Nazionale, valutazione tecnica. Puro/derivato, zero inventato.
/* [7.472.0 collaudo PO «le conversazioni sono molto ripetitive con il mister»] LA SCELTA DELLA VERIFICA
   TRIMESTRALE, ESTRATTA. Stava in linea dentro l'handler della settimana, quindi non era misurabile: si
   poteva solo GUARDARE il gioco e dire «sembra ripetitivo». Qui e' una funzione pura di (giocatore,
   fascia, settimana) → {battuta, tre risposte}, usata dall'handler VERO e chiamabile da una sonda che
   simula N verifiche di fila intrecciando la memoria. Il difetto, MISURATO cosi', non era il pool (14
   battute per fascia) ma DUE cose:
   (a) LA MEMORIA ERA PIU' CORTA DEL POOL. `recentCoachLines` teneva 10 battute su 14: alla quarta
       stagione il filtro «mai vista di recente» aveva 4 candidate e la finestra scorrevole rimetteva in
       gioco le piu' vecchie — con QUATTRO verifiche a stagione (W8/16/24/32) e' una battuta ripetuta
       ogni tre. Ora la memoria copre l'INTERO pool: prima di rivedere una battuta si esauriscono le
       altre tredici, cioe' tre stagioni e mezzo.
   (b) LA FASCIA ERA UNA SOLA PER TUTTA LA CARRIERA. `perf` nasce dalla FORMA: un titolare in salute sta
       sopra 72 per anni e vede SOLO la fascia «excellent» — due terzi delle battute scritte non gli
       arrivano mai. Non si tocca la fascia (e' il senso del dialogo: il mister commenta come stai
       andando), ma la battuta ora si sceglie dentro la fascia con la stessa regola delle risposte —
       ordine seedato dalla stagione+settimana invece che `pick` casuale — cosi' la sequenza e'
       riproducibile e la rotazione e' completa invece che casuale-con-ripescaggi. */
/* [giro 2244 · PO-2471, Antonio 25/12 «Prendi spunto dal test critico e correggiamo / evolviamo il gioco»] LA PRIMAVERA HA LA SUA SETTIMANA.
   Il mister parlava ogni settimana solo da professionista: in Primavera, la fase con cui il gioco comincia, la riga mancava 38 settimane
   su 38. Stesse cinque fasce e stessa rotazione (nessuna frase torna prima delle altre della sua fascia), con le parole di chi allena un
   ragazzo: la scuola, le basi, la prima squadra vista da sotto. Solo testo, nessun effetto. Rosso __CPM_NO_G2244. */
function _g2244(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G2244);}catch(_e){return true;}}
const MISTER_PRIMAVERA_2244={
  kaput:["Hai le gambe vuote. Questa settimana ti fermi, e non è un premio né una punizione.","Alla tua età ci si crede di gomma. Non lo sei: riposo, e ne riparliamo lunedì.","Ho parlato col preparatore: niente campo per te. Dormi, mangia bene, torna fresco.","Oggi guardi gli altri da bordo campo. Anche da lì si impara, se stai attento.","Il fisico di un ragazzo va aspettato. Io lo aspetto, tu non tirare la corda.","Niente partitelle, nemmeno al parco con gli amici. Mi hai capito benissimo.","Preferisco perderti una settimana che tre mesi. Scarico completo."],
  stanco:["Ti vedo in ritardo di mezzo passo: è stanchezza, non voglia. Carico leggero.","Metà seduta con il gruppo, poi vai in piscina. Mi servi vivo sabato.","Tra scuola e campo le giornate sono lunghe. Questa settimana ti alleggerisco.","Riscaldamento, un po' di palla e via sotto la doccia. Le energie si contano.","Meno corsa e più testa: riguardati i movimenti e lascia respirare le gambe.","Non fare il giro in più per farti vedere. Ti vedo lo stesso.","Settimana calma. Chi impara a gestirsi adesso dura quindici anni."],
  volo:["Stai facendo le cose per bene. Adesso falle anche quando nessuno guarda.","Di sopra mi hanno chiesto il tuo nome. Io ho risposto: «Lasciatemelo ancora un po'».","Bravo. Ma sabato ti conoscono già: dovrai trovare qualcosa di nuovo.","In questo momento ti riesce tutto. È la settimana giusta per provare il piede debole.","Ti do qualche pallone in più da giocare. Usali per far segnare anche gli altri.","Hai il passo giusto. Non correre a guardare la prima squadra: guarda la prossima palla.","Continua così e il problema sarà mio: trovarti avversari alla tua altezza."],
  crisi:["Le ultime non sono andate. Succede a tutti quelli che poi ce la fanno.","Ripartiamo dal controllo e dal passaggio. Le cose semplici non tradiscono mai.","Hai la testa piena. Questa settimana ti chiedo una cosa sola: divertiti con la palla.","Dopo l'allenamento ti fermi con me dieci minuti. Guardiamo due azioni, senza processi.","Non ti giudico per tre partite. Ti giudico per come ti alleni dopo tre partite così.","Stai cercando la giocata difficile per farti perdonare. Fai quella giusta e basta.","Un ragazzo che sbaglia va bene. Uno che si nasconde no: voglio vederti chiedere palla."],
  norma:["Settimana piena: tecnica martedì, partitella giovedì. Arriva dieci minuti prima.","I compiti prima, il campo dopo. Su questo con me non si tratta.","Lavoriamo su come ti smarchi: la palla arriva a chi si fa trovare.","Questa settimana ti voglio sentire in campo. Parlare è già giocare.","Cura i primi due tocchi. A questa età fanno tutta la differenza.","Chi sta attento alla lavagna corre la metà. Io la spiego una volta sola.","Niente di speciale in programma: allenarsi bene è già la cosa speciale.","Oggi si gioca a due tocchi. Chi pensa prima di ricevere si diverte, gli altri rincorrono.","I palloni li riporta dentro chi arriva ultimo. Vale anche per chi segna.","Ho messo un'ora di palle inattive. Noiosa, sì. Poi sabato mi ringraziate.","Prova una cosa nuova in allenamento, ogni giorno. In partita porti solo quelle che riescono.","Guarda come si muove chi gioca nel tuo ruolo, qui e di sopra. Poi fallo a modo tuo.","I genitori fuori dal cancello, le scuse fuori dallo spogliatoio. Dentro si lavora.","Chi gioca bene si nota. Chi corre per un compagno si ricorda."]};
const MISTER_PRO_472={kaput:["Sei a pezzi. Riposo assoluto: in queste condizioni non ci si allena.","Ho visto i dati del GPS: sei in riserva. Questa settimana scarico totale.","Niente eroismi: le gambe vanno ricaricate. Ci penso io col preparatore.","Fermati. Un giocatore spremuto così si fa male: recupero e basta.","Ti guardo camminare e mi basta: questa settimana non tocchi il campo.","Il fisioterapista ti prende in cura. Voglio indietro il giocatore fresco, non l'eroe stanco.","Zero partitelle. Massaggi, sonno e alimentazione: il resto lo rimandiamo."],
  stanco:["Stai spingendo troppo. Lavoro leggero e poi recupero.","Gestiamo il carico: metà campo e piscina, la brillantezza va protetta.","Regime ridotto in settimana: mi servi fresco alla prossima.","Un po' di stanchezza si vede. Alleggeriamo, senza esagerare.","Meglio prevenire: settimana calibrata, niente strappi inutili.","Ti tengo a scartamento ridotto. Alla domenica devi arrivare pimpante.","Occhio ai carichi: la condizione è un tesoro, non la buttiamo via ora."],
  volo:["Stai volando — intensifico il lavoro tecnico per sfruttare il momento.","Il momento è d'oro: aggiungo rifinitura e palle inattive, cavalchiamolo.","Chi è in fiducia deve toccare più palloni: settimana ad alta intensità tecnica.","Sei in fiducia e si vede: lavoriamo sulle giocate che ti stanno riuscendo.","Non cambio nulla di quello che funziona, ci metto solo un po' di brillantezza in più.","Quando uno è così, va assecondato: più libertà negli esercizi offensivi.","Continua a fare quello che fai. Io aggiungo solo qualche schema per te."],
  crisi:["Dobbiamo migliorare. Doppio lavoro tecnico e fisico.","Ripartiamo dalle basi: possesso, movimenti, letture. Testa bassa.","Settimana di lavoro sporco: video, campo e ancora video. Ti rimetto in carreggiata.","Analisi degli errori e poi campo: voglio vederti reagire con i fatti.","Ti serve fiducia: lavoriamo su cose semplici che ti riescano bene.","Rivediamo insieme le ultime gare. Poi si suda per correggere.","Niente panico: torniamo all'essenziale e da lì risaliamo, passo dopo passo."],
  norma:["Questa settimana puntiamo su tecnica e fisico. Segui il piano.","Programma standard ma fatto bene: cura i dettagli, fanno la differenza.","Lavoro equilibrato: tattica, ritmo e un occhio al recupero.","Routine collaudata: qualità negli esercizi, testa sul pezzo.","Settimana normale, ma la normalità fatta bene è già tanto.","Manteniamo la barra dritta: allenamento pulito e concentrazione.","Nulla di speciale in programma, se non farlo tutto al 100%."]};/* [giro 2263] le righe di sempre, in un posto solo: le usano pickCoachWeekMsg (rosso) e misterRiga2263 */
/* [giro 2263 · PO-2490, Antonio 25/12 «Prendi spunto dal test critico…» e «spingi, spingi»] IL MISTER PARLA DELLA TUA SETTIMANA.
   Misurato su 3 carriere × 3 stagioni da professionista (misura-2263): 26-33 righe del mister a stagione, 7 diverse, la piu' ripetuta 5-6 volte;
   e tutte generiche, senza la partita che arriva ne' quella appena giocata. Ora: (1) le righe nascono da fatti veri (avversario, campo, coppa,
   ultimo risultato, gol, classifica, momento dell'anno) e ogni fatto ha il suo mazzo; (2) memoria `misterVisti2263` (additiva, impronte delle ultime
   60): una riga torna solo quando le altre adatte sono finite. {A} = avversario della settimana. Solo testo, nessun effetto. Rosso __CPM_NO_G2263. */
function _g2263(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G2263);}catch(_e){return true;}}
const MISTER_FATTI_2263={
  derby:["È la settimana del derby. In allenamento voglio intensità, fuori voglio silenzio.","Contro {A} non serve che ti carichi io. Mi serve che resti lucido.","In città parlano solo del derby. Noi parliamo di marcature e palle inattive.","{A}: questa la ricordano per anni. Prepariamola come tutte le altre, solo meglio."],
  coppa:["C'è la coppa: gara secca, non si rimedia la settimana dopo. Attenzione ai dettagli.","{A} in coppa: proviamo i rigori a fine seduta. Non si sa mai.","In coppa chi sottovaluta va a casa. {A} non aspetta altro.","Gestisco le forze in vista della coppa, ma {A} la prendiamo sul serio.","La coppa è la strada più corta per alzare qualcosa. Teniamola aperta."],
  europa:["Notte europea contro {A}. Ritmi diversi: la palla va mossa a un tocco in meno.","In Europa ogni errore costa il doppio. Oggi solo uscita dal basso.","{A} gioca un calcio che qui non vedi spesso. Studia i filmati che ti ho mandato.","Per queste serate si lavora un anno intero. Dormi bene e arriva sereno.","Contro {A} serve personalità. Quella non la alleno io, la porti tu."],
  grande:["{A} è più forte sulla carta. Settimana di lavoro senza palla, poi ripartiamo.","Contro {A} avremo poche occasioni. Alleniamoci a non sprecarle.","Con {A} si soffre, è normale. Voglio vedere come soffriamo insieme.","Una partita come quella con {A} ti dice a che punto sei. Vai a scoprirlo.","{A} ti lascerà mezzo metro una volta sola. Fatti trovare pronto.","Nessuno ci dà favoriti con {A}. A me sta benissimo così."],
  piccola:["{A} si chiuderà dietro. Questa settimana lavoriamo sugli spazi stretti.","Tutti danno per scontata la gara con {A}. Io no, e nemmeno tu.","Contro {A} servirà pazienza: far girare la palla finché non si apre un varco.","Le partite come {A} sono quelle in cui si perdono i campionati. Testa accesa.","Con {A} avremo noi il pallone. Conta quello che ci fai negli ultimi venti metri.","{A} corre per novanta minuti. Se pareggiamo la corsa, il resto viene da sé."],
  fuori:["Si va in casa di {A}. I primi quindici minuti si gioca semplice.","Trasferta da {A}: poca gente dalla nostra parte, quindi ci facciamo sentire noi.","Da {A} il campo sembra più piccolo. Oggi alleniamo i passaggi di prima.","In trasferta conta come rientri quando perdi palla. Lavoriamo su quello.","A casa di {A} ti fischieranno. Vuol dire che ti conoscono.","Viaggio, albergo, riunione, partita. Fuori casa la routine è metà del lavoro."],
  casa:["Giochiamo davanti ai nostri. Con {A} voglio pressione alta dal primo minuto.","In casa il pubblico ti spinge, ma le giocate le scegli tu. Con {A} niente fretta.","{A} viene qui per un punto. Prepariamo il modo di non darglielo.","Il nostro campo è un vantaggio solo se lo usiamo in larghezza. Oggi lavoro sulle fasce.","Contro {A} partiamo forte: esercizi brevi e intensi, come i primi venti minuti.","Davanti alla nostra gente si corre anche quando le gambe dicono no. Alleniamo quello."],
  sosta:["Niente partita questa settimana: si lavora sul fondo, che poi in campo si vede.","Settimana senza gara. Ne approfitto per rivedere i tuoi movimenti con calma.","Pausa dal campionato, non dagli allenamenti. Doppia seduta a metà settimana.","Senza partita la testa si distrae. Tienila qui.","Una settimana libera è un regalo: chi la usa bene riparte davanti.","Questa settimana si gioca solo tra noi. Partitella vera, chi perde raccoglie i palloni."],
  vinta:["Bella vittoria. Oggi rivediamo le tre cose che non mi sono piaciute.","Dopo una vittoria si allenano tutti volentieri. Voglio la stessa faccia fra un mese.","Abbiamo vinto, adesso confermiamoci. È la parte più difficile.","L'ultima è andata bene. Da oggi vale zero, si riparte.","Vincere aiuta a lavorare meglio. Alziamo un po' l'asticella."],
  persa:["L'ultima fa ancora male. Usala: oggi si va forte sui contrasti.","Ho rivisto la sconfitta due volte. Non manca molto, manca attenzione.","Dopo una sconfitta non cerco colpevoli, cerco chi vuole il pallone.","Abbiamo perso, succede. Quello che facciamo oggi invece lo decidiamo noi.","Niente musi lunghi. La risposta si dà alla prossima, e si prepara adesso."],
  pari:["Un punto non mi basta e spero nemmeno a te. Lavoriamo sull'ultimo passaggio.","Col pareggio si resta a metà. Questa settimana voglio cattiveria sotto porta.","Potevamo vincerla. Oggi alleniamo i finali di partita.","Il pareggio lo accetto, l'abitudine al pareggio no."],
  gol:["Hai segnato l'ultima volta. Adesso ti marcheranno più stretto: lavoriamo sullo smarcamento.","Bel gol. Mettilo via e cercane un altro, magari diverso.","Chi segna si sente leggero. Approfittane per provare qualcosa di nuovo.","Il gol dell'ultima gara nasce da un movimento giusto. Lo rifacciamo dieci volte."],
  asciutto:["Il gol manca da qualche partita. Non inseguirlo: fatti trovare dove arriva la palla.","Un attaccante vive di gol, lo so. Oggi mezz'ora di tiri e poi basta pensarci.","Non segni da un po', ma ti muovi bene. Continua, che la porta si riapre.","Lascia stare le statistiche. Entra in area una volta di più, solo quello."],
  panchina:["Oggi giochi con la squadra che di solito parte fuori. Dammi un motivo per cambiare idea.","Il posto non te lo regalo, ma ti guardo. Ogni seduta è una gara.","Quando entri hai venti minuti per lasciare il segno. Alleniamo quei venti minuti.","So che vorresti giocare di più. Fammi vedere che cambi la partita anche dalla panchina."],
  vetta:["Siamo lassù e tutti giocano contro di noi la partita della vita. Teniamo i piedi per terra.","La classifica è bella da guardare. Io guardo l'allenamento di oggi.","Stare davanti stanca la testa prima delle gambe. Una cosa alla volta.","Chi è in alto non può permettersi settimane distratte. Nemmeno questa."],
  bassa:["La classifica la conosci. Da qui si esce lavorando, non parlando.","Ci servono punti, non belle giocate. Oggi seconde palle e marcature.","In questa posizione pesa ogni contrasto. Vinciamoli già in allenamento.","Siamo in basso, ma nessuno qui si è arreso. Voglio vederlo in campo."],
  avvio:["Siamo all'inizio: adesso si costruisce la condizione che serve in primavera.","Le prime giornate dicono poco. Come ti alleni adesso dice molto.","Stagione appena partita: fissiamo due o tre idee e ripetiamole fino alla noia."],
  finale:["Ultime giornate: chi ha ancora energie fa la differenza.","Mancano poche partite. Niente esperimenti, facciamo bene quello che sappiamo.","Il finale di stagione resta negli occhi della gente. Chiudiamolo forte."]};
const MISTER_BASE_2263={
  kaput:["Le analisi parlano chiaro: serve riposo. Ci rivediamo in campo quando torni verde.","Oggi piscina e lettino. Il pallone resta nello sgabuzzino.","Se insisti ora, perdi un mese. Fermati tre giorni e ne guadagni dieci."],
  stanco:["Accorcio la tua seduta. Quello che fai, fallo bene.","Il preparatore ti segue da vicino questa settimana. Digli la verità su come stai.","Lavoro a parte per due giorni, poi rientri in gruppo.","Le gambe chiedono tregua e io le ascolto. Tattica da fermo e poco altro."],
  volo:["Ti riesce tutto. È il momento giusto per lavorare su quello che ti riesce meno.","I compagni ti cercano di più. Preparati ad avere sempre un uomo addosso.","Non ti dico niente, ti guardo e basta. Va bene così.","Questa settimana ti lascio inventare qualcosa. Poi mi spieghi come ti è venuto."],
  crisi:["Ti fermi con me dopo la seduta: venti minuti, solo le cose di base.","Hai cambiato qualcosa nelle ultime gare. Ritroviamo com'eri prima.","Meno giocate, più corsa. Quando torna la gamba torna anche il resto.","Non ti chiedo la partita perfetta. Te ne chiedo una ordinata."],
  norma:["Primo controllo e postura: oggi lavoriamo solo su quello. Sembra poco, non lo è.","Seduta sulle palle inattive. Metà delle partite si decide lì.","Partitella a campo ridotto: due tocchi, si pensa prima di ricevere.","Voglio sentirti parlare in campo. Chi guida gli altri gioca meglio.","Un'ora di possesso palla e una di finalizzazione. Semplice, ma fatto a cento all'ora.","Lavoriamo sulle transizioni: cinque secondi per riprendere il pallone, poi si rientra.","Oggi ti provo in una posizione un po' diversa. Mi interessa come leggi gli spazi.","Video di gruppo la mattina, campo il pomeriggio. Porta il quaderno, non il telefono.","Palestra leggera e poi scatti brevi. La brillantezza si costruisce così.","Questa settimana cura il piede debole: dieci minuti in più ogni giorno."]};
function fattiMister2263(p){const out=[];try{
  if((p.week||1)>38)return{c:[],A:null};/* stagione finita */
  const w=p.week||1,sn=p.season||1,pro=(p.proStatus||"u18")==="pro",fuoriRosa=!!(p.isSuspended||p.contractExpired);
  const md=(p.calendar||[]).filter(m=>m&&m.week===w&&!m.played)[0]||null;
  const A=md&&md.opponentName;
  if(md&&A&&!fuoriRosa){const t=md.type||"";
    const av=(typeof CLUBS!=="undefined"?CLUBS:[]).find(c=>c.id===md.opponentId),mio=(p.club&&p.club.p)||0;
    if(!t&&typeof isDerby==="function"&&isDerby(p.club&&p.club.id,md.opponentId))out.push("derby");
    if(t==="cup")out.push("coppa");
    if(t==="euro"||t==="euro_group")out.push("europa");
    if(!t||t==="cup"){if(av&&mio){if(av.p>=mio+10)out.push("grande");else if(av.p<=mio-10)out.push("piccola");}}
    if(!t)out.push(md.isHome?"casa":"fuori");
  }else if(!(p.calendar||[]).some(m=>m&&m.week===w)&&w>1&&(p.calendar||[]).some(m=>m&&!m.played&&m.week>w))out.push("sosta");
  const mh=(p.matchHistory||[]).filter(m=>m&&m.season===sn),u=mh[mh.length-1];
  if(u&&(w-(u.week||0))<=2){const mia=!u.injured&&!u.svincolato&&!u.squalificato&&u.rating!=null;
    out.push(u.won?"vinta":u.drew?"pari":"persa");if(mia&&(u.goals||0)>0)out.push("gol");}
  const g4=mh.filter(m=>m.rating!=null).slice(-4);
  if(p.position==="ATT"&&g4.length===4&&!g4.some(m=>(m.goals||0)>0))out.push("asciutto");
  if(pro&&(p.squadRole==="riserva"||p.squadRole==="rotazione"))out.push("panchina");
  const st=ordinaClassifica259([...(p.standings||[])],(a,b)=>(b.pts||0)-(a.pts||0)),mp=st.findIndex(t=>p.club&&(t.id===p.club.id));
  if(pro&&w>=10&&mp>=0&&st.length>6){if(mp<=1)out.push("vetta");else if(mp>=st.length-4)out.push("bassa");}
  if(w<=3)out.push("avvio");if(w>=34&&w<38)out.push("finale");
  return{c:out,A};}catch(_e){return{c:[],A:null};}}
const misterImpronta2263=(l)=>hashStr(String(l)),MISTER_DETTE_2263=new Map();/* testo detto → impronta della riga */
function misterRiga2263(p){
  const f=p.fatigue||0,r=(p.matchHistory||[]).filter(m=>m&&!m.injured).slice(-3),a=r.length?r.reduce((s,m)=>s+(m.rating||6.5),0)/r.length:6.5;
  const k=f>85?"kaput":f>65?"stanco":a>=7.5?"volo":a<=5.5?"crisi":"norma",pro=(p.proStatus||"u18")==="pro";
  const seme=(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1),visti=p.misterVisti2263||[];
  const base=pro?[...MISTER_PRO_472[k],...MISTER_BASE_2263[k]]:MISTER_PRIMAVERA_2244[k];
  const F=(k==="kaput"||k==="stanco")?{c:[],A:null}:fattiMister2263(p);
  const testo=(l)=>l.replace(/\{A\}/g,F.A||"l'avversario");
  const nuova=(l)=>visti.indexOf(misterImpronta2263(l))<0;
  /* i mazzi dei fatti: prima le gare speciali, poi gli altri in ordine seedato della settimana */
  const spec=["derby","europa","coppa"].filter(x=>F.c.indexOf(x)>=0),altri=seededShuffle(F.c.filter(x=>spec.indexOf(x)<0),hashStr("mf|"+seme));
  const mazzi=[...spec,...altri].map(x=>MISTER_FATTI_2263[x]);
  const giro=Math.abs(hashStr("mg|"+seme))%10<(spec.length?9:7)?[...mazzi,base]:[base,...mazzi];
  for(const m of giro){const l=seededShuffle(m,hashStr("ml|"+seme)).find(nuova);if(l)return{l,t:testo(l)};}
  /* tutte viste: quella di piu' tempo fa */
  const tutte=giro.flat();tutte.sort((x,y)=>visti.lastIndexOf(misterImpronta2263(x))-visti.lastIndexOf(misterImpronta2263(y)));
  return{l:tutte[0],t:testo(tutte[0])};}
function misterVista2263(p,t){/* la riga mostrata entra in memoria (ultime 60). Si riconosce dal testo detto, non ricalcolando: gli effetti della settimana cambiano fatica e forma */
  const h=_g2263()&&t?MISTER_DETTE_2263.get(t):null,v=p.misterVisti2263||[];
  return h==null||v[v.length-1]===h?null:[...v,h].slice(-60);}
function pickCoachWeekMsg(p){
  if(_g2263()&&((p.proStatus||"u18")==="pro"||_g2244())){const r=misterRiga2263(p);if(MISTER_DETTE_2263.size>300)MISTER_DETTE_2263.clear();MISTER_DETTE_2263.set(r.t,misterImpronta2263(r.l));return r.t;}
  if((p.proStatus||"u18")!=="pro"){if(!_g2244())return null;/* [giro 2244] */
    const f=p.fatigue||0,r=(p.matchHistory||[]).filter(m=>m&&!m.injured).slice(-3),a=r.length?r.reduce((s,m)=>s+(m.rating||6.5),0)/r.length:6.5;
    const k=f>85?"kaput":f>65?"stanco":a>=7.5?"volo":a<=5.5?"crisi":"norma",o=seededShuffle(MISTER_PRIMAVERA_2244[k],hashStr("cmu|"+(p.name||"")+"|"+(p.season||1)+"|"+k));
    return o[(((p.season||1)-1)*38+(p.week||1))%o.length];}
      const _f=p.fatigue||0;const _r=(p.matchHistory||[]).slice(-3);
      const _a=_r.length?_r.reduce((s,m)=>s+(m.rating||6.5),0)/_r.length:6.5;
      // [6.85.0 collaudo PO «dialoghi mister ripetitivi»] 3 varianti per fascia, ruotate DETERMINISTICAMENTE
      //   per settimana (stessa settimana ⇒ stessa frase, settimane diverse ⇒ voce diversa).
      /* [7.472.0 collaudo PO «ripetitivo» sulla voce del mister nel riquadro della settimana] ERA UN
         MODULO, NON UNA ROTAZIONE. `hash(stagione|settimana) % 7` e' un'estrazione CON REIMMISSIONE:
         sette frasi pescate a caso ogni settimana si ripetono in media ogni sette, e nulla vieta la
         stessa frase due settimane di fila — che e' esattamente cio' che si legge come «ripetitivo».
         Ora l'ordine e' una PERMUTAZIONE seedata per stagione e fascia, percorsa sull'asse delle
         settimane vere: dentro una fascia si esauriscono tutte e sette prima di rivederne una, e due
         settimane consecutive non possono mai coincidere. Nessun campo nuovo nel salvataggio: l'indice
         e' la settimana stessa. */
      const _lw=(((p.season||1)-1)*38+(p.week||1));
      const _no472=(typeof window!=='undefined'&&window.__CPM_NO472);/* prova del rosso: rimette il modulo con reimmissione */
      const _cmV=(arr,band)=>{if(_no472)return arr[Math.abs(hashStr("cm|"+(p.season||1)+"|"+(p.week||1)))%arr.length];const o=seededShuffle(arr,hashStr("cm|"+(p.season||1)+"|"+band));return o[((_lw%o.length)+o.length)%o.length];};/* [7.107.0] varianti ampliate 3→7 per fascia */
      return _f>85?_cmV(MISTER_PRO_472.kaput,"kaput")
        :_f>65?_cmV(MISTER_PRO_472.stanco,"stanco")
        :_a>=7.5?_cmV(MISTER_PRO_472.volo,"volo")
        :_a<=5.5?_cmV(MISTER_PRO_472.crisi,"crisi")
        :_cmV(MISTER_PRO_472.norma,"norma");

}

/* [giro 372 · PO-421] la battuta della verifica si sceglie per FORMA (la fascia, invariata) ma non puo' smentire la barra della
   fiducia: con fiducia da Fiducioso in su (gradino 3+, src/08 gradoFiducia372) il mister non dice «ti ho tolto dai titolari» o «un
   ragazzo della Primavera mi darebbe le stesse garanzie»; sotto Neutro (gradino 0-1) non dice «sei il nostro faro». Rosso
   __CPM_NO_G372. Le righe restano tutte nel mazzo: cambia solo quando possono uscire. */
const SFIDUCIA372=["Sono preoccupato. Se non cambia qualcosa, dovrò prendere decisioni difficili.","Ti ho tolto dai titolari in qualche gara e non mi è piaciuto farlo. Dammi un motivo per rimetterti.","Lo spogliatoio ha bisogno di te, ma io devo scegliere chi mi dà garanzie. Oggi non me ne dai.","Ti ho voluto io in questa rosa. Non farmi passare per quello che ha sbagliato valutazione.","In questo momento un ragazzo della Primavera mi darebbe le stesse garanzie. È dura da sentire, lo so.","Non ti mollo, ma non posso nemmeno aspettarti in eterno. Il tempo nel calcio è tiranno.","Ti sto valutando, come valuto tutti. Dammi tre buone gare di fila e cambia tutto, per te.","La media è un posto comodo, ma pericoloso. Da lì si scivola in panchina senza accorgersene."];
const FIDUCIA_PIENA372=["Il presidente mi ha chiesto di te. Gli ho detto una cosa sola: è il nostro faro.","Non ricordo un giocatore così determinante da quando alleno. Godiamocelo, ma con la fame di sempre.","Sei l'esempio che porto ai giovani del vivaio. Sappi che questo, per un tecnico, vale più di dieci gol.","Ho difeso le tue scelte davanti alla squadra. Ora tocca a te ripagare la fiducia."];
function rigaAmmessa372(p,l){if(typeof _g372==="function"&&!_g372())return true;const g=gradoFiducia372(p.coachTrust||60);
  if(g>=3&&SFIDUCIA372.indexOf(l)>=0)return false;if(g<=1&&FIDUCIA_PIENA372.indexOf(l)>=0)return false;return true;}
/* [giro 421 PO-684 collaudo PO «un po' contraddittorio, il nuovo mister non mi vedeva di buon occhio»]
   LA VERIFICA TRIMESTRALE ASCOLTAVA SOLO LA FORMA. La battuta si sceglieva dalla fascia di rendimento
   (`perf`, dalla forma) e basta: un mister appena arrivato e diffidente diceva «Il club e' orgoglioso di
   te», e le risposte offrivano «Mi ha reso un giocatore migliore» a un tecnico che ti conosce da poche
   settimane. Ora il RAPPORTO col mister (fiducia + da quanto c'e') filtra battute e risposte:
     · freddo  = fiducia < 50 (la stessa soglia con cui lo Storico allenatori colora un rapporto teso)
     · nuovo   = arrivato in questa stagione: esonero di quest'anno, cambio di panchina all'ultimo
                 cambio di stagione, oppure prima stagione nel club attuale (trasferimento/prestito).
   Con rendimento alto e mister freddo il riconoscimento e' A DENTI STRETTI (fascia propria); nelle altre
   fasce col mister freddo non escono le battute calorose; col mister nuovo non escono le battute che
   presuppongono una storia insieme. Nessun campo nuovo nel salvataggio: tutto si DEDUCE da campi che
   esistono gia' (vale anche per le carriere in corso, come quella del PO). Rosso `__CPM_NO_G421`. */
function rapportoMister421(p){
  const s=(p&&p.season)||1;
  /* [giro 441] stessa lettura della barra e del 372 (`coachTrust||60`): a fiducia salvata 0 la barra mostra 60 «Fiducioso»,
     e prima il 421 lo chiamava «freddo» mentre il 372 lo trattava da fiducioso (mazzo che si contraddiceva) */
  const fiducia=(p&&p.coachTrust)||60;
  let nuovo=false,perche=null;
  try{
    if(p.coachSackSeason===s){nuovo=true;perche="esonero";}
    const ch=p.coachHistory||[];const ul=ch[ch.length-1];
    if(!nuovo&&ul&&ul.season===s-1&&ul.coachChanged){nuovo=true;perche="cambio-panchina";}
    const cid=p.club&&p.club.id;
    if(!nuovo&&cid&&!(p.history||[]).some(h=>h&&h.clubId===cid)){nuovo=true;perche="club-nuovo";}
  }catch(_e){}
  return {nuovo,perche,fiducia,freddo:fiducia<50};
}
/* battute che presuppongono CALORE (affetto, fiducia dichiarata, orgoglio): mai da un mister freddo */
const CALDE421=new Set([
  "Sei in un momento di forma straordinaria. Continua così e questa stagione sarà memorabile.",
  "I numeri parlano chiaro: sei tra i migliori in questo momento. Il club è orgoglioso di te.",
  "Non potrei chiedere di meglio. Stai dimostrando ogni settimana chi sei davvero.",
  "Il presidente mi ha chiesto di te. Gli ho detto una cosa sola: è il nostro faro.",
  "Non ricordo un giocatore così determinante da quando alleno. Godiamocelo, ma con la fame di sempre.",
  "Sei l'esempio che porto ai giovani del vivaio. Sappi che questo, per un tecnico, vale più di dieci gol.",
  "Ho difeso le tue scelte davanti alla squadra. Ora tocca a te ripagare la fiducia.",
  "Il potenziale lo vedo ogni giorno. Ma le partite si vincono con la continuità, non a sprazzi.",
  "Guardami: io in te credo ancora. Ma devi darmi qualcosa a cui aggrapparmi, e presto.",
  "Non ti mollo, ma non posso nemmeno aspettarti in eterno. Il tempo nel calcio è tiranno.",
  "Ti ho voluto io in questa rosa. Non farmi passare per quello che ha sbagliato valutazione.",
]);
/* battute che presuppongono una STORIA insieme: mai da un mister appena arrivato */
const STORICHE421=new Set([
  "Ti ho voluto io in questa rosa. Non farmi passare per quello che ha sbagliato valutazione.",
  "Ho difeso le tue scelte davanti alla squadra. Ora tocca a te ripagare la fiducia.",
  "Ti ho tolto dai titolari in qualche gara e non mi è piaciuto farlo. Dammi un motivo per rimetterti.",
  "Guardami: io in te credo ancora. Ma devi darmi qualcosa a cui aggrapparmi, e presto.",
]);
/* rendimento alto + mister freddo: il riconoscimento a denti stretti */
const VERIFICA_FREDDA421={perf:"excellent",lines:[
  "I numeri sono buoni, non lo nego. Ma i numeri da soli non mi fanno cambiare idea.",
  "Stai segnando e giocando bene, prendo atto. Adesso voglio vederlo anche quando la palla non ce l'hai.",
  "Non ti dirò che sono sorpreso: ti dirò che è il minimo per chi vuole un posto fisso con me.",
  "Bene, il campo ti dà ragione. Io però giudico anche gli allenamenti, e lì non mi hai ancora convinto.",
  "Rendimento alto, d'accordo. Continua così e magari tra qualche settimana parliamo di altro.",
  "Hai fatto il tuo. Non aspettarti complimenti da me: aspettati che ti chieda ancora di più.",
  "I tifosi ti applaudono. Io prendo nota e aspetto la continuità prima di sbilanciarmi.",
  "Sei in forma, si vede. Ma nel mio calcio conta anche come stai dentro il gruppo.",
],choicePool:[
  {txt:"😤 Allora continuerò finché non le farò cambiare idea.",ef:{coachTrust:6,morale:5,form:3}},
  {txt:"🤝 Mi dica cosa vuole vedere e lo vedrà.",ef:{coachTrust:9,morale:2}},
  {txt:"🧊 Parlano i numeri, mister. Io continuo così.",ef:{coachTrust:-2,morale:6,form:4}},
  {txt:"🏋️ Allora lavoro anche su quello che in partita non si vede.",ef:{coachTrust:8,form:4,fatigue:5}},
  {txt:"🎧 Accetto la critica. Mi faccia capire il suo sistema.",ef:{coachTrust:8,morale:3}},
  {txt:"😐 Non cerco complimenti, cerco minuti.",ef:{coachTrust:-1,morale:5}},
  {txt:"💪 Ricevuto. Alla prossima verifica avrà meno da obiettare.",ef:{coachTrust:7,morale:4,form:3}},
]};

/* [giro 1393 · PO-1620, testi contro fatti] IL TONO DELLA VERIFICA SENTE ANCHE I VOTI. Il mazzo si sceglieva solo dalla forma
   (>=72 «eccellente»): misurato in carriera vera, 3 verifiche su 8 «eccellenti» con media voto 6,1-6,6 e l'eroe riserva, e il
   mister diceva «I numeri parlano chiaro: sei tra i migliori» o «e' il nostro faro». Ora «eccellente» vuole anche la media delle
   ultime 4 gare della stagione (almeno 2 con voto) >= 6,8; altrimenti il mazzo e' quello medio. Rosso __CPM_NO_G1393. */
function perfVerifica1393(p){const f=(p&&p.form)||70;let perf=f>=72?"excellent":f>=55?"medium":"bad";
  try{if(perf==="excellent"&&!(typeof window!=='undefined'&&window.__CPM_NO_G1393)){const sn=(p&&p.season)||1;
    const g4=((p&&p.matchHistory)||[]).filter(m=>m&&!m.national&&(m.season||1)===sn).slice(-4);
    const r=g4.filter(m=>typeof m.rating==="number"&&isFinite(m.rating)).map(m=>m.rating);
    /* coordinatore 22/12 23:57: anche chi nelle ultime gare ha giocato poco o niente non e' «eccellente» (almeno 3 delle ultime 4 col voto) */
    if(g4.length>=2&&(r.length<Math.min(3,g4.length)||r.reduce((a,b)=>a+b,0)/r.length<6.8))perf="medium";}}catch(_e){}
  return perf;}
/* [giro 1393, coordinatore 22/12 23:57] le battute sul RUOLO in squadra solo a chi e' titolare (o leader) */
const RUOLO1393=new Set([
  "Il presidente mi ha chiesto di te. Gli ho detto una cosa sola: è il nostro faro.",
  "Quando il pallone scotta lo vuoi tu. È questa la differenza tra un buon giocatore e un leader.",
  "I compagni ti guardano diverso, ora. Il peso della squadra inizia a passare dai tuoi piedi.",
  "Non ricordo un giocatore così determinante da quando alleno. Godiamocelo, ma con la fame di sempre.",
  "La stampa ti incorona ogni domenica. Io ti chiedo solo di non leggere i giornali e di ascoltare me.",
]);
function pickCoachReview(p,perf,week){
  const _g421=!(typeof window!=='undefined'&&window.__CPM_NO_G421);
  const _rap421=_g421?rapportoMister421(p):null;
  let _rev=MONTHLY_COACH_REVIEWS.find(r=>r.perf===perf)||MONTHLY_COACH_REVIEWS[1];
  if(_rap421&&_rap421.freddo&&perf==="excellent")_rev=VERIFICA_FREDDA421;
  if(_rap421){/* [giro 421] le battute e le risposte che il rapporto col mister rende false escono dal mazzo */
    const _ln=_rev.lines.filter(l=>!(_rap421.freddo&&CALDE421.has(l))&&!(_rap421.nuovo&&STORICHE421.has(l)));
    const _cp=(_rev.choicePool||_rev.choices||[]).filter(c=>!(_rap421.nuovo&&c.nonNuovo421)&&!(!_rap421.nuovo&&c.soloNuovo421));
    _rev={..._rev,lines:_ln.length?_ln:_rev.lines,choicePool:_cp};
  }else _rev={..._rev,choicePool:(_rev.choicePool||_rev.choices||[]).filter(c=>!c.soloNuovo421)};
  const _sd=hashStr("cmc|"+(p.season||1)+"|"+(week||1)+"|"+perf);
  const _seenL=(p.recentCoachLines||[]);
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1393)&&!(p&&(p.squadRole==="titolare"||p.squadRole==="leader"))){const _lr=_rev.lines.filter(l=>!RUOLO1393.has(l));if(_lr.length)_rev={..._rev,lines:_lr};}
  const _lShuf0=seededShuffle(_rev.lines,_sd);const _lAmm372=_lShuf0.filter(l=>rigaAmmessa372(p,l));
  const _lShuf=_lAmm372.length?_lAmm372:_lShuf0;
  const _lFresh=_lShuf.filter(l=>!_seenL.includes(l));
  const line=(_lFresh.length?_lFresh:_lShuf)[0];
  const _cPool=_rev.choicePool||_rev.choices||[];
  const _seenC=(p.recentCoachChoices||[]);
  const _cShuf=seededShuffle(_cPool,_sd);
  const _cOk=_cShuf.filter(c=>{try{return !c.cond||c.cond(p);}catch(_e){return false;}});/* [7.470.0] le risposte possono avere una CONDIZIONE di contesto, come gia' l'hanno eventi e impulsi: una battuta giusta al momento sbagliato e' una battuta sbagliata */
  const _cFresh=_cOk.filter(c=>!_seenC.includes(c.txt));
  /* si COMPLETA con le meno recenti invece di buttare via la freschezza appena non bastano tre: prima,
     con `_cFresh.length<3`, si ricadeva sull'intero mazzo e le risposte fresche trovate andavano perse */
  const choices=[..._cFresh,..._cOk.filter(c=>_cFresh.indexOf(c)<0),..._cShuf].filter((c,i,a)=>a.indexOf(c)===i).slice(0,3);
  const _v2633=colloquio2633(p,perf,week,_rap421);if(_v2633)return {..._v2633,rap421:_rap421};/* [giro 2633] */
  return {line,choices,rap421:_rap421};
}
/* [giro 2633 · PO-2860] IL COLLOQUIO COL MISTER PARLA DI TE. Misurato su nove stagioni (due carriere): la verifica trimestrale torna 32-35 volte e da'
   15-20 risposte diverse in tutto; e' la scelta che si ripete di piu'. Dalla terza stagione da professionista (stesso confine del 2631) battuta E tre
   risposte nascono da un fatto vero: i tuoi gol contro quelli dell'anno prima alla stessa settimana, la striscia, il digiuno, i voti, la classifica,
   gli assist, l'ultima volta contro il prossimo avversario, il piu' piccolo della rosa, gli anni nel club, quello che gli avevi risposto. Lo stesso
   argomento non torna prima di due stagioni; se nessun fatto regge, il mazzo di sempre. Stessa finestra, effetti dentro quelli del mazzo.
   Memoria additiva `rev2633` {e:{argomento:settimana assoluta},u:[ultime risposte]}. Rosso window.__CPM_NO_G2633. */
const _no2633=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2633;}catch(_e){return false;}};
const _vo2633=(n)=>(Math.round(n*10)/10).toFixed(1).replace(".",",");
function fatti2633(p){const d=typeof storia2631==="function"?storia2631(p):null;if(!d)return null;const S=d.S,W=d.W;
  const G=(p.matchHistory||[]).filter(m=>m&&!m.national&&typeof m.rating==="number"&&isFinite(m.rating)),q=G.filter(m=>(m.season||1)===S),a=G.filter(m=>(m.season||1)===S-1&&(m.week||1)<W),som=(l,k)=>l.reduce((t,m)=>t+(m[k]||0),0),med=(l)=>l.length?som(l,"rating")/l.length:0;
  let dig=0;for(let i=G.length-1;i>=0&&!(G[i].goals>0);i--)dig++;let str=0;for(let i=q.length-1;i>=0&&q[i].goals>0;i--)str++;
  const nx=(p.calendar||[]).filter(m=>m&&!m.played&&m.type!=="national"&&m.week>=W&&m.week<=W+1&&m.opponentName).sort((x,y)=>x.week-y.week)[0]||null,pr=nx?G.filter(m=>m.opponent===nx.opponentName&&((m.season||1)<S||W-(m.week||1)>=3)).slice(-1)[0]||null:null;
  const n=d.st.length,capo=d.st[0]||null,mio=d.mia>=0?d.st[d.mia]:null;
  return{...d,pm:q.length,pg:som(q,"goals"),pa:som(q,"assists"),am:a.length,ag:som(a,"goals"),dig,tot:som(G,"goals"),str,u4:med(q.slice(-4)),p4:q.length>=8?med(q.slice(-8,-4)):0,nx,pr,n,gap:capo&&mio?(capo.pts||0)-(mio.pts||0):0,att:/ATT|PUN|CEN|ALA|TRQ|W|ST|CAM|CM/i.test(p.position||"")};}
/* [argomento, in quali fasce, solo con un mister che ti conosce (0/1), battuta, tre risposte] ; fasce: e = ottima, m = media, b = bassa */
const COLLOQUI_2633=[
  ["piugol","em",0,(d)=>d.am>=6&&d.pm>=6&&d.pg>=d.ag+3&&`L'anno scorso a questo punto avevi ${_gol2456(d.ag)}, oggi ${d.pg}. Dimmi che cos'hai cambiato, che lo faccio fare anche agli altri.`,[
    {txt:"😴 Dormo di più, mister. Sul serio.",ef:{morale:5,form:5,coachTrust:4}},{txt:"🤝 I compagni sanno dove voglio il pallone.",ef:{coachTrust:7,morale:4}},{txt:"😅 Niente. Prima prendevo i pali.",ef:{morale:7,popularity:3}}]],
  ["menogol","mb",0,(d)=>d.am>=6&&d.pm>=6&&d.pg<=d.ag-3&&`L'anno scorso a questo punto avevi ${_gol2456(d.ag)}, oggi ${d.pg}. Non sono arrabbiato, sono curioso: dove li hai lasciati gli altri?`,[
    {txt:"🎥 Riguardiamo insieme i miei movimenti.",ef:{coachTrust:8,form:4}},{txt:"⏱️ Ci arrivo sempre un attimo dopo. Ci lavoro.",ef:{form:6,coachTrust:5,fatigue:6}},{txt:"🧱 Adesso mi marcano in due.",ef:{morale:6,coachTrust:-1}}]],
  ["striscia","em",0,(d)=>d.str>=3&&`Segni da ${d.str} partite di fila. Domani in conferenza mi chiederanno quando ti faccio riposare. Che cosa rispondo?`,[
    {txt:"🌴 Che mi riposo a giugno.",ef:{morale:6,form:4,fatigue:4}},{txt:"🪑 Che decide lei, e a me va bene.",ef:{coachTrust:9,morale:3}},{txt:"🧊 Che mezz'ora in panchina non mi offende.",ef:{coachTrust:6,fatigue:-6}}]],
  ["digiuno","mb",0,(d)=>d.att&&d.tot>=8&&d.dig>=6&&d.pm>=5&&`Sono ${d.dig} partite che non segni. Lo so io, lo sai tu, lo sa anche il custode. Troviamo un'idea.`,[
    {txt:"🎯 Venti tiri in più dopo ogni seduta.",ef:{form:6,coachTrust:6,fatigue:7}},{txt:"🧠 Smetto di contarle e torno a giocare.",ef:{morale:7,coachTrust:3}},{txt:"↔️ Mi provi qualche metro più indietro.",ef:{coachTrust:4,form:4,morale:2}}]],
  ["votisu","em",0,(d)=>d.p4>0&&d.u4-d.p4>=0.5&&`Ho qui le tue ultime otto partite. Le prime quattro: ${_vo2633(d.p4)} di media. Le ultime quattro: ${_vo2633(d.u4)}. In mezzo che cosa è successo?`,[
    {txt:"🗣️ Una chiacchierata col preparatore.",ef:{coachTrust:8,morale:4}},{txt:"🔁 Ho rifatto le cose semplici.",ef:{form:6,coachTrust:5}},{txt:"🤫 Me lo tengo per me, porta bene.",ef:{morale:8}}]],
  ["votigiu","mb",0,(d)=>d.p4>0&&d.p4-d.u4>=0.5&&`Ho qui le tue ultime otto partite. Le prime quattro: ${_vo2633(d.p4)} di media. Le ultime quattro: ${_vo2633(d.u4)}. Che cosa è cambiato in un mese?`,[
    {txt:"🪫 Sono stanco. Non volevo dirlo.",ef:{coachTrust:6,fatigue:-8,morale:-2}},{txt:"💪 Niente scuse: mi dia due partite.",ef:{form:5,morale:5,coachTrust:2}},{txt:"📋 Torno a fare quello che mi chiedeva.",ef:{coachTrust:8,form:3}}]],
  ["vetta","em",0,(d)=>d.giocate>=8&&d.mia>=0&&d.mia<=3&&(d.mia===0?`Siamo primi. Da qui si può solo restare o scendere, e a me le scale non piacciono. Che cosa ci può far male?`:`Siamo ${_al2456(d.mia+1)}, ${d.gap===0?"a pari punti con la prima":"a "+_pl2456(d.gap,"punto","punti")+" dalla prima"}. Secondo te che cosa ci manca?`),[
    {txt:"🌧️ Le partite brutte: quelle vanno vinte lo stesso.",ef:{coachTrust:8,form:3}},{txt:"🤐 Un po' di silenzio intorno.",ef:{coachTrust:6,morale:4}},{txt:"🔥 Crederci ad alta voce.",ef:{morale:8,popularity:4,coachTrust:1}}]],
  ["fondo","mb",0,(d)=>d.giocate>=8&&d.mia>=0&&d.n>=12&&d.mia>=d.n-5&&`Siamo ${_al2456(d.mia+1)} su ${d.n}. Da qui si esce in undici, però qualcuno deve tirare il gruppo. Me lo dai tu questo qualcuno?`,[
    {txt:"✋ Sì. Cominciando da oggi.",ef:{coachTrust:9,fatigue:5,morale:3}},{txt:"👥 In due o tre, non da solo.",ef:{coachTrust:6,morale:5}},{txt:"😬 Prima devo rimettere in piedi me.",ef:{form:6,coachTrust:-1}}]],
  ["assist","em",0,(d)=>d.pa>=4&&d.pa>=d.pg+2&&`${d.pa} assist e ${_gol2456(d.pg)}. Fai felici gli altri, ed è una bella cosa. Però ogni tanto potresti fare felice anche me.`,[
    {txt:"😂 Alla prossima occasione tiro io, promesso.",ef:{morale:6,form:4,coachTrust:3}},{txt:"🅰️ Un assist vale quanto un gol.",ef:{coachTrust:3,morale:6}},{txt:"🧭 Mi dica lei quando.",ef:{coachTrust:9,morale:2}}]],
  ["precedente","emb",0,(d)=>d.pr&&d.nx&&`Il prossimo è ${artClub1426(d.nx.opponentName,"")}. L'ultima volta contro di loro: ${_vo2633(d.pr.rating)} in pagella${d.pr.goals>0?" e "+_gol2456(d.pr.goals):""}, partita ${d.pr.won?"vinta":d.pr.drew?"pareggiata":"persa"}. Che cosa ti ricordi di quella partita?`,[
    {txt:"🔍 Il lato dove lasciano spazio.",ef:{form:6,coachTrust:5}},{txt:"😤 Chi mi marcava. Benissimo.",ef:{morale:7,form:3}},{txt:"🤷 Niente. Ogni partita è nuova.",ef:{morale:4,coachTrust:3}}]],
  ["piccolo","em",0,(d)=>d.u&&d.u.eta!=null&&d.u.eta<=21&&d.eta>=d.u.eta+4&&`Guarda ${d.u.n} quando si allena: ${d.u.eta} anni, e copia tutto quello che fai. Anche le cose sbagliate. Soprattutto quelle.`,[
    {txt:"🎓 Allora gli insegno quelle giuste.",ef:{coachTrust:9,morale:3,fatigue:3}},{txt:"😳 Quali sarebbero, quelle sbagliate?",ef:{coachTrust:6,form:4}},{txt:"😎 Se copia, vuol dire che funziona.",ef:{morale:8,coachTrust:-1}}]],
  ["trentenne","emb",0,(d)=>d.eta>=30&&d.pm>=10&&`${d.eta} anni, e ${_pl2456(d.pm,"partita","partite")} nelle gambe da inizio stagione. Le tue gambe le conosci meglio di me: come le portiamo in fondo?`,[
    {txt:"🧊 Un allenamento leggero ogni tanto.",ef:{fatigue:-8,coachTrust:4}},{txt:"🚀 A tutta, poi si vede.",ef:{morale:6,form:5,fatigue:6}},{txt:"📆 Scelga lei quali partite saltare.",ef:{coachTrust:9,fatigue:-3}}]],
  ["trofeo","em",1,(d)=>d.tr0&&`Nel corridoio c'è la foto della coppa dell'anno scorso. Accanto ho fatto lasciare un chiodo vuoto. Ci passi davanti ogni mattina: lo vedi?`,[
    {txt:"🔨 Lo vedo. Tenga pronto il martello.",ef:{morale:7,coachTrust:5}},{txt:"📷 Io guardo la foto, per ora.",ef:{morale:6,popularity:2}},{txt:"🧹 Lo tolga: porta sfortuna.",ef:{coachTrust:3,morale:5}}]],
  ["primoanno","em",0,(d)=>d.k===0&&d.pm>=5&&d.XC.length>0&&`Primo anno qui, e hai già giocato ${_pl2456(d.pm,"partita","partite")}. Prima eri ${artClub1426(d.XC[0].club,"a")||d.XC[0].club}. Che cosa facevano là meglio di noi? Sii sincero, prendo appunti.`,[
    {txt:"🍝 La mensa. Il resto è meglio qui.",ef:{morale:7,coachTrust:4}},{txt:"⚡ Si ripartiva più in fretta.",ef:{coachTrust:7,form:3}},{txt:"🚪 Quella porta l'ho chiusa.",ef:{coachTrust:6,morale:3}}]],
  ["bandiera","emb",0,(d)=>d.k>=3&&`È la tua ${d.k+1}ª stagione qui. I nuovi chiedono a te dove si parcheggia. Devo poter contare su di te anche nelle giornate in cui non ti riesce niente.`,[
    {txt:"🏠 Qui è casa. Ci conti.",ef:{coachTrust:9,morale:4}},{txt:"🅿️ Il posto all'ombra però è mio.",ef:{morale:8,coachTrust:2}},{txt:"📣 Allora mi faccia parlare di più.",ef:{morale:6,coachTrust:4}}]],
  ["risposta","emb",1,(d)=>d.ris&&`${d.S-d.ris.s===1?"L'anno scorso":_n2631(d.S-d.ris.s).replace(/^./,c=>c.toUpperCase())+" anni fa"}, seduto lì, mi avevi risposto: «${d.ris.r}» Me lo sono segnato. Lo diresti ancora?`,[
    {txt:"✅ Parola per parola.",ef:{coachTrust:7,morale:4}},{txt:"🌱 Oggi lo direi con più calma.",ef:{coachTrust:6,morale:3,form:3}},{txt:"🙈 Lei si segna proprio tutto?",ef:{morale:8,coachTrust:2}}]]
];
function colloquio2633(p,perf,week,rap){try{if(_no2633()||(rap&&rap.freddo))return null;const d=fatti2633(p);if(!d)return null;const S=d.S,ora=(S-1)*38+(week||1),M=(p.rev2633||{}),e=M.e||{},mis=p.coach&&p.coach.name;
  d.ris=(M.u||[]).filter(x=>x&&x.s<S&&x.m&&x.m===mis&&x.r).slice(-1)[0]||null;d.tr0=(p.trophies||[]).some(t=>t&&!t.isNational&&t.season===S-1&&t.type==="cup"&&(t.club===d.cn));
  const f=perf==="excellent"?"e":perf==="bad"?"b":"m",c=COLLOQUI_2633.map(([id,fa,sto,fn,ch],i)=>{if(fa.indexOf(f)<0||(sto&&rap&&rap.nuovo)||(e[id]!=null&&ora-e[id]<76))return null;const t=fn(d);return t?{id,line:t,choices:ch,at:e[id]==null?-1:e[id],h:Math.abs(hashStr("c2633|"+(p.name||"")+"|"+S+"|"+week+"|"+i))}:null;}).filter(Boolean);
  if(!c.length)return null;c.sort((x,y)=>x.at-y.at||x.h-y.h);return{line:c[0].line,choices:c[0].choices,arg2633:c[0].id};}catch(_e){return null;}}
/* cosa si scrive quando il colloquio si apre (argomento) e quando rispondi (parole, stagione, mister) */
const segnaColloquio2633=(p,id)=>_no2633()||!id?{}:{rev2633:{...(p.rev2633||{}),e:{...((p.rev2633||{}).e||{}),[id]:((p.season||1)-1)*38+(p.week||1)}}};
const risposta2633=(p,t)=>{if(_no2633()||(p.proStatus||"u18")!=="pro")return{};const r=String(t||"").replace(/^[^A-Za-zÀ-ú]+/,"").trim();return r&&r.length<=70?{rev2633:{...(p.rev2633||{}),u:[...((p.rev2633||{}).u||[]).slice(-3),{s:p.season||1,w:p.week||1,r,m:(p.coach&&p.coach.name)||null}]}}:{};};

const generateBio=(p)=>{
  const cap1=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
  const name=p.name||"Il giocatore";
  const nation=p.nation||"Italia";
  const age=p.age||18;
  const pos=p.position||"Attaccante";
  const tg=p.totalGoals||0, ta=p.totalAssists||0, tm=p.totalMatches||0;
  const seasons=Math.max(0,(p.season||1)-1);
  const clubN=p.club?.n||p.club?.name||"–";
  const trophies=(p.trophies||[]).length;
  const ovr=p.ovr||60;
  const caps=p.nationalCaps||0, natG=p.nationalGoals||0;
  const isPro=p.proStatus==="pro";
  const isCap=p.isCaptain===true;
  if(seasons===0||tm===0){
    return `${name}, ${age} anni, ${nation} · ${pos}. Ai primi passi nel professionismo: la sua storia è tutta da scrivere.`;
  }
  // club distinti (storia + attuale, per NOME — così è coerente con come history salva `club`)
  const histNames=(p.history||[]).map(h=>h.club).filter(Boolean);
  const distinct=[...new Set([...histNames,clubN].filter(x=>x&&x!=="–"))];
  const curTenure=(p.history||[]).filter(h=>h.club===clubN).length+(isPro?1:0);/* stagioni nel club ATTUALE (+ quella in corso) */
  const oneClub=isPro&&seasons>=3&&distinct.length<=1;
  const isBandiera=isPro&&curTenure>=5&&(tg>=50||trophies>=1);
  let lines=[`${name}, ${age} anni, ${nation} · ${pos}.`];
  lines.push(`In carriera ${tg} gol e ${ta} assist in ${tm} presenze, ${seasons} stagion${seasons>1?"i":"e"} da professionista.`);
  // considerazioni identitarie (bandiera / capitano / una sola squadra)
  const tags=[];
  if(isBandiera)tags.push(`bandiera ${artClub1426(clubN,"di")}`);
  if(isCap)tags.push(`capitano ${artClub1426(clubN,"di")}`);
  if(!isCap&&typeof premio238==="function"&&premio238(p,"vice"))tags.push(`vice-capitano ${artClub1426(clubN,"di")}`);/* [giro 238 PO-496] la fascia da vice del patto col mister */
  if(oneClub)tags.push(`fedele a un solo club in ${seasons} stagioni`);
  if(tags.length)lines.push(cap1(tags.join(" · "))+".");
  // trofei (numero REALE)
  if(trophies>=3)lines.push(`In bacheca ${trophies} trofei: un vincente.`);
  else if(trophies>=1)lines.push(`Ha già alzato ${trophies===1?"un trofeo":trophies+" trofei"}: sa cosa significa vincere.`);
  else if(seasons>1)lines.push(`Ancora a caccia del primo grande titolo.`);
  // Nazionale
  if(caps>=25)lines.push(`Colonna della Nazionale con ${caps} presenze${natG?` e ${natG} gol`:""}.`);
  else if(caps>0)lines.push(`${caps} presenz${caps>1?"e":"a"} in Nazionale${natG?` (${natG} gol)`:""}.`);
  // valutazione tecnica
  lines.push(ovr>=90?`Valutazione tecnica ${ovr}/99: un fuoriclasse assoluto.`:ovr>=80?`Valutazione tecnica ${ovr}/99: tra i migliori in circolazione.`:ovr>=70?`Valutazione tecnica ${ovr}/99: giocatore solido e affidabile.`:`Valutazione tecnica ${ovr}/99: ampi margini di crescita.`);
  return lines.join(" ");
};
/* === SPRINT 56 — TUTORIAL ONBOARDING === */
/* [giro 922 · PO-714 «un wizard per i nuovi player che spiega un po' tutte le funzionalita', in particolare il gioca i momenti
   salienti e anche l'avanzamento veloce... Il nuovo player deve capire che cosa fare gia' dal primo giorno»] LA GUIDA DEL PRIMO
   GIORNO e' questo stesso tutorial, allargato: il tasto in cima come prossima mossa, «Avvia Stagione» e il giro della settimana,
   le due strade della partita, cosa si fa in un momento saliente, Simula e «Vai al prossimo momento». Ogni frase nomina un tasto
   che esiste col suo testo vero (src/13, src/15, src/17 LOCALE, src/18). Si salta e si riapre dall'ingranaggio (CareerApp,
   data-cpm="guida922-rivedi"); non si apre sopra il wizard d'apertura stagione (regola 7.491). Rosso window.__CPM_NO_G922 = le
   sei schede di prima, niente tasto per rivederla, nessuna attesa del wizard. */
const _g922=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G922);
/* [giro 1640 · PO-1867, «i testi di aiuto dicono ancora il vero?» coordinatore 23/12] due frasi della guida non erano piu' vere:
   «Avvia Stagione» non porta piu' i passi «uno alla volta» ma chiede prima come aprire (una schermata sola o un passo alla volta,
   giro 1430), e accanto a «Gioca» il tasto si chiama «Simula» («Simula e avanza la settimana» e' quello della pre-partita).
   Rosso window.__CPM_NO_G1640 = le frasi del giro 1365. */
function _g1640(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G1640);}catch(_e){return true;}}
/* [giro 1641 · PO-1868, «rifai il percorso di un tester nuovo» coordinatore 24/12] a 360x640 col testo +30% (e gia' a 384x758) il tasto
   dopo ogni provino («Vai al Provino 2/3», «Vedi le offerte dei club») stava sotto il bordo dello schermo: ora e' in un piede fermo in basso.
   Dopo il terzo provino tolte le tre caselle del solo terzo provino, che contraddicevano la frase sul totale. Rosso window.__CPM_NO_G1641. */
/* [giro 1642 · PO-1869] prima di ogni provino «Inizia il provino» stava sotto il bordo (a 384x758 si vedeva a meta', a 360x640 col testo +30%
   per niente) e l'altoparlante in alto a destra copriva il passo 3 «Scegli il club». Ora il tasto e' nel piede fermo e i passi lasciano
   ai lati lo spazio dell'altoparlante. Rosso window.__CPM_NO_G1642. */
function _g2255(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G2255);}catch(_e){return true;}}
function _g1642(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G1642);}catch(_e){return true;}}
function _g1641(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G1641);}catch(_e){return true;}}
const TUTORIAL_STEPS=_g922()?(window.__CPM_NO_G1365?[
  {icon:"🌟",title:"Benvenuto in Korward Elite!",text:"Sei {name}, un giovane talento con il sogno di diventare campione. Ogni settimana conta — allenati, gioca le partite e scrivi la tua storia. In pochi passi ti mostriamo cosa fare dal primo giorno."},
  {icon:"🏠",title:"La Home",text:"Il tasto grande in cima alla Home è sempre la tua prossima mossa: se non sai cosa fare, premi quello. Sotto trovi statistiche, obiettivi e la tua settimana; la barra in basso ti porta su Stagione (classifica, calendario e coppe), Club, Carriera, Agente e Ufficio."},
  {icon:"🏁",title:"La tua settimana",text:"Il primo giorno il tasto dice «Avvia Stagione»: le cose d'inizio stagione, come la presentazione e il numero di maglia, arrivano una alla volta. Poi ogni settimana ha lo stesso giro: «Vivi la Settimana» (allenamento, eventi e scelte), la partita se c'è, e «Avanza Settimana» per passare alla successiva."},
  {icon:"⚽",title:"Gioca le partite",text:"Quando c'è una partita il tasto in cima diventa «Gioca». Prima del calcio d'inizio scegli: «Gioca la partita» (campo 2D con la cronaca, che si ferma sulle tue azioni) oppure «Gioca solo i momenti salienti»: giochi solo le tue azioni e il resto scorre veloce. Il risultato lo decide la stessa partita."},
  {icon:"🎯",title:"I momenti salienti",text:"Quando l'azione arriva a te la scena passa in 3D e decidi tu: a volte puoi prima spostarti con le frecce, poi scegli la giocata coi tasti in basso. Riesce più spesso se è adatta ai tuoi attributi e al punto del campo in cui sei. In partita un tasto sul campo ti fa passare dal 2D ai soli momenti salienti e viceversa."},
  {icon:"⏩",title:"Avanzamento veloce",text:"Hai poco tempo? Accanto al tasto in cima c'è «Simula»: dopo aver vissuto la settimana, fa giocare la partita da sola e ti dà subito il risultato («Simula e avanza la settimana»). La freccia in basso a destra, «Vai al prossimo momento», simula da solo le partite di routine e si ferma su quelle che contano, sulle scelte e sulle offerte: lo puoi fermare quando vuoi."},
  {icon:"💪",title:"Allenamento e fatica",text:"Ogni settimana il mister prepara il piano di allenamento: vivendo le settimane i tuoi attributi crescono. Tieni d'occhio la barra FATICA: oltre 80 rischi un infortunio e salti le partite."},
  {icon:"💰",title:"Mercato e offerte",text:"Ogni tanto arrivano offerte di trasferimento: valuta minutaggio, crescita e prestigio del club prima di decidere, puoi sempre rifiutare. Questa guida la rivedi quando vuoi dall'ingranaggio ⚙️ in alto a destra. Buona carriera!"},
]:(_g2255()&&_g1640()/* il rosso del 1640 torna alle frasi del 1365 */?[
  /* [giro 2255 · PO-2482, prima mezz'ora di un giocatore nuovo] dopo le offerte la guida chiedeva 8 «Avanti» prima della Home: ora 4
     schede con le stesse cose che servono il primo giorno (tasto in cima, settimana, partita e salienti, Simula e salto). Va via la scheda del
     mercato: l'offerta si spiega da sola quando arriva. Ogni scheda sotto i 240 caratteri (guida-1365), stessi nomi dei tasti (guida-922/1640).
     Rosso __CPM_NO_G2255 = le 8 schede del giro 1365. */
  {icon:"🌟",title:"Benvenuto in Korward Elite!",text:"Sei {name}, un giovane talento. Il tasto grande in cima è sempre la tua prossima mossa: se non sai cosa fare, premi quello. La barra in basso ti porta a Stagione, Club, Carriera, Agente e Ufficio."},
  {icon:"🏁",title:"La tua settimana",text:"Il primo giorno premi «Avvia Stagione»: tutto in una schermata sola o un passo alla volta. Poi ogni settimana: «Vivi la Settimana», la partita se c'è, e «Avanza Settimana». Oltre 80 di fatica rischi un infortunio."},
  {icon:"⚽",title:"Gioca le partite",text:"Quando c'è una partita il tasto diventa «Gioca»: seguila tutta o «Gioca solo i momenti salienti». Quando l'azione arriva a te la partita si ferma: a volte ti sposti con le frecce, poi scegli la giocata."},
  {icon:"⏩",title:"Poco tempo?",text:"«Simula», accanto a «Gioca», fa giocare la partita da sola («Simula e avanza la settimana»). La freccia in basso a destra (dopo 2 partite), «Vai al prossimo momento», si ferma solo su ciò che conta. Guida: ingranaggio ⚙️. Buona carriera!"},
]:[
  /* [giro 1365 · PO-1592] la guida del primo giorno detta a chi non sa nulla: frasi piu' corte, niente «2D»/«3D» ne' «attributi»,
     stessi otto passi e stessi nomi dei tasti (guardiano guida-922). Rosso __CPM_NO_G1365 = i testi di prima. */
  {icon:"🌟",title:"Benvenuto in Korward Elite!",text:"Sei {name}, un giovane talento che sogna di diventare campione. In pochi passi ti mostriamo cosa fare dal primo giorno."},
  {icon:"🏠",title:"La Home",text:"Il tasto grande in cima è sempre la tua prossima mossa: se non sai cosa fare, premi quello. La barra in basso ti porta a Stagione, Club, Carriera, Agente e Ufficio."},
  {icon:"🏁",title:"La tua settimana",text:_g1640()?"Il primo giorno premi «Avvia Stagione»: presentazione, maglia e il resto in una schermata sola o un passo alla volta. Poi ogni settimana: «Vivi la Settimana», la partita se c'è, e «Avanza Settimana».":"Il primo giorno premi «Avvia Stagione»: presentazione e numero di maglia arrivano uno alla volta. Poi ogni settimana: «Vivi la Settimana» (allenamento e scelte), la partita se c'è, e «Avanza Settimana» per passare alla successiva."},
  {icon:"⚽",title:"Gioca le partite",text:"Quando c'è una partita il tasto in cima diventa «Gioca». Puoi seguirla tutta, con la cronaca, oppure scegliere «Gioca solo i momenti salienti»: giochi solo le tue azioni e il resto scorre veloce."},
  {icon:"🎯",title:"I momenti salienti",text:"Quando l'azione arriva a te la partita si ferma e decidi tu: a volte prima ti sposti con le frecce, poi scegli la giocata coi tasti in basso. Riesce più spesso se è adatta a te e al punto del campo in cui sei."},
  {icon:"⏩",title:"Avanzamento veloce",text:_g1640()?"Hai poco tempo? «Simula», accanto a «Gioca», fa giocare la partita da sola («Simula e avanza la settimana»). La freccia in basso a destra, «Vai al prossimo momento», va avanti da solo e si ferma solo su partite, scelte e offerte importanti"+(typeof window!=="undefined"&&window.__CPM_NO_G2254?".":" (compare dopo 2 partite)."):"Hai poco tempo? «Simula e avanza la settimana», accanto al tasto in cima, fa giocare la partita da sola. «Vai al prossimo momento» va avanti da solo e si ferma solo su partite, scelte e offerte importanti."},
  {icon:"💪",title:"Allenamento e fatica",text:"Vivendo le settimane cresci. Tieni d'occhio la fatica: oltre 80 rischi un infortunio e salti le partite."},
  {icon:"💰",title:"Mercato e offerte",text:"Ogni tanto altri club ti cercano: guarda quanto giocheresti, quanto cresceresti e il prestigio del club. Puoi sempre rifiutare. Rivedi questa guida dall'ingranaggio ⚙️ in alto a destra. Buona carriera!"},
])):[
  {icon:"🌟",title:"Benvenuto in Korward Elite!",text:"Sei {name}, un giovane talento con il sogno di diventare campione. Ogni settimana conta — allenati, gioca le partite e scrivi la tua storia."},
  {icon:"📋",title:_no190("A")?"La Dashboard":"La Home",text:_no190("A")?"Qui trovi statistiche, obiettivi e la tua settimana. La barra in basso ti porta su Stagione (classifica, calendario e coppe), Club, Carriera, Agente e Opzioni.":"Qui trovi statistiche, obiettivi e la tua settimana. La barra in basso ti porta su Stagione (classifica, calendario e coppe), Club, Carriera, Agente e Ufficio."},/* [7.331.0 collaudo PO «il wizard va aggiornato»] via i nomi inglesi di tab che non esistono più */
  {icon:"⚽",title:"Gioca le Partite",text:"Quando in settimana c'è una partita, il tasto GIOCA ti porta in campo: vivi i momenti decisivi in 3D e decidi tu il risultato. Ogni gol, assist e trofeo resta nel tuo diario di carriera."},/* [7.331.0 collaudo PO «le partite non si possono saltare, non è corretta la scritta»] */
  {icon:"💪",title:"Allenamento Automatico",text:"Ogni settimana il mister prepara il piano di allenamento. Avanza la settimana per ricevere il suo feedback e far crescere i tuoi attributi."},
  {icon:"⚡",title:"Fatica & Infortuni",text:"Tieni d'occhio la barra FATICA: oltre 80 rischi un infortunio e salti le partite. Il mister inserisce sessioni di recupero quando serve — fidati del suo piano."},
  {icon:"💰",title:"Mercato & Offerte",text:"Ogni tanto arrivano offerte di trasferimento. Valuta minutaggio, crescita e prestigio del club prima di decidere. Puoi sempre rifiutare. Ora sei pronto — buona carriera!"},
];
const BENVENUTO2654={icon:"🌟",title:"Benvenuto, {name}!",text:"Il tasto grande in cima è sempre la tua prossima mossa: se non sai cosa fare, premi quello. La guida completa è nell'ingranaggio ⚙️."};
/* [giro 2794] i nomi dei posti nei testi: col filo «Agente», «Ufficio» e «Home» non esistono piu' come schede */
function luogo2794(t){if(typeof t!=="string"||!_F2794())return t;
  return t.replace(/nella scheda Agente|in Agente/g,"in Affari").replace(/(alla )?scheda Agente/g,(m,a)=>a?"ad Affari":"in Affari").replace(/dal Procuratore\b/g,"in Affari").replace(/nell'Ufficio/g,"in Affari").replace(/dall'Ufficio/g,"da Affari")
    .replace(/(nella|in) Home\b/g,"in Adesso").replace(/alla Home\b/g,"ad Adesso").replace(/in Carriera › Nazionale/g,"in Tu › Nazionale").replace(/li ritrovi in Carriera/g,"li ritrovi in Squadra").replace(/apri il Profilo/g,"apri Tu").replace(/nel Profilo/g,"in Tu").replace(/, in cima(?=\.|$)/g,"");}
/* [giro 2794] la stessa guida detta per «Il filo»: Gioca e freccia in basso, quattro schede. Si legge al momento: l'interruttore puo' cambiare. */
const BENVENUTO2794={icon:"🌟",title:"Benvenuto, {name}!",text:"Il tasto bianco in basso è sempre la tua prossima mossa: se non sai cosa fare, premi quello. In cima vedi la stagione, settimana per settimana."};
const PASSI2794=[
  {icon:"🌟",title:"Benvenuto in Korward Elite!",text:"Sei {name}, un giovane talento. In «Adesso» vedi una cosa alla volta: prima quello che devi decidere, poi la prossima partita. Il tasto bianco in basso è sempre la tua prossima mossa."},
  {icon:"🗓️",title:"La stagione in cima",text:"Ogni casella è una settimana: tocca quella che ti interessa per vedere partita e risultato. «Tienila per dopo» lascia una scelta in sospeso fino alla settimana successiva."},
  {icon:"⚽",title:"Gioca le partite",text:"Seguila tutta o «Gioca solo i momenti salienti». Quando il pallone arriva a te la partita si ferma e scegli tu la giocata."},
  {icon:"⏩",title:"Vai avanti nel tempo",text:"«Salta settimane», in basso a destra: scegli tu quante. Alle cose piccole risponde il gioco e poi te le racconta; su quelle che contano si ferma."},
  {icon:"🧭",title:"Tu, Squadra, Affari",text:"«Tu»: forma, numeri e storia. «Squadra»: classifica, calendario, coppe e rosa. «Affari»: contratto, offerte e soldi. Opzioni e guida: l'ingranaggio in alto a destra. Buona carriera!"},
];
const _passi2794=()=>_F2794()?PASSI2794:TUTORIAL_STEPS;
function TutorialOverlay({name,step,onNext,onSkip,rivista,player,onParti,onPassi}){
  /* [giro 2654] all'arrivo in Home una scheda sola; la guida intera (le schede di sempre) si apre dall'ingranaggio */
  const _una2654=_g2654()&&_g922()&&!rivista;
  if(_una2654&&onParti&&_g3000(3003))return <Arrivo3003 player={player} onParti={onParti} onPassi={onPassi}/>;/* [giro 3003] */
  const s=_una2654?(_F2794()?BENVENUTO2794:BENVENUTO2654):(_passi2794()[step]||_passi2794()[0]);
  const isLast=_una2654||step===_passi2794().length-1;
  const txt=s.text.replace(/\{name\}/g,name||"Campione");
  const ttl=s.title.replace(/\{name\}/g,name||"Campione");
  return(
    <div style={{position:"fixed",inset:0,background:finestraOn230()?TH.scrim:"rgba(0,0,0,0.78)",zIndex:9999,display:"flex",alignItems:"flex-end",justifyContent:"center",padding:"0 12px 90px"}}>
      <div data-cpm="finestra230" data-guida922={_g922()?String(step):undefined} style={{padding:"26px 22px 20px",maxWidth:400,width:"100%",...(finestraOn230()?finestraStd():{background:TH.card,border:`2px solid ${TH.primary}`,borderRadius:RAD.xl,boxShadow:"0 10px 50px rgba(0,0,0,0.6)"})}}>
        <div style={{fontSize:40,textAlign:"center",marginBottom:8}}>{s.icon}</div>
        <div style={{fontWeight:800,fontSize:FS.subhead,color:TH.text,textAlign:"center",marginBottom:8}}>{ttl}</div>
        <div style={{fontSize:FS.body,color:TH.muted,textAlign:"center",lineHeight:1.65,marginBottom:18}}>{txt}</div>
        {/* step dots */}
        <div style={{display:_una2654?"none":"flex",gap:6,justifyContent:"center",marginBottom:12}}>
          {_passi2794().map((_,i)=>(
            <div key={i} style={{width:i===step?22:8,height:8,borderRadius:RAD.xs,background:i===step?TH.primary:i<step?TH.success:TH.cardBorder,transition:"width 0.2s"}}/>
          ))}
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <button data-cpm="tutorial-salta" onClick={onSkip} style={{display:_una2654?"none":undefined,background:"none",border:"none",color:TH.faint,fontSize:FS.small,cursor:"pointer",padding:(_tocco292()||!_no115("25"))?"14px 12px":"8px 4px",minHeight:_no115("25")?undefined:44,minWidth:_no115("25")?undefined:44,textDecoration:"underline",whiteSpace:"nowrap"}}>Salta</button>{/* [giro 115 G184-25] 44 px anche sul telefono (era 38x34) */}
          <button data-cpm="tutorial-avanti" onClick={onNext} style={{flex:1,background:_no115("25")?TH.primary:TINTE.testo,color:_no115("25")?"#fff":TINTE.bg,border:"none",borderRadius:RAD.md,padding:"13px 0",fontWeight:800,fontSize:FS.bodyLg,cursor:"pointer",letterSpacing:"0.02em"}}>
            {isLast?(rivista?"Torna al gioco":"Inizia la carriera! 🚀"):"Avanti →"}
          </button>
        </div>
      </div>
    </div>
  );
}
/* Sprint 217 — MilestoneCelebrationModal: overlay per milestone big (g50,g100,m100,ovr90) */
function MilestoneCelebrationModal({milestone:_m0,onDismiss}){
  useMomento3514(_m0?(/record/i.test(_m0.txt||'')?'career.record':/❌|💔|spezzat|mancat|tradit/i.test(_m0.txt||'')?'notify.neg172':'career.milestone'):null);
  const milestone=_F2794()?{..._m0,color:TINTE.oro}:_m0;/* [giro 2943] un oro solo per tutte le tappe: prima rosso, viola o verde secondo la tappa */
  const _f97=_F2794();React.useEffect(()=>{if(_f97)return;/* [giro 2797] si chiude da te: sparendo da sola, il dito finiva su «Tienila per dopo» della carta sotto */const t=setTimeout(onDismiss,4500);return()=>clearTimeout(t);},[]);
  const icon=milestone.txt.split(" ")[0];
  const title=milestone.txt.split(" ").slice(1).join(" ");
  return(
    <div data-cpm="traguardo3598" onClick={onDismiss} style={{position:"fixed",inset:0,background:_f97?`radial-gradient(90% 60% at 50% 34%, ${milestone.color}30, ${TINTE.bg} 72%), ${TINTE.bg}`:"rgba(0,0,0,0.88)",zIndex:10000,display:"flex",alignItems:"center",justifyContent:"center",padding:20,cursor:"pointer"}}>
      <div style={{textAlign:"center",maxWidth:320,width:"100%"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:68,marginBottom:8,color:_f97?TINTE.oro:undefined,filter:_f97?undefined:`drop-shadow(0 0 18px ${milestone.color}aa)`}}>{icon}</div>
        <div style={{fontSize:FS.title,fontWeight:900,color:"#fff",marginBottom:8,lineHeight:1.25,textShadow:_f97?undefined:`0 2px 20px ${milestone.color}`}}>{title}</div>
        {milestone.sub&&<div style={{fontSize:FS.body,color:"rgba(255,255,255,0.72)",marginBottom:20,lineHeight:1.6,padding:"0 8px"}}>{milestone.sub}</div>}
        {milestone.festa&&<div data-cpm="festa-435" style={{display:"flex",gap:SP.md,alignItems:"center",textAlign:"left",background:"rgba(255,255,255,0.08)",borderRadius:RAD.md,padding:"10px 12px",marginBottom:20}}>
          {milestone.maglia&&<div style={{flex:"0 0 56px"}}><Maglia435 c={milestone.maglia.c} c2={milestone.maglia.c2} gol={milestone.gol} size={56}/></div>}
          <div style={{fontSize:FS.small,color:"rgba(255,255,255,0.85)",lineHeight:1.45}}>🎆 {milestone.festa}</div></div>}
        <div style={{width:72,height:3,background:milestone.color,borderRadius:RAD.pill,margin:"0 auto 20px",boxShadow:_f97?undefined:`0 0 14px ${milestone.color}`}}/>
        <button onClick={onDismiss} style={{background:_f97?TINTE.testo:milestone.color,color:_f97?TINTE.bg:"#fff",border:"none",borderRadius:RAD.md,padding:"13px 32px",fontWeight:800,fontSize:FS.bodyLg,cursor:"pointer",letterSpacing:"0.02em",fontFamily:"inherit"}}>{_f97?"Continua":"🎉 Fantastico!"}</button>
        {!_f97&&<div style={{fontSize:FS.caption,color:"rgba(255,255,255,0.35)",marginTop:10}}>Tocca per chiudere</div>}
      </div>
    </div>
  );
}
/* [7.999.127] TrainPanel eliminato con la vista «Allenamento» (decisione PO 03/10): era raggiungibile solo dal tab "training", che nessun bottone apriva. */
// MIGRAZIONE SAVE (estratta da CareerApp, A1/#50): pura, testabile, byte-identica al blocco originale.
//   player -> {player, changed}. Backfill per-campo. Esposta come window.__CPM_MIGRATE per il test save-compat.
/* [giro 190 · PO-380c] vedi la nota in fondo a migratePlayer. Pura: restituisce {p,n} (n = parole sostituite). */
const _NOMI_PROPRI190=new Set(["Kylian","Bukayo","Erling","Vinicius","Pedri","Neymar"]);
function pulisciNomiReali190(pl){
  /* il nome dell'EROE l'ha scelto il giocatore: le sue parole non si toccano mai, ne' nel nome ne' nei testi che lo citano */
  const _mio=String((pl&&pl.name)||"");const lista=(typeof _CR_PLAYERS!=="undefined"?_CR_PLAYERS:[]).filter(w=>_mio.indexOf(w)<0).sort((a,b)=>b.length-a.length);if(!lista.length)return{p:pl,n:0};
  const L="A-Za-zÀ-ÖØ-öø-ÿ";const rx=new RegExp("(^|[^"+L+"])("+lista.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?![" + L + "])","g");
  const map={};const nuovo=(w)=>{if(map[w])return map[w];const h=Math.abs(hashStr("g190|"+w));const ar=_NOMI_PROPRI190.has(w)?RIVAL_FIRST:(typeof _CR_COACHES583!=="undefined"&&_CR_COACHES583.indexOf(w)>=0&&typeof COACH_NAMES!=="undefined")?COACH_NAMES:RIVAL_LAST;/* [giro 583 PO-767] un allenatore reale diventa un cognome dei mister inventati */let c=ar[h%ar.length];
    if(lista.indexOf(c)>=0)c=ar[(h+1)%ar.length];return(map[w]=c);};
  let n=0;const giro=(v,d)=>{if(d>8)return v;
    if(typeof v==="string"){if(!rx.test(v)){rx.lastIndex=0;return v;}rx.lastIndex=0;return v.replace(rx,(m,a,w)=>{n++;return a+nuovo(w);});}
    if(Array.isArray(v)){let cambio=false;const o=v.map(x=>{const y=giro(x,d+1);if(y!==x)cambio=true;return y;});return cambio?o:v;}
    if(v&&typeof v==="object"){let cambio=false;const o={};for(const k of Object.keys(v)){const y=giro(v[k],d+1);if(y!==v[k])cambio=true;o[k]=y;}return cambio?o:v;}
    return v;};
  const out=giro(pl,0);return{p:out,n};}
if(typeof window!=='undefined'){window.__CPM_NOMI190={pulisci:pulisciNomiReali190};}
function migratePlayer(player){if(typeof window!=="undefined"&&window.__CPM_NO_G1516)return{player,changed:false};/* [giro 1516] rosso del guardiano salvataggi-1516: migrazione spenta */
    let changed=false;
    let newP={...player};
    // Sprint 174 (moved first): refresh U18 club data before getLeagueClubs runs
    if((newP.proStatus||"u18")==="u18"&&newP.club&&!["Primavera 1","Primavera 2"].includes(newP.club.lg)){
      const _fc=ALL_U18_CLUBS.find(c=>c.id===newP.club.id);
      if(_fc){newP={...newP,club:_fc};changed=true;}
    }
    // [6.28.0 collaudo PO «primavera 2 con 36 squadre»] REPAIR save PRO rotto: la transizione U18→pro poteva
    //   lasciare la LEGA U18 ("Primavera 1/2") sul club senior → getLeagueClubs cadeva sul fallback nazionale
    //   (lega a 36 squadre, divisioni mescolate: "Modena con l'Inter", "calendario contro l'Inter"). Rimappa alla
    //   lega SENIOR reale (dall'id: P1→Lega A, P2→Lega B) e rigenera il calendario coerente (il vecchio aveva
    //   avversari di altre divisioni). Le standings le ricostruisce già il blocco sotto (length ≠ lc.length).
    if((newP.proStatus||"u18")==="pro"&&newP.club&&["Primavera 1","Primavera 2"].includes(newP.club.lg)){
      const _scFix=CLUBS.find(c=>c.id===newP.club.id);
      const _lgFix=(_scFix&&_scFix.lg)||(newP.club.lg==="Primavera 1"?"Lega A":"Lega B");
      newP={...newP,club:{...newP.club,lg:_lgFix,isU18:false}};
      const _seedFix28=((newP.season||1)*777+hashStr(newP.club.id||"club"))>>>0;
      const _lcFix28=getLeagueClubs(newP);
      newP={...newP,standings:initStandings(_lcFix28),calendar:generateSeasonCalendar(newP.club,_lcFix28,_seedFix28)};
      changed=true;
    }
    const lc=getLeagueClubs(newP);
    // [6.36.0 STAB-12] RICONCILIA la classifica invece di AZZERARLA: prima un semplice mismatch di dimensione
    //   del pool (es. getLeagueClubs cambia conteggio tra versioni) resettava a zero tutta la stagione IN CORSO
    //   (classifica irraggiungibile, progresso perso). Ora preserva le righe esistenti per id (played/pts/gf/ga…),
    //   crea a zero SOLO i club nuovi del pool e scarta gli extra → la stagione in corso sopravvive. Idempotente
    //   (dopo la riconciliazione length===lc.length e il club è presente → non riscatta). Se non c'è NULLA da
    //   preservare (nessuna riga, o il club dell'eroe assente = pool completamente diverso) l'esito coincide con
    //   una ricostruzione pulita.
    /* [7.999.102 collaudo PO 01/10: classifica ferma a 26 partite con il calendario alla 34a] per i professionisti la lega della stagione
       e' quella del CALENDARIO (src/09 rebuildStandingsFromCalendar). Se la classifica non ha le stesse squadre, o una squadra ha
       meno partite del club dell'eroe in calendario, si ricostruisce dalle giornate giocate. Rosso __CPM_NO_CLASSIFICA102. */
    if((newP.proStatus||"u18")==="pro"&&!(typeof window!=='undefined'&&window.__CPM_NO_CLASSIFICA102)){try{
      const _cl102=leagueClubsFromCalendar(newP);
      if(_cl102){const _ids102=new Set(_cl102.map(c=>c.id));const _st102=newP.standings||[];
        const _nPl102=(newP.calendar||[]).filter(m=>m&&!m.type&&m.played&&m.result).length;
        const _diff102=_st102.length!==_cl102.length||_st102.some(r=>!_ids102.has(r.id));
        const _myRow102=_st102.find(r=>r.id===(newP.club&&newP.club.id));
        const _short102=!_myRow102||(_myRow102.played|0)<_nPl102||_st102.some(r=>(r.played|0)<_nPl102-1);
        if(_diff102||_short102){const _rb102=rebuildStandingsFromCalendar(newP);
          if(_rb102){newP={...newP,standings:_rb102};changed=true;try{if(typeof window!=='undefined')window.__CPM_CLASSIFICA102={prima:_st102.length,dopo:_rb102.length,giocate:_nPl102,motivo:_diff102?'squadre':'partite'};}catch(_e){}}}}
    }catch(_e102){}}
    const _lc102=((newP.proStatus||"u18")==="pro"&&!(typeof window!=='undefined'&&window.__CPM_NO_CLASSIFICA102)&&leagueClubsFromCalendar(newP))||lc;
    const _clubInStandings=(newP.standings||[]).some(s=>s.id===newP.club?.id);
    if(!newP.standings||newP.standings.length===0||newP.standings.length!==_lc102.length||!_clubInStandings){
      const _stById={};(newP.standings||[]).forEach(s=>{if(s&&s.id!=null)_stById[s.id]=s;});
      const _reconciled=_lc102.map(c=>_stById[c.id]||{...c,played:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0,pts:0});
      newP={...newP,standings:_reconciled};
      changed=true;
    }
    if(!newP.calendar||newP.calendar.length===0){
      const seed=(newP.season||1)*777+hashStr(newP.club?.id||newP.club?.n||"u18");
      newP={...newP,calendar:generateSeasonCalendar(newP.club||{id:"u18",n:"U18"},lc,seed)};
      changed=true;
    }
    // Sprint 176: fix calendar with old "U18" names or wrong-pool opponents (e.g. P1 clubs in P2 league)
    if(newP.calendar&&newP.calendar.length>0&&(newP.proStatus||"u18")==="u18"){
      const _lcIds176=new Set(lc.map(c=>c.id));
      const _calWrong176=(newP.calendar||[]).some(m=>!m.played&&!m.type&&m.opponentId&&(!_lcIds176.has(m.opponentId)||(m.opponentName||"").includes(" U18")));
      if(_calWrong176){
        const _seed176=(newP.season||1)*777+hashStr(newP.club?.id||"u18");
        const _freshCal176=generateSeasonCalendar(newP.club||{id:"u18"},lc,_seed176);
        const _keepCal176=(newP.calendar||[]).filter(m=>m.played||m.type==="cup"||m.type==="euro"||m.type==="euro_group");
        const _keptWks176=new Set(_keepCal176.map(m=>m.week));
        const _newLeague176=_freshCal176.filter(m=>!_keptWks176.has(m.week));
        newP={...newP,calendar:[..._keepCal176,..._newLeague176].sort((a,b)=>(a.week||0)-(b.week||0))};
        changed=true;
      }
    }
    /* [giro 13 MIG194, decisione PO 14/10] la classifica sbilanciata dalle partite dal vivo col NOME dell'avversario (CL194) si rimette
       in pari dalle giornate giocate (src/09 riparaClassifica194). Testimone window.__CPM_MIG194, rosso __CPM_NO_MIG194. */
    if(!(typeof window!=='undefined'&&window.__CPM_NO_MIG194)){const _r194=riparaClassifica194(newP);
      if(_r194){newP={...newP,standings:_r194.standings,log:[`📋 Classifica riallineata: i risultati delle tue partite di campionato giocate dal vivo non erano arrivati agli avversari (gol fatti ${_r194.prima.gf}, subiti ${_r194.prima.ga}). Rifatta dalle ${_r194.giornate} giornate giocate: i tuoi punti non cambiano, le partite fra le altre squadre sono state risimulate.`,...(newP.log||[])].slice(0,60)};changed=true;
        try{if(typeof window!=='undefined')window.__CPM_MIG194={prima:_r194.prima,dopo:_r194.dopo,giornate:_r194.giornate,dalVivo:_r194.dalVivo};}catch(_e){}}}
    // [6.28.0 collaudo PO «duplicazione partita, l'ho giocata poco prima»] REPAIR calendari ESISTENTI (generati
    //   prima del fix 6.27.0): riordina la parte NON giocata per non affrontare lo STESSO avversario in due
    //   giornate consecutive (andata+ritorno adiacenti). SOLO riordino degli slot week futuri: preserva le gare
    //   giocate, il set di fixture e il bilancio casa/trasferta. Verificato standalone (multiset+H/A preservati).
    if(Array.isArray(newP.calendar)&&newP.calendar.length){
      const _cal28=newP.calendar,_isLg28=m=>!m.type;
      const _futIdx28=[];_cal28.forEach((m,i)=>{if(_isLg28(m)&&!m.played)_futIdx28.push(i);});
      if(_futIdx28.length>2){
        let _lastOpp28=null;for(let i=0;i<_cal28.length;i++){if(_isLg28(_cal28[i])&&_cal28[i].played)_lastOpp28=_cal28[i].opponentId;}
        let _prob28=false,_pv28=_lastOpp28;for(const i of _futIdx28){if(_cal28[i].opponentId===_pv28){_prob28=true;break;}_pv28=_cal28[i].opponentId;}
        if(_prob28){
          const _fx28=_futIdx28.map(i=>({opponentId:_cal28[i].opponentId,opponentName:_cal28[i].opponentName,isHome:_cal28[i].isHome}));
          const _used28=new Array(_fx28.length).fill(false),_ord28=[];let _p28=_lastOpp28;
          for(let s=0;s<_futIdx28.length;s++){let pick=_fx28.findIndex((f,k)=>!_used28[k]&&f.opponentId!==_p28);if(pick<0)pick=_used28.findIndex(u=>!u);_used28[pick]=true;_p28=_fx28[pick].opponentId;_ord28.push(pick);}
          const _nc28=_cal28.slice();_futIdx28.forEach((ci,s)=>{const f=_fx28[_ord28[s]];_nc28[ci]={..._nc28[ci],opponentId:f.opponentId,opponentName:f.opponentName,isHome:f.isHome};});
          newP={...newP,calendar:_nc28};changed=true;
        }
      }
    }
    if(!newP.aiData){
      newP={...newP,aiData:{lastOpponentTactic:null,scoutReports:{},pressReports:{}}};
      changed=true;
    }
    if(!newP.trophies){
      newP={...newP,trophies:[]};
      changed=true;
    }
    if(!('transferListed' in newP)){
      newP={...newP,transferListed:false};
      changed=true;
    }
    if(!('trainedThisWeek' in newP)&&!('sessionsThisWeek' in newP)){
      newP={...newP,sessionsThisWeek:0,sessionLog:[]};
      changed=true;
    }
    if('trainedThisWeek' in newP&&!('sessionsThisWeek' in newP)){ // Sprint 50: migrate old flag
      newP={...newP,sessionsThisWeek:newP.trainedThisWeek?1:0,sessionLog:[]};
      changed=true;
    }
    if(!('diary' in newP)){ // Sprint 51
      newP={...newP,diary:[]};
      changed=true;
    }
    if(!('trainingStreak' in newP)){
      newP={...newP,trainingStreak:0,lastTrainingType:null};
      changed=true;
    }
    if(!('windowOfferUsed' in newP)){
      newP={...newP,windowOfferUsed:false};
      changed=true;
    }
    // [6.79.0 collaudo PO «ricompare la finale di coppa + loop della giornata di lega»] BONIFICA COPPA ZOMBIE:
    //   uno stato corrotto (round>4 con active e champion=false, classe pre-6.74) faceva rischedulare la FINALE
    //   a ogni mount (il repair S41 qui sotto usa min(round,4) → sempre la finale) e la voce di coppa pendente
    //   teneva in OSTAGGIO l'avanzamento settimana (_pendingOther) → la giornata di lega si riproponeva in loop.
    //   (a) round>4 ⇒ la coppa è FINITA: chiudila onestamente (campione se la finale risulta vinta nei results);
    //   (b) coppa chiusa (champion/eliminated/non attiva) ⇒ NESSUNA gara di coppa non giocata può restare in calendario.
    if((newP.proStatus||"u18")==="pro"&&newP.cup&&newP.cup.active&&(newP.cup.round||1)>4){
      const _zcWon=(newP.cup.results||[]).some(r=>(r.round||0)>=4&&r.won);
      newP={...newP,cup:{...newP.cup,active:false,champion:_zcWon,eliminated:!_zcWon}};changed=true;
    }
    if((newP.proStatus||"u18")==="pro"&&(newP.calendar||[]).some(m=>m.type==="cup"&&!m.played)&&newP.cup&&(!newP.cup.active||newP.cup.eliminated||newP.cup.champion)){/* cup ASSENTE ⇒ conservativo: non toccare (INV-CALHEAL) */
      newP={...newP,calendar:(newP.calendar||[]).filter(m=>!(m.type==="cup"&&!m.played))};changed=true;
    }
    // [6.91.0 collaudo PO «di nuovo ripetizione nel calendario, l'ho già giocata!»] FIXTURE DI LEGA DUPLICATA:
    //   in un girone andata/ritorno corretto ogni coppia (avversario, sede) esiste UNA volta sola → una voce di
    //   LEGA non giocata che duplica una fixture GIÀ GIOCATA (stesso avversario, stessa sede, stessa stagione)
    //   è corruzione (desync di marcatura/repair storici) e non va MAI ri-servita: bonificata qui.
    {const _lgPlayed91=(newP.calendar||[]).filter(m=>!m.type&&m.played);
     if(_lgPlayed91.length){
       const _pk91=new Set(_lgPlayed91.map(m=>(m.opponentId||m.opponentName||"?")+"|"+(m.isHome?"H":"A")));
       const _cal91=(newP.calendar||[]).filter(m=>!(!m.type&&!m.played&&_pk91.has((m.opponentId||m.opponentName||"?")+"|"+(m.isHome?"H":"A"))));
       if(_cal91.length!==(newP.calendar||[]).length){newP={...newP,calendar:_cal91};changed=true;}
     }}
    // [6.98.0 collaudo PO «di nuovo il loop nelle ultime partite»] HEAL 2: se lo STORICO stagionale ha già 2 gare
    //   di lega contro un avversario (andata+ritorno giocati), qualsiasi voce di LEGA non giocata contro di lui
    //   è stantia (fixture giocata ma mai marcata, classe pre-6.91) → rimossa. matchHistory è stagionale ⇒ il
    //   conteggio riparte pulito a ogni rollover.
    {const _mh98=(newP.matchHistory||[]).filter(h=>!h.cup&&!h.euro);
     if(_mh98.length){
       const _cnt98={};_mh98.forEach(h=>{const k=h.opponent||"?";_cnt98[k]=(_cnt98[k]||0)+1;});
       const _cal98=(newP.calendar||[]).filter(m=>!(!m.type&&!m.played&&(_cnt98[m.opponentName||"?"]||0)>=2));
       if(_cal98.length!==(newP.calendar||[]).length){newP={...newP,calendar:_cal98};changed=true;}
     }}
    /* [7.210.0 collaudo PO «bug partita già giocata, pareggiata 2 a 2!»] HEAL 3: la voce di LEGA non giocata
       la cui gara risulta GIÀ NELLO STORICO stagionale (stessa settimana + stesso avversario, oppure stesso
       avversario + stessa sede per le entry che portano la sede) è stantia — giocata e mai marcata — e va
       rimossa dal calendario, non solo saltata a runtime. Completa HEAL 1 (gemella nel calendario) e HEAL 2
       (due gare contro lo stesso club), che non vedevano il PRIMO incrocio. */
    {const _sn210=newP.season||1;
     const _h210=(newP.matchHistory||[]).filter(h=>h&&!h.cup&&!h.euro&&!h.national&&(h.season||1)===_sn210);
     if(_h210.length){
       const _wk210=new Set(_h210.map(h=>(h.week||0)+"|"+(h.opponent||"?")));
       const _sd210=new Set(_h210.filter(h=>h.isHome!=null).map(h=>(h.opponent||"?")+"|"+(h.isHome?"H":"A")));
       const _c210=(newP.calendar||[]).filter(m=>!(!m.type&&!m.played&&(
         _wk210.has((m.week||0)+"|"+(m.opponentName||"?"))||_sd210.has((m.opponentName||"?")+"|"+(m.isHome?"H":"A")))));
       if(_c210.length!==(newP.calendar||[]).length){newP={...newP,calendar:_c210};changed=true;}
     }}
    /* [7.302.0 collaudo PO «bug grave! partita già giocata. bug già segnalato diverse volte!»] HEAL 4 —
       l'invariante che non dipende da nessuna chiave sporcabile: il calendario ha UNA voce per numero di
       GIORNATA, quindi una voce di lega NON giocata che porta un numero di giornata GIÀ giocato è un
       duplicato, punto. Bonifica il save invece di limitarsi a saltarlo a runtime (guardia D). */
    {const _pmd302=new Set((newP.calendar||[]).filter(m=>m&&m.played&&!m.type&&m.matchday!=null).map(m=>m.matchday));
     if(_pmd302.size){
       const _c302=(newP.calendar||[]).filter(m=>!(!m.type&&!m.played&&m.matchday!=null&&_pmd302.has(m.matchday)));
       if(_c302.length!==(newP.calendar||[]).length){newP={...newP,calendar:_c302};changed=true;}
     }}
    /* [7.312.0 collaudo PO «un'altra volta stesso bug… le partite possono essere simulate, giocate NON deve
       piu' ricapitare. E' grave»] SEED del registro persistente delle giornate giocate. Il registro nasce
       vuoto sui salvataggi esistenti: qui viene riempito con tutto cio' che il save gia' sa di aver giocato —
       le voci di calendario marcate (qualunque competizione) — cosi' la guardia (F) e' attiva dal primo
       caricamento e non solo dalla prima gara successiva all'aggiornamento. Campo lazy, nessun bump. */
    {const _sn312=newP.season||1;
     const _seed312=(newP.calendar||[]).filter(m=>m&&m.played&&m.matchday!=null).map(m=>m.matchday);
     const _cur312=(newP.playedMd&&newP.playedMd.s===_sn312&&Array.isArray(newP.playedMd.md))?newP.playedMd.md:[];
     const _mrg312=[...new Set([..._cur312,..._seed312])];
     if(_mrg312.length!==_cur312.length||!newP.playedMd||newP.playedMd.s!==_sn312){newP={...newP,playedMd:{s:_sn312,md:_mrg312}};changed=true;}}
    // S41: migrate old saves — add current cup round to calendar if missing
    if((newP.proStatus||"u18")==="pro"&&newP.cup?.active&&!newP.cup?.eliminated&&!newP.cup?.champion&&(newP.cup.round||1)<=4&&!(newP.calendar||[]).some(md=>md.type==="cup"&&!md.played)){
      const _m41RW=coppaW728();const _m41RN=["","Ottavi di Finale","Quarti di Finale","Semifinale","FINALE"];
      const _m41cr=Math.min(newP.cup.round||1,4);const _m41wk=_m41RW[_m41cr];
      /* [7.473.0] e la sorgente si tappa dove nasce: se il turno ha gia' il suo risultato, non c'e'
         niente da ricreare — la coppa e' semplicemente finita e lo stato va chiuso, non riaperto. */
      if(!(typeof window!=='undefined'&&window.__CPM_NO473)&&(newP.cup.results||[]).some(r=>r&&r.round===_m41cr)){
        const _w41=(newP.cup.results||[]).find(r=>r&&r.round===_m41cr);
        newP={...newP,cup:{...newP.cup,active:false,champion:!!(_w41&&_w41.won&&_m41cr>=4),eliminated:!(_w41&&_w41.won)}};changed=true;
      }else{
      // [5.93.0 BIL-7] la week standard del turno può essere GIÀ PASSATA (save post-trasferimento pre-5.93):
      //   fallback sulla prima week libera ≤37; niente spazio → la coppa si chiude onestamente.
      const _m41wkEff=(function(){const u=new Set((newP.calendar||[]).filter(m=>!m.played).map(m=>m.week));if(_g728())return settCoppa728(newP.calendar,_m41cr,(newP.week||1)+1);/* [giro 728] */let w=Math.max(_m41wk||9,(newP.week||1)+1)-1;do{w++;}while(w<=37&&u.has(w));return w<=37?w:null;})();
      if(_m41wkEff){
        const _m41lc=getLeagueClubs(newP);
        const _m41bc=(newP.cup.bracket||[]).map(id=>_m41lc.find(c=>c.id===id||c.n===id)).filter(Boolean);
        const _m41used=(newP.cup.results||[]).map(r=>r.opponent);
        const _m41opp=pick(_m41bc.filter(c=>c.id!==newP.club?.id&&c.n!==newP.club?.n&&!_m41used.includes(c.n)))||pick(_m41bc.filter(c=>c.id!==newP.club?.id))||pick(_m41lc.filter(c=>c.id!==newP.club?.id&&c.n!==newP.club?.n));// [5.93.0 BIL-7] bracket di un'altra lega → ri-pesca nel pool corrente
        if(_m41opp){newP={...newP,calendar:[...(newP.calendar||[]),{matchday:990+_m41cr/* [7.473.0] era un 990 PIATTO, uguale per tutti e quattro i turni — mentre ogni altro ramo che crea una voce di coppa scrive `990+turno` (r.~29698, ~30176). Col numero piatto il registro delle giornate committate, che indicizza per `matchday`, vedeva UN SOLO numero per l'intera coppa: bastava aver giocato gli ottavi perche' ogni turno successivo risultasse gia' committato. Allineato agli altri rami. */,week:_m41wkEff,opponentId:_m41opp.id,opponentName:_m41opp.n||_m41opp.name,isHome:true,played:false,result:null,type:"cup",competition:"Coppa Nazionale",cupRound:_m41cr,cupRoundName:_m41RN[_m41cr]}]};changed=true;}
      }else{newP={...newP,cup:{...newP.cup,active:false,eliminated:true}};changed=true;}
      }
    }
    // [7.108.0 collaudo PO «è la semifinale, non la finale»] HEAL: le voci euro KO auto-simulate pre-7.108 avevano
    //   cupRoundName sfasato (es. i QUARTI etichettati «Semifinale») per il binario final?"Finale":"Semifinale".
    //   Ricalcola l'etichetta dal campo AFFIDABILE euroPhase (invariata la programmazione: solo il nome del turno).
    {const _EPN={r16:"Ottavi di Finale",quarti:"Quarti di Finale",sf:"Semifinale",final:"Finale"};let _relbl=false;
     const _calR=(newP.calendar||[]).map(m=>(m&&m.type==="euro"&&m.euroPhase&&_EPN[m.euroPhase]&&m.cupRoundName!==_EPN[m.euroPhase])?(_relbl=true,{...m,cupRoundName:_EPN[m.euroPhase]}):m);
     if(_relbl){newP={...newP,calendar:_calR};changed=true;}}
    // [6.64.0 collaudo PO «mi ripropone la semifinale di UCL»] CLEAN dei duplicati/voci euro KO STANTIE: in un save
    //   con la Coppa Europea in fase KO, rimuovi le voci euro NON giocate di un turno GIÀ SUPERATO (euroPhase prima
    //   di euro.phase nell'ordine r16<quarti<sf<final) → una carriera lunga poteva accumularle e farle ripresentare.
    if((newP.proStatus||"u18")==="pro"&&newP.euro?.active&&newP.euro?.phase&&["quarti","sf","final","champion","eliminated"].includes(newP.euro.phase)){
      const _koOrd={r16:0,quarti:1,sf:2,final:3,champion:4,eliminated:4};
      const _curIdx=_koOrd[newP.euro.phase];
      const _before=(newP.calendar||[]).length;
      const _cleaned=(newP.calendar||[]).filter(m=>!(m.type==="euro"&&!m.played&&(_koOrd[m.euroPhase]!=null)&&_koOrd[m.euroPhase]<_curIdx));
      if(_cleaned.length!==_before){newP={...newP,calendar:_cleaned};changed=true;}
    }
    /* [7.291.0 collaudo PO «ho cambiato squadra, la classifica di Champions e' sbagliata, una delle due e'
       proprio la mia ex squadra»] BONIFICA: girone che contiene il TUO STESSO CLUB. Chi ha gia' cambiato
       maglia con la campagna in corso si ritrova nel salvataggio un avversario omonimo — la classifica mostra
       due volte la stessa squadra e l'ex sparisce. Al posto suo entra la squadra che hai appena lasciato
       (dalla cronologia); se la cronologia non basta, un club dello stesso tier pescato in modo seedato.
       Riscrive anche le gare non giocate e i risultati archiviati che portavano quel nome. */
    if((newP.proStatus||"u18")==="pro"&&newP.club&&newP.euro&&(newP.euro.groupOpponents||[]).length){
      const _mc=newP.club,_go=(newP.euro.groupOpponents||[]).slice();
      const _self=_go.findIndex(o=>o&&((o.id&&o.id===_mc.id)||(o.n&&o.n===_mc.n)));
      if(_self>=0){
        const _prev=[...(newP.history||[])].reverse().find(h=>h&&h.clubId&&h.clubId!==_mc.id);
        let _sub=_prev?CLUBS.find(c=>c.id===_prev.clubId):null;
        if(!_sub){/* nessuna cronologia utile: un avversario dello stesso livello, seedato e mai duplicato */
          const _used=new Set([_mc.id,..._go.map(o=>o&&o.id)]);
          const _pool=CLUBS.filter(c=>!c.isU18&&!_used.has(c.id)&&c.lg!==_mc.lg&&Math.abs((c.p||60)-(_mc.p||60))<=12);
          if(_pool.length)_sub=_pool[Math.abs(hashStr((_mc.id||"x")+"|euroself|"+(newP.season||1)))%_pool.length];
        }
        if(_sub){
          const _so={id:_sub.id,n:_sub.n,a:_sub.a,p:_sub.p,c:_sub.c,c2:_sub.c2,nat:_sub.nat,lg:_sub.lg};
          _go[_self]=_so;
          newP={...newP,euro:{...newP.euro,groupOpponents:_go,
              groupResults:(newP.euro.groupResults||[]).map(r=>(r&&r.opp===_mc.n)?{...r,opp:_so.n}:r)},
            calendar:(newP.calendar||[]).map(m=>(m&&(m.type==="euro_group"||m.type==="euro")&&!m.played&&((m.opponentId&&m.opponentId===_mc.id)||(m.opponentName&&m.opponentName===_mc.n)))
              ?{...m,opponentId:_so.id,opponentName:_so.n,opponentData:_so}:m),
            log:[`🌍 Girone corretto: nella tua ex casella entra ${artClub1426(_so.n,"")} — non si gioca contro se stessi.`,...(newP.log||[])].slice(0,60)};
          changed=true;
        }
      }
    }
    /* [7.292.0 collaudo PO «continuo a vedere il cammino della coppa nazionale sbagliato!»] BONIFICA della
       COPPA che appartiene a un'ALTRA squadra. Il 7.291.0 corregge il cammino al momento del TRASFERIMENTO,
       ma chi aveva gia' cambiato maglia prima si porta dietro nel salvataggio il tabellone dell'ex club —
       senza nessun timbro, quindi il pannello non poteva nemmeno dichiararlo. Il segnale e' netto: se il
       TABELLONE non contiene il club attuale, quel cammino non e' suo. Allora si timbra col club che l'ha
       davvero disputato (dalla cronologia) e il pannello lo dice; se invece il club c'e', si timbra col suo
       id e nulla cambia a schermo. Non si RICREA il cammino al caricamento: su un salvataggio in corso
       sarebbe una manomissione, e dal prossimo trasferimento ci pensa il 7.291.0. */
    if((newP.proStatus||"u18")==="pro"&&newP.club&&newP.cup&&!newP.cup.club){
      const _cid=newP.club.id,_br=newP.cup.bracket||[];
      let _own=_cid;
      if(_br.length&&_br.indexOf(_cid)<0){
        const _pv=[...(newP.history||[])].reverse().find(h=>h&&h.clubId&&h.clubId!==_cid&&_br.indexOf(h.clubId)>=0)
          ||[...(newP.history||[])].reverse().find(h=>h&&h.clubId&&h.clubId!==_cid);
        if(_pv)_own=_pv.clubId;
      }
      newP={...newP,cup:{...newP.cup,club:_own}};changed=true;
      /* [7.293.0 #117 collaudo PO «continuo a vedere il cammino della coppa nazionale sbagliato!»] Il solo TIMBRO
         non bastava: chi aveva gia' cambiato maglia continuava a vedere, sotto «Coppa Nazionale — S.N», il
         cammino di un'altra squadra (per giunta di un'altra nazione) con tanto di tabellone. Il 7.292.0 si era
         fermato al timbro per non «manomettere» un salvataggio in corso — il collaudo dice che la prudenza qui
         produce solo una schermata che non e' tua. Quindi si fa lo STESSO di `acceptTransfer`: se il cammino e'
         di un'altra squadra e a calendario c'e' ancora spazio, la Coppa RIPARTE col club attuale dal turno che
         ci sta; se spazio non ce n'e', resta timbrato e il pannello lo dichiara senza mostrare il tabellone. */
      if(_own!==_cid){
        const _wk=newP.week||1,_CW=coppaW728(),_CN=["","Ottavi di Finale","Quarti di Finale","Semifinale","FINALE"];
        let _rd=0;for(let r=1;r<=4;r++){if(_CW[r]>_wk){_rd=r;break;}}
        const _busy=new Set((newP.calendar||[]).filter(m=>!m.played).map(m=>m.week));
        let _w=0;if(_rd&&_g728())_w=settCoppa728(newP.calendar,_rd,_wk+1)||0;/* [giro 728] */else if(_rd){for(let d=0;d<3;d++){const c=_CW[_rd]+d;if(c<=37&&!_busy.has(c)){_w=c;break;}}}
        let _pool=[];try{_pool=(getLeagueClubs(newP)||[]).filter(c=>c&&c.id!==_cid);}catch(_e){}
        if(_rd&&_w&&_pool.length){
          const _opp=_pool[Math.abs(hashStr(String(_cid)+"cupHeal293"+(newP.season||1)+_rd))%_pool.length];
          const _brNew=[_cid,..._pool.slice(0,15).map(c=>c.id)];
          newP={...newP,cup:{active:true,round:_rd,champion:false,eliminated:false,results:[],bracket:_brNew,
              cupSurvivors:_brNew.slice(0,Math.max(2,16>>(_rd-1))),nextWeek:_w,club:_cid},
            calendar:[...(newP.calendar||[]),{matchday:990+_rd,week:_w,isHome:(Math.abs(hashStr(String(_cid)+"cupHealH293"+(newP.season||1)))>>>2)%2===0,
              played:false,result:null,type:"cup",competition:"Coppa Nazionale",cupRound:_rd,cupRoundName:_CN[_rd],
              opponentId:_opp.id,opponentName:_opp.n}].sort((x,y)=>(x.week||0)-(y.week||0)),
            log:[`🏆 Coppa Nazionale: col nuovo club riparti dai ${_CN[_rd]}`,...(newP.log||[])].slice(0,60)};
        }
      }
    }
    /* [7.295.0 collaudo PO «continuo a vedere solo gli obiettivi della squadra corrente»] Il 7.293/7.294 agisce
       AL MOMENTO del trasferimento: chi la maglia l'aveva gia' cambiata resta col bersaglio pieno di un anno
       intero («Segna 20 gol» a 13/20 alla 36ª) e non vede nulla di nuovo — stessa lezione della Coppa (7.292 →
       7.293): una correzione agganciata all'evento non raggiunge chi l'evento l'ha gia' passato.
       ⚠️ Il bottino della prima parte NON e' ricostruibile da questi salvataggi: il vecchio codice azzerava
       gol/assist/presenze, `worldMemory` registra il club lasciato ma non i suoi numeri, e i gol dei provini
       stanno dentro `totalGoals` senza traccia separata — quindi qualunque «recupero» sarebbe un numero
       inventato. Qui si ripara l'unica cosa riparabile con dati veri: l'OBIETTIVO. I contatori del salvataggio
       gia' ripartono da questa maglia (li aveva azzerati il trasferimento), quindi sono per definizione
       club-scoped: basta dichiararlo e riscalare il bersaglio sulla quota di stagione giocata qui, misurata
       sulle giornate di campionato disputate dall'eroe contro quelle disputate dal club. */
    if((newP.proStatus||"u18")==="pro"&&newP.club&&(newP.seasonObjectives||[]).length&&!newP.seasonCarry
       &&(newP.offerHistory||[]).some(o=>o&&o.accepted&&o.season===(newP.season||1))
       &&(newP.seasonObjectives||[]).some(o=>o&&o.target&&o.type!=="standing"&&!o.clubScoped)){
      const _mhL=(newP.matchHistory||[]).filter(m=>m&&!m.cup&&!m.euro&&!m.national).length;
      const _row=[...(newP.standings||[])].find(t=>t&&(t.id===(newP.club.id)||(t.n||t.name)===(newP.club.n)));
      const _pl=(_row&&_row.played)||0;
      if(_pl>0&&_mhL>0&&_mhL<_pl){
        const _sh=clamp(_mhL/_pl,0.2,1);
        newP={...newP,seasonObjectives:(newP.seasonObjectives||[]).map(o=>{
          if(!o||o.type==="standing"||!o.target||o.clubScoped)return o;
          const t=Math.max(2,Math.round(o.target*_sh));
          return{...o,target:t,clubScoped:true,label:String(o.label||"").replace(/\d+/,String(t))+" col nuovo club"};})};
        changed=true;
      }
    }
    // [5.93.0 BIL-7] repair EURO: stato attivo ma NESSUNA gara in calendario (save post-trasferimento pre-5.93,
    //   es. girone 0/6 a W33) → si ri-aggiungono le gare mancanti a week libere; senza spazio → chiusura onesta.
    if((newP.proStatus||"u18")==="pro"&&newP.euro?.active&&!newP.euro?.eliminated&&!newP.euro?.champion&&!(newP.calendar||[]).some(md=>(md.type==="euro_group"||md.type==="euro")&&!md.played)){
      const _e93used=new Set((newP.calendar||[]).filter(m=>!m.played).map(m=>m.week));
      let _e93w=(newP.week||1);const _e93free=()=>{do{_e93w++;}while(_e93w<=37&&_e93used.has(_e93w));if(_e93w<=37){_e93used.add(_e93w);return _e93w;}return null;};
      const _e93=newP.euro;let _e93cal=[...(newP.calendar||[])];let _e93ok=true;
      if(_e93.phase==="group"){
        // [6.8.2] indicizza dalle voci euro_group GIÀ presenti nel calendario (non solo da groupResults)
        //   → il girone non può MAI superare groupOpponents*2 gare (niente più 7ª gara da desync).
        const _e93pl=Math.max((_e93.groupResults||[]).length,(newP.calendar||[]).filter(m=>m.type==="euro_group").length);
        const _e93tot=((_e93.groupOpponents||[]).length*2)||6;
        for(let i=_e93pl;i<_e93tot;i++){
          const opp=(_e93.groupOpponents||[])[Math.floor(i/2)];const w=opp?_e93free():null;
          if(!opp||w==null){_e93ok=false;break;}
          _e93cal.push({matchday:900+i,week:w,opponentId:opp.id,opponentName:opp.n,isHome:i%2===0,played:false,result:null,type:"euro_group",competition:_e93.competition,opponentData:opp});
        }
      }else if(_e93.phase==="r16"||_e93.phase==="quarti"||_e93.phase==="sf"||_e93.phase==="final"){
        const w=_e93free();
        const _e93minP=_e93.competition==="UCL"?82:_e93.competition==="UEL"?65:52;
        const _e93faced=[...(_e93.groupOpponents||[]).flatMap(o=>[o.id,o.n]),...(_e93.koResults||[]).flatMap(r=>[r.oppId,r.opp,r.opponent])].filter(Boolean);// [6.52.0] anche il repair KO esclude gli avversari già affrontati
        const _e93pool=CLUBS.filter(c=>((((newP.leagueOverrides||{})[c.id])||c.lg)!==(newP.club?.lg))&&!c.isU18&&c.p>=_e93minP&&!_e93faced.includes(c.id)&&!_e93faced.includes(c.n))/* [7.162.0 CAL-F9] */;
        const opp=_e93pool.length?_e93pool[Math.abs(hashStr((newP.club?.id||"x")+"eufix"+(newP.season||1)))%_e93pool.length]:null;
        const _e93phN={r16:"Ottavi di Finale",quarti:"Quarti di Finale",sf:"Semifinale",final:"Finale"}[_e93.phase];
        if(w!=null&&opp)_e93cal.push({matchday:995,week:w,opponentId:opp.id,opponentName:opp.n,isHome:true,played:false,result:null,type:"euro",competition:_e93.competition,euroPhase:_e93.phase,cupRoundName:_e93phN,opponentData:opp});
        else _e93ok=false;
      }else _e93ok=false;
      if(_e93ok)newP={...newP,calendar:_e93cal};
      else newP={...newP,euro:{..._e93,active:false,eliminated:true,phase:"eliminated"}};
      changed=true;
    }
    // [7.15.0 BUG PESANTE collaudo PO «ottavi di finale mai giocati!»] HEAL: save con girone COMPLETO (6/6) ma
    //   fase ancora "group" (zombie da frammentazione dei path pre-7.15) → applica la STESSA transizione condivisa
    //   euroGroupKOPatch: qualificato → R16 programmato (se c'è spazio ≤W37), eliminato → chiusura onesta.
    if((newP.proStatus||"u18")==="pro"&&newP.euro?.active&&newP.euro?.phase==="group"){
      const _koHeal=euroGroupKOPatch(newP);
      if(_koHeal){newP={...newP,..._koHeal};changed=true;}
    }
    // [5.95.0 QW audit CP-2/CP-3] i tornei nazionali completati lasciavano active:true PER SEMPRE
    //   → il trigger (!active) falliva e si giocava UN solo Europeo/Mondiale (e una sola Coppa delle
    //   Nazioni) per carriera. Repair dei save esistenti; i nuovi completamenti settano active:false.
    if(newP.euroMondiale?.active&&(newP.euroMondiale?.done||newP.euroMondiale?.phase==="done")){newP={...newP,euroMondiale:{...newP.euroMondiale,active:false}};changed=true;}
    // [7.41.0] host per i tornei GIÀ attivi nei save pre-7.41 (stessa formula seedata del trigger).
    //   ⚠️ migratePlayer è TOP-LEVEL: natOppPool/NAT_POOL_* vivono in CareerApp → pool INLINE (specchio 1:1
    //   delle const di CareerApp — se cambiano lì, cambiare anche qui).
    if(newP.euroMondiale?.active&&!newP.euroMondiale.host){
      const _hp41=newP.euroMondiale.type===SUD4140?SA4140:(newP.euroMondiale.type==="Mondiale")?["Italia","Spagna","Francia","Germania","Inghilterra","Portogallo","Olanda","Belgio","Brasile","Argentina"]:["Italia","Spagna","Francia","Germania","Inghilterra","Portogallo","Olanda","Belgio"];
      newP={...newP,euroMondiale:{...newP.euroMondiale,host:_hp41[hashStr((newP.nation||"Italia")+(newP.euroMondiale.type||"Europeo")+(newP.euroMondiale.season||newP.season||1)+"|host")%Math.max(1,_hp41.length)]||"Italia"}};
      changed=true;
    }
    if(newP.nationsCupQueue?.active&&newP.nationsCupQueue?.done){newP={...newP,nationsCupQueue:{...newP.nationsCupQueue,active:false}};changed=true;}
    // [6.50.0 collaudo PO «è andato in loop sulla stessa partita» / «dopo due giornate rigioco contro la stessa
    //   squadra» / «non riesco ad andare avanti»] SELF-HEAL del calendario di LEGA. Dopo N stagioni di rebuild
    //   (acceptTransfer) + repair coppa/euro, la classe round-robin poteva accumulare (a) DUE gare di lega nella
    //   STESSA settimana e (b) lo STESSO fixture avversario+sede duplicato → l'utente rigiocava la stessa squadra
    //   e, con la doppia gara a settimana, la giornata sembrava «in loop». Heal IDEMPOTENTE e SICURO:
    //     • tocca SOLO le voci di LEGA (type assente/"league") — coppa/euro INTATTE (e una gara di lega PUÒ
    //       legittimamente condividere la settimana con una di coppa/euro: la collisione vietata è SOLO lega↔lega);
    //     • non muove MAI le partite GIÀ GIOCATE (la storia è sacra);
    //     • deduplica i fixture (avversario+sede è UNICO in un doppio round-robin) e spinge in avanti le collisioni
    //       di settimana lega↔lega a una week libera ≤38.
    //   Su un calendario sano è un NO-OP → zero regressione. Guardiano: career-invariants (INV calendario lega).
    {
      const _cal50=newP.calendar||[];
      const _isLeague50=(m)=>!m.type||m.type==="league";
      const _lg50=_cal50.filter(_isLeague50);
      if(_lg50.length){
        const _fixKey50=(m)=>`${m.opponentId||m.opponentName||"?"}|${m.isHome?"H":"A"}`;
        // 1) DEDUP fixture (opp+sede): tieni la GIOCATA se c'è, altrimenti la prima per matchday; scarta le altre.
        const _seen50=new Set();let _dupRemoved50=0;
        const _lgDedup50=[..._lg50].sort((a,b)=>((a.played?0:1)-(b.played?0:1))||((a.matchday||0)-(b.matchday||0)))
          .filter(m=>{const k=_fixKey50(m);if(_seen50.has(k)){_dupRemoved50++;return false;}_seen50.add(k);return true;});
        // 2) COLLISIONI di settimana lega↔lega tra voci NON giocate: spingi le successive a una week libera ≤38.
        const _usedLgWk50=new Set();let _weekMoved50=0;
        _lgDedup50.filter(m=>m.played).forEach(m=>_usedLgWk50.add(m.week));
        const _lgClean50=[..._lgDedup50].sort((a,b)=>(a.matchday||0)-(b.matchday||0)).map(m=>{
          if(m.played)return m;
          let w=m.week||1;
          if(_usedLgWk50.has(w)){let nw=w;while(nw<=38&&_usedLgWk50.has(nw))nw++;if(nw<=38){w=nw;_weekMoved50++;}}
          _usedLgWk50.add(w);
          return w===(m.week||1)?m:{...m,week:w};
        });
        if(_dupRemoved50>0||_weekMoved50>0){
          newP={...newP,calendar:[..._cal50.filter(m=>!_isLeague50(m)),..._lgClean50]};
          changed=true;
        }
      }
    }
    if(!('seasonObjectives' in newP)){
      newP={...newP,seasonObjectives:generateSeasonObjectives(newP)};
      changed=true;
    }
    // [7.40.1 collaudo PO «valore troppo basso»] RIVALUTAZIONE una tantum dei save esistenti: la curva
    //   7.40.1 alza la scala del mercato — senza ri-àncora lo smoothing settimanale 70/30 impiegherebbe
    //   ~9 settimane a convergere. Si porta subito all'80% del ricalcolo (il resto lo fa la smoothing),
    //   con voce nelle Notizie; il piano del procuratore si rigenera sulla nuova baseline (il blocco sotto).
    if((newP.proStatus||"u18")==="pro"){
      const _cmv41=calcMarketValue(newP);
      if((newP.value||0)<_cmv41*0.5){
        const _nv41=Math.round(_cmv41*0.8*100)/100;
        const _nvS41=_nv41>=1?virgola1559(Math.round(_nv41*10)/10)+"M":Math.round(_nv41*1000)+"k";
        newP={...newP,value:_nv41,agentPlan:null,log:[`📈 Rivalutazione di mercato: il tuo cartellino ora vale €${_nvS41} — le tue stagioni e i tuoi gol pesano.`,...(newP.log||[])].slice(0,60)};
        changed=true;
      }
    }
    // [7.40.0 §9.7] piano del procuratore per i save esistenti/pre-7.40: baseline = valore corrente (una tantum;
    //   dalle prossime stagioni lo scrive il rollover). Solo pro — l'U18 non ha un procuratore con un piano.
    if((newP.proStatus||"u18")==="pro"&&newP.hasAgent&&(!newP.agentPlan||newP.agentPlan.season!==(newP.season||1))){
      const _v740=Math.max(0.1,newP.value||0.5);const _a740=newP.age||20;const _m740=_a740<=23?1.35:_a740<=27?1.2:_a740<=30?1.08:1.0;
      newP={...newP,agentPlan:{season:newP.season||1,base:Math.round(_v740*100)/100,target:Math.round(_v740*_m740*100)/100,hold:_m740===1.0}};
      changed=true;
    }
    if(!('nationalCaps' in newP)){
      newP={...newP,nationalCaps:0,lastNationalSeason:0};
      changed=true;
    }
    if(!('clubPrestigeShifts' in newP)){
      newP={...newP,clubPrestigeShifts:{}};
      changed=true;
    }
    if(!('clubEvo' in newP)){/* [7.6.0 FASE 2] evoluzione del club del giocatore */
      newP={...newP,clubEvo:{fanbase:0,stadiumTier:0,budget:0,seasonsTop:0,seasonsLow:0,clubId:(newP.club&&(newP.club.id||newP.club.n))||null}};
      changed=true;
    }
    if(!('clubSponsor' in newP)&&(newP.proStatus||"u18")==="pro"&&newP.club&&typeof genClubSponsor==="function"){/* [7.131.0] sponsor di maglia (lazy, no bump SAVE) */
      newP={...newP,clubSponsor:genClubSponsor(newP.club,newP.season||1,((newP.clubPrestigeShifts||{})[newP.club.id||newP.club.n]||0)+(newP.club.p||60))};
      changed=true;
    }
    if(!('cup' in newP)){
      newP={...newP,cup:null};
      changed=true;
    }
    if(!('coach' in newP)){
      newP={...newP,coach:{name:"Mister "+pick(COACH_NAMES),style:"Bilanciato",trustMod:0}};
      changed=true;
    }
    if(!('archetype' in newP)){
      newP={...newP,archetype:neutro287()?null:ARCHETYPES[0]};/* [giro 82 PO-287] */
      changed=true;
    }
    /* [giro 67 PO-098] MIGRAZIONE ADDITIVA DEGLI ARCHETIPI: un vecchio archetipo (uno degli 8) diventa il suo stile; l'id di prima resta in
       archetipoOrig, e l'Enfant diventa il tratto di crescita (tratti.enfant) con lo stile delle sue statistiche migliori. Nessun campo tolto. */
    {const _id67=(newP.archetype&&newP.archetype.id)||newP.archetype;
     if(_id67&&!(typeof window!=='undefined'&&window.__CPM_NO_STILI)&&typeof ARCHETYPES_8!=='undefined'&&ARCHETYPES_8.some(a=>a.id===_id67)&&!ARCHETYPES.some(a=>a.id===_id67)){
       const _st67=ARCHETYPES.find(a=>a.id===stileDi(_id67,newP.stats))||ARCHETYPES[0];
       newP={...newP,archetype:_st67,archetipoOrig:_id67,tratti:{...(newP.tratti||{}),enfant:_id67==="enfant"||!!(newP.tratti&&newP.tratti.enfant)}};changed=true;}}
    /* [giro 75, decisione PO 19/10] STILE UNICO: ogni eroe diventa Finalizzatore. Lo stile (o archetipo) di prima resta in stilePrima75, un
       vecchio archetipo anche in archetipoOrig, l'Enfant si spegne (tratti.enfant=false, enfantPrima75=true) ma le statistiche gia' guadagnate
       restano. Additiva e idempotente: la seconda passata non trova niente da cambiare. Rosso __CPM_NO_STILEUNICO75. */
    if(stileUnico75()&&!neutro287()){const _id75=(newP.archetype&&newP.archetype.id)||newP.archetype||null;const _enf75=!!(newP.tratti&&newP.tratti.enfant);
     if(_id75!=="finalizzatore"||_enf75){
       newP={...newP,archetype:ARCHETYPES[0],tratti:{...(newP.tratti||{}),enfant:false}};
       if(!('stilePrima75' in newP))newP.stilePrima75=_id75;
       if(_enf75)newP.enfantPrima75=true;
       if(_id75&&!newP.archetipoOrig&&typeof ARCHETYPES_8!=='undefined'&&ARCHETYPES_8.some(a=>a.id===_id75))newP.archetipoOrig=_id75;
       changed=true;}}
    /* [giro 82, PO-287, decisione PO «Tutto: eroe neutro»] EROE NEUTRO: l'archetipo (Finalizzatore o qualunque stile/vecchio archetipo) si toglie;
       lo stile di prima resta in stilePrima287, l'Enfant in enfantPrima287. Le statistiche NON si toccano: i bonus di stile furono sommati UNA
       volta alla creazione (baseStats) dentro numeri gia' casuali e clampati a 40-90, non sono separabili senza inventare i valori e
       ridurre quanto il giocatore ha costruito. Additiva e idempotente (a archetype null la seconda passata non fa niente). Rosso __CPM_NO_NEUTRO287. */
    if(neutro287()&&newP.archetype!=null){const _id287=(newP.archetype&&newP.archetype.id)||newP.archetype||null;const _enf287=!!(newP.tratti&&newP.tratti.enfant);
      if(!('stilePrima287' in newP))newP={...newP,stilePrima287:_id287};
      if(_enf287&&!('enfantPrima287' in newP))newP={...newP,enfantPrima287:true};
      newP={...newP,archetype:null,tratti:{...(newP.tratti||{}),enfant:false}};changed=true;}
    if(!('goldenBoys' in newP)){
      newP={...newP,goldenBoys:[]};
      changed=true;
    }
    if(!('records' in newP)){
      newP={...newP,records:{topSeasonGoals:0,topSeasonAssists:0,topOvr:newP.ovr||60}};
      changed=true;
    }
    if(!('playerAwards' in newP)){ // Sprint 49
      newP={...newP,playerAwards:{palloneOros:[],scarpaOros:[],youngYears:[],seasonRecords:[]}};
      changed=true;
    }
    if(!('milestones' in newP)){
      // Pre-populate already-reached milestones to avoid notification spam on old saves
      newP={...newP,milestones:CAREER_MILESTONES.filter(m=>m.check(newP)).map(m=>m.id)};
      changed=true;
    }
    if(!('achievements' in newP)){newP={...newP,achievements:[]};changed=true;}
    if(!('rivalries' in newP)){newP={...newP,rivalries:[]};changed=true;}
    if(!('worldMemory' in newP)){newP={...newP,worldMemory:[]};changed=true;}
    if(!('dreamClub' in newP)){newP={...newP,dreamClub:null};changed=true;}
    // Generate rival when pro and none exists yet
    if(!('rival' in newP)||(newP.proStatus==="pro"&&!newP.rival&&newP.club)){
      newP={...newP,rival:(newP.proStatus==="pro"&&newP.club)?generateRival(newP):null};
      changed=true;
    }
    // Sprint 24 migrations
    if(!('teammates' in newP)){newP={...newP,teammates:generateTeammates(newP)};changed=true;}
    /* [legame compagni di lunga data] salvataggi vecchi: i rollover passati avevano azzerato il legame → una tantum +7 per ogni stagione già giocata nel club attuale (fanLegend) */
    /* [giro 1052 · PO-1255] la migrazione deve arrivare in un passo solo: con un salvataggio senza `legameTen` il primo caricamento
       faceva SOLO la tantum del legame (ramo sotto) e non riallineava i nomi; il secondo caricamento li cambiava (misurato: 3 nomi su 3
       diversi fra la prima e la seconda migrazione, terza migrazione ferma). Ora il riallineamento vale anche dopo la tantum.
       Rosso __CPM_NO_G1052 = comportamento di prima. Guardiani stile-unico-75 e neutro-287 («seconda migrazione senza effetto»). */
    const _leg1052=!('legameTen' in newP)&&Array.isArray(newP.teammates);
    if(!('legameTen' in newP)&&Array.isArray(newP.teammates)){const _fl=(newP.fanLegend||[]).find(f=>f&&f.clubId===(newP.club&&(newP.club.id||newP.club.n)));const _n=(newP.proStatus==="pro"&&_fl)?(_fl.seasons||0):0;newP={...newP,legameTen:1,...(_n>0?{teammates:portaLegame([],newP.teammates,0).map(t=>({...t,bond:Math.min(100,(t.bond!=null?t.bond:40)+LEGAME_PER_STAGIONE*_n)}))}:{})};changed=true;}
    // [7.106.3 collaudo PO «Nino non lo vedo in rosa»] ri-sincronizza i nomi dei compagni alla rosa CORRENTE (real players)
    if(!_leg1052||!(typeof window!=='undefined'&&window.__CPM_NO_G1052)){const _syncT=syncTeammateNames(newP);if(_syncT!==newP.teammates){newP={...newP,teammates:_syncT};changed=true;}}
    if(newP.isCaptain&&(newP.teammates||[]).some(t=>t&&t.archetype==="capitano")){newP={...newP,teammates:newP.teammates.map(t=>t&&t.archetype==="capitano"?{...t,archetype:"ex_capitano",icon:"🎖️"}:t)};changed=true;}/* [7.179.0 HEAL] save con DUE capitani (eroe + compagno): il compagno cede la fascia */
    {/* [7.184.0 HEAL collaudo PO «troppi ex capitano!»] ex_capitano usciva anche dal pool casuale → save con 2+ «L'Ex Capitano»
        (o con un ex_capitano senza che l'eroe abbia MAI preso la fascia = «ti ha ceduto la fascia» falso). Tiene al massimo
        UN ex_capitano (solo se l'eroe è capitano); gli spuri vengono rimappati al primo archetipo LIBERO (se capitano è
        libero e l'eroe non ha la fascia, torna «Il Capitano» — il ruolo più naturale). Deterministico, idempotente. */
      const _tms84=newP.teammates||[];const _exN84=_tms84.filter(t=>t&&t.archetype==="ex_capitano").length;
      if(_exN84>1||(_exN84>0&&!newP.isCaptain)){
        const _keep84=newP.isCaptain?1:0;let _seen84=0;
        const _used84=new Set(_tms84.map(t=>t&&t.archetype));
        const _free84=TEAMMATE_ARCHETYPES.map(a=>a.id).filter(id=>id!=="ex_capitano"&&!_used84.has(id)&&!(newP.isCaptain&&id==="capitano"));/* con la fascia all'eroe niente rimappa a «capitano» (ricreerebbe i due capitani → oscillazione col heal 7.179) */
        newP={...newP,teammates:_tms84.map(t=>{
          if(!t||t.archetype!=="ex_capitano")return t;
          _seen84++;if(_seen84<=_keep84)return t;
          const _nid84=_free84.shift()||"amico";const _na84=TEAMMATE_ARCHETYPES.find(a=>a.id===_nid84);
          return {...t,archetype:_nid84,icon:(_na84&&_na84.icon)||"😄"};
        })};changed=true;
      }
    }
    if(!('journalists' in newP)){newP={...newP,journalists:generateJournalists()};changed=true;}
    // Sprint 25 migrations
    if(!('momentsFired' in newP)){newP={...newP,momentsFired:[]};changed=true;}
    if(!('isCaptain' in newP)){newP={...newP,isCaptain:false};changed=true;}
    if(!('captainSince' in newP)){newP={...newP,captainSince:null};changed=true;}
    if(!('fanLegend' in newP)){newP={...newP,fanLegend:[]};changed=true;}
    /* [7.338.0 HEAL] il rifiuto di un'offerta importante (7.307.0) faceva `(p.fanLegend||0)+2` su un campo che
       e' un ARRAY: il salvataggio si ritrovava con la stringa "2" e ogni lettura successiva (curva, achievement
       bandiera, numeri di maglia liberi) lanciava. I save gia' colpiti si bonificano al caricamento. */
    if(!Array.isArray(newP.fanLegend)){newP={...newP,fanLegend:[]};changed=true;}
    // Sprint 26 migrations
    if(!('hasAgent' in newP)){newP={...newP,hasAgent:false};changed=true;}
    /* [7.374.0 Procuratore R1] chi ha GIA' un agente riceve la RELAZIONE senza cambiare procuratore:
       il nome resta quello che il gioco derivava dal nome del giocatore (stesso hash, stesso pool),
       cosi' chi ha una carriera in corso ritrova la stessa persona. L'archetipo si deduce dallo
       `agentStyle` gia' scelto (boutique = cura del rapporto → prudente; global = porte aperte →
       commerciale), senza inventare nulla. Additivo: nessun bump di SAVE_VERSION, e ogni consumatore
       tollera l'assenza del campo — se manca, il gioco e' identico a prima. */
    if(!Array.isArray(newP.agentHistory)){newP={...newP,agentHistory:[]};changed=true;}/* [7.379.0 R6] additivo: storico dei procuratori */
    if(!('agentInit' in newP)){newP={...newP,agentInit:{k:null,s:0,w:0,open:false}};changed=true;}/* [7.378.0 R5] additivo */
    if(!('agentCheckin' in newP)){newP={...newP,agentCheckin:{due:false}};changed=true;}/* [7.377.0 R4] additivo: se manca, nessun confronto in sospeso */
    if(!('agentHint' in newP)){newP={...newP,agentHint:{n:0,s:0,w:0,due:null}};changed=true;}/* [7.375.0 R2] additivo: se manca, nessun reminder e' mai stato mostrato — comportamento identico a prima */
    if(newP.hasAgent&&!newP.agent){try{
      const _nm=agentNameFor(newP);
      const _ar=newP.agentStyle==="global"?"commerciale":"prudente";
      newP={...newP,agent:agentInit({id:_ar,arch:_ar,name:_nm,season:newP.season||1,week:newP.week||1})};changed=true;
    }catch(_e){}}
    if(!('bankBalance' in newP)){newP={...newP,bankBalance:0};changed=true;}// v8 [5.81.0] economia
    if(!Array.isArray(newP.patrimonio303)&&!(typeof window!=='undefined'&&window.__CPM_NO_PATR303)){newP={...newP,patrimonio303:[]};changed=true;}/* [PO-303, dalla 179] storico mensile del patrimonio: ADDITIVO, i salvataggi vecchi partono con la serie vuota (nessun mese passato inventato). Nessun bump di SAVE_VERSION: il campo e' facoltativo per tutto il codice che lo legge */
    if(!('perkTrainer' in newP)){newP={...newP,perkTrainer:false};changed=true;}
    if(!('perkNutrition' in newP)){newP={...newP,perkNutrition:false};changed=true;}
    /* [PO-281 · giro 70] nutrizionista + fisioterapista = PREPARATORE ATLETICO (chiave perkNutrition). Additiva e una volta sola
       (marcatore prep281): chi aveva l'uno o l'altro acceso ritrova il preparatore acceso al livello piu' alto dei due; il livello
       ricordato (perk*Lv) passa anche da spento. Il fisioterapista si spegne (non e' piu' in lista, non costa piu').
       Col rosso __CPM_NO_PREP281 la migration non gira: e' il braccio «prima» della misura. */
    if(!('prep281' in newP)&&!(typeof window!=='undefined'&&window.__CPM_NO_PREP281)){
      const _lv=(on,v)=>on?((typeof v==="number"&&v>=1)?Math.min(3,v|0):1):0;
      const _ln=_lv(newP.perkNutrition,newP.perkNutritionLv),_lf=_lv(newP.perkFisio,newP.perkFisioLv);
      const _mem=Math.max(newP.perkNutritionLv|0,newP.perkFisioLv|0);
      newP={...newP,prep281:1,perkNutrition:!!(_ln||_lf),...((_ln||_lf)?{perkNutritionLv:Math.max(_ln,_lf)}:(_mem>=1?{perkNutritionLv:Math.min(3,_mem)}:{})),perkFisio:false};changed=true;}
    if(!('nationalGoals' in newP)){newP={...newP,nationalGoals:0};changed=true;}
    if(!('presidentModalSeason' in newP)){newP={...newP,presidentModalSeason:0};changed=true;}
    if(!('justRecovered' in newP)){newP={...newP,justRecovered:false};changed=true;}
    // Sprint 119 migrations
    if(!('injurySeverity' in newP)){newP={...newP,injurySeverity:null};changed=true;}
    if(!('originalInjuryWeeks' in newP)){newP={...newP,originalInjuryWeeks:newP.injuryWeeks||0};changed=true;}
    if(!('returnPenaltyWeeks' in newP)){newP={...newP,returnPenaltyWeeks:0};changed=true;}
    // Sprint 120 migrations
    if(!('teamChemistry' in newP)){newP={...newP,teamChemistry:60};changed=true;}
    // F8 (5.29.0): piede preferito (~22% mancini, deterministico da nome+nazione)
    if(!('foot' in newP)){newP={...newP,foot:(Math.abs(hashStr((newP.name||"")+(newP.nation||"")))%100)<22?"L":"R"};changed=true;}
    // [giro 369 · PO-419] statura e peso salvati (sorgente unica): additiva, gli stessi numeri che la carriera mostrava gia' (formula del corpo 3D)
    if(!(typeof window!=='undefined'&&window.__CPM_NO_G369)&&!(newP.altezzaCm>0&&newP.pesoKg>0)&&newP.avatarId!=null){const _f369=fisicoEroe369(newP.avatarId);newP={...newP,altezzaCm:_f369.cm,pesoKg:_f369.kg};changed=true;}
    // [giro 6, decisione PO 11/10] club con nomi reali rinominati: rimappo i nomi salvati. Idempotente, senza bump SAVE.
    {const _ncl=_renameClub6(newP.club&&newP.club.n);
     const _chg=(arr,k)=>(arr||[]).some(x=>x&&_renameClub6(x[k])!==x[k]);
     const _rnA=(arr,k)=>(arr||[]).map(x=>x&&_renameClub6(x[k])!==x[k]?{...x,[k]:_renameClub6(x[k])}:x);
     const _clubChg=!!(newP.club&&_ncl!==newP.club.n);
     if(_clubChg||_chg(newP.standings,"n")||_chg(newP.calendar,"opponentName")||_chg(newP.matchHistory,"opponent")){
       newP={...newP,club:_clubChg?{...newP.club,n:_ncl}:newP.club,standings:newP.standings?_rnA(newP.standings,"n"):newP.standings,calendar:newP.calendar?_rnA(newP.calendar,"opponentName"):newP.calendar,matchHistory:newP.matchHistory?_rnA(newP.matchHistory,"opponent"):newP.matchHistory};changed=true;}}
    // [giro 248 PO-511] nomi per citta' o quartiere: passata completa (testi, premi, sigle accanto ai nomi). Idempotente, senza bump SAVE.
    {const _m248=_migraNomi248(newP);if(_m248!==newP){newP=_m248;changed=true;}}
    // Sprint 28 migrations
    if(!('leagueArchive' in newP)){newP={...newP,leagueArchive:[]};changed=true;}
    // Sprint 42 migrations
    if(!('euro' in newP)){newP={...newP,euro:null};changed=true;}
    // Sprint 43 migrations
    if(!('nationsCupQueue' in newP)){newP={...newP,nationsCupQueue:null};changed=true;}
    if(!('euroMondiale' in newP)){newP={...newP,euroMondiale:null};changed=true;} // Sprint 53
    if(newP.rival&&!('history' in newP.rival)){ // Sprint 57: rival career history
      newP={...newP,rival:{...newP.rival,history:[],awards:{palloneOros:[],scarpaOros:[]},trophies:newP.rival.trophies||0}};
      changed=true;
    }
    if(!('tutorialDone' in newP)){ // Sprint 56: skip tutorial for existing saves
      newP={...newP,tutorialDone:(newP.totalMatches||0)>0||(newP.season||1)>1};
      changed=true;
    }
    if(!('suggerimenti929' in newP)){ // [giro 929 · PO-714] suggerimenti del primo giorno: chi ha gia' giocato non li vede
      const _v929=(newP.totalMatches||0)>0||(newP.season||1)>1;
      newP={...newP,suggerimenti929:_v929?{partita:true,saliente:true,veloce:true}:{}};
      changed=true;
    }
    if(!('goalStreak' in newP)){ // Sprint 59: goal streak tracking
      newP={...newP,goalStreak:0,bestGoalStreak:0};changed=true;
    }
    if(!('lastMonthlyReview' in newP)){ // Sprint 60: quarterly coach review
      newP={...newP,lastMonthlyReview:0};changed=true;
    }
    if(!('weeklyFocusType' in newP)){ // Sprint 65: weekly training focus
      newP={...newP,weeklyFocusType:null};changed=true;
    }
    if(!('coachHistory' in newP)){ // Sprint 70: coach career history
      newP={...newP,coachHistory:[]};changed=true;
    }
    if(!('jerseyNum' in newP)){newP={...newP,jerseyNum:(typeof numeroIniziale639==="function"?numeroIniziale639(newP):0)||10,jerseyNumSeason:0};changed=true;} // Sprint 74 · [giro 639 PO-823] numero iniziale dal ruolo, libero nel club (Antonio 05/12 14:32, questionario: «Uno libero dal ruolo»); chi ha gia' jerseyNum non cambia
    if(!('yellAccum' in newP)){newP={...newP,yellAccum:0,isSuspended:false,seasonCards:{y:0,r:0}};changed=true;} // Sprint 75
    if(!('leagueOverrides' in newP)){newP={...newP,leagueOverrides:{}};changed=true;} // Sprint 84
    /* [bug carriera 30/12] SCADENZA DOPO IL PRESTITO, SALVATAGGI GIA' SCRITTI. Fino alla correzione del rientro/riscatto la scadenza veniva
       scritta una stagione piu' in la' della durata. Si ripara SOLO se il caso e' certo: nessun prestito in corso, contratto valido con
       scadenza = stagione + durata (ogni firma giusta da' stagione + durata - 1, e il passaggio di stagione conserva la differenza) e nel
       diario c'e' la fine di un prestito (giro 1924: «Fine del prestito…» / «Resti…» a W38). Senza la riga nel diario non si tocca nulla.
       Rosso window.__CPM_NO_GSCAD (insieme alla correzione del passaggio di stagione). */
    try{const _c30=newP.contract,_sn30=newP.season||1;
      if(!(typeof window!=='undefined'&&window.__CPM_NO_GSCAD)&&!newP.loan&&!newP.contractExpired&&_c30&&(_c30.duration|0)>=1&&_c30.expiresAtSeason===_sn30+(_c30.duration|0)
        &&(newP.diary||[]).some(d=>d&&d.week===38&&d.type==="story"&&(d.season||0)<_sn30&&/^(Fine del prestito|Resti )/.test(String(d.headline||"")))){
        newP={...newP,contract:{..._c30,expiresAtSeason:_c30.expiresAtSeason-1}};changed=true;}}catch(_e30){}
    // [7.0.2 collaudo PO «la Salernitana è ANCORA marrone, anche in partita»] REFRESH identità visiva del club:
    //   il save porta uno SNAPSHOT del club (copiato alla firma) → i colori sociali corretti in CLUBS (7.0.0)
    //   non arrivavano mai ai save esistenti. Risincronizza SOLO n/a/c/c2/nat per id — MAI lg (le promozioni
    //   vivono nel save + leagueOverrides) né p (il prestigio evolve). Vale anche per il club madre del prestito.
    {const _syncClub70=(c)=>{if(!c||!c.id)return c;
       const _pool=(c.isU18&&typeof ALL_U18_CLUBS!=="undefined")?ALL_U18_CLUBS:CLUBS;
       const src=_pool.find(k=>k.id===c.id);if(!src)return c;
       if(c.c!==src.c||c.c2!==src.c2||c.n!==src.n||c.a!==src.a||c.nat!==src.nat){changed=true;return{...c,n:src.n,a:src.a,c:src.c,c2:src.c2,nat:src.nat};}
       return c;};
     const _nc70=_syncClub70(newP.club);if(_nc70!==newP.club)newP={...newP,club:_nc70};
     /* [7.263.0 collaudo PO «FC Hornets con lo stemma WAT»] la CLASSIFICA salvata e' uno snapshot dei club
        (initStandings fa lo spread di ogni club): senza questa bonifica un save in corso avrebbe continuato a
        mostrare le SIGLE VECCHIE nella tabella mentre il resto del gioco usa quelle nuove. Stesso pattern di
        _syncClub70, per id, solo campi di DISPLAY (mai punti/partite/gol). */
     if(Array.isArray(newP.standings)&&newP.standings.length){let _stCh=false;
       const _st70=newP.standings.map(r=>{const q=_syncClub70(r);if(q!==r)_stCh=true;return q;});
       if(_stCh){newP={...newP,standings:_st70};changed=true;}}
     if(newP.loan&&newP.loan.parentClub){const _pc70=_syncClub70(newP.loan.parentClub);if(_pc70!==newP.loan.parentClub)newP={...newP,loan:{...newP.loan,parentClub:_pc70}};}}
    if(!('lastLeagueShift' in newP)){newP={...newP,lastLeagueShift:null};changed=true;} // Sprint 110
    if(!('skillPoints' in newP)||newP.skillPoints==null){newP={...newP,skillPoints:0};changed=true;} // Sprint 104B
    if(!('u18Goals' in newP)){newP={...newP,u18Goals:0,u18Assists:0,u18Matches:0};changed=true;} // Sprint 105
    if(!('primaveraAwards' in newP)){newP={...newP,primaveraAwards:[]};changed=true;} // Sprint 105
    if(!('mvpMonthAwards' in newP)){newP={...newP,mvpMonthAwards:[]};changed=true;} // Sprint 130
    // Sprint 134: nuovi premi di lega in playerAwards
    if(newP.playerAwards&&!('leagueMvpYears' in newP.playerAwards)){newP={...newP,playerAwards:{...newP.playerAwards,leagueMvpYears:[],leagueTopScorerYears:[],teamOfYearYears:[]}};changed=true;}
    // [6.37.0 STAB-17] normalizza sul valore GREZZO: con la vecchia guardia (newP.form||70) un form===0 (falsy)
    //   diventava 70 → la condizione non scattava mai e lo 0 (o altri valori corrotti) restava non corretto.
    if(typeof newP.form!=='number'||!isFinite(newP.form)||newP.form<30||newP.form>95){newP={...newP,form:clamp((typeof newP.form==='number'&&isFinite(newP.form))?newP.form:70,30,95)};changed=true;} // Sprint 150 + 6.37.0: normalize form to canonical [30,95]
    // [6.74.0 QA-P0] de-branding: risincronizza nei save esistenti i 4 club rinominati (id stabili)
    {const _rn74={psv:["FC Brabantia","BRB"],club:["FC Fiandria","FIA"],and:["FC Bruxella","BRX"],soch:["FC Doubs","FCD"]};
     const _rnFix74=(c)=>{if(!c||!c.id||!_rn74[c.id]||c.n===_rn74[c.id][0])return c;const[_n,_a]=_rn74[c.id];return{...c,n:_n,a:_a,...(c.name?{name:_n+(c.isU18?" U18":"")}:{})};};
     if(newP.club&&_rn74[newP.club.id]&&newP.club.n!==_rn74[newP.club.id][0]){newP={...newP,club:_rnFix74(newP.club)};changed=true;}
     if((newP.standings||[]).some(t=>_rn74[t.id]&&t.n!==_rn74[t.id][0])){newP={...newP,standings:newP.standings.map(t=>_rn74[t.id]&&t.n!==_rn74[t.id][0]?{...t,n:_rn74[t.id][0]}:t)};changed=true;}
     if((newP.calendar||[]).some(m=>_rn74[m.opponentId]&&m.opponentName!==_rn74[m.opponentId][0])){newP={...newP,calendar:newP.calendar.map(m=>_rn74[m.opponentId]&&m.opponentName!==_rn74[m.opponentId][0]?{...m,opponentName:_rn74[m.opponentId][0]}:m)};changed=true;}}
    // [6.74.0 QA-18] sanifica le 8 stat: una chiave mancante/NaN (save corrotto parzialmente) produceva
    //   calcOvr=NaN che propagava a ingaggi/valore senza MAI auto-ripararsi. Backfill difensivo + ricalcolo ovr.
    {const _SK74=["velocità","tecnica","fisico","mentalità","tiro","passaggio","dribbling","posizionamento"];
     const _st74=newP.stats||{};let _stBad74=!newP.stats;
     _SK74.forEach(k=>{const v=_st74[k];if(typeof v!=='number'||!isFinite(v)||v<1||v>99)_stBad74=true;});
     if(_stBad74){const _fix74={..._st74};_SK74.forEach(k=>{const v=_fix74[k];_fix74[k]=(typeof v==='number'&&isFinite(v))?clamp(Math.round(v),1,99):60;});newP={...newP,stats:_fix74,ovr:calcOvr(_fix74)};changed=true;}
     else if(typeof newP.ovr!=='number'||!isFinite(newP.ovr)){newP={...newP,ovr:calcOvr(_st74)};changed=true;}}
    if(!('totalGoals' in newP)){newP={...newP,totalGoals:0};changed=true;} // Sprint 152
    if(!('totalAssists' in newP)){newP={...newP,totalAssists:0};changed=true;} // Sprint 152
    if(!('totalMatches' in newP)){newP={...newP,totalMatches:0};changed=true;} // Sprint 152
    // Sprint 216: normalize history entries — fill missing clubId by name-lookup in CLUBS/U18_CLUBS
    if((newP.history||[]).some(h=>!h.clubId)){
      const _allC=[...CLUBS,...U18_CLUBS];
      newP={...newP,history:(newP.history||[]).map(h=>{
        if(h.clubId)return h;
        const _found=_allC.find(c=>c.n===h.club||c.name===h.club);
        return{...h,clubId:_found?_found.id:(h.club||"unknown")};
      })};
      changed=true;
    }
    // Sprint D2: rapporti staff
    if(!('assistantCoachRel' in newP)){newP={...newP,assistantCoachRel:50};changed=true;}
    if(!('matchStatus' in newP)){newP={...newP,matchStatus:null};changed=true;}
    if(!('fitnessCoachRel' in newP)){newP={...newP,fitnessCoachRel:50};changed=true;}
    // Sprint D1: gerarchia di squadra
    if(!('squadRole' in newP)){newP={...newP,squadRole:calcSquadRole(newP)};changed=true;}
    // Sprint E-1: promessa del mister
    if(!('coachPromise' in newP)){newP={...newP,coachPromise:null};changed=true;}
    // Sprint C: ritiro pre-campionato — save in corso a metà stagione non lo rivede
    if(!('campDone' in newP)){newP={...newP,campDone:(newP.week||1)>1};changed=true;}
    // Sprint E-3: prestiti reali
    if(!('loan' in newP)){newP={...newP,loan:null};changed=true;}
    // Fase 1 copyright: league rename migration (real names + 4.x intermediate fictional names → current)
    const _lgMap={"Serie A":"Lega A","Serie B":"Lega B","Premier League":"Premier Division","EFL Championship":"Championship","La Liga":"Liga Ibérica","Bundesliga":"Deutsche Liga","2. Bundesliga":"Deutsche Liga 2","Ligue 1":"Ligue Nationale","Ligue 2":"Ligue Nationale 2","1. Liga":"Deutsche Liga","2. Liga":"Deutsche Liga 2","Primera División":"Liga Ibérica","Segunda División":"Liga Ibérica 2","Eredivisie":"Liga Oranje","Pro League":"Liga Belga","Süper Lig":"Liga Anatolica","Primeira Liga":"Liga Lusitana"};
    if(newP.club?.lg&&_lgMap[newP.club.lg]){newP={...newP,club:{...newP.club,lg:_lgMap[newP.club.lg]}};changed=true;}
    if((newP.proStatus||"u18")==="pro"&&newP.club?.id){const _fc=CLUBS.find(c=>c.id===newP.club.id&&(c.lg===newP.club.lg||c.n===newP.club.n));if(_fc){
      // [7.0.2] il repair di rinomina NON deve rivertire le PROMOZIONI: la lega effettiva del club è quella
      //   degli override (promozioni/retrocessioni) quando presente, altrimenti quella statica del DB.
      const _lgEff70=(newP.leagueOverrides||{})[newP.club.id]||_fc.lg;
      if(_fc.n!==newP.club.n||_fc.a!==newP.club.a||_lgEff70!==newP.club.lg){newP={...newP,club:{...newP.club,n:_fc.n,a:_fc.a,lg:_lgEff70}};changed=true;}}}
    // Fix-A: reconcile standings to full current league size (repairs old saves with 14-club leagues)
    if((newP.proStatus||"u18")==="pro"&&Array.isArray(newP.standings)&&newP.standings.length>0){
      const _lcA=getLeagueClubs(newP);
      if(_lcA.length>newP.standings.length){
        const _have=new Set(newP.standings.flatMap(t=>[t.id,t.n]));
        const _add=_lcA.filter(c=>!_have.has(c.id)&&!_have.has(c.n)).map(c=>({...c,played:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0,pts:0}));
        if(_add.length){newP={...newP,standings:[...newP.standings,..._add].sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf)};changed=true;}
      }
    }
    // Fix-D: refresh stale opponent/standings club names after club rename (cosmetic, keeps ids)
    if(Array.isArray(newP.standings)&&newP.standings.length){const _ns=newP.standings.map(t=>{const _c=CLUBS.find(c=>c.id===t.id);return _c&&_c.n!==t.n?{...t,n:_c.n,a:_c.a}:t;});if(_ns.some((t,i)=>t!==newP.standings[i])){newP={...newP,standings:_ns};changed=true;}}
    // Fix-Cal: ripara calendario desincronizzato dalla lega corrente (avversari di un altro campionato — es. squadra di Lega A nel calendario di Lega B)
    if((newP.proStatus||"u18")==="pro"&&Array.isArray(newP.calendar)&&newP.calendar.length){
      const _lcCal=getLeagueClubs(newP);
      const _lcIds=new Set(_lcCal.map(c=>c.id));
      const _lcNames=new Set(_lcCal.map(c=>c.n));
      const _pool=_lcCal.filter(c=>c.id!==newP.club?.id&&c.n!==newP.club?.n);
      if(_pool.length){
        let _calChanged=false;
        const _ncal=newP.calendar.map(md=>{
          if(md.type||md.played)return md;                        // coppe/euro e gare già giocate intatte
          if((md.opponentId&&_lcIds.has(md.opponentId))||(md.opponentName&&_lcNames.has(md.opponentName)))return md;  // avversario già valido (per id o per nome)
          const _oi=Math.abs(hashStr((newP.season||1)+"_"+(md.matchday||md.week||0)+"_fixcal"))%_pool.length;
          const _opp=_pool[_oi];
          _calChanged=true;
          return{...md,opponentId:_opp.id,opponentName:_opp.n};
        });
        if(_calChanged){newP={...newP,calendar:_ncal};changed=true;}
      }
    }
  /* [7.53.1 BL-13 — SAVE_VERSION come gate di migrazione REALE] a valle di TUTTE le riparazioni il save
     viene TIMBRATO alla versione corrente e ricorda la sua ORIGINE (migratedFrom = la prima versione da cui
     è stato migrato, scritta una sola volta): (a) un save v7 riparato non resta marcato v7 per sempre —
     lo stamp rende possibile la migrazione VERSIONED (if saveVersion<N) oltre che per-presenza-campo;
     (b) migratedFrom è diagnostica permanente per i bug report («questo save nasce v7»). Lazy, no bump. */
  if((newP.saveVersion||0)!==SAVE_VERSION&&!(troppoNuovo399(newP)&&(newP.saveVersion||0)>SAVE_VERSION)){/* [giro 545 PO-573, porto del 399] mai all'indietro */
    newP={...newP,...(newP.migratedFrom==null?{migratedFrom:(newP.saveVersion||0)}:{}),saveVersion:SAVE_VERSION};
    changed=true;
  }
    /* [7.999.35 collaudo PO «calendario sbagliato»] BONIFICA: un'amichevole della Nazionale non giocata che cade nella fase finale
       di un Europeo/Mondiale in corso (programmata prima della correzione della convocazione) si toglie dal calendario. */
    try{const _em=newP.euroMondiale;if(!(typeof window!=='undefined'&&window.__CPM_NO_CAL35)&&_em&&_em.active&&!_em.done&&_em.phase&&_em.phase!=="qualificazioni"&&Array.isArray(newP.calendar)){
      const _cal=newP.calendar.filter(m=>!(m&&m.type==="national"&&!m.played&&(m.week||0)>=24));
      if(_cal.length!==newP.calendar.length){newP={...newP,calendar:_cal};changed=true;}}}catch(_e35){}
  /* [giro 183 PO-375] memoria delle domande d'intervista della stagione {s,h}: campo additivo e idempotente (assente o malformato
     -> vuoto; una memoria di una stagione passata resta e vale vuota). Nessun bump di SAVE_VERSION. */
  if(!newP.ivMem183||typeof newP.ivMem183!=="object"||!Array.isArray(newP.ivMem183.h)){newP={...newP,ivMem183:{s:newP.season||1,h:[]}};changed=true;}
  /* [giro 190 · PO-380c · G181-06] NESSUN NOME REALE DI CALCIATORE NEI SALVATAGGI VECCHI. Un rivale generato prima dei nomi
     inventati («Bukayo Saka · FC Hammers», salvataggio di prova della stagione 12) restava scritto in player.rival e in ogni
     testo che lo citava (diario, premi). Si rinomina al caricamento: ogni parola della lista di controllo _CR_PLAYERS presente in
     un testo del salvataggio diventa un nome inventato, scelto in modo DETERMINISTICO dalla parola stessa (stesso nome ovunque,
     stesso nome a ogni caricamento). Additiva e idempotente, SAVE_VERSION resta 9. Rosso __CPM_NO_G190C. */
  try{if(!(typeof window!=='undefined'&&window.__CPM_NO_G190C)){const _rp=pulisciNomiReali190(newP);if(_rp.n>0){newP=_rp.p;changed=true;}}}catch(_e190){}
  /* [giro 903 · PO-454] il modo di gioco scelto nella pre-partita (intera · salta formazioni e ingresso · solo salienti), ricordato dalla
     seconda partita: campo additivo e idempotente (assente o non valido -> null = nessuna memoria, si passa dalla pre-partita come prima).
     Nessun bump di SAVE_VERSION. */
  if(!('modoPartita903' in newP)||(newP.modoPartita903!==null&&!["intera","salta","solo"].includes(newP.modoPartita903))){newP={...newP,modoPartita903:null};changed=true;}
  /* [giro 911 PO-598] stato fisico della rosa: additivo e idempotente, nessun bump (rosso __CPM_NO_G911) */
  try{const _sr911=allineaStatoRosa911(newP);if(_sr911){newP=_sr911;changed=true;}}catch(_e911){}
  /* [giro 1970 / PO-2197] marchi che ricordavano marchi veri, rinominati: chi ha gia' un contratto vede il nome nuovo, cifre e durata
     restano quelle. Solo i nomi nei contratti vivi (sponsor personali, scarpino, sponsor di maglia e offerte); diario e registro restano
     come sono stati scritti. Idempotente, nessun bump. Rosso __CPM_NO_G1970 = nomi di prima nei salvataggi. */
  try{if(!(typeof window!=="undefined"&&window.__CPM_NO_G1970)){const R=MARCHI_RINOMINATI1970,rn=n=>(n&&R[n])||n;
    if(Array.isArray(newP.sponsors)&&newP.sponsors.some(x=>x&&R[x.brand])){newP={...newP,sponsors:newP.sponsors.map(x=>x&&R[x.brand]?{...x,brand:rn(x.brand)}:x)};changed=true;}
    if(newP.clubSponsor&&R[newP.clubSponsor.name]){newP={...newP,clubSponsor:{...newP.clubSponsor,name:rn(newP.clubSponsor.name)}};changed=true;}
    const _o70=newP.clubSponsorOffers;if(_o70&&Array.isArray(_o70.offers)&&_o70.offers.some(x=>x&&R[x.name])){newP={...newP,clubSponsorOffers:{..._o70,offers:_o70.offers.map(x=>x&&R[x.name]?{...x,name:rn(x.name)}:x)}};changed=true;}}}catch(_e1970){}
  return {player:newP,changed};
}
if(typeof window!=='undefined'){window.__CPM_MIGRATE=migratePlayer;}
/* [7.55.0 ONDA 7 — LA RISONANZA] helper PURI/derivati top-level (accessibili sia dal chokepoint
   weeklyGrowthFields sia dal render di CareerApp), display/effetti bounded, zero campi salvati nuovi salvo
   il puro-lazy stanceSeen (pattern clubProjSeen, no bump SAVE, no migration):
   (1) DRIVER_MORALE — la CARICA emotiva del driver della settimana (mindDriver) come micro-effetto morale
       bounded, NET-NEUTRO sulla distribuzione (costanza=0 modale, altri ±: dopo una sconfitta pesa, dopo una
       grande gara solleva) → l'equilibrio morale resta ~60 (il drift 5% verso 60 non viene sbilanciato);
   (2) deriveStances — le stance CORRENTI di presidente/mister/curva con le STESSE soglie di clubVoices/curvaView
       (sorgente unica, deterministica sullo stato, mai Math.random), null finché lo stato non è valido;
   (3) stanceShift — rileva la TRANSIZIONE verso uno stato FORTE rispetto a stanceSeen (baseline), priorità
       pres>mister>curva, cid-gated (reset a cambio club) → l'evento «cambio di clima» una-tantum. */
/* [giro 1397, ripetizioni e testi] «Mi manca la tua fisico / dribbling / posizionamento»: l'articolo andava accordato alla dote.
   tuaDote1397(k) = la dote con l'articolo giusto. Rosso __CPM_NO_G1397 (torna «la tua» per tutte). Guardiano voci-1397. */
/* [giro 1426, coordinatore 23/12 «errori di italiano nei testi composti»] Numeri e posizioni dentro le frasi:
   quanti1426(n,"punto","punti") = «1 punto» / «3 punti»; alPosto1426(n) = «all'8°» / «all'11°» / «al 3°» (otto e undici
   cominciano per vocale). Rosso __CPM_NO_G1426 (prima: sempre plurale e sempre «al»). Guardiano lingua-1426. */
function _no1426(){return typeof window!=='undefined'&&!!window.__CPM_NO_G1426;}
function quanti1426(n,sing,plur){const v=n||0;if(_no1426())return v+" "+plur;return v+" "+(v===1?sing:plur);}
function posto1426(n,prep){const P={"":["il ","l'"],"a":["al ","all'"],"di":["del ","dell'"],"da":["dal ","dall'"],"in":["nel ","nell'"]}[prep||""];if(_no1426())return P[0]+n+"°";return ((+n===8||+n===11)?P[1]:P[0])+n+"°";}
function alPosto1426(n){return posto1426(n,"a");}
/* [giro 1426] Le nazionali vogliono l'articolo: «contro la Francia», «dal Portogallo», «contro gli Stati Uniti»
   (prima «contro Francia», «Sconfitti in FINALE da Francia»). I club restano come sono («contro FC Sardo»). */
const _NAZ1426={"Italia":"f","Spagna":"f","Francia":"f","Germania":"f","Inghilterra":"fv","Portogallo":"m","Brasile":"m","Argentina":"fv","Olanda":"fv","Belgio":"m","Uruguay":"mv","Croazia":"f","Messico":"m","Colombia":"f","Svizzera":"f","Danimarca":"f","Marocco":"m","Senegal":"m","Giappone":"m","Stati Uniti":"p","Serbia":"f","Polonia":"f","Svezia":"f","Turchia":"f","Corea del Sud":"f","Nigeria":"f","Cile":"m","Ecuador":"mv","Paraguay":"m","Perù":"m","Venezuela":"m","Bolivia":"f","Australia":"fv","Camerun":"m","Egitto":"mv","Ghana":"m","Canada":"m"};
const _ART1426={"":{f:"la ",m:"il ",fv:"l'",mv:"l'",p:"gli "},"contro":{f:"contro la ",m:"contro il ",fv:"contro l'",mv:"contro l'",p:"contro gli "},"da":{f:"dalla ",m:"dal ",fv:"dall'",mv:"dall'",p:"dagli "},"di":{f:"della ",m:"del ",fv:"dell'",mv:"dell'",p:"degli "},"a":{f:"alla ",m:"al ",fv:"all'",mv:"all'",p:"agli "},"con":{f:"con la ",m:"con il ",fv:"con l'",mv:"con l'",p:"con gli "}};
/* [giro 1783 · PO-2010] «La prima maglia della Italia»: MISURATO in tre carriere vere (diario, esordio in Nazionale). Nella tabella
   l'Italia era «f» invece di «fv», cioe' «della/la/alla Italia». Ora un nome che comincia per vocale prende sempre l'apostrofo
   («dell'Italia», «l'Italia»), anche se la tabella sbaglia. Rosso window.__CPM_NO_G1783. */
function _gNaz1783(nome){const n=String(nome==null?"":nome).trim();let g=_NAZ1426[n];
  if((g==="f"||g==="m")&&/^[AEIOUÀ-Ü]/i.test(n)&&!(typeof window!=='undefined'&&window.__CPM_NO_G1783))g=g+"v";return g;}
/* [giro 2005 · PO-2232, coordinatore 24/12 «italiano: articoli, preposizioni»] «a» davanti a un nome che comincia per a diventa «ad»
   («hai dato la tua parola ad Al Lungàn», «va ad Aurora»). Rosso __CPM_NO_G2005. */
function adA2005(nome){const n=String(nome==null?"":nome);return ((/^[aAàÀ]/.test(n)&&!(typeof window!=="undefined"&&window.__CPM_NO_G2005))?"ad ":"a ")+n;}
function artNaz1426(nome,prep){const pr=prep||"";const g=_gNaz1783(nome);if(!g||_no1426())return (pr?pr+" ":"")+(nome==null?"":nome);return _ART1426[pr][g]+String(nome).trim();}
/* [giro 1426] «${artClub1426(club,"")}» / «${artClub1426(club,"di")}» con un nome qualsiasi: club («il FC Sardo», «dell'AT Manzanares»), nazionale
   («l'Italia», «della Francia», quando si gioca in Nazionale il nome della squadra e' la nazione) o ripiego gia' articolato
   («la squadra»: prima «il la squadra»). */
const _PRE1426={"":["il ","la ","l'","gli ","le "],"di":["del ","della ","dell'","degli ","delle "],"a":["al ","alla ","all'","agli ","alle "],"da":["dal ","dalla ","dall'","dagli ","dalle "],"in":["nel ","nella ","nell'","negli ","nelle "],"con":["col ","con la ","con l'","con gli ","con le "],"su":["sul ","sulla ","sull'","sugli ","sulle "],"contro":["contro il ","contro la ","contro l'","contro gli ","contro le "]};
/* [giro 1377] le squadre col nome femminile («la Polisportiva Centro», «la Selezione Sud», «le Giovanili Élite»): prima «il Polisportiva Centro». Rosso __CPM_NO_G1377 */
const _FEM1377=/^(Polisportiva|Selezione|Rappresentativa|Società|Unione|Associazione|Virtus)\b/,_FP1377=/^Giovanili\b/;
function cap1426(t){t=String(t);return t.charAt(0).toUpperCase()+t.slice(1);}
/* [giro 1480 · PO-1707] IL TURNO DI COPPA CON LA SUA PREPOSIZIONE: «eliminati ai Semifinale», «giochi i Ottavi di Finale» uscivano
   tali e quali nel diario e nel registro. turnoCoppa1480(n,"a") = «agli ottavi di finale» · «ai quarti di finale» · «in semifinale» ·
   «in finale»; senza preposizione l'articolo («gli ottavi di finale», «la semifinale»). Rosso __CPM_NO_G1480 = la frase di prima. */
const _TC1480=[null,["gli ottavi di finale","agli ottavi di finale"],["i quarti di finale","ai quarti di finale"],["la semifinale","in semifinale"],["la finale","in finale"]];
/* [giro 1482] la gara della Nazionale si gioca senza l'eroe se e' infortunato (rosso __CPM_NO_G1482 = di prima) */
function assente1482(p){if(typeof window!=='undefined'&&window.__CPM_NO_G1482)return false;return !!(p&&p.injured&&(p.injuryWeeks||0)>0);}
/* [bug carriera 29/12] L'ESTATE GUARISCE ANCHE L'EROE. I compagni (giro 914) recuperano 8 settimane al cambio di stagione; l'eroe no:
   misurato (sonda settimana per settimana, 2 carriere su 5), infortunio di 3 settimane alla W.38, alla W.1 della stagione nuova ancora
   2 settimane di stop e le prime due giornate saltate, dopo tutta l'estate. Ora al cambio di stagione l'infortunio dell'eroe scala delle
   stesse 8 settimane dei compagni: uno stop corto e' guarito (niente malus del rientro: c'e' stata la preparazione), uno lungo continua con
   le settimane che restano. Puro: {} se non c'e' nulla da cambiare. Rosso window.__CPM_NO_GESTATE = come prima. */
const ESTATE_SETT_INF=8;
function estateInfortunio(p){if((typeof window!=='undefined'&&window.__CPM_NO_GESTATE)||!p)return {};
  if(p.injured&&(p.injuryWeeks||0)>0){const r=Math.max(0,(p.injuryWeeks||0)-ESTATE_SETT_INF);
    /* [giro 3870 · PO-4097] l'estate da infortunato non passa in silenzio: il medico lo dice alla ripresa (sfuma3814 in src/03) */
    const _i3870=(typeof window!=='undefined'&&window.__CPM_NO_G3870)?{}:{estateInf3870:{s:(p.season||1)+1,prima:p.injuryWeeks||0,resto:r,tipo:p.injuryType||null,fatto:false}};
    return r>0?{injuryWeeks:r,returnPenaltyWeeks:0,..._i3870}:{injured:false,injuryWeeks:0,injuryType:null,justRecovered:false,returnPenaltyWeeks:0,..._i3870};}
  return (p.returnPenaltyWeeks||0)>0?{returnPenaltyWeeks:0}:{};}
function turnoCoppa1480(n,prep){const t=_TC1480[n|0];const _w=typeof window!=='undefined'?window:{};
  if(!t||_w.__CPM_NO_G1480){const N=["","Ottavi di Finale","Quarti di Finale","Semifinale","FINALE"][n|0]||"KO";return prep==="a"?"ai "+N:"i "+N;}
  return prep==="a"?t[1]:t[0];}
/* [giro 1480 · PO-1709] il cammino di coppa lasciato al club vecchio: con zero gare non «fanno parte della tua stagione», si dice che
   non l'avevi ancora giocata; con una gara «1 gara … Fa parte». Rosso __CPM_NO_G1480 = la frase di prima («0 gare … Fanno parte»). */
function corpoCammino1480(x,nuovo,euroSig){const _w=typeof window!=='undefined'?window:{};const g=x.gare||0;
  const comp=x.tipo==="cup"?"Coppa Nazionale":((typeof euroSig==="function"&&euroSig(x.competition))||"Europa");
  if(_w.__CPM_NO_G1480)return comp+": "+g+" gare "+artClub1426(x.club,"con")+(x.eliminated?", eliminati":"")+". Fanno parte della tua stagione, ma il cammino è del club: "+artClub1426(nuovo,"con")+" segui il suo.";
  const col=artClub1426(nuovo,"con");const Col=col.charAt(0).toUpperCase()+col.slice(1);
  if(g>0)return comp+": "+quanti1426(g,"gara","gare")+" "+artClub1426(x.club,"con")+(x.eliminated?", eliminati":"")+". "+(g===1?"Fa":"Fanno")+" parte della tua stagione, ma il cammino è del club: "+col+" segui il suo.";
  return "In "+comp+" non avevi ancora giocato "+artClub1426(x.club,"con")+(x.eliminated?", ed erano già fuori":"")+": il cammino è del club. "+Col+" segui il suo.";}
/* [giro 2488] «tre partite a secco» contava anche le gare non giocate: squalificato (misurato: «Terza partita di fila a secco» con
   l'ultima saltata per squalifica), fuori in tribuna, svincolato. Giocata = come per i post (importante853): voto presente, senza
   squalifica ne' svincolo. Rosso window.__CPM_NO_G2488: conta tutte come prima. */
function giocata2488(m){if(typeof window!=="undefined"&&window.__CPM_NO_G2488)return true;return !!(m&&m.rating!=null&&!m.squalificato&&!m.svincolato);}
if(typeof window!=="undefined")window.giocata2488=giocata2488;
/* [giro 2427] il compagno che ti sostiene nel digiuno: era la stessa frase in tutte le carriere (22 volte in 3 carriere da due
   stagioni) e non diceva il fatto. Ora conta le partite di fila senza gol (lg = partite giocate, senza infortuni) e ha tre forme
   dal seme della settimana. Rosso window.__CPM_NO_G2427: la frase di prima. */
function sostegno2427(lg,nome,sn,wk){const vec=`Il momento è secco e negli occhi dei compagni lo leggi. «Ci sono passato anch'io — resta nel gioco, il gol arriva», ti dice ${nome} negli spogliatoi.`;
  try{if(typeof window!=="undefined"&&window.__CPM_NO_G2427)return vec;
    let z=0;for(let i=(lg||[]).length-1;i>=0&&!((lg[i]&&lg[i].goals)||0);i--)z++;if(z<3)return vec;
    const F=[`Da ${z} partite non segni e negli occhi dei compagni lo leggi. «Ci sono passato anch'io — resta nel gioco, il gol arriva», ti dice ${nome} negli spogliatoi.`,
      `${nome} ti aspetta all'uscita dagli spogliatoi: «Sei a secco da ${z} partite, e allora? Non cancellano niente. Continua ad attaccare la porta, il resto viene da sé.»`,
      `Dopo l'allenamento ${nome} resta a tirare con te: «Lo so, sono ${z} partite. Smetti di contarle e torna a divertirti.»`];
    return F[Math.abs(((sn||1)*31+(wk||1))|0)%F.length];}catch(e){return vec;}}
if(typeof window!=="undefined")window.sostegno2427=sostegno2427;
function artClub1426(nome,prep){const pr=prep||"",n=String(nome==null?"":nome).trim(),P=_PRE1426[pr]||_PRE1426[""];
  if(_no1426())return ({"":"il ","di":"del ","a":"al ","da":"dal ","in":"nel ","con":"col ","su":"sul ","contro":"contro il "}[pr]||"il ")+n;
  const g=_gNaz1783(n);/* [giro 1783] anche qui l'Italia vuole l'apostrofo */if(g)return P[g==="m"?0:g==="p"?3:(g==="fv"||g==="mv")?2:1]+n;
  let m=n.match(/^(il|lo|la|i|gli|le) (.*)$/);if(m)return P[m[1]==="la"?1:m[1]==="le"?4:m[1]==="gli"||m[1]==="i"?3:0]+m[2];
  m=n.match(/^l'(.*)$/);if(m)return P[2]+m[1];
  if(/^[AEIOUaeiouÀ-Ü]/.test(n))return P[2]+n;
  if(!(typeof window!=="undefined"&&window.__CPM_NO_G1377)){if(_FEM1377.test(n))return P[1]+n;if(_FP1377.test(n))return P[4]+n;}
  return P[0]+n;}
const _DOTI1397={"velocità":"la tua velocità","tecnica":"la tua tecnica","fisico":"il tuo fisico","mentalità":"la tua mentalità","tiro":"il tuo tiro","passaggio":"il tuo passaggio","dribbling":"il tuo dribbling","posizionamento":"il tuo posizionamento","condizione":"la tua condizione"};
function tuaDote1397(k){if(typeof window!=='undefined'&&window.__CPM_NO_G1397)return "la tua "+k;return _DOTI1397[k]||("la tua "+k);}
const DRIVER_MORALE={rivincita:-1,conferma:2,orgoglio:1,storia:2,futuro:-1,vetrina:1,fame:-2,riscatto:-1,costanza:0};
/* [giro 1391 · PO-1618, coordinatore 22/12 «testi contro fatti: dialoghi con agente, mister e presidente»] seasonObjectives e' un
   ELENCO (generateSeasonObjectives: gol · «Finisci nei primi N» · terzo obiettivo), mai un oggetto con .position: il presidente
   delle voci di club e del cambio di clima confrontava la classifica con un obiettivo «da 9°» che non esisteva. Misurato in carriera
   vera: club da primi 3, eroe 5°, «In tribuna sorride: 5° con un obiettivo da 9°». Ora l'obiettivo e' quello dichiarato (type
   standing). Rosso __CPM_NO_G1391 = la meta' classifica di prima. */
function objPos1391(p,n){try{const so=p&&p.seasonObjectives;
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1391)){const t=Array.isArray(so)?((so.find(o=>o&&o.type==="standing")||{}).target):(so&&so.position);if(t>0)return t;}
  return (so&&so.position)||Math.ceil((n||18)/2);}catch(_e){return Math.ceil((n||18)/2);}}
function deriveStances(p){try{
  if(!p||(p.proStatus||"u18")!=="pro"||!p.club)return null;
  const cid=p.club.id||p.club.n;
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0));
  const my=st.findIndex(r=>r&&r.id===cid);const pos=my>=0?my+1:null;
  const objPos=objPos1391(p,st.length);
  let pres=null;if(pos!=null&&(p.week||1)>=6){const d=objPos-pos;pres=d>=3?"contento":d<=-4?"freddo":"neutro";}
  const tr=p.coachTrust||70;const mister=tr>=85?"esempio":tr<50?"freddo":"neutro";
  let curva=null;
  if((p.standings||[]).length){const fl=(p.fanLegend||[]).find(f=>f&&f.clubId===cid);const seasons=(fl&&fl.seasons)||0;
    const clubGoals=colClub1964(p,cid).g;/* [giro 1964] solo i gol col club */
    /* [giro 1916b] stessi trofei di club di curvaView (src/18), scelta di Antonio 24/12: senza, il cambio di clima e la scheda Club
       davano due fasce diverse. Rosso __CPM_NO_G1916 come curvaView. */
    const _tr=(typeof window!=="undefined"&&window.__CPM_NO_G1916)?0:(p.trophies||[]).filter(t=>t&&!t.isNational&&t.type!=="int"&&(t.club===(p.club&&p.club.n)||t.club===cid)).length;
    const score=Math.round(seasons*10+clubGoals*0.5+(p.isCaptain?8:0)+(p.popularity||0)*0.15+_tr*5);
    const lg7=(p.matchHistory||[]).filter(m=>m&&!m.cup&&!m.euro&&!m.injured).slice(-7);
    const contest=lg7.length>=7&&lg7.reduce((s,m)=>s+(m.goals||0),0)===0;
    curva=score>=60?"idolo":contest?"contestazione":score>=32?"beniamino":"osservazione";}
  return{cid,pres,mister,curva};
}catch(_e){return null;}}
/* [giro 1920 · PO-2147] «Ti ha promosso a ESEMPIO in sala video» a una RISERVA (fiducia 95-99 in un club da 95, ruolo riserva perche'
   l'OVR e' sotto la rosa): MISURATO in carriera vera, «Italia · Attaccante · riserva» e accanto «Guardate come si muove». Fiducia e ruolo
   NON cambiano: per chi parte dalla panchina la frase dice quello che e' vero, il mister lo indica per come lavora. Rosso __CPM_NO_G1920. */
const R1920={pres:null,mister:{esempio:"In sala video ti indica ai compagni: «Guardate come lavora chi parte dalla panchina». Il posto non è ancora tuo, ma lui ti ha notato."},curva:null};
function riserva1920(p,who,c){try{if(typeof window!=="undefined"&&window.__CPM_NO_G1920)return null;const r=p&&p.squadRole;
  if(r!=="riserva"&&r!=="primavera")return null;return(R1920[who]&&R1920[who][c])||null;}catch(_e){return null;}}
const STANCE_EVENT={
  pres:{contento:{e:"🤝",who:"Il presidente",t:"È tornato a sorridere in tribuna: il tuo rendimento gli dà ragione davanti ai soci.",fx:{morale:2,popularity:2}},
        freddo:{e:"🥶",who:"Il presidente",t:"Ha smesso di rilasciare dichiarazioni: la classifica non è quella promessa, e il silenzio pesa.",fx:{morale:-3}}},
  mister:{esempio:{e:"🎯",who:"Il mister",t:"Ti ha promosso a ESEMPIO in sala video: «Guardate come si muove». Nello spogliatoio se ne accorgono.",fx:{morale:2}},
          freddo:{e:"🧊",who:"Il mister",t:"Qualcosa si è raffreddato: ti parla meno, ti corregge di più. La fiducia si riconquista sul campo.",fx:{morale:-2}}},
  curva:{idolo:{e:"👑",who:"La curva",t:"Il tuo nome è ora un CORO fisso: la Sud ti ha eletto suo idolo. Uno di loro, per sempre.",fx:{morale:2,popularity:3}},
         contestazione:{e:"📢",who:"La curva",t:"Il digiuno ha spento i cori: mugugni e uno striscione secco. «Un gol e torniamo a cantare».",fx:{morale:-3}}},
};
function stanceShift(p){try{
  const cur=deriveStances(p);if(!cur)return null;
  const seen=p&&p.stanceSeen;
  if(!seen||seen.cid!==cur.cid)return null;/* baseline non ancora fissato per questo club (lo seeda l'effect) → niente fire */
  for(const who of ["pres","mister","curva"]){
    const c=cur[who],s=seen[who],ev=c&&STANCE_EVENT[who]&&STANCE_EVENT[who][c];
    if(c&&c!==s&&ev)return{who,to:c,e:ev.e,label:ev.who,t:riserva1920(p,who,c)||ev.t,fx:ev.fx,cur};
  }
  return null;
}catch(_e){return null;}}
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD){window.__CPM_ONDA7={deriveStances,stanceShift,DRIVER_MORALE};}
/* [giro 853 · PO-956] «I tuoi seguaci» nel profilo: il contatore, il post da scrivere dopo la partita importante (tre toni)
   e gli ultimi post coi tre commenti dei tifosi. Gli effetti si vedono solo dopo aver pubblicato (direttiva 6.5.4). */
function SocialProfilo853({player,setPlayer,soloPost,nudo}){
  const s=player.social||{},n=seguaci853(player),q=postAperto853(player),ult=(s.ult||[]).slice(0,3),post=(s.post||[])[0]||null;
  const tit={fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:"0.12em",textTransform:"uppercase",color:TINTE.sec};
  const riq={background:TINTE.inc,border:"1px solid "+TINTE.bordo,borderRadius:RAD.md,padding:10,display:"flex",flexDirection:"column",gap:6};
  const segno=d=>(d>0?"+":d<0?"−":"")+fmtSeguaci853(Math.abs(d));
  const fxTxt=fx=>[fx.coachTrust?`fiducia del mister ${fx.coachTrust>0?"+":"−"}${Math.abs(fx.coachTrust)}`:"",fx.teamChemistry?`spogliatoio ${fx.teamChemistry>0?"+":"−"}${Math.abs(fx.teamChemistry)}`:"",fx.morale?`morale +${fx.morale}`:"",fx.value?"la società apprezza":""].filter(Boolean).join(" · ");
  const bloccoPost=q?(<div data-cpm="post-aperto853" style={riq}>
      <span style={{fontSize:FS.body,fontWeight:FW.bold,color:TINTE.testo}}>Scrivi un post sulla partita con {q.opp||"l'avversario"}{q.hs!=null?` (${q.hs}-${q.as})`:""}</span>
      <span style={{fontSize:FS.small,color:TINTE.sec}}>Che tono usi?</span>
      <div style={{display:"flex",flexDirection:"column",gap:6}}>
        {Object.keys(TONI853).map(k=>{const t=TONI853[k];return(<button key={k} data-tono853={k} onClick={()=>setPlayer(p=>pubblica853(p,k))} style={{display:"flex",alignItems:"center",gap:8,textAlign:"left",minHeight:44,padding:"8px 10px",borderRadius:RAD.sm,border:"1px solid "+TINTE.bordo,background:TINTE.tasto,color:TINTE.testo,cursor:"pointer"}}>
          <span aria-hidden="true" style={{fontSize:FS.bodyLg}}>{t.e}</span>
          <span style={{display:"flex",flexDirection:"column",minWidth:0}}><span style={{fontSize:FS.body,fontWeight:FW.bold}}>{t.l}</span><span style={{fontSize:FS.small,color:TINTE.sec}}>{t.dsc}</span></span>
        </button>);})}
        <button data-tono853="salta" onClick={()=>setPlayer(p=>saltaPost853(p))} style={{minHeight:44,padding:"8px 10px",borderRadius:RAD.sm,border:"1px solid "+TINTE.bordo,background:"transparent",color:TINTE.sec,cursor:"pointer",fontSize:FS.small}}>Non pubblico niente</button>
      </div>
    </div>):null;
  /* [giro 1080 · PO-1310] «Si verifica, non credo ci sia» (Antonio 19/12): il post da scrivere stava solo in fondo a Carriera › Profilo.
     Con soloPost la Home mostra il solo riquadro del post aperto (stessi tasti, stesso pubblica853): una sola implementazione. */
  if(soloPost){if(!q)return null;
    if(nudo)return(<section data-cpm="post-home1310" aria-label="Scrivi un post per i tuoi seguaci" style={{background:TH.card}}>{React.cloneElement(bloccoPost,{style:{...riq,border:"none",borderRadius:0,background:"transparent"}})}</section>);/* [giro 2758] dentro «Da decidere»: la riga dice gia' di cosa si tratta */
    return(<section data-cpm="post-home1310" aria-label="Scrivi un post per i tuoi seguaci" style={{background:TINTE.sup,border:"1px solid "+TINTE.bordo,borderRadius:RAD.lg,padding:14,display:"flex",flexDirection:"column",gap:10}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8,flexWrap:"wrap"}}>
        <span style={tit}>📱 I tuoi seguaci</span>
        <span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.sec}}>{fmtSeguaci853(n)}</span>
      </div>
      {bloccoPost}
    </section>);}
  return(<section data-cpm="social853" aria-label="I tuoi seguaci" style={{background:TINTE.sup,border:"1px solid "+TINTE.bordo,borderRadius:RAD.lg,padding:14,display:"flex",flexDirection:"column",gap:10}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8,flexWrap:"wrap"}}>
      <span style={tit}>📱 I tuoi seguaci</span>
      <span data-cpm="seguaci853" className="cpm-num" style={{fontSize:FS.title,fontWeight:FW.black,color:TINTE.testo}}>{fmtSeguaci853(n)}</span>
    </div>
    {(()=>{const sv=sponsorSeguaci859(player);if(!sv)return null;/* [giro 859 · PO-956] gli sponsor guardano i seguaci */
      return(<div data-cpm="sponsor-profilo859" style={{fontSize:FS.small,color:TINTE.sec,overflowWrap:"anywhere"}}>💼 {sv.tipo==="offerta"?<>Gli sponsor guardano i tuoi seguaci: l'offerta di {sv.brand} vale <b className="cpm-num" style={{color:sv.f>=1?TINTE.verde:TINTE.giallo}}>{sv.f>=1?"+":"−"}{Math.round(Math.abs(sv.f-1)*100)}%</b> ({_F2794()?"vedi Adesso":"vedi Home"}).</>:<>Con <b className="cpm-num" style={{color:TINTE.testo}}>{fmtSeguaci853(sv.ref)}</b> seguaci si apre l'offerta «{sv.label}».</>}</div>);})()}
    {bloccoPost}
    {post&&post.tono==="addio"&&<div data-cpm="post-addio1059" style={riq}>{/* [giro 1059 · PO-1252] il saluto ai tifosi del club che hai lasciato */}
      <span style={{fontSize:FS.small,color:TINTE.sec}}>📣 Il tuo saluto ai tifosi · {post.club} · St. {post.sn}, sett. {post.wk}</span>
      <span style={{fontSize:FS.body,color:TINTE.testo}}>«{post.txt}»</span>
      {(post.comm||[]).map((c,i)=>(<span key={i} style={{fontSize:FS.small,color:TINTE.sec,overflowWrap:"anywhere"}}><b style={{color:TINTE.testo,fontWeight:FW.semibold}}>@{c.u}</b> {c.t}</span>))}
      <span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.verde}}>{segno(post.d)} seguaci</span>
    </div>}
    {post&&post.tono!=="addio"&&<div data-cpm="ultimo-post853" style={riq}>
      <span style={{fontSize:FS.small,color:TINTE.sec}}>{(TONI853[post.tono]||{}).e} Il tuo ultimo post · {(TONI853[post.tono]||{}).l} · St. {post.sn}, sett. {post.wk}</span>
      <span style={{fontSize:FS.body,color:TINTE.testo}}>«{post.txt}»</span>
      {(post.comm||[]).map((c,i)=>(<span key={i} style={{fontSize:FS.small,color:TINTE.sec,overflowWrap:"anywhere"}}><b style={{color:TINTE.testo,fontWeight:FW.semibold}}>@{c.u}</b> {c.t}</span>))}
      <span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:post.tono==="polemico"?TINTE.giallo:TINTE.verde}}>{segno(post.d)} seguaci{post.fx&&fxTxt(post.fx)?" · "+fxTxt(post.fx):""}</span>
    </div>}
    {ult.length>0&&<div style={{display:"flex",flexDirection:"column",gap:3}}>
      {ult.map((u,i)=>(<div key={i} style={{display:"flex",justifyContent:"space-between",gap:8,fontSize:FS.small,color:TINTE.sec}}><span style={{minWidth:0,overflowWrap:"anywhere"}}>{u.t}</span><span className="cpm-num" style={{flex:"0 0 auto",color:u.d>=0?TINTE.verde:TINTE.rosso}}>{segno(u.d)}</span></div>))}
    </div>}
  </section>);}
/* ═══ [giro 2794 · PO-3021] «IL FILO»: L'INTERFACCIA A QUATTRO SCHEDE. Antonio 25/12 «rivedere l'interfaccia in maniera piu' moderna, fruibile e
   usabile […] tutto molto logico» e, sulla scheda, «Il filo, tutto subito». Adesso (un momento alla volta, col filo della stagione in cima) · Tu ·
   Squadra · Affari; «Gioca» e la freccia del tempo sempre in basso. Dietro un interruttore SPENTO: __CPM_G2794, ?filo=1 o cpm-filo=1.
   Qui i pezzi da disegnare; il montaggio e' in CareerApp (src/18, _fil). Guardiano filo-2794. */
const ACCESO2794=true;/* L'INTERRUTTORE PER TUTTI: con true il filo e' l'interfaccia di chiunque; ?filo=0 o cpm-filo=0 torna a quella di prima. Sotto ?cpmtest=1 resta quella
   di prima (i guardiani vecchi la misurano), salvo __CPM_G2794 */
const _F2794=(()=>{let v=null;return ()=>{try{if(typeof window==="undefined")return false;if(window.__CPM_G2794!=null)return !!window.__CPM_G2794;
  if(v==null){const q=((window.location.search||"").match(/[?&]filo=([01])\b/)||[])[1]||safeLS.get("cpm-filo");v=q==="1"||(q!=="0"&&ACCESO2794&&!/[?&]cpmtest=1/.test(window.location.search||""));}return v;}catch(_e){return false;}};})();
/* [giro 4153, seguito · Antonio 2/1/2027 «i pulsanti sono uguali come stile a quelli del gioco?», «soprattutto la barra in basso»] LA BARRA IN BASSO E' UNA SOLA:
   la stessa per la carriera (src/18) e per il menu iniziale (HomeNavBar, src/19). Prima erano due scritture simili e si erano separate. */
const _NAV954=(att)=>({fontFamily:"'Barlow Condensed','Barlow',sans-serif",fontSize:FS.caption,
    fontWeight:att?FW.bold:600,letterSpacing:(typeof window!=="undefined"&&window.__CPM_NO_UFF13)?"0.06em":"0.01em",textTransform:"uppercase",lineHeight:1.2,whiteSpace:"nowrap"});/* [7.999.14] sette voci nella barra: spaziatura stretta, mai a capo */
function BarraVoci({voci,fil}){return(<>
      <style>{"@media(max-width:899px){.cpm-v2nav .cpm-nav-tabs[data-fil2797] button{min-height:50px!important;padding:5px 1px 4px!important}.cpm-v2nav .cpm-nav-tabs[data-fil2797] button::before{display:none!important}}"}</style>
      {!(typeof window!=="undefined"&&window.__CPM_NO_G1538)&&<style>{".cpm-nav-tabs[data-k1538] button>div{zoom:var(--k1538)}"}</style>}
      <div className="cpm-nav-tabs" data-fil2797={fil?"1":undefined} ref={(el)=>{try{if(!el){_stacca3084();return;}if(window.__CPM_NO_G1538)return;const fit=()=>{try{el.removeAttribute("data-k1538");el.style.removeProperty("--k1538");const sw=el.scrollWidth,cw=el.clientWidth;
          if(!window.__CPM_NO_G1547&&getComputedStyle(el).flexDirection!=="column"&&cw>0){/* [giro 1547 · PO-1774] col testo grande (130% di sistema + testo grande del gioco, o 200%) le voci stavano dentro la barra ma ATTACCATE: 0-1 px fra «Carriera», «Agente» e «Ufficio», che si leggevano come una parola sola. Ora lo zoom delle scritte lascia almeno 8 px fra una voce e l'altra; col testo normale (10-13 px di spazio) non cambia niente. Rosso __CPM_NO_G1547. */
            const _ls=[...el.querySelectorAll("button>div")],_n=_ls.length;let _sw=0;for(const d of _ls){const _r=document.createRange();_r.selectNodeContents(d);_sw+=_r.getBoundingClientRect().width;}
            const _k=_n&&_sw>0?Math.max(0.5,Math.min(1,Math.floor((el.getBoundingClientRect().width-4-_n*8)/_sw*100)/100)):1;if(_k<1){el.setAttribute("data-k1538","1");el.style.setProperty("--k1538",String(_k));}}
          else if(getComputedStyle(el).flexDirection!=="column"&&cw>0&&sw>cw+1){let k=1;el.setAttribute("data-k1538","1");
            for(let i=0;i<4&&el.scrollWidth>el.clientWidth+1&&k>0.6;i++){k=Math.max(0.6,Math.floor(k*(el.clientWidth-4)/el.scrollWidth*100)/100);el.style.setProperty("--k1538",String(k));}}}catch(_f){}};/* lo zoom tocca solo le scritte: si stringe a passi finche' la barra ci sta */
        fit();if(!el._fit1538){el._fit1538=1;if(!_ascolta3084(el,fit,null))window.addEventListener("resize",fit);setTimeout(fit,1200);}}catch(_e){}}} style={{background:TH.navBg,borderTop:"1px solid "+TH.cardBorder,overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none"}}>
        {voci.map(t=>{const _act=t.att;return(<button key={t.id} className={_act?"cpm-tab-act":""} onClick={t.f} title={t.title} data-suono={t.suono} {...(_g234()?{"aria-current":_act?"page":undefined,"aria-label":t.l}:{})}/* [giro 234 PO-459] la voce attiva si dichiara */ style={{flex:(typeof window!=="undefined"&&window.__CPM_NO_BARRA72)?"1 1 0":"1 1 auto"/* [giro 72 collaudo 172 B1 «a 360 px CARRIERA e AGENTE quasi attaccate» — rosso __CPM_NO_BARRA72] bottoni di larghezza UGUALE: lo spazio fra due etichette dipendeva dalla loro lunghezza (misurato a 360 px: 12,6 px fra Carriera e Agente contro 17-19 fra le altre). Base = contenuto, lo spazio libero si divide in parti uguali: stesso spazio fra tutte le voci */,minWidth:(typeof window!=="undefined"&&window.__CPM_NO_UFF13)?52:0,padding:(typeof window!=="undefined"&&window.__CPM_NO_UFF13)?"15px 6px 14px":fil?"6px 1px 4px":"15px 1px 14px",border:"none",background:"transparent"/* [21/09 · PO «aumenta un po' l'altezza dei pulsanti menu'»] togliendo icona e riga del tasto (7.955) la voce era rimasta bassa: il bersaglio del dito torna sopra i 44 px consigliati per il tocco */,cursor:"pointer",fontFamily:"inherit",color:_act?TH.brandText:TH.faint,borderTop:`2px solid ${_act?TH.primary:"transparent"}`,transition:"all .15s"}}>{fil&&<span aria-hidden="true" style={{display:"flex",justifyContent:"center",marginBottom:2}}><Ico2797 k={t.ico} d={20} col={_act?TINTE.bg:TINTE.sec}/></span>}<div style={_NAV954(_act)}>{t.l}</div></button>);})}
      </div></>);}
/* [giro 2940] una scelta dentro una finestra: la stessa forma ovunque */
const scelta2940=()=>({display:"block",width:"100%",minHeight:52,padding:"12px 14px",borderRadius:RAD.md,border:"1px solid "+TINTE.tasto,background:TINTE.tasto,color:TINTE.testo,fontFamily:"inherit",textAlign:"left",cursor:"pointer"});
const _css2794=()=>`[data-pan2940] button[style*="text-align: left"][style*="background: transparent"],[data-pan2940] button[style*="text-align:left"][style*="background:transparent"],[data-pan2940] button[style*="text-align: left"][style*="background: rgb(13, 15, 20)"],[data-cpm="intervista231"] [data-cpm="risposta24"]{background:${TINTE.tasto}!important;border:1px solid ${TINTE.tasto}!important;border-radius:${RAD.md}px!important;min-height:48px}
[data-cpm="intervista231"] .cpm-pan150{background:${TINTE.sup}!important;border:1px solid ${TINTE.bordo}!important}[data-cpm="intervista231"] [data-cpm="giornalista1577"]{color:${TINTE.testo}!important}
[data-cpm="momento2794"][data-solo="1"] .f2794-corpo button{background:rgba(232,179,75,.16)!important;color:#e8b34b!important;border:1px solid #e8b34b!important}.f2796 button,.f2796 .cpm-t40.cpm-t40h.cpm-press{min-height:44px!important}.f2796 [data-cpm="porte2794"]{margin-bottom:0!important}.f2794-altre{display:contents}.f2794-altre[data-ap="0"]>*:not([data-cpm="pop224"]){display:none!important}
.f2794-gara [data-cpm="avanza23"]{display:none!important}
.f2794-corpo button{text-transform:none!important;letter-spacing:0!important}
.cpm-velo150>.cpm-pan150{position:relative;z-index:1}.cpm-velo150[data-busto2797] [data-doppio2797]{display:none!important}
.cpm-velo150[data-basso3095] [data-cpm="finestra-testa"]{min-height:0!important;padding:8px 16px 6px!important;background:none!important;border-bottom:0!important}
.cpm-velo150{background:var(--v2940,${TINTE.bg})!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.cpm-pan150{box-shadow:none!important}
@media(min-width:900px) and (min-height:560px){.cpm-cinema{justify-content:flex-end!important;align-items:stretch!important;padding:0!important}
.cpm-velo150.cpm-cinema>.cpm-pan150{width:46%!important;max-width:none!important;min-width:0!important;height:100%!important;max-height:none!important;border:0!important;border-left:4px solid var(--cin)!important;border-radius:0!important;display:flex;flex-direction:column;background:${TINTE.sup}!important}
.cpm-cinema>.cpm-pan150>[data-cpm="finestra-testa"]{min-height:clamp(76px,13vh,132px)!important;padding:16px clamp(28px,3.4vw,64px)!important}
.cpm-cinema>.cpm-pan150>[data-cpm="finestra-testa"] [data-cpm="finestra-titolo"]{font-size:${FS.h}px!important}
.cpm-cinema>.cpm-pan150>[data-cpm="finestra-corpo"]{flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;width:100%;max-width:calc(620px + 2*clamp(28px,3.4vw,64px));margin:0 auto;padding:20px clamp(28px,3.4vw,64px)!important}
.cpm-cinema>.cpm-pan150>[data-cpm="finestra-piede"]{border-radius:0!important;padding:16px clamp(28px,3.4vw,64px)!important}
.cpm-cinema .cin-passo{text-align:left!important;margin-bottom:18px!important}.cpm-cinema .cin-punti{justify-content:flex-start!important;margin-bottom:12px!important}
.cpm-cinema .cin-n{display:block;font-size:${FS.body}px;font-weight:700;color:${TINTE.oro}}.cpm-cinema .cin-fine{text-align:left!important}.cpm-cinema .cin-fine>div:first-child{display:none!important}.cpm-cinema .cin-fine>div:nth-child(2){font-size:${FS.title}px!important}.cpm-cinema .cin-fine>div:nth-child(3){font-size:${FS.bodyLg}px!important;margin-bottom:20px!important}.cpm-cinema .cin-tr{display:none}.cpm-cinema .cin-t{display:block;font-size:${FS.display}px;line-height:1.1;font-weight:800;margin-top:4px}
.cpm-cinema .cin-dice{font-size:${FS.title}px!important;line-height:1.35!important}.cpm-cinema .col3087>div:not(.cin-dice){font-size:${FS.bodyLg}px!important}.cpm-cinema .col3087>div+div{margin-top:10px}
.cpm-cinema .cin-scelte{gap:12px!important;margin-top:8px}.cpm-cinema .cin-scelte button{position:relative;min-height:60px;padding:14px 48px 14px 20px!important;font-size:${FS.bodyLg}px!important;font-weight:600!important;background:${TINTE.tasto}!important;border:1px solid ${TINTE.bordo}!important}
.cpm-cinema .cin-scelte button::after{content:"›"!important;position:absolute!important;inset:auto 20px auto auto!important;top:50%!important;transform:translateY(-54%);font-size:26px;line-height:1;color:${TINTE.oro}}.cpm-cinema .cin-scelte button:hover,.cpm-cinema .cin-scelte button:focus-visible{border-color:${TINTE.oro}!important}
.cpm-cinema .cin-testo{font-size:${FS.bodyLg}px!important;line-height:1.5!important}
.cpm-cinema [data-azione1536] button,.cpm-cinema button[data-azione1536]{min-height:56px;font-size:${FS.subhead}px!important}.cpm-cinema [data-cpm="finestra-corpo"] :is(div,span,b)[style*="font-size: 12px"]{font-size:14px!important;line-height:1.45}.cpm-cinema [data-voce425]{padding:14px 16px!important;border-radius:${RAD.md}px!important;background:${TINTE.tasto}}.cpm-cinema [data-voce425] b{font-size:${FS.bodyLg}px}
.cpm-cinema [data-cpm="apertura3086-veloce"]{margin-top:24px!important;border-color:rgba(255,255,255,.2)!important;color:${TINTE.sec}!important}.cpm-cinema [data-cpm="apertura3086-veloce"]:hover{color:${TINTE.testo}!important;border-color:${TINTE.sec}!important}}
@media(min-width:900px) and (min-height:560px){.cpm-velo150.cpm-cinema .cin-piede{position:sticky;bottom:0;background:${TINTE.sup};padding:10px 0;margin-bottom:-10px}}
@media(min-width:900px) and (min-height:560px){.cpm-cinema [data-cinvia]{display:none!important}
.cpm-cinema [data-cpm="finestra-corpo"]:has([data-cpm="testa1266"]){position:static!important;padding-top:calc(clamp(76px,13vh,132px) + 20px)!important}
.cpm-cinema [data-cpm="finestra-corpo"] [data-cpm="testa1266"]{position:absolute;top:0;left:0;right:0;margin:0!important}.cpm-cinema [data-cpm="testa1266"]>div{min-height:clamp(76px,13vh,132px)!important;box-sizing:border-box;padding-left:clamp(28px,3.4vw,64px)!important;padding-right:clamp(28px,3.4vw,64px)!important}}
@media(min-width:1200px) and (min-height:700px){.cpm-cinema.cin-gen>.cpm-pan150>:is([data-cpm="finestra-corpo"],[data-cpm="finestra-piede"])>*{zoom:1.16}}
@media(min-width:1600px) and (min-height:900px){.cpm-cinema.cin-gen>.cpm-pan150>[data-cpm="finestra-piede"]{zoom:1.25}}
@media(min-width:1600px) and (min-height:900px){.cpm-velo150.cpm-cinema>.cpm-pan150>[data-cpm="finestra-corpo"],.cpm-velo150.cpm-cinema>.cpm-pan150>[data-cpm="finestra-testa"]>*{zoom:1.25}}
@media(min-width:900px) and (min-height:560px) and (max-height:720px){.cpm-cinema>.cpm-pan150>[data-cpm="finestra-testa"]{min-height:64px!important;padding-top:10px!important;padding-bottom:10px!important}.cpm-cinema>.cpm-pan150>[data-cpm="finestra-corpo"]{padding-top:12px!important;padding-bottom:12px!important}.cpm-cinema .cin-passo{margin-bottom:12px!important}.cpm-cinema .cin-punti{margin-bottom:8px!important}.cpm-cinema .cin-t{font-size:${FS.h}px}.cpm-cinema .cin-dice{font-size:${FS.subhead}px!important}.cpm-cinema .col3087>div+div{margin-top:6px}.cpm-cinema .cin-scelte{gap:8px!important}.cpm-cinema .cin-scelte button{min-height:48px;padding-top:10px!important;padding-bottom:10px!important}.cpm-cinema [data-cpm="apertura3086-veloce"]{margin-top:10px!important}}
.f2794-filo{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.f2794-filo::-webkit-scrollbar{display:none}
.cpm-root:has([data-cpm="barra2794"]) .cpm-scroll{padding-bottom:calc(152px + env(safe-area-inset-bottom,0px))!important}
.f2794-corpo div[style*="line-height: 1.5"]:not([data-cpm]),.f2794-corpo div[style*="line-height: 1.6"]:not([data-cpm]){color:${TINTE.testo}!important;font-size:${FS.body}px!important}
.f2794-corpo>div{border:0!important;border-radius:0!important;margin-bottom:0!important;box-shadow:none!important;background:transparent!important}
.f2794-corpo[data-t="1"]>div>button[aria-expanded]{display:none!important}.f2794-corpo[data-t="1"]>div>div:first-of-type{display:none!important}.f2794-corpo [data-intro1253]{display:none!important}
.f2794-vista [data-cpm="riepilogo1243-perche"]:not(:has([data-cpm="apri2120"])){display:none!important}.f2794-vista [data-cpm="riepilogo1243-squadra"]{border-top:0!important;padding-top:0!important}`;
/* [giro 2797 · PO-3026] IL VESTITO DEL FILO: un solo tratto d'icona per schede e porte, la fascia di testa coi colori del club. Il colore del
   club si scurisce finche' ci si legge sopra il testo chiaro (luminanza <= .10), qualunque club sia. */
const ICO2797={
  dashboard:"M12 7v5l3.2 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18",tu:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4.5 20.5c.8-4 3.8-6 7.500-6s6.700 2 7.500 6",
  squadra:"M12 3l7.500 2.700v5.800c0 4.500-3 7.700-7.500 9.500-4.500-1.800-7.500-5-7.500-9.500V5.700z",affari:"M4 8h16v11.500H4zM9 8V5.500h6V8M4 13h16",
  attributi:"M5 20v-7M12 20V4M19 20v-10",profilo:"M7.500 4h9v5.500a4.500 4.500 0 0 1-9 0zM7.500 5.500H4.200c0 3 1.300 4.700 3.700 5M16.500 5.500h3.300c0 3-1.300 4.700-3.700 5M12 14v3.500M8.500 20h7",
  nazionale:"M5.500 21V3.500M5.500 4.500c4-2 8 2 13 0v9c-5 2-9-2-13 0",calendario:"M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7",
  coppe:"M8 3.500h8l-.6 7.500a3.400 3.400 0 0 1-6.800 0zM12 14.500V18M8 20.500h8",rosa:"M9 5a3.200 3.200 0 1 0 0 6.400A3.200 3.200 0 0 0 9 5M3 19.500c.5-3.300 2.800-5 6-5s5.500 1.700 6 5M16 5.500a3 3 0 0 1 0 5.800M17.500 14.800c2 .6 3.200 2.200 3.500 4.700",
  club:"M3.500 10c0-2 3.800-3.500 8.500-3.500s8.500 1.500 8.500 3.500v7c0 2-3.800 3.500-8.500 3.500S3.500 19 3.500 17zM3.500 10c0 2 3.800 3.500 8.500 3.500s8.500-1.500 8.500-3.500M12 6.500V3",
  contratto:"M6 3.500h8.500L18.500 7.500v13H6zM9 10h6M9 13.500h6M9 17h3",offerte:"M4 8.500h14M14.500 5l3.500 3.500L14.500 12M20 15.500H6M9.500 12L6 15.500 9.500 19",
  agente:"M5 4.500h4l1.700 4.300-2.300 1.700a12 12 0 0 0 5.100 5.100l1.700-2.300 4.300 1.700v4A1.500 1.500 0 0 1 18 20.500 14.500 14.500 0 0 1 3.500 6 1.500 1.500 0 0 1 5 4.500",
  staff:"M8.500 4.500H6v16h12v-16h-2.500M8.500 3h7v3.500h-7zM12 10.500v6M9 13.500h6",proprieta:"M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6",
  curva:"M4 10v4h3l7 4.500V5.500L7 10zM17 9.500c1.200 1.400 1.200 3.600 0 5M19.500 7c2.500 2.800 2.500 7.200 0 10",storia:"M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5c-3.500-.5-6.500 0-8.500 1.500zM12 6.500V20",
  post:"M4 5h16v11.500h-8.500L7 20v-3.500H4zM8 9h8M8 12.500h5",microfono:"M12 3.500a3 3 0 0 0-3 3V11a3 3 0 0 0 6 0V6.500a3 3 0 0 0-3-3M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7",foto:"M4 7.500h3.500L9 5h6l1.500 2.500H20V19H4zM12 9.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7",
  fulmine:"M13 3L5.500 13.500H11L10 21l8-11h-5.500z",
  opzioni:"M10.2 5.2L10.5 2.7L13.5 2.7L13.8 5.2L15.5 5.9L17.5 4.4L19.6 6.5L18.1 8.5L18.8 10.2L21.3 10.5L21.3 13.5L18.8 13.8L18.1 15.5L19.6 17.5L17.5 19.6L15.5 18.1L13.8 18.8L13.5 21.3L10.5 21.3L10.2 18.8L8.5 18.1L6.5 19.6L4.4 17.5L5.9 15.5L5.2 13.8L2.7 13.5L2.7 10.5L5.2 10.2L5.9 8.5L4.4 6.5L6.5 4.4L8.5 5.9zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  /* [giro 2798] le pagine di Rosa, Contratto, Coppe e Procuratore */
  storico:"M4 12a8 8 0 1 0 2.600-5.900M4 4.500v4h4M12 8v4.300l3 1.800",europa:"M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M3.500 12h17M12 3.500c5.500 5 5.500 12 0 17M12 3.500c-5.500 5-5.500 12 0 17",
  partite:"M4 6.500h16M4 12h16M4 17.500h10",marcatori:"M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 8.200l3.600 2.600-1.400 4.200H9.800l-1.400-4.200zM12 8.200V3.500M15.600 10.800l4.500-1.500M14.200 15l2.800 3.900M9.800 15L7 18.900M8.400 10.800L3.900 9.300",
  chiedi:"M4 5h16v11h-8.500L7 20v-4H4zM8.500 9h7M8.500 12h4",piano:"M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 7.800a4.200 4.200 0 1 0 0 8.400 4.200 4.200 0 0 0 0-8.400M12 11.800v.4",spogliatoio:"M8.500 4L4 6.500 5.500 11 8 10.200V20h8v-9.800l2.500.8L20 6.500 15.500 4c-.8 2.200-6.200 2.200-7 0z",
  tutti:"M8.500 6h11.500M8.500 12h11.500M8.500 18h11.500M4 6h.5M4 12h.5M4 18h.5",cessione:"M10 4H5v16h5M14 8l4.500 4-4.500 4M18.500 12H9",investi:"M4 18l5-6 4 3 7-9M15 6h5v5",cerca:"M10.500 4.500a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l5 5",
  immagine:"M4 10v4h3l8 4.500v-13L7 10zM18 9.500c1.300 1.500 1.300 3.500 0 5",silenzio:"M4 10v4h3l7 4v-12L7 10zM17.500 9.800l4 4.400M21.500 9.800l-4 4.400",guida:"M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 11v5.500M12 7.500v.3",voci:"M4 5h16v11h-8.500L7 20v-4H4z",accademia:"M3 9.500L12 5l9 4.500-9 4.500zM7 12v4.500c2.500 2 7.500 2 10 0V12M21 9.500V15",auto:"M3.500 16.500v-3.500l2-1 2-4.500h7.500l3 4.500 2.500 1v3.500zM7.500 14.800a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600M16.500 14.800a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600M6 12h11.500",barca:"M3.500 16h17l-2.500 4H6zM11.500 13V3.500L5 13zM14 13h5l-5-7z",mano:"M12 19.500c-5-3.500-8-6.300-8-10A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 2c0 3.700-3 6.500-8 10z",
  tavola:"M7 3.500V9a2 2 0 0 0 4 0V3.500M9 11v9.500M16.500 20.500v-7.500h-2.500c0-5 .5-8 2.500-9.500z",mare:"M12 4.500a8 8 0 0 1 8 7.500H4a8 8 0 0 1 8-7.500M12 12v8.500M6 20.500h12M12 3.500v1",arte:"M4 5h16v14H4zM4 16l4.500-4.500 3.500 3.500 3-3 5 4.500M15.500 8.500h.5",hotel:"M6 20.500V4h12v16.500M4 20.500h16M9.500 8h1M13.500 8h1M9.500 12h1M13.500 12h1M10.500 20.500V16h3v4.500",chiuso:"M6 11h12v9.500H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",compra:"M5 8.500h14l-1 11.500H6zM9 8.500V7a3 3 0 0 1 6 0v1.500"};
Object.assign(ICO2797,{quaderno:"M6.500 3.500h11a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1h-11zM10 3.500v17M4.500 7.500h3.500M4.500 12h3.500M4.500 16.500h3.500M13 8h3M13 11.500h3",cuore:"M12 20C7 16.300 3.500 13 3.500 9.200A4.600 4.600 0 0 1 12 6.700a4.600 4.600 0 0 1 8.500 2.500C20.500 13 17 16.300 12 20z",idea:"M9 17.500h6M10 20.500h4M12 3.500a6 6 0 0 0-3.500 10.900c.4.300.5.700.5 1.100h6c0-.4.100-.8.500-1.100A6 6 0 0 0 12 3.500",salva:"M5 4h11.500L20 7.500V20H4V5a1 1 0 0 1 1-1M8 4v5h7V4M7.500 20v-6.500h9V20",copiaFile:"M12 4v11M7.500 10.500L12 15l4.500-4.500M4.500 17v3h15v-3",riepilogo:"M9 8.500h10.500v12H9zM15 8.500v-5H4.500v12H9",esci:"M14 4h5v16h-5M10 8l-4.500 4L10 16M5.500 12H15",partita:"M4 5.500h16v13H4zM12 5.500v13M12 9.700a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600",filmato:"M4 5.500h16v13H4zM10 9.200v5.600l4.800-2.800z",privacy:"M12 3.500l7 2.500v5.500c0 4.300-2.800 7.300-7 9-4.200-1.700-7-4.700-7-9V6zM9 12l2.200 2.200L15.300 10"});ICO2797.sole="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M5.300 18.700L7 17M17 7l1.700-1.700";ICO2797.pioggia="M7 14.500a4 4 0 0 1 .5-8 5 5 0 0 1 9.500 1.500 3.300 3.300 0 0 1 0 6.500zM8.500 17.500l-1 3M12.500 17.500l-1 3M16.500 17.500l-1 3";ICO2797.nuvola="M7 17.500a4 4 0 0 1 .5-8 5 5 0 0 1 9.500 1.500 3.300 3.300 0 0 1 0 6.500z";Object.assign(ICO2797,{vento:"M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7",sorriso:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9 9.500v.5M15 9.500v.5M8 14c1 1.700 2.400 2.500 4 2.500s3-.8 4-2.500",broncio:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9 9.500v.5M15 9.500v.5M8.500 16c.9-1 2.100-1.500 3.500-1.500s2.600.5 3.500 1.500",segno:"M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7"});ICO2797.neve="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9";ICO2797.tiro="M4 19l9-9M4 13l4-4M10 19l4-4M17.500 3.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6";ICO2797.finta="M5 20c0-5 7-4 7-8S5 9 5 4M15 7l4-3v6zM19 7h-6";ICO2797.triangolo="M5 18l7-12 7 12M9 18h10M16 15l3 3-3 3";ICO2797.infortunio="M4 12a4 4 0 0 1 4-4h8a4 4 0 0 1 0 8H8a4 4 0 0 1-4-4M12 10v4M10 12h4";
/* [giro 3026 · PO-3253] «SEMBRA UNA TORTA» (Antonio 26/12 18:15, attesa «Si entra in campo»): il segno «club» era un cilindro visto di
   lato con un'asticella in cima, cioe' una torta con la candelina, e lo usano tutte le emoji di stadi ed edifici (🏟 🏛 🏢 🛡 …).
   Le emoji di edifici che non sono stadi (🏛 🏢 🏦 🏗, in _ALTRI2940 di src/11) passano al segno «hotel» (un palazzo), come chiesto dal
   coordinatore il 26/12 18:23: il campo solo dove il segno vuol dire stadio o partita.
   Ora e' un campo visto dall'alto: linee laterali, linea di meta', cerchio di centrocampo e le due aree, che si legge «calcio» anche a 16 px.
   Rosso: window.__CPM_NO_G3026 rende il disegno di prima. Guardiano npm run icona-3026. */
const _TORTA3026=ICO2797.club,_STADIO3026="M4.500 5.500h15a1.500 1.500 0 0 1 1.500 1.500v10a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17V7a1.500 1.500 0 0 1 1.500-1.500zM12 5.500v13M14.300 12a2.300 2.300 0 1 1-4.600 0 2.300 2.300 0 1 1 4.600 0M3 9.300h3v5.400H3M21 9.300h-3v5.400h3";
try{Object.defineProperty(ICO2797,"club",{enumerable:true,configurable:true,get(){return (typeof window!=="undefined"&&window.__CPM_NO_G3026)?_TORTA3026:_STADIO3026;}});}catch(_e){ICO2797.club=_STADIO3026;}
/* [giro 3223] «SEMBRA UN CALICE DI VINO» (Antonio 27/12 13:36, coro della festa di fine partita): il segno «coppe» (🏆 ovunque) era una conca
   stretta su uno stelo, senza manici. Ora e' un trofeo: conca larga, due manici, stelo corto e base piena a gradino. Rosso __CPM_NO_G3223,
   guardiano npm run coppa-3223. */
const _CALICE3223=ICO2797.coppe,_TROFEO3223="M7 3.500h10v5a5 5 0 0 1-10 0zM7 5.300H3.500v.900a3.800 3.800 0 0 0 3.700 3.800M17 5.300h3.500v.900a3.800 3.800 0 0 1-3.700 3.800M12 13.500V17M8.800 20.500v-1.700A1.800 1.800 0 0 1 10.600 17h2.800a1.800 1.800 0 0 1 1.800 1.800v1.700M6.500 20.500h11";
try{Object.defineProperty(ICO2797,"coppe",{enumerable:true,configurable:true,get(){return (typeof window!=="undefined"&&window.__CPM_NO_G3223)?_CALICE3223:_TROFEO3223;}});}catch(_e){ICO2797.coppe=_TROFEO3223;}
function Ico2797({k,d=22,col}){if(!ICO2797[k])return null;return <svg data-ico2797={k} width={d} height={d} viewBox="0 0 24 24" fill="none" stroke={col||"currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{display:"block",flexShrink:0}}><path d={ICO2797[k]}/></svg>;}
/* [giro 2798 · PO-3027] LE EMOJI DEI PEZZI DI SEMPRE, NEL FILO, DIVENTANO DISEGNI. Si cammina nell'albero gia' costruito: un segno che sta da solo
   nel suo spazio diventa la sua icona (o la sua parola: medaglie, vinta/persa), quello davanti a un testo se ne va. Bandiere e stelline restano. */
const EMO2798=/(?:(?![\u2605\u2606\u00a9\u00ae\u2122])\p{Extended_Pictographic}(?:\uFE0F|\u200D|[\u{1F3FB}-\u{1F3FF}])*)+/gu,SEGNI2798={"🔍":"cerca","📋":"contratto","📣":"immagine","🤐":"silenzio","🤵":"agente","🏆":"coppe","🌍":"nazionale","📜":"storico","⚽":"marcatori","💰":"affari","🎯":"piano","👥":"rosa","💬":"chiedi","📈":"investi","⏳":"dashboard","⌛":"dashboard","📭":"offerte","🔒":"chiuso","🏡":"proprieta","🏠":"proprieta","🏎":"auto","🚗":"auto","⛵":"barca","🛥":"barca","🤝":"mano","🍝":"tavola","🏖":"mare","🎨":"arte","🏟":"club","🏨":"hotel","🎓":"accademia","🏫":"accademia"},PAROLE2798={"⭐":"★","🥇":"1","🥈":"2","🥉":"3","✅":"✓","✔":"✓","❌":"✕","✖":"✕"};
function disegni2798(x,k){
  if(typeof x==="string"){EMO2798.lastIndex=0;if(!EMO2798.test(x))return x;const solo=x.replace(/[\uFE0F\s]/g,"");if(PAROLE2798[solo])return PAROLE2798[solo]+(/\s$/.test(x)?" ":"");if(SEGNI2798[solo])return <Ico2797 key={k} k={SEGNI2798[solo]} d={22} col={TINTE.sec}/>;
    return x.replace(EMO2798,m=>PAROLE2798[m.replace(/\uFE0F/g,"")]||"").replace(/^ +(?=\S)/,m=>/^\s/.test(x)?" ":"").replace(/ {2,}/g," ");}
  if(Array.isArray(x)){let c=0;const r=x.map((y,i)=>{let z=disegni2798(y,"e"+i);if(typeof y==="string"&&typeof z!=="string"&&x.length>1)z="";/* accanto ad altro testo un segno solo e' un ornamento */if(z!==y)c=1;return z;});return c?r:x;}
  if(!React.isValidElement(x)||x.type===Modal)return x;
  const p=x.props,n={};let c=0;for(const q of ["children","titolo","sotto","label","testo","quando","requisito","icona","icon","nota"])if(p[q]!=null&&typeof p[q]!=="function"){const z=disegni2798(p[q],q);if(z!==p[q]){n[q]=z;c=1;}}
  if(x.type===Stato1260&&!p.icona){n.icona=<Ico2797 k={{bloccato:"chiuso",completo:"coppe",vuoto:"offerte"}[p.tipo||"vuoto"]||"dashboard"} d={20} col={TINTE.sec}/>;c=1;}
  if(x.type===AnteprimaSezione&&p.voci){n.voci=p.voci.map(v=>({...v,e:disegni2798(v.e),d:disegni2798(v.d)}));c=1;}
  if(!c)return x;const f=n.children;delete n.children;return f===undefined?React.cloneElement(x,n):Array.isArray(f)?React.cloneElement(x,n,...f):React.cloneElement(x,n,f);}
/* [giro 2940 · PO-3167 · Antonio 26/12 «occhio a rendere graficamente tutto omogeneo»] NEL FILO UN DISEGNO SOLO IN TUTTO IL GIOCO. `disegni2798` cammina
   in un albero gia' costruito e si ferma ai componenti; le schermate mai riviste (partita, provini, premi, avvisi) restavano piene di emoji. Qui la
   regola sta dove nasce ogni elemento: una scritta con un'emoji dentro un elemento della pagina diventa `Emo2940`, che la mostra pulita o come icona.
   Si installa solo a filo acceso: a filo spento React resta intatto. Frecce e comandi (pausa, avanti) non sono emoji e restano. */
const EMO2940=/(?:(?![\u2190-\u21FF\u23E9-\u23EF\u23F8-\u23FA\u25A0-\u25FF\u2605\u2606\u2716\u2713\u00a9\u00ae\u2122])\p{Extended_Pictographic}(?:\uFE0F|\u200D|[\u{1F3FB}-\u{1F3FF}])*)+/gu;
const _haEmo2940=t=>{EMO2940.lastIndex=0;return EMO2940.test(t);};
const _pulita2940=t=>t.replace(EMO2940,m=>PAROLE2798[m.replace(/\uFE0F/g,"")]||"").replace(/^ +(?=\S)/,()=>/^\s/.test(t)?" ":"").replace(/ {2,}/g," ");
/* il pallone del marchio, disegnato (lo stesso del pallone che corre nella Home): l'emoji cambia da telefono a telefono */
function Palla2797(){return <svg data-palla2797="" width=".8em" height=".8em" viewBox="58.5 4 22 22" aria-hidden="true" style={{display:"inline-block",verticalAlign:"-0.06em",margin:"0 .04em"}}><clipPath id="palla2797"><circle cx="69.5" cy="15" r="10"/></clipPath><circle cx="69.5" cy="15" r="10" fill="#fff"/><g clipPath="url(#palla2797)" fill="#12161f"><polygon points="69.5,11.6 72.73,13.95 71.5,17.75 67.5,17.75 66.27,13.95"/><polygon points="73.44,9.58 72.24,5.89 75.38,3.61 78.52,5.89 77.32,9.58"/><polygon points="75.87,17.07 79.01,14.79 82.15,17.07 80.95,20.76 77.07,20.76"/><polygon points="69.5,21.7 72.64,23.98 71.44,27.67 67.56,27.67 66.36,23.98"/><polygon points="63.13,17.07 61.93,20.76 58.05,20.76 56.85,17.07 59.99,14.79"/><polygon points="65.56,9.58 61.68,9.58 60.48,5.89 63.62,3.61 66.76,5.89"/></g><circle cx="69.5" cy="15" r="10" fill="none" stroke="#fff" strokeWidth="1.5"/></svg>;}
function Emo2940({t,solo}){
  const e=t.replace(/[\uFE0F\s]/g,""),nudo=t.replace(EMO2940,"").trim(),k=((t.match(EMO2940)||[])[0]||"").replace(/\uFE0F/g,""),ico=SEGNI2798[k]||_ALTRI2940[k];
  const I=()=><span aria-hidden="true" style={{display:"inline-flex",verticalAlign:"-0.18em"}}><Ico2797 k={ico} d="1.15em"/></span>;
  if(PAROLE2798[e])return PAROLE2798[e]+(/\s$/.test(t)?" ":"");
  if(!nudo){if(ico&&solo)return <I/>;if(solo!=="unico")return "";return /^[\u{1F534}-\u{1F535}\u{1F7E0}-\u{1F7EB}\u26AA\u26AB\u26A0]/u.test(e)?t:<span aria-hidden="true" style={{display:"inline-flex",verticalAlign:"-0.18em"}}><Ico2797 k="segno" d="1.15em"/></span>;/* pallini e cartellini di colore dicono qualcosa: restano; il resto prende il disegno neutro */}
  /* un numero col suo segno («⚽ 0») senza il segno non vuol dire piu' niente */
  if(ico&&/^[\d\s.,%+\u2212\-€×]+$/.test(nudo))return <><I/>{" "+nudo}</>;
  return _pulita2940(t);}
/* i tasti scritti a mano col fondo sfumato o tutti maiuscoli prendono la forma del filo: crema il principale, scritta normale, niente ombra */
function _tasto2940(p){const s=p.style,_v2943=/linear-gradient\([^#]*rgba\(255,\s*255,\s*255/.test(s.background||""),g=!_v2943&&/linear-gradient/.test(s.background||""),m=s.textTransform==="uppercase",sx=s.textAlign==="left"&&!g&&s.color&&s.color!==TINTE.testo&&(s.color===TINTE.oro||s.color===TH.txAmber)&&p["aria-pressed"]==null;if(_v2943){const o={...s,background:TINTE.tasto,border:s.border?"1px solid #3a4150":s.border};if(m){o.textTransform="none";o.letterSpacing=0;}return o;}/* una scelta col fondo trasparente (il mister a partita in corso) ha dentro testi chiari: riquadro neutro, mai crema */if(!g&&!m&&!sx)return null;if(/2794|nav/.test((p["data-cpm"]||"")+(p.className||"")))return null;
  const o={...s};if(sx){o.color=TINTE.testo;o.background=TINTE.tasto;o.border="1px solid #3a4150";}/* una scelta con titolo e spiegazione: riquadro neutro, non testo tutto in oro */if(m){o.textTransform="none";o.letterSpacing=0;}if(g){o.background=TINTE.testo;o.color=TINTE.bg;o.boxShadow="none";o.textShadow="none";o.borderColor="transparent";if(o.border)o.border="1px solid transparent";delete o.borderColor;}return o;}
/* [giro 2943 · PO-3170] UNA TAVOLOZZA SOLA nel filo: i colori scritti a mano nelle schermate vecchie (indaco, viola, azzurri, gialli di quattro
   tipi, fondi a sfumatura) diventano quelli di TINTE nel punto in cui l'elemento nasce. I colori dei club non passano di qui: sono blu e
   viola pieni, che questa tabella non contiene. */
const _CHIARI2943={"#a78bfa":1,"#c4b5fd":1,"#818cf8":1,"#a5b4fc":1,"#93c5fd":1,"#c7d2fe":1,"#e0e7ff":1,"#bfdbfe":1,"#60a5fa":0,"#4338ca":1,"#3730a3":1,"#eef2ff":2,"#eff6ff":2},_GIALLI2943=/#(?:fbbf24|fcd34d|f5c542|f0b33a|fde68a|d4a017|fde047)/gi,
  _SFUMA2943=/#(?:1e1b4b|312e81|0f172a|1a1535|172554|3b2a07|5b420c|1e3a8a|141b2e|2e1065)/i,_memo2943=new Map();
/* [bug 30/12 · foto di Antonio, Derby MCR-MCH: «MCH giallo nella testata e nel possesso, azzurro nello stemma e nelle pedine»] la
   tabella qui sotto contiene l'azzurro #93c5fd, che e' anche la maglia di sette club (FC Manchester, FC Flaminio, FC Vigues, FC Le Havre,
   FC Coventry, FC Queensway...), e l'arancio #f59e0b di 42 club: fondi e bordi coi colori di un club (striscia della testata, filo del
   possesso, barre delle statistiche) diventavano oro, mentre stemmi e pedine (disegnati fuori da qui) restavano del club. Un colore di
   club o di nazionale resta suo su fondi e bordi; il testo segue la tavolozza come prima. Rosso window.__CPM_NO_GCLUB3012. */
let _club3012=null;
function _diClub3012(x){try{if(typeof window!=='undefined'&&window.__CPM_NO_GCLUB3012)return false;
  if(!_club3012){const S=new Set(),m=v=>{if(typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v))S.add(v.toLowerCase());};
    if(typeof CLUBS!=="undefined")for(const c of CLUBS){m(c.c);m(c.c2);}
    if(typeof NAT_CLUB_DATA!=="undefined")for(const k in NAT_CLUB_DATA){const d=NAT_CLUB_DATA[k];if(d){m(d.c);m(d.c2);}}
    if(!S.size)return false;_club3012=S;}
  return _club3012.has(x);}catch(_e){return false;}}
function _colore2943(k,v){const m=(k==="color"?"t":/^b.*C|^border|^outl/.test(k)&&!/^back/.test(k)?"o":"f")+v;let r=_memo2943.get(m);if(r!==undefined)return r;r=v;const testo=k==="color",fondo=/^background/.test(k);if(!fondo)r=r.replace(/#(?:f59e0b|ca8a04|b45309|92400e|d97706|eab308)/gi,h=>(!testo&&_diClub3012(h.toLowerCase()))?h:TINTE.oro);
  if(fondo&&/gradient\(/.test(r)){if(_SFUMA2943.test(r)&&!/#[0-9a-f]{6}(?:b0|55)\b/i.test(r))r=/^radial/.test(r)?TINTE.bg:TINTE.sup;}
  else{r=r.replace(_GIALLI2943,h=>(!testo&&_diClub3012(h.toLowerCase()))?h:TINTE.oro).replace(/#[0-9a-f]{6}/gi,h=>{const x=h.toLowerCase(),c=_CHIARI2943[x];if(!testo&&_diClub3012(x))return h;
      if(x===TH.bgBlue||x===TH.bgPurple||x===TH.bgAmber||x===TH.primaryTint)return TINTE.tasto;if(x===TH.bdBlue||x===TH.bdPurple||x===TH.bdAmber||x===TH.primaryBorder)return "#3a4150";
      if(x===TH.primary&&!testo&&!fondo)return TINTE.oro;if(!c)return h;return c===2&&fondo?TINTE.tasto:testo?TINTE.testo:TINTE.oro;})
    .replace(/rgba\(165,\s*180,\s*252,\s*([\d.]+)\)/g,(_,a)=>testo?TINTE.sec:"rgba(255,255,255,"+Math.min(0.2,+a)+")").replace(/rgba\((?:99,\s*102,\s*241|124,\s*58,\s*237|139,\s*92,\s*246|167,\s*139,\s*250|196,\s*181,\s*253),/g,"rgba(232,180,74,");}
  if(_memo2943.size>4000)_memo2943.clear();_memo2943.set(m,r);return r;}
function _tinte2943(s){if(window.__CPM_NO_G2943)return null;/* solo per la prova del rosso (coerenza-2943) */let o=null;if(s.textTransform==="uppercase"&&!/Condensed/.test(s.fontFamily||"")){o={...s,textTransform:"none",letterSpacing:0};if(s.fontSize===FS.caption&&s.fontWeight>=700)o.fontSize=FS.small;}/* etichette e sezioni a parole normali; il maiuscolo resta al solo occhiello in carattere TV */for(const k in s){const v=s[k];if(typeof v!=="string")continue;let r=v;if(k==="fontFamily"){if(v.indexOf("-apple-system")===0)r="inherit";}else if(/olor|^bac|^bor|^outl/.test(k)&&/[#g]/.test(v))r=_colore2943(k,v);
    if(r!==v){if(!o)o={...s};o[k]=r;}}return o;}
if(typeof React!=="undefined"&&!React.__ce2940&&_F2794()){const ce=React.createElement;React.__ce2940=ce;
  const NO={style:1,script:1,textarea:1,canvas:1},SOLO_TESTO={option:1,title:1,text:1,tspan:1};
  const una=(t,c,unico,num,key)=>{if(typeof c==="string"&&c.length>3&&/[\u23E9\u23EA\u23ED\u23F8]/.test(c))c=c.replace(/\s*[\u23E9\u23EA\u23ED\u23F8]\uFE0F?\s*/g," ").trim();return typeof c==="string"&&_haEmo2940(c)?(SOLO_TESTO[t]?_pulita2940(c):ce(Emo2940,{key,t:c,solo:unico?"unico":num?"num":null})):typeof c==="string"&&c.indexOf("\uFE0F")>=0?c.replace(/^\s*[\u2190-\u21FF]\uFE0F\s*(?=\p{L})/u,"").replace(/([\u2190-\u21FF])\uFE0F/g,"$1\uFE0E"):c;};
  React.createElement=function(t,p){const n=arguments.length;if((typeof t!=="string"&&t!==React.Fragment)||(p&&p["data-emo2940"]!=null))return ce.apply(this,arguments);if(p&&p.style&&t!=="canvas"&&!(t==="button"&&/linear-gradient/.test(p.style.background||""))){const q=_tinte2943(p.style);if(q){p={...p,style:q};if(n>2&&p.style.textTransform==="none"&&arguments[1].style.textTransform==="uppercase")p._cap2943=1;if(n<3)return ce(t,p);}}if(n<3)return ce.apply(this,arguments);if(NO[t]){const A=[].slice.call(arguments);A[1]=p;if(p)delete p._cap2943;return ce.apply(this,A);}if(t==="button"&&p&&p.style){const st=_tasto2940(p);if(st)p={...p,style:st};}
    let c=0;const a=[t,p];const num=n>3&&(()=>{let s="";for(let i=2;i<n;i++){const x=arguments[i];if(typeof x==="string"||typeof x==="number")s+=x;else if(x!=null&&x!==false)return false;}return /^[\d\s.,%+\u2212\-€×]+$/.test(s.replace(EMO2940,""));})();
    for(let i=2;i<n;i++){let z=arguments[i];if(Array.isArray(z)){const L=z,N=L.length;let d=0;const r=L.map((x,j)=>{const y=una(t,x,N===1&&n===3,false,"e"+j);if(y!==x)d=1;return y;});if(d)z=r;/* i figli di un componente (Btn, Card) arrivano in una lista */}else z=una(t,z,n===3,num);if(z!==arguments[i])c=1;a.push(z);}
    if(p&&p._cap2943){const q={...p};delete q._cap2943;a[1]=q;if(typeof a[2]==="string"&&/^[a-zà-ù](?!G\b)/.test(a[2]))a[2]=a[2][0].toUpperCase()+a[2].slice(1);else if(!c)return ce.apply(this,[t,q].concat([].slice.call(arguments,2)));}
    return ce.apply(this,a);};}
/* la riga di cronaca sul campo: un rosso scuro su fondo scuro non si legge, resta il testo chiaro */
function colCronaca2797(c){if(!c)return "#e8edf6";return _F2794()&&/^#[0-9a-f]{6}$/i.test(c)&&_lum944(c)<0.3?TINTE.testo:c;}
function tinta2797(h){let v=String(h||"").replace("#","");if(v.length===3)v=v.replace(/./g,"$&$&");if(!/^[0-9a-f]{6}/i.test(v))return TINTE.tasto;let r=[0,2,4].map(i=>parseInt(v.substr(i,2),16));const hx=()=>"#"+r.map(x=>("0"+Math.round(x).toString(16)).slice(-2)).join("");
  for(let i=0;i<24&&_lum944(hx())>0.10;i++)r=r.map(x=>x*0.9);return hx();}
/* il fondo delle quattro schede: la luce del club dall'alto e, appena accennate, le linee del campo in basso */
const fondo2797=(c)=>"radial-gradient(120% 420px at 50% 0,"+tinta2797(c&&c.c)+"73,transparent 100%),url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="2"><path d="M-10 60H410M200 60m-85 0a85 85 0 0 0 170 0M60 300V205H340V300M145 205a62 62 0 0 1 110 0"/></svg>')+"\") center bottom 90px/100% auto no-repeat,"+TINTE.bg;
const fascia2797=(c)=>"linear-gradient(115deg,"+tinta2797(c&&c.c)+" 0%,"+tinta2797(c&&c.c)+"99 38%,"+TINTE.sup+" 88%),"+TINTE.sup;/* fondo pieno: la testata fissa lasciava leggere sotto il testo che scorre */
/* l'icona di un momento: dal tipo, con lo stesso tratto delle schede (mai l'emoji del sistema) */
const _ICO_MOM2797=[[/^patto/,"curva"],[/^sponsor/,"contratto"],[/^(fase|serie|storia)/,"storia"],[/^post/,"post"],[/^procuratore/,"agente"],[/^saga/,"offerte"],[/^rinnovo/,"contratto"],[/^(presidente|promessa)/,"club"],[/^(fisico)/,"staff"],[/^(esame|riconquista|allenamento)/,"attributi"],[/^shooting/,"foto"],[/^addio/,"squadra"],[/^dopo/,"microfono"],[/^ultimo/,"dashboard"]];
const icoMom2797=(k)=>(_ICO_MOM2797.find(x=>x[0].test(String(k||"")))||[0,"fulmine"])[1];
/* via l'emoji in testa alle scritte di un pezzo di schermo: si tocca il solo testo, dopo il disegno */
const _EMO2797=/^[\s]*(?:(?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}\p{Extended_Pictographic}]*\s*)+/u;
const _EMOF2797=/^[\s]*(?:(?![\u2605\u2606\u00a9\u00ae\u2122])\p{Extended_Pictographic}[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}\p{Extended_Pictographic}]*\s*)+/u;/* come sopra, ma le bandiere restano */
function spoglia2797(el,sel,_E=_EMO2797){try{if(!el)return;const L=sel?el.querySelectorAll(sel):[el];for(const r of L){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const v=n.nodeValue||"";if(v.trim().length>2&&_E.test(v)&&!/^[\s©®™\d]/.test(v)){const q=v.replace(_E,"");if(q.trim())n.nodeValue=q;}}}}catch(_e){}}
/* un'emoji da sola accanto a un testo e' un ornamento: nel filo il testo basta. Bandiere, stelle e le figure grandi restano */
function segniSoli2797(){try{for(const x of document.querySelectorAll('.cpm-velo150 span,.cpm-root:has([data-cpm="barra2794"]) span')){if(x.childElementCount||x.style.display==="none")continue;const q=(x.textContent||"").trim();if(!q||q.length>8)continue;EMO2798.lastIndex=0;
  if(q.replace(EMO2798,"").trim()===""&&parseFloat(getComputedStyle(x).fontSize)<=26&&x.parentElement&&(x.parentElement.textContent||"").trim().length>q.length+2)x.style.display="none";}}catch(_e){}}
function Spoglia2797(){React.useLayoutEffect(()=>{spoglia2797(document,".cpm-velo150");spoglia2797(document,'[data-cpm="conferma2794"]');if(document.querySelector('[data-cpm="barra2794"]'))spoglia2797(document,".cpm-root",_EMOF2797);segniSoli2797();});return null;}
/* il filo: una casella per settimana, la tua in bianco, il risultato in ordine casa-trasferta, l'oro sulle partite che contano */
function Filo2794({player,chiave,onCalendario,destra}){
  player=vela4026(player);const w=Math.min(38,player.week||1),rif=useRef(null);const[ap,setAp]=useState(null);
  const per={};(player.calendar||[]).forEach(m=>{if(m&&m.week>=1&&m.week<=38)(per[m.week]=per[m.week]||[]).push(m);});
  /* la settimana di adesso al centro: si misura a schermo e si rimette a posto se la striscia cambia misura (dopo un'intervista a tutto schermo
     mostrava le settimane 32-38) */
  useEffect(()=>{setAp(null);const el=rif.current;if(!el)return;let toccata=false;
    const centra=()=>{try{const q=el.querySelector('[data-w="'+w+'"]');if(!q||toccata)return;const a=q.getBoundingClientRect(),b=el.getBoundingClientRect();if(!(b.width>0))return;const z=b.width/(el.offsetWidth||b.width);el.scrollLeft=Math.max(0,Math.round(el.scrollLeft+((a.left+a.width/2)-(b.left+b.width/2))/z));}catch(_e){}};
    const m=()=>{toccata=true;};el.addEventListener("pointerdown",m);centra();const t=[80,400,1200].map(x=>setTimeout(centra,x));let ro=null;try{ro=new ResizeObserver(centra);ro.observe(el);}catch(_e){}
    return()=>{t.forEach(clearTimeout);el.removeEventListener("pointerdown",m);if(ro)ro.disconnect();};},[w,player.season]);
  const chi=(m)=>{const c=CLUBS.find(x=>x.id===m.opponentId);return c?c.a:String(m.opponentName||"?").replace(/^(FC|AC|AS|US|SC)\s+/i,"").slice(0,3).toUpperCase();};
  const col=(r)=>r.won?"#4ade80":r.drew?"#e5e7eb":"#fca5a5";
  const sel=ap&&per[ap]||null,vt=m=>{const h=(player.matchHistory||[]).find(x=>x&&x.week===m.week&&(x.season==null||x.season===(player.season||1))&&(!x.opponent||x.opponent===m.opponentName)&&+x.rating>0);return h?(+h.rating).toFixed(1).replace(".",",")+(h.goals>0?" · "+h.goals+" gol":"")+(h.assists>0?" · "+h.assists+" assist":""):"";};
  const pr=player.isSuspended||player.contractExpired?null:(player.calendar||[]).filter(m=>m&&!m.played&&m.week>=w).sort((a,b)=>a.week-b.week)[0];/* il prossimo avversario si legge sempre, anche con una scelta aperta */
  return(<section data-cpm="filo2794" aria-label="La stagione, settimana per settimana" style={{marginBottom:_sb(SP.md),padding:"10px 10px 10px",borderRadius:RAD.xl,border:"1px solid "+TINTE.bordo,background:scena2797(player.club)}}>
    <div data-cpm="dove2794" style={{display:"flex",alignItems:"center",gap:10,padding:"0 0 9px 2px"}}><TeamBadge team={player.club||{}} size={40}/>
      <span style={{flex:"1 1 0",minWidth:0}}><span className="cpm-num" style={{display:"block",...fsTV(FS.h,FW.black),lineHeight:1.05,color:TINTE.testo}}>{"Settimana "+w}</span>
        <span className="cpm-num" style={{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",fontSize:FS.small,lineHeight:1.25,color:TINTE.testo,opacity:0.92}}>{pr?(pr.week===w?"Ora: ":"Poi: ")+(pr.opponentName||"")+(pr.isHome!==false?", in casa":", fuori casa"):((player.club&&(player.club.n||player.club.name))||"")}</span></span>{destra}</div>
    <div ref={rif} className="f2794-filo">
      {Array.from({length:38},(_,i)=>i+1).map(k=>{const L=per[k]||[],m=L[0],r=m&&m.played&&m.result,qui=k===w,oro=!r&&(k===chiave||(m&&m.type&&m.type!=="league"));
        const t=r?(r.homeScore+"-"+r.awayScore):m?chi(m):"riposo";
        return(<button key={k} type="button" data-w={k} data-qui={qui?1:undefined} aria-current={qui?"date":undefined} aria-label={"Settimana "+k+(m?", "+(m.opponentName||"")+(r?" "+t:""):", riposo")+(qui?", adesso":"")} aria-expanded={ap===k} onClick={()=>setAp(ap===k?null:k)}
          className="cpm-press" style={{flex:"0 0 calc((100% - 24px)/7)",minWidth:0,minHeight:46,padding:"4px 0"/* sette settimane intere, mai mezza casella ai bordi */,borderRadius:RAD.sm,cursor:"pointer",fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2,
            border:"1px solid "+(qui?TINTE.testo:oro?TINTE.oro:ap===k?TINTE.sec:TINTE.bordo),background:qui?TINTE.testo:TINTE.sup,color:qui?TINTE.bg:k<w?TINTE.sec:TINTE.testo}}>
          <span className="cpm-num" style={{fontSize:FS.caption,lineHeight:1.1,opacity:qui?1:0.85}}>{k}</span>
          <span className="cpm-num" style={{...fsTV(m?FS.small:FS.caption,m?FW.bold:FW.semibold),lineHeight:1.1,whiteSpace:"nowrap",color:qui?TINTE.bg:r?col(r):undefined}}>{t}</span>
        </button>);})}
    </div>
    {ap&&<div data-cpm="filo2794-sett" style={{marginTop:6,padding:"8px 12px",borderRadius:RAD.md,background:TINTE.sup,border:"1px solid "+TINTE.bordo,display:"flex",alignItems:"center",justifyContent:"space-between",gap:SP.sm}}>
      <span style={{fontSize:FS.small,color:TINTE.testo,lineHeight:1.4,minWidth:0}}>{sel?sel.map((m,i)=>{const r=m.played&&m.result;return <span key={i} style={{display:"block"}}><b>{m.opponentName}</b>{(m.isHome!==false?" in casa":" fuori casa")+(r?", "+r.homeScore+"-"+r.awayScore+(r.won?", vinta":r.drew?", pareggiata":", persa")+(vt(m)?" · voto "+vt(m):""):"")}</span>;}):"Nessuna partita: si riposa."}</span>
      <button type="button" onClick={onCalendario} className="cpm-press" style={{flexShrink:0,minHeight:44,background:"transparent",border:0,color:TINTE.oro,fontFamily:"inherit",fontSize:FS.small,fontWeight:FW.bold,cursor:"pointer"}}>Calendario ›</button>
    </div>}
  </section>);}
/* [giro 3956 · PO-4183, Antonio 30/12 «Falla comparire più spesso, è figa»] NADIA COMMENTA LA TUA CARRIERA. Una riga sotto le settimane, solo quando c'e' un fatto vero e bello da dire:
   si legge dal salvataggio (partita della settimana scorsa, serie, derby in arrivo, traguardi, club nuovo, fine stagione), non aggiunge campi, non si tocca e non copre niente. Dopo una
   giornata storta tace. La frase dipende da nome, stagione e settimana: la stessa riapertura dice la stessa cosa e le cose piccole non le dice mai due settimane di fila. Rosso __CPM_NO_G3956. */
function fatto3956(p){try{
  const s=p.season||1,w=p.week||1,cl=p.club||{},H=(p.matchHistory||[]).filter(m=>m&&(m.season==null||m.season===s)),m=H[H.length-1],gio=x=>+x.rating>0,ora=m&&m.week>=w-1&&m.week<=w,io=ora&&gio(m)&&!p.injured,g=io?+m.goals||0:0,a=io?+m.assists||0:0,O=m&&m.opponent||"",con=O?artClub1426(O,"contro"):"",vinta=ora&&!!m.won;
  const cal=(p.calendar||[]).filter(x=>x&&!x.type),arr=p.clubArrivo409,da=arr&&arr.s===s&&arr.id===cl.id?+arr.w||1:1,fatte=cal.filter(x=>x.played&&x.result&&x.week>=da).sort((x,y)=>x.week-y.week),coda=f=>{let n=0;for(let i=fatte.length-1;i>=0&&f(fatte[i].result);i--)n++;return n;},fresca=fatte.length&&fatte[fatte.length-1].week>=w-1;
  const vinte=fresca?coda(r=>r.won):0,imb=fresca?coda(r=>r.won||r.drew):0,prox=cal.find(x=>!x.played&&x.week===w),nome=cl.n||cl.name||"",tg=p.totalGoals||0,tm=p.totalMatches||0,T=ordinaClassifica259([...(p.standings||[])],(x,y)=>y.pts-x.pts)/* [bug 31/12] la classifica della funzione unica (classifica-259) */,primo=T.length>1&&T[0].id===cl.id&&T[0].pts>T[1].pts,scarto=primo?T[0].pts-T[1].pts:0;
  let serie=0;for(let i=H.length-1;i>=0;i--){if(!gio(H[i]))continue;if(!(H[i].goals>0))break;serie++;}
  const idO=O&&(CLUBS.find(c=>c.n===O)||{}).id,dv=vinta&&idO&&isDerby(cl.id,idO),dp=prox&&!p.injured&&!p.isSuspended&&isDerby(cl.id,prox.opponentId),R=[],di=(k,...v)=>R.push({k,v});
  const tr=[10,25,50,75,100,150,200,250,300,350,400,450,500].find(x=>g>0&&tg>=x&&tg-g<x),pr=[50,100,150,200,250,300,400,500].find(x=>io&&tm===x),gol=n=>n===1?"un gol":n+" gol";
  if(w>=38&&fatte.length>5&&!cal.some(x=>!x.played)&&!p.contractExpired){const G=p.goals||0,A=p.assists||0,q=gol(G)+(A?" e "+(A===1?"un assist":A+" assist"):"");
    if(primo)di("campioni","Campioni! Il titolo è vostro, e dentro ci sono anche i tuoi numeri: "+q+".","Primo posto e stagione da incorniciare. Ho raccontato ogni passo: che viaggio!");
    else if(G>=5)di("fine","Si chiude la stagione: "+q+". Io me la rivedrei tutta da capo.","Titoli di coda su una bella annata: "+q+". E la prossima promette bene.");}
  if(arr&&arr.s===s&&arr.id===cl.id&&tm>0&&w-da<=1&&w>=da&&!(m&&m.week>=da)){const gia=(p.history||[]).some(h=>h&&h.clubId===cl.id&&h.season<s);if(gia)di("ritorno","Di nuovo con la maglia "+artClub1426(nome,"di")+": certe storie meritano un altro capitolo.");else di("arrivo","Nuova maglia, nuova storia: "+nome+" ti aspetta. Non vedo l'ora di raccontarti qui.","Eccoti "+artClub1426(nome,"a")+"! Da oggi le tue giocate hanno colori nuovi. Ci divertiremo.");}
  if(io&&tg===g&&g>0)di("primo-gol","Il primo gol non si scorda mai, e io c'ero! Segnato "+con+": mettilo in cornice.");
  if(tr)di("traguardo","Gol numero "+tr+" in carriera! Lo hai segnato "+con+". Il prossimo traguardo lo stiamo già aspettando.",tr+" gol in carriera: numeri che cominciano a pesare. Io li ho contati tutti!");
  if(g>=3)di("tripletta",(g===3?"Tripletta ":g+" gol ")+con+"! Il pallone te lo porti a casa, vero?",(g===3?"Tre":g)+" gol in una partita sola. In cabina siamo saltati in piedi!","Che partita: "+g+" gol "+con+". La riguardo appena finisco di lavorare.");
  if(dv)di("derby-vinto",g>0?"Derby vinto, e c'è la tua firma! In città se ne parlerà per un pezzo.":"Derby vinto! Queste vittorie valgono doppio, chiedilo ai tifosi.",g>0?"Segnare nel derby e vincerlo: esiste un modo migliore di passare la settimana?":"Il derby è vostro. Stasera la città ha i vostri colori.");
  if(pr)di("presenze",pr+" partite in carriera. Le prime sembrano ieri, e guarda quanta strada!");
  if(serie>=3&&g>0)di("serie-gol","A segno da "+serie+" partite di fila: chi ti ferma più?",serie+" partite consecutive con gol. Io intanto scaldo la voce per la prossima!","Altro gol, e sono "+serie+" partite di fila. I difensori cominciano a studiarti.");
  if(dp)di("derby",(dp.name?dp.name+": ":"È la settimana del derby: ")+"queste sono le partite per cui faccio questo mestiere.","La prossima "+artClub1426(prox.opponentName,"contro")+" è il derby. Tu pensa al campo, alla voce ci penso io.");
  if(g===2)di("doppietta","Doppietta "+con+"! Il secondo me lo sono rivisto tre volte.","Due gol "+con+": quando sei così, il microfono si accende da solo.","Due gol in una partita. Ci stai prendendo gusto, eh?");
  if(g===1&&vinta&&m.homeScore!=null&&Math.abs(m.homeScore-m.awayScore)===1)di("decisivo","Vinta di misura "+con+", e il tuo gol ha pesato eccome.","Un solo gol di scarto "+con+", e uno porta il tuo nome. Così si decidono le partite!","Partita stretta, gol tuo, vittoria. Il finale che preferisco.");
  if(a>=2)di("assist",a+" assist "+con+": i compagni dovrebbero offrirti la cena.","Vedi passaggi che dalla cabina scopro solo al replay: "+a+" assist in una partita!");
  if([3,5,7,10,13,16,20,25].includes(vinte))di("vittorie",vinte+" vittorie di fila in campionato. Si respira un'aria bellissima!","Un'altra vittoria, e fanno "+vinte+" consecutive. Io non cambierei niente, nemmeno i calzini.","Vincere sta diventando un'abitudine: "+vinte+" di fila. Bella abitudine!");
  if(g===1)di("gol","A segno "+con+": bel modo di farsi ricordare.","Un altro gol da raccontare. Continua così e mi finisce la voce!","Gol "+con+"! L'ho chiamato un attimo prima che entrasse, giuro.","La palla in rete, il tuo nome al microfono: mi piace come suona.");
  if(primo&&fatte.length>=5&&w%5===0)di("primi",scarto===1?"Primi in classifica con un punto di vantaggio. Da lassù la vista è bella!":"Primi in classifica, a +"+scarto+" sulla seconda. Da lassù la vista è bella!","In testa al campionato: guardali tutti dall'alto, ma senza fermarti.");
  if(vinta&&a===1)di("un-assist","Assist e vittoria "+con+": il passaggio giusto vale quanto un gol.","Hai visto il compagno prima di tutti, me compresa. Bell'assist!");
  if([5,8,12,16,20,25,30].includes(imb))di("imbattuti","Non perdete da "+imb+" partite di campionato: questa squadra ha carattere.",imb+" partite senza sconfitte. Battervi sta diventando un mestiere difficile.");
  if(vinta&&io&&+m.rating>=7)di("bravo","Vittoria "+con+" e prestazione di sostanza: anche senza gol, ti sei visto.","Da "+String((+m.rating).toFixed(1)).replace(".",",")+" in pagella "+con+". Dalla cabina avrei dato qualcosina in più!","Partita piena, "+O+" battuto. Queste le noto, sai?");
  /* [Antonio 31/12 «il commento di Nadia e Corrado deve aggiornarsi di settimana in settimana: sono in pieno Europeo e parla ancora del campionato»] IL COMMENTO SEGUE LA SETTIMANA
     IN CORSO: torneo della Nazionale (qualificazioni, girone gara per gara, eliminazione diretta), coppe di club, infortunio, estate. Quando c'e' una di queste cose le frasi sullo stato del
     campionato (titolo, primo posto, serie di vittorie, imbattibilita', derby di lega) tacciono: restano solo i fatti personali. Rosso __CPM_NO_G3956T. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G3956T)){try{
    const E=p.euroMondiale&&p.euroMondiale.active&&!p.euroMondiale.done?p.euroMondiale:null,NQ=p.nationsCupQueue,tt=E&&E.type,nz=p.nation||"Italia",inf=!!(p.injured&&(p.injuryWeeks||0)>0),est=w>=40/* la settimana 39 chiude ancora la stagione («fine»/«campioni»), poi e' estate */,tutti=x=>!!x,
      pro=(p.calendar||[]).filter(x=>x&&!x.played&&x.week>=w).sort((x,y)=>x.week-y.week)[0],cp=pro&&pro.week<=w&&["cup","euro","euro_group"].includes(pro.type)?pro:null,
      LEGA=["campioni","fine","primi","vittorie","imbattuti","derby"],PERS=["primo-gol","traguardo","tripletta","arrivo","ritorno","doppietta","decisivo","assist","gol"];
    let T=null;
    if(inf){const n=p.injuryWeeks;T={k:"infortunio",v:["Stop forzato: ancora "+n+(n===1?" settimana":" settimane")+" ai box. Recupera bene, il campo ti aspetta.","Il fisico chiede una pausa: "+n+(n===1?" settimana":" settimane")+" e torni. Io intanto tengo caldo il microfono."],c:["Ancora "+n+(n===1?" settimana":" settimane")+" di stop. Dalla cabina si sente la mancanza: torna presto.","Infortunio in corso, "+n+(n===1?" settimana":" settimane")+" di recupero. Un campione si vede anche da come rientra."]};}
    else if(emGrande4140(tt)&&E.phase!=="done"){
      const al=tt==="Mondiale"?"al Mondiale":tt===SUD4140?"alla Coppa del Sudamerica":"all'Europeo",del=tt==="Mondiale"?"del Mondiale":tt===SUD4140?"della Coppa del Sudamerica":"dell'Europeo",G=(E.groupOpponents||[]).filter(Boolean),N=G.length||3,ix=E.groupMatchIdx|0,op=G[ix],oc=op?" "+artNaz1426(op,"contro"):"",oC=op?" "+artNaz1426(op,"con"):"";
      if(E.phase==="qualificazioni"){let q=null;try{q=qual1662(p,E);}catch(_e){}const tx=q&&q.g&&q.tot?" Gara "+q.g+" di "+q.tot+".":"";
        T={k:"torneo",v:["Qualificazioni "+del+" in corso: ogni punto avvicina la Nazionale al torneo."+tx,"Il campionato aspetta: questa settimana si lotta per un posto "+al+"."+tx],c:["Settimana di qualificazioni "+del+". Il torneo si costruisce adesso, punto dopo punto."+tx,"Maglia azzurra e posta in gioco alta: si decide chi va "+al+"."+tx]};}
      else if(E.phase==="group"||!E.phase){
        const prima=ix===0,ultima=ix>=N-1&&N>1;let st=0;/* 0 in gioco · 1 gia' qualificata · -1 gia' eliminata: la stessa classifica del girone, con la peggiore e la migliore ultima gara */
        if(ultima&&op&&typeof qualGirone1254==="function"){try{const gm=E.groupMatches||[],tag=(E.type||"Euro")+"|"+(E.season||p.season||1),P=(a,b)=>qualGirone1254(nz,G,[...gm,{opp:op,homeScore:a,awayScore:b,won:a>b,drew:a===b}],tag);const peg=P(0,3),mig=P(3,0);st=peg?1:!mig?-1:0;if(st===1){const I=(a,b)=>natGroupTable(nz,G,[...gm,{opp:op,homeScore:a,awayScore:b,won:a>b,drew:a===b}],tag).findIndex(r=>r&&r.isPlayer);st=I(0,3)===0?2:I(3,0)>0?3:1;}}catch(_e){}}
        T={k:"torneo",v:[prima?"Si parte! La Nazionale debutta "+al+oc+". Il campionato per ora lo lasciamo da parte.":ultima?(st===1?(tt===SUD4140?"Già ai quarti ":"Già agli ottavi ")+del+": l'ultima del girone"+oc+" vale il primo posto.":st===2?"Primo posto del girone già vostro: l'ultima"+oc+" serve a rifiatare e a non farsi male.":st===3?(tt===SUD4140?"Ai quarti ":"Agli ottavi ")+del+" da seconda: l'ultima del girone"+oc+" non cambia la posizione.":st===-1?(tt==="Mondiale"?"Il Mondiale":tt===SUD4140?"La Coppa del Sudamerica":"L'Europeo")+" per voi è "+(tt===SUD4140?"chiusa":"chiuso")+": l'ultima del girone"+oc+" è solo per l'onore.":"Ultima del girone "+del+oc+": dentro o fuori. Tutti con te!"):"Girone "+del+": "+ix+(ix===1?" gara":" gare")+" su "+N+(op?", adesso"+oc:"")+". Il campionato può aspettare.",
          prima?"Esordio "+al+(op?oC:"")+": emozione da prima volta, anche per me.":ultima?(st===1?"Qualificazione in tasca"+(op?": "+oc.trim()+" si gioca il primo posto":": ora il primo posto")+".":st===2?"Girone vinto in anticipo: nell'ultima"+oc+" si può far rifiatare qualcuno.":st===3?"Qualificazione in tasca, secondo posto sicuro: l'ultima"+oc+" è solo una rifinitura.":st===-1?"Girone andato: l'ultima"+oc+" vale l'orgoglio.":"Giornata decisiva "+al+(op?oC:"")+": si gioca tutto in novanta minuti."):"Settimana di Nazionale: "+ix+(ix===1?" partita giocata":" partite giocate")+" su "+N+(op?", ora"+oc:"")+"."],
          c:[prima?"Prima giornata "+del+(op?": la Nazionale"+oc:"")+". Il microfono è pronto, la voce un po' meno.":ultima?(st===1?"Qualificati: l'ultima del girone"+oc+" decide il primo posto.":st===2?"Primi del girone con una gara d'anticipo: l'ultima"+oc+" è solo da amministrare.":st===3?"Secondi nel girone, ormai certi: l'ultima"+oc+" non muove la classifica.":st===-1?"Torneo compromesso: l'ultima del girone"+oc+" è da giocare con dignità.":"Ultima giornata del girone "+del+oc+". Qui non c'è domani: si dice tutto stasera."):"Girone "+del+": "+ix+(ix===1?" gara disputata":" gare disputate")+" su "+N+(op?", poi"+oc:"")+". Si fa sul serio.",
          prima?"Il torneo comincia"+(op?oC:"")+": i taccuini sono aperti, le cartine pronte.":ultima?(st===1?"Ottavi in tasca: resta l'ultima"+oc+" per il primo posto.":st===2?"Girone già archiviato: resta l'ultima"+oc+", a primo posto già vostro.":st===3?"Ottavi assicurati, secondo posto fisso: resta l'ultima"+oc+".":st===-1?"Restano novanta minuti"+oc+": onore e basta.":"Resta una gara nel girone"+(op?","+oc:"")+". Il conto lo faremo al fischio finale."):"Siamo a "+ix+" su "+N+" nel girone"+(op?": avanti"+oC:"")+"."]};}
      else{const f={r16:"gli ottavi",quarti:"i quarti",sf:"la semifinale",final:"la finale"}[E.koPhase]||"l'eliminazione diretta",gf=E.koPhase==="final",op2=E.koOpponent,o2=op2?" "+artNaz1426(op2,"contro"):"",o2C=op2?" "+artNaz1426(op2,"con"):"";
        T={k:"torneo",v:[gf?"La finale "+del+o2+"! Ci siamo, goditela fino in fondo.":"Eliminazione diretta "+al+": ora si gioca "+f+o2+". Un errore e si torna a casa.",
          gf?"Finale"+o2C+": quelle che si raccontano per anni. Forza ragazzi!":"Siamo ai "+(E.koPhase==="sf"?"verdetti":"turni che contano")+": "+f+o2C+"."],
          c:[gf?"Finale "+del+": la Nazionale"+o2+". Una telecronaca così non si dimentica, comunque vada.":"Si gioca "+f+" "+del+o2+". Da qui in poi niente più appello.",
          gf?"La partita che ogni telecronista sogna di raccontare"+(op2?","+o2:"")+". Respiro, e via.":"Eliminazione diretta: "+f+o2+". Roba da cuore in gola."]};}}
    else if(NQ&&NQ.active&&!NQ.done){const O=(NQ.opponents||[]).map(o=>typeof o==="string"?o:(o&&(o.n||o.name))||"").filter(Boolean),N=O.length||3,ix=NQ.matchIdx|0,op=O[ix],oc=op?" "+artNaz1426(op,"contro"):"",ult=ix>=N-1&&N>1;
      T={k:"torneo",v:[ix===0?"Parte la Coppa delle Nazioni: la Nazionale esordisce"+oc+". Il campionato può aspettare.":ult?"Ultima gara della Coppa delle Nazioni"+oc+": si chiude il conto.":"Coppa delle Nazioni: "+ix+(ix===1?" gara":" gare")+" su "+N+(op?", adesso"+oc:"")+".",
        ix===0?"Settimana di Nazionale: comincia la Coppa delle Nazioni"+oc+".":ult?"Si chiude la Coppa delle Nazioni"+oc+": ultimo sforzo.":"In Nazionale per la Coppa delle Nazioni"+oc+": "+(N-ix)+(N-ix===1?" gara":" gare")+" alla fine."],
        c:[ix===0?"Si comincia: Coppa delle Nazioni, prima gara"+oc+". Il microfono è acceso.":ult?"Ultima giornata di Coppa delle Nazioni"+oc+". Poi tireremo le somme.":"Coppa delle Nazioni, "+ix+(ix===1?" gara disputata":" gare disputate")+" su "+N+(op?", poi"+oc:"")+".",
        ix===0?"Coppa delle Nazioni al via"+oc+": azzurri in campo, taccuino in mano.":ult?"Un'ultima gara"+oc+" e la Coppa delle Nazioni è conclusa.":"Siamo a "+ix+" su "+N+" in Coppa delle Nazioni."]};}
    else if(cp){const nE=cp.type==="cup"?"Coppa Nazionale":(EURO_NOME1665[(p.euro||{}).competition]||"Coppa europea"),tn=(cp.cupRoundName||KO_NOME659[cp.euroPhase]||(cp.type==="euro_group"?"girone":"turno")).toString().toLowerCase(),av=cp.opponentName||"",avc=av?" "+(CLUBS.some(x=>x.n===av)?artClub1426(av,"contro"):artNaz1426(av,"contro")):"";
      T={k:"coppa",v:[nE+", "+tn+avc+": questa settimana si pensa alla coppa.",nE+" in primo piano"+(av?": arriva "+av:"")+". Il campionato dopo."],c:[nE+", "+tn+avc+". Partita da dentro o fuori, o quasi.","Settimana di coppa"+(av?": "+av:"")+". Le coppe hanno un sapore tutto loro."]};}
    else if(est){T={k:"estate",v:["Campionato archiviato: ora ricarichi le energie. Il prossimo comincia presto!","Estate: riposo, qualche allenamento e testa alla nuova stagione."],c:["Pausa estiva: i taccuini si chiudono, i ricordi di questa stagione restano.","È estate: tempo di ripartire, e di preparare la prossima telecronaca."]};}
    const fuoriLega=!!(T&&T.k!=="infortunio")||est;
    if(T||est){let L=R.filter(x=>!(fuoriLega&&LEGA.includes(x.k))&&!(est&&["fine","campioni"].includes(x.k)));const pe=L.filter(x=>PERS.includes(x.k)&&x.k!=="gol"&&x.k!=="assist"),re=L.filter(x=>!pe.includes(x));R.length=0;R.push(...pe,...(T?[T]:[]),...re);}
  }catch(_e){}}
  if(!R.length)return null;const r=R[0];
  /* [seguito 3956, Antonio 30/12 «per parcondicio metti ogni tanto anche corrado»] circa un commento su quattro lo fa Corrado Bertelli, con parole sue: da telecronista, asciutto. Rosso __CPM_NO_G3956C */
  const chi=!(typeof window!=='undefined'&&window.__CPM_NO_G3956C)&&_g3781()&&hashStr((p.name||"")+"|"+s+"|"+w)%4===0?"c":"n";
  if(chi==="c"){const maiu=x=>x[0].toUpperCase()+x.slice(1),C={
    campioni:["Signore e signori, campioni! Una frase che un telecronista sogna di dire: grazie per avermela regalata."],
    fine:["Fischio finale sulla stagione: "+gol(p.goals||0)+" a referto. Una pagina da conservare."],
    arrivo:["Cambio di maglia: da oggi si gioca "+artClub1426(nome,"con")+". Ho già imparato a dirlo bene al microfono."],
    ritorno:["Rieccoti "+artClub1426(nome,"a")+". Il pubblico, i volti amici non li dimentica."],
    "primo-gol":["Minuto, porta, nome: ho annotato tutto. Il primo gol in carriera va scritto a penna."],
    traguardo:["Aggiorno il taccuino: "+tr+" gol in carriera. Mi servirà un taccuino più grande."],
    tripletta:[maiu(g===3?"tre":g+"")+" volte il tuo nome in una sola telecronaca. In tanti anni non capita spesso!"],
    "derby-vinto":["Il derby è vostro. Di partite ne ho raccontate tante, ma queste hanno un altro suono."],
    presenze:[pr+" partite in carriera: la costanza è una dote, e i numeri la raccontano bene."],
    "serie-gol":["Taccuino alla mano: "+serie+" partite di fila a segno. E la penna è ancora carica.","Gol, e siamo a "+serie+" partite consecutive. A questo punto il tuo nome lo dico a memoria."],
    derby:["Settimana di derby. Ho già preparato la voce e l'acqua: ci sarà da raccontare."],
    doppietta:["Due volte in gol "+con+". Alla seconda mi sono alzato in piedi anch'io, e io non mi alzo mai."],
    decisivo:["Partita sul filo "+con+": un gol di scarto, e tu nel tabellino. Roba da finale di telecronaca."],
    assist:[a+" assist "+con+". I gol fanno rumore, i passaggi così fanno le squadre."],
    vittorie:[vinte+" vittorie consecutive. Lo dico piano per scaramanzia, ma lo dico."],
    gol:["Un gol "+con+" da rivedere con calma, magari due volte.","Rete tua "+con+". Sul mio taccuino c'è una stellina accanto al nome."],
    primi:["Classifica alla mano: davanti a tutti ci siete voi. Bel panorama."],
    "un-assist":["Passaggio, gol, vittoria "+con+". Le cose semplici sono le più belle da raccontare."],
    imbattuti:["Il registro dice "+imb+" partite di campionato senza sconfitte. E il registro non mente."],
    bravo:["Vittoria "+con+" e una prova ordinata, da rivedere. Le partite buone si riconoscono anche senza gol."]}[r.k]||r.c;if(C)r.v=C;}
  return {k:r.k,chi,t:r.v[(hashStr((p.name||"")+r.k)%97+s+(r.v.length<3?w>>1:w))%r.v.length]};
}catch(_e){return null;}}
/* mai due settimane di fila per le cose piccole: se ha parlato la settimana scorsa tace. I momenti grandi li dice sempre. La settimana scorsa si rilegge dal salvataggio, senza campi nuovi */
const GRANDI3956=["campioni","fine","arrivo","ritorno","primo-gol","traguardo","tripletta","derby-vinto","presenze","torneo","coppa","infortunio","estate"];/* [31/12] le frasi della settimana in corso si aggiornano ogni settimana e non tacciono mai */
function nadia3956(p){const r=fatto3956(p);if(!r||GRANDI3956.includes(r.k)||(p.week||1)<=2)return r;try{const w=p.week-1,via=(p.matchHistory||[]).filter(m=>m&&m.week>=w&&(m.season==null||m.season===(p.season||1))),som=k=>via.reduce((n,m)=>n+(+m[k]||0),0);
  return nadia3956({...p,week:w,injured:false,isSuspended:false,matchHistory:(p.matchHistory||[]).filter(m=>via.indexOf(m)<0),totalGoals:(p.totalGoals||0)-som("goals"),goals:(p.goals||0)-som("goals"),totalMatches:(p.totalMatches||0)-via.filter(m=>+m.rating>0).length,calendar:(p.calendar||[]).map(m=>m&&m.week>=w&&m.played?{...m,played:false,result:null}:m)})?null:r;}catch(_e){return r;}}
const _g3956=()=>_g3759()&&!(typeof window!=='undefined'&&window.__CPM_NO_G3956);
function Nadia3956({player}){const r=React.useMemo(()=>_g3956()?nadia3956(vela4026(player)):null,[player]);if(!r)return null;const cor=r.chi==="c",nome=cor?"Corrado Bertelli":"Nadia Fracassi";
  return(<section data-cpm="nadia3956" data-fatto={r.k} data-chi={r.chi} aria-label={"Il commento di "+nome} style={{display:"flex",alignItems:"flex-end",gap:12,marginBottom:_sb(SP.md),padding:"0 14px 0 10px",minHeight:72,borderRadius:RAD.lg,border:"1px solid "+TINTE.bordo,background:TINTE.sup,overflow:"hidden"}}>
    <span style={{flexShrink:0,width:68,height:68,display:"block"}}><Volto2797 tipo={cor?"giornalista":"giornalista_f"} chiave={nome} h={cor?84:68}/* il suo ritratto ha piu' aria sopra la testa */ style={cor?{margin:"-16px 0 0 -8px"}:undefined}/></span>
    <span style={{flex:"1 1 0",minWidth:0,alignSelf:"center",padding:"9px 0"}}><span style={{display:"block",fontSize:FS.small,color:TINTE.sec,lineHeight:1.3}}>{nome}</span><span data-cpm="nadia3956-testo" style={{display:"block",fontSize:FS.body,lineHeight:1.35,color:TINTE.testo}}>{r.t}</span></span></section>);}
/* [giro 4060 · PO-4287] IL TUO ANNO IN LEGA B: i cinque traguardi (src/03, anno4059) in «Tu», e una riga sola in Adesso. Rosso __CPM_NO_G4059 */
function Tacche4059({n,d=10}){return <span role="img" aria-label={n+" traguardi su 5"} style={{display:"inline-flex",gap:4,flexShrink:0}}>{[0,1,2,3,4].map(i=><i key={i} style={{width:d,height:d,borderRadius:"50%",boxSizing:"border-box",border:"1.5px solid "+(i<n?TINTE.oro:TINTE.sec),background:i<n?TINTE.oro:"transparent"}}/>)}</span>;}
function Traguardo4059({t,mia,prima}){return(<div data-cpm="tr4059" data-k={t.k} data-fatto={t.fatto?1:0} style={{display:"flex",gap:12,alignItems:"flex-start",padding:"9px 0",borderTop:prima?0:"1px solid "+TINTE.bordo}}>
  <span aria-hidden="true" style={{flexShrink:0,width:22,height:22,marginTop:1,borderRadius:"50%",boxSizing:"border-box",border:"1.5px solid "+(t.fatto?TINTE.oro:TINTE.sec),background:t.fatto?TINTE.oro:"transparent",display:"flex",alignItems:"center",justifyContent:"center"}}>{t.fatto&&<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={TINTE.bg} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>}</span>
  <span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"flex",gap:10,justifyContent:"space-between"}}><b style={{fontSize:FS.body,fontWeight:FW.semibold,lineHeight:1.3,color:t.fatto?TINTE.oro:TINTE.testo}}>{t.l}</b>{t.su&&<span className="cpm-num" style={{flexShrink:0,...fsTV(FS.body,FW.bold),color:t.fatto?TINTE.oro:TINTE.testo}}>{t.n+" / "+t.su}</span>}</span>
    {t.ora&&<span style={{display:"block",fontSize:FS.small,lineHeight:1.35,color:TINTE.sec}}>{t.ora}</span>}{mia&&<span data-cpm="mia4059" style={{display:"block",fontSize:FS.small,lineHeight:1.35,color:TINTE.oro}}>La tua promessa</span>}</span></div>);}
const _mia4059=["promo","occhi","gol"];
function Anno4059({player}){const d=React.useMemo(()=>anno4059(player),[player]);if(!d)return null;const pr=d.sc("quaderno");
  return(<section data-cpm="anno4059" data-n={d.fatti} style={{..._carta2795,marginBottom:_sb(SP.md)}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,marginBottom:4}}><h3 style={{margin:0,...fsTV(FS.subhead,FW.bold),lineHeight:1.15,color:TINTE.testo}}>{"Il tuo anno in "+d.lg}</h3><Tacche4059 n={d.fatti}/></div>
    {pr>=0&&<p data-cpm="promessa4059" style={{margin:"0 0 4px",fontSize:FS.body,lineHeight:1.4,color:TINTE.sec}}>{"Sul quaderno hai scritto: «"+PROMESSE_4059[pr]+"»."}</p>}
    {d.traguardi.map((t,i)=><Traguardo4059 key={t.k} t={t} prima={!i} mia={pr>=0&&_mia4059[pr]===t.k}/>)}</section>);}
/* in Adesso: il traguardo piu' vicino fra quelli che mancano */
function Riga4059({player,onApri}){const d=React.useMemo(()=>anno4059(player),[player]);if(!d||d.W>38)return null;const q=t=>t.su?t.n/t.su:t.q||0,t=d.traguardi.filter(x=>!x.fatto).sort((a,b)=>q(b)-q(a))[0];
  return(<button type="button" data-cpm="riga4059" onClick={onApri} className="cpm-press cpm-focus" style={{..._tess2794,flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:SP.sm,width:"100%",minHeight:56,padding:"8px 14px",marginBottom:_sb(SP.sm)}}><span style={{flex:"1 1 0",minWidth:0}}><b style={{display:"block",fontSize:FS.body,fontWeight:FW.semibold,lineHeight:1.25}}>{"Il tuo anno in "+d.lg}</b>
    {t&&<span style={{display:"block",fontSize:FS.small,lineHeight:1.35,color:TINTE.sec}}>{t.l+(t.su&&t.n?" ("+t.n+" su "+t.su+")":"")}</span>}</span><Tacche4059 n={d.fatti} d={9}/><span aria-hidden="true" style={{color:TINTE.sec}}>›</span></button>);}
/* [giro 2797 · dopo la sesta prova al buio: «quasi solo rettangoli grigi, poche immagini»] CHI TI PARLA SI VEDE. Il ritratto della figurina, scontornato
   una volta sola (il fondo bianco se ne va partendo dai bordi) e con la maglia nel colore giusto: niente file nuovi. Se la foto non c'e' o non si puo'
   leggere non resta un buco: si torna all'icona. */
const _RIT2797=new Map();
/* [giro 2990] la maglia col disegno vero del club: strisce, fasce, meta', banda, maniche. `motivo` = "disegno|#secondocolore" */
function _secondo2990(pat,x,y){return pat==="stripes"||pat==="stripesw"?Math.floor(x*(pat==="stripes"?13:8)+0.5)%2===1:pat==="hoops"?Math.floor((y-0.7)*20)%2===1:pat==="halves"||pat==="half"?x>0.5:pat==="vband"?Math.abs(x-0.5)<0.11:pat==="band"?y>0.86&&y<0.94:pat==="sash"?Math.abs((x-0.18)*0.42-(y-0.72))<0.05:pat==="sleeves"?x<0.17||x>0.83:false;}
/* [giro 3455 · PO-3682] IL RITRATTO SI SCONTORNA A TRATTI. Misurato (sito costruito, CPU x4): poco dopo l'apertura della Home lo scontorno fermava lo schermo 256-304 ms in un colpo solo, a ogni
   ritratto nuovo. Ora le stesse operazioni cedono il passo fra una e l'altra (_aTratti3455: un tratto si chiude dopo ~8 ms) e la sfocatura somma negli stessi ordini senza controlli punto per punto:
   immagine identica al pixel. Testimone __CPM_W3455 [tratti, ms del piu' lungo]. Rosso __CPM_NO_G3455 = un colpo solo con la sfocatura di prima. */
function _g3455(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G3455);}catch(_e){return true;}}
function _aTratti3455(g,ok){let n=0,mx=0;const giro=()=>{const t0=performance.now();let r;try{do{r=g.next();}while(!r.done&&(!_g3455()||performance.now()-t0<8));}catch(_e){ok(null);return;}n++;mx=Math.max(mx,performance.now()-t0);
  if(!r.done){setTimeout(giro,0);return;}try{(window.__CPM_W3455=window.__CPM_W3455||[]).push([n,Math.round(mx)]);if(window.__CPM_W3455.length>40)window.__CPM_W3455.shift();}catch(_e){}ok(r.value);};giro();}
function _sfoca3455(A,r,N){const C=new Float32Array(N*N),D=new Float32Array(N*N),R=new Float64Array(N);
  for(let y=0,o=0;y<N;y++,o+=N)for(let x=0;x<N;x++){const a=x<r?0:x-r,b=x+r>=N?N-1:x+r;let q=0;for(let u=a;u<=b;u++)q+=A[o+u];C[o+x]=q/(b-a+1);}
  for(let y=0;y<N;y++){R.fill(0);let n=0;for(let u=-r;u<=r;u++){const Y=y+u;if(Y<0)continue;const o=(Y<N?Y:N-1)*N;for(let x=0;x<N;x++)R[x]+=C[o+x];n++;}for(let x=0,o=y*N;x<N;x++)D[o+x]=R[x]/n;}return D;}
function ritaglia2797(url,tinta,motivo,morbido=1){if(url&&(url.endsWith(VOCE3759.f)||url.endsWith(VOCE3781.f)))return Promise.resolve(url.replace(/\.webp$/,"-ritaglio.webp"));/* [giro 3759] i ricci di Nadia sono gia' scontornati nel file: qui restava un alone chiaro */const k=url+"|"+tinta+"|"+morbido+(motivo?"|"+motivo:"");if(_RIT2797.has(k))return _RIT2797.get(k);
  const P=new Promise((ok)=>{const im=new Image();im.onerror=()=>ok(null);im.onload=()=>_aTratti3455((function*(){const N=300,cv=document.createElement("canvas");cv.width=cv.height=N;const g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,N,N);const D=g.getImageData(0,0,N,N),d=D.data,V=new Uint8Array(N*N),Q=[];yield;
      const mi=i=>Math.min(d[i*4],d[i*4+1],d[i*4+2]),ma=i=>Math.max(d[i*4],d[i*4+1],d[i*4+2]),metti=(i,da)=>{if(!V[i]&&(mi(i)>222||(da!=null&&mi(i)>165&&ma(i)-mi(i)<16&&Math.abs(mi(i)-mi(da))<=3))/* l'ombra grigia del fondo sfuma piano: si toglie anche lei */){V[i]=1;Q.push(i);}};for(let x=0;x<N;x++){metti(x);metti(x*N);metti(x*N+N-1);}
      {let z=0;while(Q.length){if(++z%4096===0)yield;const i=Q.pop(),x=i%N,y=(i/N)|0;if(x>0)metti(i-1,i);if(x<N-1)metti(i+1,i);if(y>0)metti(i-N,i);if(y<N-1)metti(i+N,i);}}
      if(Q.length===0&&V.reduce((a,b)=>a+b,0)<N*N*0.12)return null;/* una foto col suo fondo non si scontorna */
      /* le spalle verso il basso si allargano e basta: una maglia chiara sul fondo bianco veniva mangiata a morsi */
      {let sx=N,dx=-1;for(let y=Math.round(N*0.7);y<N;y++){for(let x=0;x<N;x++)if(!V[y*N+x]){if(x<sx)sx=x;break;}for(let x=N-1;x>=0;x--)if(!V[y*N+x]){if(x>dx)dx=x;break;}for(let x=sx;x<=dx;x++)V[y*N+x]=0;}}
      const h=String(tinta||"#374151").replace("#",""),T0=[0,2,4].map(i=>parseInt(h.substr(i,2),16)||0),mo=motivo?String(motivo).split("|"):null,T2=mo?[1,3,5].map(i=>parseInt(String(mo[1]||"").substr(i,2),16)||0):T0;
      /* [giro 2991] LA MAGLIA E LE SPALLE SENZA SCALINI: la maglia e' una maschera sfumata (non un si'/no per pixel), si allarga ai pezzetti chiari del
         colletto rimasti fuori, e il bordo delle spalle e' lisciato. Prima il contorno copiava a morsi il fondo bianco della foto. */
      yield;const liscia=_g3455()?(A,r)=>_sfoca3455(A,r,N):(A,r)=>{let B=A;for(let v=0;v<2;v++){const C=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let q=0,n=0;for(let u=-r;u<=r;u++){const X=v?x:x+u,Y=v?y+u:y;if(X<0||X>=N||Y<0)continue;q+=B[Math.min(N-1,Y)*N+X];n++;}C[y*N+x]=q/n;}B=C;}return B;};
      const S=new Float32Array(N*N),F=[],lu=i=>Math.max(d[i*4],d[i*4+1],d[i*4+2]),sa=i=>{const m=lu(i);return m?(m-mi(i))/m:0;};
      for(let y=0;y<N;y++){if(y%32===31)yield;for(let x=0;x<N;x++){const i=y*N+x;if(V[i])continue;const mx=lu(i),sc=sa(i);if((y>N*0.72&&mx>95&&sc<0.13)||(y>N*0.6&&mx>140&&sc<0.07)){S[i]=1;F.push(i);}}}
      for(let g=0;g<5&&F.length;g++){const L=F.splice(0);for(const i of L){const x=i%N,y=(i/N)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||X>=N||Y<N*0.62||Y>=N)continue;const k=Y*N+X;if(!S[k]&&!V[k]&&lu(k)>95&&sa(k)<0.21){S[k]=1;F.push(k);}}}}
      yield;const K=new Float32Array(N*N);for(let i=0;i<N*N;i++)K[i]=V[i]?0:1;
      let Kv=liscia(K,1);yield;Kv=liscia(Kv,1);yield;let Ks=liscia(K,4);yield;Ks=liscia(Ks,4);yield;const gr=(v,a,b)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u);};
      for(let i=0;i<N*N;i++)if(V[i]&&((i/N)|0)>N*0.7&&Ks[i]>0.3)S[i]=1;/* fuori dal bordo c'e' il bianco della foto: li' e' maglia */
      yield;const W=liscia(S,1);yield;
      for(let y=0;y<N;y++){if(y%16===15)yield;for(let x=0;x<N;x++){const i=y*N+x,j=i*4,sp=gr(y/N,0.7,0.76),mx=lu(i),m0=mi(i),w=gr(W[i],0.12,0.62);
        if(w>0){const l=V[i]?0.95:Math.min(1.18,Math.pow(Math.max(mx,sp*w*120)/202,2.4)),T=mo&&_secondo2990(mo[0],x/N,y/N)?T2:T0;for(let c=0;c<3;c++)d[j+c]=Math.min(255,d[j+c]*(1-w)+T[c]*l*w);}
        const testa=V[i]?0:gr(Kv[i],0.58,0.99)*(Kv[i]<0.985?1-Math.max(0,Math.min(1,(m0-105)/80)):1),spalle=gr(Ks[i],0.42,0.68);d[j+3]=Math.round(255*(testa*(1-sp)+spalle*sp));}}
      for(let m=1;m<morbido;m++){yield;const A=new Uint8Array(N*N);for(let i=0;i<N*N;i++)A[i]=d[i*4+3];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;if(!A[i])continue;let q=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++)q+=A[i+v*N+u];d[i*4+3]=Math.min(A[i],q/9);}}/* [giro 3000] grande a tutto schermo: contorno ancora piu' morbido */
      yield;g.putImageData(D,0,0);yield;return cv.toDataURL("image/png");})(),ok);im.src=url;});
  _RIT2797.set(k,P);if(_RIT2797.size>24)_RIT2797.delete(_RIT2797.keys().next().value);return P;}
/* [giro 3003] finche' il volto non arriva si vede una sagoma, mai un riquadro vuoto */
const Sagoma3003=({h})=><svg data-cpm="sagoma3003" aria-hidden="true" width={h} height={h} viewBox="0 0 100 100" style={{display:"block",flexShrink:0,opacity:.34,animation:"cpmSag3003 1.6s ease-in-out infinite alternate"}}><style>{"@keyframes cpmSag3003{from{opacity:.2}to{opacity:.38}}@media (prefers-reduced-motion:reduce){[data-cpm=sagoma3003]{animation:none!important}}"}</style><path fill={TINTE.testo} d="M50 14c-12 0-20 9-20 22 0 14 8 27 20 27s20-13 20-27c0-13-8-22-20-22zM40 62v7c-14 4-30 8-34 31h88c-4-23-20-27-34-31v-7c-6 5-14 5-20 0z"/></svg>;
function Volto2797({tipo,chiave,tinta,motivo,h=96,ripiego=null,style,voltoId=null,sagoma=false}){sagoma=sagoma&&_g3000(3003);const pronta=React.useRef(null);const[u,setU]=useState(null),[,rif]=useState(0);
  useEffect(()=>{if(VOLTI23.idx)return;const f=()=>rif(x=>x+1);VOLTI23.ascolta.add(f);_caricaVolti23();return()=>{VOLTI23.ascolta.delete(f);};},[]);
  const url=chiave?voltoUrl(tipo,chiave,voltoId):null;useEffect(()=>{let vivo=true;setU(null);if(url&&sagoma)prendiVolto3003(url);if(url)ritaglia2797(url,tinta,motivo,h>200?4:1/* [giro 3000] grande a tutto schermo: contorno piu' morbido */).then(x=>{if(vivo){pronta.current=x||null;setU(x||false);}});return()=>{vivo=false;};},[url,tinta,motivo]);
  if(sagoma&&!u&&(u===null||!url)){if(!pronta.current)return <Sagoma3003 h={h}/>;/* si cambia volto: resta quello di prima, velato, finche' il nuovo non c'e' */return <img data-cpm="volto2797" data-ok={0} alt="" aria-hidden="true" src={pronta.current} width={h} height={h} style={{display:"block",width:h,height:h,flexShrink:0,opacity:.45,transition:"opacity .25s",...style}}/>;}
  if(!url||u===false)return ripiego;return <img data-cpm="volto2797" data-ok={u?1:0} data-foto={url} alt="" aria-hidden="true" src={u||undefined} width={h} height={h} style={{display:"block",width:h,height:h,flexShrink:0,opacity:u?1:0,transition:"opacity .25s",filter:"drop-shadow(0 4px 10px rgba(0,0,0,.45))",...style}}/>;}
/* [giro 3457 · PO-3684] IL PUBBLICO DISEGNATO PESA MENO. La tribuna e lo stadio di sera erano 648 e 756 cerchi: ogni disegno e' un documento
   a parte e il browser ne calcolava lo stile un cerchio per volta, dentro il tocco che apre la schermata. Le teste non si toccano mai fra
   loro, quindi quelle con lo stesso colore e la stessa trasparenza stanno in una forma sola: stesso disegno. `L` = [x, y, raggio, colore,
   trasparenza] coi numeri gia' scritti come testo. Guardiano pubblico-3457, rosso __CPM_NO_G3457. */
function teste3457(L){if(typeof window!=="undefined"&&window.__CPM_NO_G3457)return L.map(q=>'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+q[2]+'" fill="'+q[3]+'" opacity="'+q[4]+'"/>').join("");
  const M=new Map();for(const q of L){const k=q[3]+"|"+q[4],R=+q[2];let v=M.get(k);if(!v)M.set(k,v=[q[3],q[4],""]);v[2]+="M"+(q[0]-R).toFixed(1)+" "+q[1]+"a"+R+" "+R+" 0 1 0 "+2*R+" 0a"+R+" "+R+" 0 1 0-"+2*R+" 0";}
  return[...M.values()].map(v=>'<path fill="'+v[0]+'" opacity="'+v[1]+'" d="'+v[2]+'"/>').join("");}
/* la tribuna di sera nei colori del club: sta dietro alle testate e ai momenti */
const _TRIB2797={};
function tribuna2797(c){const a=(c&&c.c)||"#8e1f33",b=(c&&c.c2)||"#f4f1ea",k=a+b;if(_TRIB2797[k])return _TRIB2797[k];let s="";const F=[],tin=[a,a,b,"#f4f1ea",a,"#e8b44a"];
  for(let r=0;r<9;r++)for(let i=0;i<72;i++){const h=((i+1)*2654435761+(r+3)*40503*97)>>>0;F.push([(i*5.200+(r%2)*2.600).toFixed(1),(30+r*7+((h>>3)%3)*0.7).toFixed(1),"2.200",tin[(h>>5)%6],(0.14+r*0.02+((h>>9)%5)*0.07).toFixed(2)]);}
  s=teste3457(F);
  const faro=x=>'<circle cx="'+x+'" cy="10" r="34" fill="url(#f)"/><g fill="#fffbe8"><rect x="'+(x-11)+'" y="6" width="6" height="4"/><rect x="'+(x-3)+'" y="6" width="6" height="4"/><rect x="'+(x+5)+'" y="6" width="6" height="4"/></g><path d="M'+(x-3)+' 12L'+(x-120)+' 100H'+(x-20)+'z" fill="#fff4d0" opacity=".09"/>';
  return _TRIB2797[k]="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 366 90" preserveAspectRatio="xMaxYMax slice"><defs><radialGradient id="f"><stop offset="0" stop-color="#fffbe8" stop-opacity=".75"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient></defs>'+s+faro(210)+faro(330)+'</svg>')+"\")";}
const scena2797=(c)=>"linear-gradient(90deg,"+tinta2797(c&&c.c)+" 0%,"+tinta2797(c&&c.c)+"f0 38%,"+tinta2797(c&&c.c)+"59 100%),"+tribuna2797(c)+" right bottom/cover no-repeat,"+TINTE.inc;
/* [giro 2797 · Antonio 26/12 «Impulsi senza grafica»] IL QUADRO SOPRA IL FOGLIO. Il velo delle finestre nel filo e' pieno: sopra un foglio corto restava mezza
   schermata vuota. Ora li' c'e' sempre un luogo disegnato nei colori del club (spogliatoio, stadio, campo d'allenamento, citta', ufficio) e chi ti parla, grande.
   Il luogo e' un disegno dentro il codice: c'e' dal primo fotogramma, senza file da caricare. Guardiano quadro-2797, rosso __CPM_NO_G2797Q. */
const _LUOGO2797={};
function luogo2797(che,c){const k=che+((c&&c.c)||"")+((c&&c.c2)||"");if(_LUOGO2797[k])return _LUOGO2797[k];
  const a=(c&&c.c)||"#8e1f33",b=(c&&c.c2)||"#f4f1ea",t=tinta2797(a);let s="",d="";const R=(x,y,w,h,f,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(o||"")+'/>',P=(q,f,o)=>'<path d="'+q+'" fill="'+f+'"'+(o||"")+'/>',caso=(i,j)=>(((i+1)*2654435761+(j+3)*40503*97)>>>0);
  const G=(id,...st)=>{d+='<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1">'+st.map(q=>'<stop offset="'+q[0]+'" stop-color="'+q[1]+'"'+(q[2]!=null?' stop-opacity="'+q[2]+'"':"")+'/>').join("")+'</linearGradient>';};
  d+='<radialGradient id="l"><stop offset="0" stop-color="#fff4d0" stop-opacity=".85"/><stop offset=".25" stop-color="#fff0c0" stop-opacity=".3"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>';
  const luce=(x,y,r,o)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#l)" opacity="'+(o||1)+'"/>';
  if(che==="spogliatoio"){G("w",[0,"#10141c"],[.35,"#1d2430"],[1,"#2a3240"]);G("f",[0,"#3a4353"],[1,"#171c26"]);G("n",[0,t],[1,"#141924"]);
    s=R(0,0,400,520,"url(#w)")+R(0,0,400,58,"#0c1017");for(let i=0;i<3;i++)s+=R(38+i*124,58,76,5,"#fff4d8")+luce(76+i*124,62,120,.55);
    for(let i=0;i<4;i++){const x=6+i*98;s+=R(x,128,94,266,"#0f141c")+R(x+4,132,86,262,"url(#n)")+R(x+4,160,86,5,"#39424f")+R(x+4,132,86,28,"#151b26");
      s+=P("M"+(x+47)+" 172v9","none",' stroke="#aab3c0" stroke-width="2"')+P("M"+(x+30)+" 184l-19 14 8 20 9-5v52h38v-52l9 5 8-20-19-14q-17 9-34 0z",i%2?b:a,' stroke="#0007"')+P("M"+(x+33)+" 185q14 8 28 0",'none',' stroke="'+(i%2?a:b)+'" stroke-width="4"')+'<text x="'+(x+47)+'" y="244" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="27" fill="'+(i%2?a:b)+'">'+[7,10,4,9][i]+'</text>'+P("M"+(x+30)+" 292h34l5 40h-19l-3-22-3 22h-19z",i%2?"#e8e4da":b,' opacity=".85"')+R(x+16,140,30,14,i%2?"#d6d2c6":t)+R(x+52,146,24,8,"#8a93a1");}
    s+=R(0,394,400,20,"#8a5a34")+R(0,394,400,4,"#b67c4a")+R(0,414,400,30,"#0c1016")+R(0,444,400,76,"url(#f)");for(let i=0;i<4;i++)s+=R(30+i*108,414,8,38,"#4a525f");
    for(let i=0;i<4;i++)s+=P("M"+(26+i*98)+" 392c0-12 10-10 14-5l16 3c5 1 5 2 5 2z",i%2?"#f4f1ea":"#e8b44a")+P("M"+(50+i*98)+" 452c0-12 10-10 14-5l16 3c5 1 5 2 5 2z","#c9ced6",' opacity=".7"');}
  else if(che==="campo"){G("w",[0,"#152238"],[.45,"#5a4257"],[.72,"#d98b5a"],[1,"#f0bb78"]);G("p",[0,"#3d7a3e"],[1,"#173d22"]);
    s='<rect width="400" height="350" fill="url(#w)"/>'+luce(300,300,150,.8);for(let i=0;i<22;i++){const h=caso(i,2);s+='<ellipse cx="'+(i*19)+'" cy="'+(338-(h%14))+'" rx="'+(14+h%9)+'" ry="'+(18+(h>>4)%16)+'" fill="#1b2a26"/>';}
    s+=R(0,334,400,186,"url(#p)");for(let i=0;i<5;i++)s+=P("M"+(200+(i*2-5)*46)+" 334h46L"+(200+(i*2-3)*170-30)+" 520H"+(200+(i*2-5)*170)+"z","#fff",' opacity=".05"');
    s+=P("M96 380v-86h208v86","none",' stroke="#f4f4f0" stroke-width="6"');for(let i=1;i<16;i++)s+=P("M"+(96+i*13)+" 296v80","none",' stroke="#fff" stroke-opacity=".28"');for(let i=1;i<6;i++)s+=P("M98 "+(296+i*14)+"h204","none",' stroke="#fff" stroke-opacity=".28"');
    s+=P("M0 380h400M20 420h360","none",' stroke="#fff" stroke-opacity=".55" stroke-width="3"');for(let i=0;i<6;i++)s+=P("M"+(18+i*70)+" 470l9-26 9 26z","#ef7d2f")+R(13+i*70,469,28,5,"#c75c17");
    for(const x of [62,96,330])s+='<circle cx="'+x+'" cy="432" r="10" fill="#f6f6f2"/><path d="M'+(x-4)+' 429l4-3 4 3-1.500 5h-5z" fill="#222"/>';for(const x of [28,372])s+=R(x-2,120,5,216,"#26303c")+R(x-17,108,34,16,"#fff4d8")+luce(x,116,110,.8);}
  else if(che==="citta"){G("w",[0,"#0a1020"],[.6,"#25224a"],[1,"#8a4a5c"]);s='<rect width="400" height="520" fill="url(#w)"/><circle cx="318" cy="96" r="24" fill="#f6ecd0"/>'+luce(318,96,90,.6);for(let i=0;i<34;i++){const h=caso(i,5);s+='<circle cx="'+(h%400)+'" cy="'+((h>>9)%210)+'" r="1.200" fill="#fff" opacity=".6"/>';}
    for(let q=0;q<2;q++)for(let i=0;i<(q?8:11);i++){const h=caso(i,q+7),w=q?54:40,x=i*(q?52:38)-8,y=(q?262:190)+h%90;s+=R(x,y,w-4,420-y,q?"#121828":"#1d2140");for(let u=x+6;u<x+w-12;u+=10)for(let v=y+10;v<404;v+=14){const z=caso(u,v)%10;if(z<4)s+=R(u,v,5,7,z<3?"#ffce80":t,' opacity=".85"');}}
    s+=R(0,404,400,116,"#0d121d")+R(0,404,400,7,"#525c6b");for(let i=0;i<20;i++)s+=R(4+i*21,411,4,64,"#3a4350");s+=R(0,475,400,6,"#525c6b");}
  else if(che==="ufficio"){G("w",[0,"#221a18"],[1,"#3a2a22"]);G("v",[0,"#101a33"],[1,"#a0566a"]);s=R(0,0,400,520,"url(#w)");for(let i=0;i<10;i++)s+=R(i*42,0,2,400,"#0003");
    s+=R(92,96,216,190,"#120e0c")+R(100,104,200,174,"url(#v)")+P("M100 278v-46q100-46 200 0v46z","#161b2c");for(let i=0;i<60;i++){const h=caso(i,4);s+='<circle cx="'+(106+h%188)+'" cy="'+(238+(h>>8)%34)+'" r="1.700" fill="'+[a,b,"#ffce80"][i%3]+'"/>';}s+=luce(128,210,60)+luce(272,210,60)+R(197,104,6,174,"#120e0c");
    for(const x of [8,322]){s+=R(x,120,70,170,"#1a1310");for(let r=0;r<3;r++){s+=R(x,170+r*52,70,5,"#7a4e30");for(let i=0;i<2;i++){const g=x+20+i*32,y=170+r*52;s+=(r+i)%2?R(g-8,y-28,16,28,i?a:t)+R(g-8,y-22,16,3,"#e8b44a"):P("M"+(g-9)+" "+(y-32)+"h18q0 15-7 18v6h5v8h-14v-8h5v-6q-7-3-7-18z","#e8b44a");}}}
    s+=luce(200,20,190,.7)+R(0,400,400,16,"#8a5a34")+R(0,416,400,104,"#4a2f20")+R(150,436,100,3,"#e8b44a",' opacity=".6"')+R(40,380,64,20,"#efe9dc")+R(46,374,60,6,t)+P("M330 400v-34l-16-20h40l-16 20v34z","#2d6a4a")+luce(334,352,60,.8);}
  /* [giro 3088 · PO-3315] mare, monti, sala stampa e palco dei sorteggi: i posti dell'apertura di stagione. L'orizzonte sta fra 300 e 340: sopra un foglio alto si vede solo il fondo */
  else if(che==="mare"){G("w",[0,"#2f7fc4"],[.42,"#8fcdeb"],[.6,"#fbe3b4"]);G("m",[0,"#1f7fa8"],[1,"#58c3cf"]);G("p",[0,"#f3dba4"],[1,"#d9b271"]);
    s='<rect width="400" height="340" fill="url(#w)"/><circle cx="318" cy="222" r="30" fill="#fff6d2"/>'+luce(318,222,130);for(const q of [[70,120,1],[250,70,.8],[150,236,.7],[352,150,.6]])s+='<g fill="#fff" opacity=".85" transform="translate('+q[0]+' '+q[1]+') scale('+q[2]+')"><ellipse rx="42" ry="10"/><ellipse cx="-12" cy="-9" rx="20" ry="13"/><ellipse cx="13" cy="-7" rx="17" ry="10"/></g>';
    s+=P("M0 318q38-30 84-20t70 22z","#3f7a6a")+P("M40 318q30-16 60-10t46 12z","#5a957a")+R(0,316,400,92,"url(#m)");for(let i=0;i<26;i++){const h=caso(i,6);s+=R(h%380,322+(h>>9)%74,12+(h>>5)%30,2,"#fff",' opacity=".45"');}
    s+=P("M286 316l0-46 30 40z","#fff")+P("M282 316l0-34-18 28z",b)+P("M258 316h62l-9 11h-44z",a)+P("M0 404q60-14 130 0t140-2 130-4v122H0z","#fff",' opacity=".8"')+P("M0 412q60-14 130 0t140-2 130-4v114H0z","url(#p)");for(let i=0;i<70;i++){const h=caso(i,8);s+='<circle cx="'+(h%400)+'" cy="'+(424+(h>>9)%92)+'" r="1.300" fill="#a97f45" opacity=".5"/>';}}
  else if(che==="monti"){G("w",[0,"#3d7ec0"],[.6,"#bfe0f2"]);G("n",[0,"#7d92ab"],[1,"#4f6783"]);G("p",[0,"#6fae57"],[1,"#2f6b34"]);s='<rect width="400" height="360" fill="url(#w)"/>';for(const q of [[90,96,.9],[300,140,.8],[190,196,.6]])s+='<g fill="#fff" opacity=".85" transform="translate('+q[0]+' '+q[1]+') scale('+q[2]+')"><ellipse rx="42" ry="10"/><ellipse cx="-12" cy="-9" rx="20" ry="13"/><ellipse cx="13" cy="-7" rx="17" ry="10"/></g>';
    const cima=(x,y,w)=>P("M"+x+" "+y+"L"+(x+w)+" 370H"+(x-w)+"z","url(#n)")+P("M"+x+" "+y+"l"+w*.24+" "+(370-y)*.24+"-"+w*.1+" -8-"+w*.12+" 14-"+w*.12+" -12-"+w*.13+" 8z","#fff");s+=cima(96,206,170)+cima(322,186,180)+cima(214,240,150)+P("M0 352q100-34 200-12t200-14v60H0z","#3f7a4a");
    for(let i=0;i<20;i++){const h=caso(i,9),x=i*21+h%9,y=370+(h>>6)%9,g=34+(h>>4)%22;s+=P("M"+x+" "+(y-g)+"l"+g*.34+" "+g*.5+"h-"+g*.16+"l"+g*.24+" "+g*.5+"h-"+g*.84+"l"+g*.24+" -"+g*.5+"h-"+g*.16+"z","#1f4d38");}s+=R(0,368,400,152,"url(#p)")+P("M0 424q200-16 400 0v60q-200-16-400 0z","#3a404a")+P("M0 452q200-16 400 0","none",' stroke="#f4f1ea" stroke-width="3" stroke-dasharray="20 16"');}
  else if(che==="stampa"){G("w",[0,"#0d131e"],[1,"#1b2434"]);s=R(0,0,400,520,"url(#w)")+R(24,96,352,300,"#f1ede4")+R(24,96,352,10,t);for(let r=0;r<6;r++)for(let i=0;i<5;i++){const x=58+i*71+(r%2?-18:0),y=122+r*46;if(x<40||x>356)continue;s+=(r+i)%2?P("M"+(x-11)+" "+y+"h22v13q0 12-11 17-11-5-11-17z",a)+P("M"+x+" "+y+"h11v13q0 12-11 17z",b,' stroke="'+a+'" stroke-width="1"'):R(x-22,y+8,44,7,t,' opacity=".55"')+R(x-15,y+19,30,5,"#8c93a0",' opacity=".6"');}
    s+=luce(110,40,130,.8)+luce(290,40,130,.8)+R(0,396,400,124,t)+R(0,396,400,10,"#e8b44a",' opacity=".8"');for(let i=0;i<9;i++){const x=10+i*47;s+='<circle cx="'+x+'" cy="506" r="17" fill="#0a0e16"/><rect x="'+(x-22)+'" y="516" width="44" height="20" rx="8" fill="#0a0e16"/>';}}
  else if(che==="palco"){G("w",[0,"#050a1c"],[.6,"#142a66"],[1,"#0a1230"]);s=R(0,0,400,520,"url(#w)");for(const x of [40,140,260,360])s+=P("M"+x+" 0L"+(x+(200-x)*.9-60)+" 440h120z","#9fc0ff",' opacity=".09"')+luce(x,4,60,.9);for(let i=0;i<46;i++){const h=caso(i,12);s+='<circle cx="'+(h%400)+'" cy="'+(20+(h>>9)%370)+'" r="'+(1+(h>>5)%3*.6)+'" fill="#fff" opacity="'+(.25+(h>>7)%5*.1).toFixed(2)+'"/>';}
    for(let i=0;i<8;i++)for(let j=0;j<2;j++)s+=R(14+i*47,j?312:262,40,40,"#1d3a86",' stroke="#6f93e8" stroke-opacity=".6"');s+='<ellipse cx="200" cy="430" rx="260" ry="46" fill="#1c2f6b"/><ellipse cx="200" cy="422" rx="250" ry="40" fill="#2b468f"/>'+R(0,440,400,80,"#0a1230",' opacity=".6"');}
  else{G("w",[0,"#070b14"],[.5,t],[1,"#141a26"]);G("p",[0,"#2f7d3f"],[1,"#123a20"]);s=R(0,0,400,520,"url(#w)");
    for(const x of [52,348])s+=P("M"+(x-4)+" 92h8l5 150h-18z","#1a2130")+R(x-34,62,68,34,"#1a2130");
    for(const x of [52,348]){for(let i=0;i<4;i++)for(let j=0;j<2;j++)s+='<circle cx="'+(x-24+i*16)+'" cy="'+(71+j*15)+'" r="5.500" fill="#fffbe8"/>';s+=luce(x,78,150)+P("M"+(x-20)+" 96L"+(x<200?150:-30)+" 420h"+(280)+"L"+(x+20)+" 96z","#fff4d0",' opacity=".06"');}
    s+=P("M0 214q200-38 400 0v22q-200-38-400 0z","#262f3e")+P("M0 236q200-38 400 0v150H0z","#10151f");const F=[],tin=[a,a,b,"#f4f1ea",a,"#e8b44a"];
    for(let r=0;r<15;r++)for(let i=0;i<54;i++){const h=caso(i,r),x=i*7.6+(r%2)*3.8,y=236+r*9.6-38*(x/400)*(1-x/400)*2*(1-r/16)+(h>>3)%3;if(r===7)continue;F.push([x.toFixed(1),(y+4).toFixed(1),"3",tin[(h>>5)%6],(.3+r*.025+((h>>9)%5)*.07).toFixed(2)]);}
    s+=teste3457(F);
    s+=R(0,384,400,20,"#0c1018");for(let i=0;i<4;i++)s+=R(3+i*100,386,94,15,i%2?b:a);s+=R(0,404,400,116,"url(#p)");for(let i=0;i<5;i++)s+=P("M"+(200+(i*2-5)*50)+" 404h50L"+(200+(i*2-3)*120-20)+" 520H"+(200+(i*2-5)*120)+"z","#fff",' opacity=".06"');s+=P("M0 418h400","none",' stroke="#fff" stroke-opacity=".7" stroke-width="3"');}
  return _LUOGO2797[k]="url(\"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice"><defs>'+d+'</defs>'+s+'</svg>')+"\")";}
/* dove succede, dal testo: una parola che dice il posto, altrimenti lo stadio di sera */
function dove2797(t){t=String(t||"").toLowerCase();
  if(/spogliatoi|armadiett|capitan|compagn|maglia|fascia|scarpin/.test(t))return"spogliatoio";if(/procurator|agente|contratt|presidente|sponsor|offert|ingaggio|direttore|dirigen|banca|invest|marchio/.test(t))return"ufficio";
  if(/allena|mister|preparator|partitella|seduta|palestra|campo sint|fisioterap|infermeria|recuper/.test(t))return"campo";if(/casa|famiglia|madre|padre|mamma|papà|figli|cena|amic|città|quartiere|notte|social|telefon|post |ristorante|ragazz|compagna|vacanz|auto/.test(t))return"citta";return"stadio";}
/* chi si vede: il mister, il procuratore o il presidente se nel testo parlano loro, altrimenti tu */
function parla2797(t,p){t=String(t||"").slice(0,90).toLowerCase();return/mister|allenatore/.test(t)?chi2797("esame",p):/procuratore|agente/.test(t)?chi2797("procuratore",p):/presidente/.test(t)?chi2797("presidente",p):chi2797("",p);}
const DI2797={player:null},_quadri2797=()=>_filo2940()&&!(typeof window!=="undefined"&&window.__CPM_NO_G2797Q);
/* lo stesso luogo come fondo di una schermata intera (vigilia, fine della Coppa, attesa della partita): in alto si vede, sotto le scritte e' scuro */
/* [giro 3225 · PO-3452] il luogo disegnato a tutto riquadro, senza bande scure: per l'attesa di una scena 3D, che sta in un riquadro largo quanto lo schermo ma basso (la riunione tecnica: 384x~510).
   Li' sfondo2797, alto il 74%, lasciava una scheda stretta in mezzo al nero. Col testo dell'attesa al centro il velo scuro serve solo in alto e in basso; sotto=1: titolo, consiglio e barra stanno in basso (attesa dei modelli), li' il velo e' piu' fitto e il
   disegno e' largo quanto basta (a tutto schermo e' quello di sempre: ingrandirlo lasciava un terzo di cielo liscio, quadro-2797). */
const sfondoPieno3225=(che,c,sotto,buio=TINTE.bg)=>"linear-gradient(180deg,"+buio+"66 0,"+buio+"26 30%,"+buio+(sotto?"a6 52%,"+buio+"d9":"33 62%,"+buio+"8c")+" 100%),"+(sotto?"linear-gradient(180deg,transparent 400px,"+buio+" 561px),":"")+luogo2797(che,c)+(sotto?" center top/max(100%,432px) auto no-repeat,":" center 40%/cover no-repeat,")+buio;
const sfondo2797=(che,c,buio=TINTE.bg)=>"linear-gradient(180deg,"+buio+"80 0,"+buio+"40 14%,"+buio+"26 38%,"+buio+"73 58%,"+buio+" 80%),"+luogo2797(che,c)+(typeof window!=="undefined"&&window.innerWidth>=700?" center top/auto 100% repeat-x,":" center top/auto 74% no-repeat,")+buio;
/* [giro 3088 · PO-3315, Antonio 27/12 00:05 «Non ci deve essere sempre il faccione dell'eroe mentre avanzo nell'avvio di stagione»] LA COSA DI CUI SI PARLA, al posto
   del busto: l'ombrellone dell'estate, il pullman del ritiro, i microfoni della conferenza, la maglia col tuo numero, l'urna dei sorteggi… Disegni nel codice, nei
   colori del club: nessun file da scaricare, ci sono dal primo fotogramma. */
function Cosa2797({c,club,h}){const a=(club&&club.c)||"#8e1f33",b=(club&&club.c2)||"#f4f1ea",t=tinta2797(a),che=c.che,oro="#e8b44a",buio="#0f141c";
  const pal=(x,y,r)=><g transform={"translate("+x+" "+y+") scale("+r/20+")"}><circle r="20" fill="#f8f8f4"/><path d="M0-9l8.600 6.200-3.300 10H-5.300l-3.300-10z" fill="#1c222c"/><path d="M0-9v-11M8.600-2.800l10.400-3.400M5.300 7.200l6.400 8.800M-5.300 7.200l-6.400 8.800M-8.600-2.800-19-6.200" stroke="#1c222c" strokeWidth="1.300"/><path d="M-6-19.200L0-15l6-4.200M19 5l-3.500-3 2-8M-19 5l3.500-3-2-8M7 18.600L9 14l5 .4M-7 18.600L-9 14l-5 .4" fill="#1c222c" stroke="#1c222c"/></g>;
  const D={
    ombrellone:<><ellipse cx="104" cy="190" rx="86" ry="8" fill="#0003"/><path d="M98 34l12 156" stroke="#f4f1ea" strokeWidth="6" strokeLinecap="round"/>{[0,1,2,3,4,5].map(i=><path key={i} d={"M98 30Q"+(12+i*29)+" 50 "+(8+i*30)+" 104q15-10 30 0Q"+(41+i*29)+" 50 98 30z"} fill={i%2?b:a} stroke="#0002"/>)}<circle cx="98" cy="28" r="5" fill={oro}/>
      <path d="M118 184l12-34 60-20M126 162h52M136 184l-8-20M176 184l2-22" fill="none" stroke="#7a4e30" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M130 150l60-20 6 8-58 24z" fill={b} stroke={t} strokeWidth="3"/>{pal(42,176,14)}</>,
    pullman:<><ellipse cx="100" cy="176" rx="98" ry="8" fill="#0005"/><path d="M6 78q0-14 14-14h154q12 0 15 12l7 44v38q0 8-8 8H14q-8 0-8-8z" fill={a} stroke="#0004"/><path d="M6 136h190v14H6z" fill={b}/><path d="M14 74h148v38H14z" fill="#16202e"/><path d="M168 74h8q8 0 10 8l6 30h-24z" fill="#223248"/>{[0,1,2,3].map(i=><g key={i}><path d={"M"+(50+i*37)+" 74v38"} stroke={a} strokeWidth="4"/><path d={"M"+(18+i*37)+" 108l14-32h8l-14 32z"} fill="#fff" opacity=".14"/></g>)}
      <text x="84" y="131" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="16" fill={contrasto2797(a)} letterSpacing="2">{String((club&&(club.a||club.n))||"").slice(0,3).toUpperCase()}</text><rect x="190" y="142" width="7" height="9" rx="2" fill="#fff4c8"/>{[46,152].map(x=><g key={x}><circle cx={x} cy="166" r="17" fill="#14181f"/><circle cx={x} cy="166" r="8" fill="#aab3c0"/></g>)}</>,
    microfoni:<><path d="M8 200l10-32h164l10 32z" fill="#e9e3d6"/><rect x="66" y="172" width="68" height="22" rx="3" fill={t}/><path d="M74 183h52" stroke="#fff" strokeWidth="5" opacity=".85"/>{[[34,96,-14,"#d64545"],[72,64,-6,"#2f6fd6"],[104,54,2,oro],[138,70,8,"#2f9a62"],[170,102,15,b]].map((m,i)=><g key={i}><path d={"M"+(100+(m[0]-100)*.72)+" 176L"+m[0]+" "+(m[1]+28)} stroke="#39424f" strokeWidth="5" strokeLinecap="round"/><g transform={"rotate("+m[2]+" "+m[0]+" "+m[1]+")"}><rect x={m[0]-14} y={m[1]+10} width="28" height="20" rx="3" fill={m[3]} stroke="#0004"/><rect x={m[0]-11} y={m[1]-24} width="22" height="36" rx="11" fill="#1a202a" stroke="#5b6675" strokeWidth="1.500"/><path d={"M"+(m[0]-9)+" "+(m[1]-12)+"h18M"+(m[0]-10)+" "+(m[1]-4)+"h20"} stroke="#5b6675" strokeWidth="1.500"/></g></g>)}</>,
    maglia:<><path d="M100 6q12 0 12 10 0 6-12 9v7" fill="none" stroke="#c9ced6" strokeWidth="4" strokeLinecap="round"/><path d="M100 30L44 48M100 30l56 18" stroke="#c9ced6" strokeWidth="5" strokeLinecap="round"/><path d="M66 36L14 66l20 40 18-10v98h96V96l18 10 20-40-52-30q-34 22-68 0z" fill={a} stroke="#0006" strokeWidth="2" strokeLinejoin="round"/><path d="M14 66l20 40 6-3-20-41zM186 66l-20 40-6-3 20-41z" fill={b}/><path d="M66 36q34 22 68 0" fill="none" stroke={b} strokeWidth="6"/><path d="M52 96v98h12V88zM148 96v98h-12V88z" fill="#000" opacity=".12"/>
      <text x="100" y="82" textAnchor="middle" fontFamily="'Barlow Condensed',Arial,sans-serif" fontWeight="700" fontSize={String(c.nome||"").length>9?13:17} fill={contrasto2797(a,b)} letterSpacing="1.500">{String(c.nome||"").toUpperCase().slice(0,13)}</text><text data-cpm="numero3088" x="100" y="164" textAnchor="middle" fontFamily="'Barlow Condensed',Arial,sans-serif" fontWeight="800" fontSize="84" fill={contrasto2797(a,b)}>{c.num}</text></>,
    scarpini:<><ellipse cx="100" cy="190" rx="84" ry="8" fill="#0005"/>{[[0,0],[34,-22]].reverse().map((q,i)=><g key={i} transform={"translate("+q[0]+" "+q[1]+")"}><path d="M22 118q-6 34-4 58 0 6 6 6h110q24 0 24-14 0-12-20-18-30-8-50-34-4-6-10-2-12 10-34 0-12-8-22 4z" fill={i?a:t} stroke="#0008" strokeWidth="2"/><path d="M78 126l-22 22M90 136l-18 22M104 146l-14 18" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M18 176h140q-2 8-24 8H24q-6 0-6-8z" fill={b}/>{[30,52,108,132].map(x=><path key={x} d={"M"+x+" 184h10l-2 8h-6z"} fill="#d9dde3"/>)}<path d="M58 116q-14-40 4-56t24 6-20 46" fill="none" stroke="#f4f1ea" strokeWidth="4" strokeLinecap="round"/></g>)}</>,
    microfono:<>{[...Array(26)].map((_,i)=>{const x=(i*73+11)%193,y=(i*i*31+i*17+6)%150;return <rect key={i} x={x} y={y} width="6" height="9" rx="1" fill={[a,b,oro,"#fff"][i%4]} transform={"rotate("+(i*47%180)+" "+x+" "+y+")"}/>;})}<ellipse cx="100" cy="194" rx="46" ry="7" fill="#0006"/><path d="M100 96v92" stroke="#aab3c0" strokeWidth="6"/><ellipse cx="100" cy="190" rx="34" ry="7" fill="#39424f"/><path d="M84 84h32l-6 34H90z" fill="#2a313d"/><rect x="78" y="24" width="44" height="64" rx="22" fill="#c9ced6" stroke="#5b6675" strokeWidth="2"/><path d="M78 44h44M78 56h44M78 68h44M90 26v60M100 24v64M110 26v60" stroke="#5b6675" strokeWidth="2"/><path d="M76 72h48v12H76z" fill={a} stroke="#0004"/></>,
    urna:<><ellipse cx="100" cy="192" rx="56" ry="7" fill="#0006"/><path d="M80 158h40l12 32H68z" fill={oro}/>{[[62,104,a],[100,122,"#f4f1ea"],[138,104,"#2f6fd6"],[80,78,oro],[120,78,b],[100,96,"#d64545"],[70,132,"#2f9a62"],[130,132,a]].map((q,i)=><g key={i}><circle cx={q[0]} cy={q[1]} r="17" fill={q[2]} stroke="#0004"/><path d={"M"+(q[0]-17)+" "+q[1]+"h34"} stroke="#0005" strokeWidth="2"/><circle cx={q[0]-5} cy={q[1]-7} r="4" fill="#fff" opacity=".6"/></g>)}<path d="M52 42Q16 66 24 108q8 48 76 54 68-6 76-54 8-42-28-66z" fill="#bcd6ff" opacity=".2" stroke="#e6f0ff" strokeWidth="3"/><ellipse cx="100" cy="42" rx="48" ry="9" fill="none" stroke="#e6f0ff" strokeWidth="4"/><path d="M40 72q-12 26 2 54" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".55"/><g transform="rotate(-14 156 26)"><circle cx="156" cy="26" r="17" fill="#f4f1ea" stroke="#0004"/><path d="M139 26h34" stroke="#0005" strokeWidth="2"/></g></>,
    pallone:<><ellipse cx="100" cy="192" rx="62" ry="8" fill="#0006"/>{pal(100,122,68)}</>,...cose3093(a,b,t,oro,pal)}[che];
  return D?<svg data-cpm="cosa3088" data-cosa={che} viewBox="0 0 200 200" width={h} height={h} aria-hidden="true" style={{display:"block",filter:"drop-shadow(0 5px 10px rgba(0,0,0,.4))"}}>{D}</svg>:null;}
/* [giro 3093 · PO-3320, Antonio 27/12 00:54 «non far vedere spesso il viso dell'eroe»] LE ALTRE COSE DI CUI SI PARLA: telefono, giornale, contratto, coppa…
   Disegni nel codice, come quelli del giro 3088. Una cosa nuova si aggiunge qui e in TEMI3093. */
function cose3093(a,b,t,oro,pal){const om=(y,rx=70)=><ellipse cx="100" cy={y} rx={rx} ry="8" fill="#0005"/>,carta="#f4f1ea",riga="#8c93a0",buio="#14181f",linee=(x,y,w,n,p=12)=>[...Array(n)].map((_,i)=><path key={i} d={"M"+x+" "+(y+i*p)+"h"+(i===n-1?w*.6:w)} stroke={riga} strokeWidth="4" strokeLinecap="round"/>);
  const scudo=(x,y,k)=><g transform={"translate("+x+" "+y+") scale("+k+")"}><path d="M-16-18h32v18q0 14-16 22-16-8-16-22z" fill={a} stroke="#0005"/><path d="M0-18h16v18q0 14-16 22z" fill={b}/></g>;
  return{
    telefono:<>{om(192,48)}<g transform="rotate(8 100 100)"><rect x="54" y="12" width="92" height="176" rx="16" fill={buio} stroke="#5b6675" strokeWidth="3"/><rect x="61" y="24" width="78" height="150" rx="6" fill={t}/><rect x="86" y="16" width="28" height="4" rx="2" fill="#5b6675"/>{scudo(100,56,.9)}<rect x="67" y="84" width="56" height="26" rx="9" fill={carta}/><path d="M75 93h38M75 101h24" stroke={riga} strokeWidth="4" strokeLinecap="round"/><rect x="79" y="116" width="54" height="20" rx="9" fill={oro}/><path d="M87 126h34" stroke="#0006" strokeWidth="4" strokeLinecap="round"/><rect x="67" y="142" width="46" height="20" rx="9" fill={carta}/><path d="M75 152h26" stroke={riga} strokeWidth="4" strokeLinecap="round"/></g><circle cx="152" cy="30" r="17" fill="#d64545" stroke="#fff" strokeWidth="3"/><text x="152" y="37" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="20" fill="#fff">1</text></>,
    giornale:<>{om(186,84)}<g transform="rotate(-5 100 100)"><path d="M30 30h140v146H30z" fill="#d9d3c4" transform="rotate(4 100 100)"/><path d="M26 28h142v150H26z" fill={carta} stroke="#0003"/><path d="M36 40h122v20H36z" fill={buio}/><text x="97" y="56" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="15" letterSpacing="3" fill={carta}>SPORT</text><path d="M36 70h122M36 82h88" stroke={buio} strokeWidth="7"/><path d="M36 96h66v52H36z" fill={t}/><path d="M36 130h66v18H36z" fill="#2f7d3f"/>{pal(70,126,13)}{linee(112,100,46,5)}{linee(36,160,120,2,9)}</g></>,
    contratto:<>{om(190,74)}<g transform="rotate(-6 100 100)"><path d="M40 16h112v164H40z" fill={carta} stroke="#0004"/>{scudo(96,44,.95)}<path d="M66 74h60" stroke={buio} strokeWidth="6" strokeLinecap="round"/>{linee(54,90,84,4)}<path d="M54 158q10-18 16-4t12-6 10 6 16-10" fill="none" stroke="#2f4fb0" strokeWidth="4" strokeLinecap="round"/><path d="M52 166h64" stroke={riga} strokeWidth="2"/><circle cx="134" cy="156" r="12" fill="#c0392b"/><path d="M128 166l-3 16 9-5 8 5-2-17z" fill="#a02c20"/></g><g transform="rotate(38 150 120)"><path d="M144 62h13v78l-6.500 18-6.500-18z" fill={t} stroke="#0006"/><path d="M144 62h13v14h-13zM144 132h13l-3 8h-7z" fill={oro}/><path d="M148 148h5l-2.500 10z" fill={buio}/></g></>,
    coppetta:<>{om(190,46)}<path d="M66 56Q36 52 38 78q2 24 36 28M134 56q30-4 28 22-2 24-36 28" fill="none" stroke="#aab3c0" strokeWidth="7" strokeLinecap="round"/><path d="M62 46h76q0 58-29 72v24H91v-24Q62 104 62 46z" fill="#c9ced6" stroke="#0003"/><path d="M71 53h9q1 38 14 56-22-16-23-56z" fill="#fff" opacity=".55"/><ellipse cx="100" cy="46" rx="38" ry="5" fill="#8c93a0"/><path d="M78 140h44l5 10H73z" fill="#aab3c0"/><path d="M68 150h64v36H68z" fill="#8a5a34"/><path d="M68 150h64v6H68z" fill="#a8734a"/><path d="M82 164h36v13H82z" fill="#c9ced6"/></>,/* [giro 3770] il torneo dei provini: argento liscio su legno */
    coppa:<>{om(192,54)}<path d="M58 30Q22 26 24 58q3 30 44 38M142 30q36-4 34 28-3 30-44 38" fill="none" stroke={oro} strokeWidth="9" strokeLinecap="round"/><path d="M52 20h96q2 74-34 94v26H86v-26Q50 94 52 20z" fill={oro} stroke="#0003"/><path d="M64 28h14q0 50 20 78-34-20-34-78z" fill="#fff" opacity=".4"/><ellipse cx="100" cy="20" rx="48" ry="7" fill="#c8912f"/><path d="M76 140h48l6 14H70z" fill="#c8912f"/><path d="M60 154h80v34H60z" fill={buio}/><path d="M76 164h48v14H76z" fill={oro}/><path d="M84 114l-20 40 14-4 6 10 14-40zM116 114l20 40-14-4-6 10-14-40z" fill={a}/><path d="M92 114l-14 34M108 114l14 34" stroke={b} strokeWidth="4"/></>,
    valigia:<>{om(190,78)}<path d="M76 52V28q0-8 8-8h32q8 0 8 8v24" fill="none" stroke="#5b6675" strokeWidth="8"/><rect x="24" y="50" width="152" height="130" rx="16" fill={a} stroke="#0006" strokeWidth="2"/><path d="M52 50h14v130H52zM134 50h14v130h-14z" fill={b}/><path d="M24 108h152" stroke="#0003" strokeWidth="5"/><rect x="86" y="98" width="28" height="22" rx="4" fill={oro} stroke="#0005"/>{[40,150].map(x=><path key={x} d={"M"+x+" 178h14v10h-14z"} fill={buio}/>)}<path d="M148 72l30 8-6 34-30-6z" fill={carta} stroke="#0003"/><path d="M152 82l16 4M150 92l18 4" stroke={riga} strokeWidth="4"/></>,
    lavagna:<>{om(192,74)}<path d="M56 150l-20 42M144 150l20 42M100 150v40" stroke="#7a4e30" strokeWidth="7" strokeLinecap="round"/><rect x="16" y="16" width="168" height="140" rx="6" fill="#7a4e30"/><rect x="24" y="24" width="152" height="124" fill="#1f5a3a"/><path d="M24 86h152M76 24v20h48V24M76 148v-20h48v20" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.500"/><circle cx="100" cy="86" r="17" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.500"/>{[[50,118],[100,112],[150,118],[74,70]].map((q,i)=><circle key={i} cx={q[0]} cy={q[1]} r="8" fill={a} stroke="#fff" strokeWidth="2"/>)}{[[52,48],[110,56],[146,46]].map((q,i)=><path key={i} d={"M"+(q[0]-6)+" "+(q[1]-6)+"l12 12M"+(q[0]+6)+" "+(q[1]-6)+"l-12 12"} stroke={oro} strokeWidth="4" strokeLinecap="round"/>)}<path d="M78 62q20-22 44-24M150 108q10-24-8-40" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="8 6"/><path d="M118 30l12 6-9 10zM136 74l2-14 11 9z" fill="#fff"/></>,
    medico:<>{om(190,76)}<path d="M72 60V40q0-8 8-8h40q8 0 8 8v20" fill="none" stroke="#c9ced6" strokeWidth="8"/><rect x="22" y="58" width="156" height="122" rx="16" fill={carta} stroke="#0004" strokeWidth="2"/><path d="M22 96h156" stroke="#0002" strokeWidth="4"/><circle cx="100" cy="124" r="36" fill="#c0392b"/><path d="M91 100h18v15h15v18h-15v15H91v-15H76v-18h15z" fill="#fff"/><path d="M84 58h32v14H84z" fill="#aab3c0"/></>,
    soldi:<>{om(186,82)}{[0,1,2].map(i=><g key={i} transform={"translate(0 "+(-i*16)+") rotate("+(i*4-5)+" 90 140)"}><rect x="16" y="112" width="140" height="66" rx="6" fill={["#3f8f5c","#4ca36b","#5bb87c"][i]} stroke="#0004"/><rect x="24" y="120" width="124" height="50" rx="4" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2"/><circle cx="86" cy="145" r="17" fill="#fff" opacity=".3"/></g>)}<text x="87" y="121" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="22" fill="#fff">€</text>{[0,1,2,3].map(i=><g key={i}><ellipse cx="154" cy={174-i*13} rx="30" ry="10" fill="#c8912f"/><ellipse cx="154" cy={169-i*13} rx="30" ry="10" fill={oro}/></g>)}</>,
    fascia:<>{om(178,82)}<path d="M20 70q80 34 160 0l-8 82q-72 30-144 0z" fill={oro} stroke="#0005" strokeWidth="2"/><path d="M20 70q80 34 160 0-80-30-160 0z" fill="#a8772a"/><path d="M21 82q80 34 158 0M27 142q72 30 146 0" fill="none" stroke="#fff" strokeWidth="5"/><text x="100" y="146" textAnchor="middle" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="50" fill={buio}>C</text></>,
    casa:<>{om(186,84)}<path d="M36 92h128v92H36z" fill="#efe3cf"/><path d="M18 98L100 26l82 72-10 10-72-62-72 62z" fill={a} stroke="#0004"/><path d="M136 34h16v30l-16-14z" fill="#8a5a34"/><path d="M84 124h32v60H84z" fill="#7a4e30"/><circle cx="109" cy="156" r="3" fill={oro}/>{[50,126].map(x=><g key={x}><path d={"M"+x+" 120h24v26h-24z"} fill="#ffd98a" stroke="#7a4e30" strokeWidth="3"/><path d={"M"+(x+12)+" 120v26M"+x+" 133h24"} stroke="#7a4e30" strokeWidth="2.500"/></g>)}<circle cx="100" cy="84" r="11" fill="#ffd98a" stroke="#7a4e30" strokeWidth="3"/><path d="M10 184q14-30 28 0zM162 184q16-34 30 0z" fill="#2d6a4a"/></>,
    tavola:<>{om(178,90)}<ellipse cx="100" cy="124" rx="70" ry="50" fill="#dcd6c8"/><ellipse cx="100" cy="119" rx="70" ry="50" fill={carta}/><ellipse cx="100" cy="119" rx="48" ry="33" fill="none" stroke={a} strokeWidth="4"/><path d="M66 116q6-24 34-24t36 22q-8 24-36 24t-34-22z" fill="#e8b85a"/><path d="M72 112q14-14 28-4t28-4M74 122q14-12 28-2t26-4M84 100q14 8 34 0" fill="none" stroke="#c98a2f" strokeWidth="4" strokeLinecap="round"/><circle cx="92" cy="106" r="9" fill="#c0392b"/><circle cx="114" cy="112" r="7" fill="#c0392b"/><path d="M102 98q8-14 18-8-2 12-18 8z" fill="#3f8f5c"/><path d="M12 74v90M5 74v22q0 8 7 8t7-8V74M188 74v90M188 74q-12 6-10 44h10" fill="none" stroke="#c9ced6" strokeWidth="5" strokeLinecap="round"/><path d="M142 20h30q2 30-15 33v18h9v4h-18v-4h7V53q-15-3-13-33z" fill="#e6f0ff" opacity=".75"/><path d="M144 32h26q-1 18-13 19-12-1-13-19z" fill="#8e1f33"/></>,
    manubrio:<>{om(178,86)}<g transform="rotate(-12 100 110)"><path d="M30 103h140v14H30z" fill="#aab3c0"/>{[[20,72,20],[42,56,18],[140,56,18],[160,72,20]].map((q,i)=><rect key={i} x={q[0]} y={q[1]} width={q[2]} height={(110-q[1])*2} rx="6" fill={i%3?a:t} stroke="#0006" strokeWidth="2"/>)}<path d="M46 72v76M144 72v76" stroke={b} strokeWidth="5"/><path d="M8 100h12v20H8zM180 100h12v20h-12z" fill="#5b6675"/></g><path d="M66 24l14 0-9 17h15l-26 32 8-24H56z" fill={oro}/></>,
    sveglia:<>{om(192,52)}<path d="M60 172l-14 18M140 172l14 18" stroke="#5b6675" strokeWidth="9" strokeLinecap="round"/><circle cx="58" cy="44" r="22" fill={a}/><circle cx="142" cy="44" r="22" fill={a}/><path d="M100 22v14" stroke="#5b6675" strokeWidth="8"/><circle cx="100" cy="112" r="70" fill={a} stroke="#0005" strokeWidth="2"/><circle cx="100" cy="112" r="56" fill={carta}/>{[...Array(12)].map((_,i)=><path key={i} d="M100 62v8" transform={"rotate("+i*30+" 100 112)"} stroke={buio} strokeWidth={i%3?2:5}/>)}<path d="M100 112L78 82M100 112l30 14" stroke={buio} strokeWidth="6" strokeLinecap="round"/><circle cx="100" cy="112" r="6" fill={oro}/></>,
    cuore:<>{om(188,56)}<path d="M100 178Q18 122 20 72q2-40 40-40 28 0 40 28 12-28 40-28 38 0 40 40 2 50-80 106z" fill="#d64545" stroke="#0004" strokeWidth="2"/><path d="M36 74q2-24 24-26" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".55"/>{pal(100,104,26)}</>,
    auto:<>{om(166,94)}<path d="M12 146q-6-34 22-40l22-6 24-32q6-8 18-8h34q12 0 20 10l22 30q18 4 18 24v22z" fill={a} stroke="#0005" strokeWidth="2"/><path d="M68 98l18-24q4-5 12-5h8v29zM114 69h16q8 0 13 7l15 22h-44z" fill="#1c2a3d"/><path d="M8 128h18v8H8zM178 118h14v9h-14z" fill="#fff4c8"/><path d="M34 122h122" stroke="#fff" strokeOpacity=".35" strokeWidth="3"/>{[50,150].map(x=><g key={x}><circle cx={x} cy="148" r="19" fill={buio}/><circle cx={x} cy="148" r="10" fill="#c9ced6"/></g>)}</>,
    cinepresa:<>{om(194,60)}<path d="M92 118L58 192M104 118l34 74M98 118v72" stroke="#5b6675" strokeWidth="7" strokeLinecap="round"/><rect x="36" y="60" width="104" height="62" rx="9" fill="#2a313d" stroke="#5b6675" strokeWidth="2"/><path d="M140 78l36-18v60l-36-18z" fill="#1a202a" stroke="#5b6675" strokeWidth="2"/><circle cx="62" cy="38" r="24" fill="#39424f" stroke="#5b6675" strokeWidth="2"/><circle cx="110" cy="38" r="24" fill="#39424f" stroke="#5b6675" strokeWidth="2"/><circle cx="62" cy="38" r="7" fill={oro}/><circle cx="110" cy="38" r="7" fill={oro}/><rect x="48" y="74" width="44" height="30" rx="4" fill={a}/><circle cx="122" cy="78" r="6" fill="#ff4d4d"/></>,
    sciarpa:<>{om(190,76)}<path d="M26 34q74 40 148 0l8 30q-82 42-164 0z" fill={a} stroke="#0004"/>{[0,1,2,3,4].map(i=><path key={i} d={"M"+(36+i*28)+" "+(40+[2,10,13,11,3][i])+"l-3 32h16l2-32z"} fill={b} opacity=".95"/>)}<path d="M38 62l34 14-10 104H22zM162 62l-34 14 10 104h40z" fill={a} stroke="#0004"/>{[96,126,156].map(y=><g key={y}><path d={"M"+(32-(y-96)*.09)+" "+y+"h38v12H31z"} fill={b}/><path d={"M130 "+y+"h38l2 12h-38z"} fill={b}/></g>)}<path d="M24 180v14M34 180v14M44 180v14M54 180v14M144 180v14M154 180v14M164 180v14M174 180v14" stroke={b} strokeWidth="4"/>{scudo(100,66,.8)}</>,
    orologio:<>{om(194,36)}<path d="M76 8h48l5 52H71zM71 140h58l-5 52H76z" fill={t} stroke="#0005"/><circle cx="100" cy="100" r="54" fill={oro} stroke="#0004" strokeWidth="2"/><circle cx="100" cy="100" r="43" fill={buio}/>{[...Array(12)].map((_,i)=><path key={i} d="M100 61v7" transform={"rotate("+i*30+" 100 100)"} stroke={oro} strokeWidth={i%3?2:4}/>)}<path d="M100 100V72M100 100l22 10" stroke="#fff" strokeWidth="5" strokeLinecap="round"/><path d="M152 94h10v12h-10z" fill="#c8912f"/></>,
    lettera:<>{om(180,84)}<path d="M50 20h100v90H50z" fill="#fff" stroke="#0003"/>{linee(64,40,72,4)}<path d="M18 70l82 58 82-58v106H18z" fill={carta} stroke="#0003" strokeWidth="2"/><path d="M18 176l66-60M182 176l-66-60" stroke="#0002" strokeWidth="4"/><circle cx="100" cy="134" r="16" fill="#c0392b"/>{scudo(100,133,.42)}</>,
    calendario:<>{om(188,76)}<rect x="28" y="30" width="144" height="150" rx="12" fill={carta} stroke="#0004" strokeWidth="2"/><path d="M28 66V42q0-12 12-12h120q12 0 12 12v24z" fill={a}/><path d="M60 16v28M140 16v28" stroke="#5b6675" strokeWidth="8" strokeLinecap="round"/>{[...Array(15)].map((_,i)=>{const x=40+(i%5)*25,y=80+((i/5)|0)*31;return <rect key={i} x={x} y={y} width="19" height="22" rx="4" fill={i===8?oro:i<8?"#d6d2c6":"#e9e5da"}/>;})}<path d="M43 90l5 6 9-11M68 90l5 6 9-11M93 90l5 6 9-11" fill="none" stroke="#2f7d3f" strokeWidth="4" strokeLinecap="round"/></>,
    tabellone:<>{om(192,60)}<path d="M52 128v62M148 128v62" stroke="#39424f" strokeWidth="9"/><rect x="10" y="26" width="180" height="104" rx="10" fill={buio} stroke="#5b6675" strokeWidth="4"/><path d="M20 36h160v20H20z" fill={a}/>{scudo(46,88,.95)}<path d="M138 70h32v18q0 14-16 22-16-8-16-22z" fill="#5b6675"/><text x="100" y="104" textAnchor="middle" fontFamily="'Barlow Condensed',Arial,sans-serif" fontWeight="800" fontSize="44" fill={oro}>VS</text></>};}
/* di che cosa si parla, dalle parole della finestra o del momento: [parole, cosa, luogo]. La prima che c'e' vince: le cose precise prima delle generiche. */
const TEMI3093=[
  [/targa dai tifosi|la curva lo sa|plaque from the fans|the fans know it/,"sciarpa","stadio"],/* [giro 4067] la targa dei tifosi: prima di «allenamento» e «infermeria» */
  [/rivale|vuole il tuo posto/,"maglia","spogliatoio"],/* [giro 3095] «Il rivale in casa» parla del posto, non della fascia */
  [/vita privata|è nato|è nata|matrimoni|nozze|sposa|primo figlio|fidanzat/,"casa","citta"],
  [/infortun|infermeria|ospedale|pediatr|dottore|medico|fisioterap|massaggiator|crioterap|riabilita|stiramento|lesione|contrattura/,"medico","campo"],
  [/lettera|busta nel tuo/,"lettera","citta"],[/analisi video/,"lavagna","campo"],[/squadra del cuore/,"cuore","stadio"],
  [/fascia di capitano|la fascia|nuovo capitano|leader/,"fascia","spogliatoio"],
  [/documentari|mini-doc|troupe|riprese|telecamere ai|spot |video virale|vecchio video|in tv |una tv|canale sportivo|opinionista|produzione|video di|locandin/,"cinepresa","citta"],
  [/podcast|conferenza|intervist|microfon|telecamere/,"microfoni","stampa"],
  [/giornal|articolo|prima pagina|prime pagine|titolo più duro|i media|scoop|biografia|editore|tweet/,"giornale","citta"],
  [/firma\b|firmare|contratt|ruolo per te|rinnovo|clausol|procurator|consulente|investiment|sponsor|marchio|brand|endorsement/,"contratto","ufficio"],
  [/criptovalut|busta paga|prestito personale|prestato i soldi|stipendio|ingaggio|bonus|scommess|in banca|liquidità/,"soldi","citta"],
  [/scarpin|scarpe/,"scarpini","spogliatoio"],[/maglia|armadietto|numero 10/,"maglia","spogliatoio"],
  [/orolog/,"orologio","spogliatoio"],[/automobil|un'auto|concessionari/,"auto","citta"],
  [/social|post |online|messaggio|ti scrive|telefon|influencer|virale|follower|videogioco|esports|ti chiama|chiama il|dal ct/,"telefono","citta"],
  [/una busta|biglietto|invito/,"lettera","citta"],[/^(?![^]*coppa)[^]*(scuola calcio|muretto|campetto|provino)/,"pallone","campo"],[/\bcanta|canzone/,"microfono","spogliatoio"],[/pullman/,"pullman","citta"],[/convocat|raduno/,"valigia","campo"],
  [/\bcena\b|dieta|ristorante|a pranzo|pasti|il bar |compleanno|nutrizionist/,"tavola","citta"],
  [/genitori|famiglia|sotto casa|quartiere|padre|madre|murale/,"casa","citta"],
  [/beneficen|benefic|solidariet|donazion|bimbo malato|sogno del figlio|bambin|ispirazion/,"cuore","stadio"],
  [/aereo|albergo|trasferta|valigi|viaggio|vacanz|mare coi|prestito|trasferiment|cession|ceduto|offert|mercato|nuovo club|svincolat|nazionali: puoi/,"valigia","citta"],
  [/insonnia|dormire|stanotte|sognato|sveglia|notte prima/,"sveglia","citta"],
  [/coppa|trofe|titolo|campioni|premio|torneo|finale/,"coppa","stadio"],
  [/forza|palestra|preparatore|fisic|metodo di recupero|atletic|fatica|riposo|recupero/,"manubrio","campo"],
  [/analisi video|tattic|modulo|piano della|allenament|allenar[st]i|schema/,"lavagna","campo"],
  [/tifos|curva|striscione|cori|derby|murale/,"sciarpa","stadio"],
  [/spogliatoio|compagni|capitano|gruppo/,"fascia","spogliatoio"],
  [/calendario|settiman|avanza|giorno libero|giorni/,"calendario","campo"],
  [/partita|avversari|giornata|in campo|match/,"tabellone","stadio"]];
const _g3093=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3093);
/* cosa3093(testo) → {luogo,cosa,certo}. certo=0 quando nessuna parola dice niente: stadio e pallone. Mai il volto dell'eroe. */
function cosa3093(t,p){t=String(t||"").toLowerCase();for(const [re,che,luogo] of TEMI3093)if(re.test(t))return{luogo,certo:1,cosa:che==="maglia"?{che,num:(p&&p.jerseyNum)||10,nome:String((p&&p.name)||"").trim().split(/\s+/).pop()}:{che}};return{luogo:"stadio",certo:0,cosa:{che:"pallone"}};}
/* chi parla: il mister, il procuratore o il presidente, solo se sono loro il soggetto */
function chi3093(t,p){if(/primo allenatore|figlia del mister|giornalista|preparatore/.test(String(t||"").slice(0,60).toLowerCase()))return null;const c=parla2797(String(t||"").slice(0,60),p);return _eroe3093(c,p)?null:c;}
const _eroe3093=(chi,p)=>!!(chi&&p&&(chi.tipo||"giocatore")==="giocatore"&&chi.chiave===p.name);
/* le parole di una finestra, senza i suoi pulsanti: e' da li' che si capisce di che cosa parla */
function parole3093(el,max=300){let s="";try{const w=document.createTreeWalker(el,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeType===1?(/^(BUTTON|STYLE|SVG|SCRIPT)$/i.test(n.tagName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP):NodeFilter.FILTER_ACCEPT});let n;while(s.length<max&&(n=w.nextNode()))s+=n.data+" ";}catch(_e){}return s.replace(/\s+/g," ").trim().slice(0,max);}
/* i momenti della Home: la chiave dice gia' la cosa, altrimenti la dicono le parole */
const CHIAVI3093=[[/^sponsor/,"contratto"],[/^rinnovo|^ultimo/,"contratto"],[/^post|^procuratore/,"telefono"],[/^dopo/,"microfoni"],[/^fisico/,"manubrio"],[/^addio/,"maglia"],[/^shooting/,"cinepresa"],[/^(esame|riconquista|allenamento)/,"lavagna"]];
function momento3093(v,testo,p){const k=(CHIAVI3093.find(x=>x[0].test(String(v.k||"")))||[])[1];return k==="maglia"?cosa3093("maglia",p).cosa:k?{che:k}:cosa3093((v.t||"")+" "+testo,p).cosa;}
/* sul fondo a: il secondo colore se si legge, altrimenti bianco o nero */
const _lum2797=h=>{let v=String(h||"").replace("#","");if(v.length===3)v=v.replace(/./g,"$&$&");const n=parseInt(v.slice(0,6),16)||0;return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255;};
function contrasto2797(a,b){const l=_lum2797(a);return b&&Math.abs(_lum2797(b)-l)>.35?b:l>.55?"#14181f":"#ffffff";}
/* che cosa si vede a ogni passo dell'apertura. extra = {num, acquisto}. Rosso window.__CPM_NO_G3088 = stadio e volto dell'eroe a ogni passo. */
const _g3088=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3088);
/* [giro 3499] il pullman del ritiro montato prima del tocco: stessi dati, stessa scena */
function firmaPar3499(club,q){try{return JSON.stringify([club&&club.id,q.luogo,q.giorni,q.nomi,q.stadio]);}catch(_e){return '';}}
/* [apertura su PC · Antonio 29/12 «brutta questa schermata da PC»] L'APERTURA DI STAGIONE SU PC E' DIVISA IN DUE. Prima: una finestra da 520 px in mezzo allo schermo, il luogo ripetuto
   e spento dietro, il presidente in 78 px tagliato di netto. Ora a sinistra il luogo intero e acceso, con chi ti parla dietro la scrivania (o la cosa di cui si parla), a destra la
   colonna con domanda e risposte. Vale per ogni finestra col quadro di quadro3088 (passi, apertura veloce, scelta del numero), solo da 900x560 px in su: il telefono non cambia.
   Le misure stanno nello stile `cinema` di _css2794. Rosso window.__CPM_NO_CINEMA, guardiano apertura-pc. */
const _cinema=()=>{try{return !window.__CPM_NO_CINEMA&&window.innerWidth>=900&&window.innerHeight>=560;}catch(_e){return false;}};
/* il discorso prima della partita: su PC chi parla sta grande nello spogliatoio; sul telefono resta la scena di prima */
const quadroDisc=(d,p)=>_cinema()?{luogo:"spogliatoio",chi:{tipo:d.isCaptainTalk?"giocatore":"mister",chiave:d.coachName,tinta:d.isCaptainTalk?((p&&p.club&&p.club.c)||"#8e1f33"):"#27303f"}}:undefined;
const quadro3088=(k,p,extra)=>{const q=_quadro3088(k,p,extra);return q?{...q,cinema:1}:q;};
/* il luogo e' disegnato 400x520 con l'appoggio (scrivania, panca, prato) a quota 400: qui l'appoggio sta sempre all'80% dell'altezza, senza bande vuote ne' ripetizioni */
function Cinema({luogo,club,chi,cosa,w,h}){const W=w*.54,s=Math.max(W/400,h/500),y=h*.8,base=luogo==="ufficio"?y:h/* fuori dall'ufficio non c'e' una scrivania: chi arriva sta in primo piano */,busto=Math.round(Math.min(h*.56,W*.66)),giu=Math.round(busto*.11)/* le spalle del ritratto toccano i lati nell'ultimo decimo: quel pezzo sta sotto la scrivania */,ogg=Math.round(Math.min(h*.6,W*.74));
  return(<span data-cpm="cinema" data-luogo={luogo} style={{position:"absolute",left:0,top:0,bottom:0,width:"54%",overflow:"hidden",background:TINTE.bg}}>
    <span style={{position:"absolute",left:W/2-200*s,top:y-400*s,width:400*s,height:520*s,background:luogo2797(luogo,club)+" center/100% 100% no-repeat"}}/>
    <span style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 55%,transparent 45%,rgba(8,11,17,.5) 100%)"}}/>
    {chi&&chi.chiave&&<span data-cpm="cinema-busto" className="cpm-rise" style={{position:"absolute",left:W/2-busto/2,top:base-busto+giu,width:busto,height:busto-giu,overflow:"hidden"}}><Volto2797 tipo={chi.tipo} chiave={chi.chiave} tinta={chi.tinta} h={busto}/></span>}
    {!(chi&&chi.chiave)&&cosa&&<span key={cosa.che} data-cpm="cinema-cosa" className="cpm-rise" style={{position:"absolute",left:W/2-ogg/2,bottom:Math.round(h*.09),width:ogg,height:ogg}}><Cosa2797 c={cosa} club={club} h={ogg}/></span>}
  </span>);}
function _quadro3088(k,p,extra){if(!_g3088())return k==="presidente"&&_g3087()?{luogo:"ufficio",chi:chi2797("presidente",p)}:undefined;
  const x=extra||{},cosa=(luogo,che,altro)=>({luogo,chi:null,cosa:{che,...altro}}),c=(p&&p.club)||{};
  if(k==="estate")return cosa("mare","ombrellone");if(k==="ritiro"){let q="monti";try{if(/mare/.test(ritiroPlan(p).loc.clima))q="mare";}catch(_e){}const r=cosa(q,"pullman");if(x.parte3342&&_g3342())r.parte3342=x.parte3342;return r;}
  if(k==="presidente")return{luogo:"ufficio",chi:chi2797("presidente",p)};if(k==="stampa"){const r=cosa("stampa","microfoni");if(_g3341())r.sala3341=p;return r;}
  if(k==="mercato")return x.acquisto?{luogo:"spogliatoio",chi:{tipo:"giocatore",chiave:x.acquisto,tinta:c.c||"#8e1f33"}}:cosa("spogliatoio","pallone");
  if(k==="maglia")return cosa("spogliatoio","maglia",{num:x.num||(p&&p.jerseyNum)||10,nome:String((p&&p.name)||"").trim().split(/\s+/).pop()});
  if(k==="addio")return cosa("campo","scarpini");if(k==="presentazione")return cosa("stadio","microfono");if(k==="sorteggi")return cosa("palco","urna");
  return cosa("stadio","pallone");}
/* [giro 3095 · PO-3322] SUI TELEFONI PICCOLI LA SCENA SOPRA LA FINESTRA SI RICONOSCE ANCORA. Sotto i 150 px restava una striscia di fondo
   (sabbia, scrivania, piedi degli armadietti) e sotto di lei la testa della finestra con un altro stadio: due strisce e nessuna cosa. Ora la testa
   si abbassa e perde il suo stadio, l'oggetto o il volto si vedono da poco piu' di 50 px e della scena si vede la parte alta. Quando e' «basso»
   ci resta finche' lo spazio non torna largo (195): la testa piu' bassa allunga la scena, senza il margine le due misure si inseguirebbero.
   Rosso window.__CPM_NO_G3095. */
const _g3095=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3095);
/* [giro 3341 · PO-3568] LA CONFERENZA D'APERTURA NELLA SALA STAMPA VERA. Antonio 28/12: «Intervista in 2D e partenza del pullman per il ritiro, valuta 3d».
   Sopra il foglio, al posto del disegno coi microfoni, la sala stampa 3D delle altre interviste (giro 1187); sotto resta il disegno finche' non e'
   pronta o se il 3D non c'e'. Solo in verticale: sul PC il quadro e' il fondo della finestra. Antonio 28/12: tutte e due le scene. Rosso window.__CPM_NO_G3341 (il disegno di prima). */
function _g3341(){try{return !window.__CPM_NO_G3341;}catch(_e){return false;}}
/* [giro 3655 · PO-3882, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] LA CONFERENZA D'APERTURA GIA' PRONTA. Un robot su tre carriere: era l'attesa piu' lunga rimasta
   (3,4-3,5 s di «La conferenza stampa» a ogni inizio stagione), perche' la sala si montava solo al suo passo. Ora si prepara mentre si leggono i passi prima (presidente, mercato), con la chiave
   'stampa' delle altre interviste. Chi prepara (src/18) e chi apre danno gli stessi dati. Rosso window.__CPM_NO_G3655, guardiano apertura-stampa-3655 */
function _g3655(){try{return !window.__CPM_NO_G3655&&typeof ScenaPronta3441==="function"&&_g3341();}catch(_e){return false;}}
function dati3655(p,club){return{avatarId:p.avatarId||0,eroe:p.name||"",club,trofei:p.trophies||null,testate:testate3505(p)};}
function firma3655(p,club){return "apertura "+firmaStampa3505(dati3655(p,club));}
function prepara3655(p){const q=document.querySelector('[data-cpm="quadro2797"]'),h=q&&+q.dataset.alto,club=p.club||club2940();return preparaScena3441('stampa',<SalaStampa1187 scala416={1} ctx="apertura" {...dati3655(p,club)}/>,firma3655(p,club),'width:100%;height:'+(h>=150?h+24+'px':'46vh')+';');}
function Quadro2797({q,testa2797}){const[basso,setBasso]=useState(false),rif=useRef(null),[h,setH]=useState(null),[par,setPar]=useState(""),[dim,setDim]=useState(null),p=DI2797.player,club=(p&&p.club)||club2940(),q0=q||{},chi0=q0.chi===undefined?(testa2797&&testa2797.chiave?{tipo:testa2797.tipo||"giocatore",chiave:testa2797.chiave,tinta:testa2797.tinta||((testa2797.tipo||"giocatore")==="giocatore"?club.c:"#27303f")}:p?chi2797("",p):null):q0.chi;
  /* [giro 3093] il volto dell'eroe solo dove si parla di lui (quadro.eroe): altrove chi parla nella finestra o la cosa di cui si parla */
  const via=_g3093()&&!q0.eroe&&!q0.cosa&&(_eroe3093(chi0,p)||(!chi0&&q0.chi===undefined)),dett=q0.testo||par,parl=via?chi3093(dett,p):null,tm=via&&!parl?cosa3093(dett,p):null,chi=via?parl:chi0,v=via?{...q0,luogo:tm&&tm.certo?tm.luogo:q0.luogo||(parl?"ufficio":"stadio"),cosa:tm?tm.cosa:null}:q0;
  React.useLayoutEffect(()=>{const io=rif.current,velo=io&&io.parentElement,pan=velo&&velo.querySelector(".cpm-pan150");if(!pan)return;
    const m=()=>{const z=velo.getBoundingClientRect(),r=pan.offsetTop;const k=velo.offsetHeight&&z.height?r:0;setH(x=>x!==null&&Math.abs(x-k)<2?x:k);if(q0.cinema){const W=velo.offsetWidth,H=velo.offsetHeight,c=_cinema();setDim(d=>d&&d.W===W&&d.H===H&&d.c===c?d:{W,H,c});}if(_g3095()&&k)setBasso(x=>window.innerWidth<900&&(x?k<195:k<150));if(_g3093()){const w=parole3093(pan);setPar(x=>x&&x.slice(0,24)===w.slice(0,24)?x:w);}};m();const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(m):null;if(ro){ro.observe(pan);ro.observe(velo);}window.addEventListener("resize",m);return()=>{if(ro)ro.disconnect();window.removeEventListener("resize",m);};},[]);
  const largo=typeof window!=="undefined"&&window.innerWidth>=900,cin=!!(q0.cinema&&_cinema()),busto=!!(chi&&chi.chiave&&!largo&&h>=(basso?84:150)),mis=Math.round(Math.min(300,(h||0)*(basso&&h<130?0.86:0.74)));
  React.useLayoutEffect(()=>{const w=rif.current&&rif.current.parentElement;if(w){if(busto||tm||cin)w.setAttribute("data-busto2797","1");else w.removeAttribute("data-busto2797");if(basso)w.setAttribute("data-basso3095","1");else w.removeAttribute("data-basso3095");}},[busto,!!tm,basso,cin]);
  return(<div ref={rif} data-cpm="quadro2797" data-chi={chi?chi.tipo+":"+chi.chiave:undefined} data-luogo={v.luogo||"stadio"} data-cosa={v.cosa?v.cosa.che:undefined} data-certo={tm?tm.certo:undefined} data-alto={h||0} aria-hidden={v.parte3342&&v.parte3342.parti?undefined:"true"} data-parte3342={v.parte3342&&v.parte3342.parti?"1":undefined} style={{position:"absolute",top:0,left:0,right:0,height:largo||(v.parte3342&&v.parte3342.parti)?"100%":h==null?"60%":h+24,overflow:"hidden",pointerEvents:v.parte3342&&v.parte3342.parti?"auto":"none",zIndex:v.parte3342&&v.parte3342.parti?2:undefined,background:cin?TINTE.sup:luogo2797(v.luogo||"stadio",club)+(largo?" center bottom/auto 100% repeat-x,":basso?" center "+(/^(ufficio|spogliatoio|stampa|palco)$/.test(v.luogo||"")?45:v.luogo==="mare"?93:78)+"%/cover no-repeat,":" center bottom/cover no-repeat,")+TINTE.bg}}>
    {cin&&dim&&<Cinema luogo={v.luogo||"stadio"} club={club} chi={chi} cosa={v.cosa} w={dim.W} h={dim.H}/>}
    <span style={{position:"absolute",inset:0,display:cin?"none":undefined,background:largo?"rgba(8,11,17,.72)":"linear-gradient(180deg,rgba(8,11,17,.30) 0,transparent 30%,transparent 62%,rgba(8,11,17,.55) 100%)"}}/>
    {busto&&<span className="cpm-rise" style={{position:"absolute",left:"50%",bottom:23,width:mis,height:mis,marginLeft:-mis/2}}><Volto2797 tipo={chi.tipo} chiave={chi.chiave} tinta={chi.tinta} h={mis}/></span>}
    {v.cosa&&!largo&&h>=(basso?52:90)&&<span className="cpm-rise" key={v.cosa.che} style={{position:"absolute",left:"50%",bottom:26,width:Math.round(mis*.92),height:Math.round(mis*.92),marginLeft:-mis*.46}}><Cosa2797 c={v.cosa} club={club} h={Math.round(mis*.92)}/></span>}
    {v.sala3341&&!largo&&h>=150&&(s=>_g3655()?<ScenaPronta3441 k="stampa" firma={firma3655(v.sala3341,club)}>{s}</ScenaPronta3441>:s)(<SalaStampa1187 scala416={1} ctx="apertura" {...dati3655(v.sala3341,club)}/>)}
    {v.parte3342&&!largo&&h>=150&&<ScenaPronta3441 k="partenza" firma={firmaPar3499(club,v.parte3342)}><Pullman1020 club={club} opp={club} stadio={v.parte3342.stadio} tod="day" parte={v.parte3342} onFine={v.parte3342.onFine}/></ScenaPronta3441>}</div>);}
/* chi ti parla in questo momento */
function chi2797(k,player){k=String(k||"");const p=player||{},c=p.club||{},ab="#27303f";
  if(/^(procuratore|rinnovo|offert)/.test(k)&&p.agent&&p.agent.name)return{tipo:"procuratore",chiave:p.agent.name,tinta:ab};
  if(/^(presidente|promessa)/.test(k)&&typeof chiavePres2620==="function"&&p.club)return{tipo:"dirigente",chiave:chiavePres2620(p.club),tinta:ab};
  if(/^(esame|riconquista|fisico|allenamento)/.test(k)&&p.coach&&p.coach.name)return{tipo:"mister",chiave:p.coach.name,tinta:ab};
  if(/^(patto|saga)/.test(k))return null;return{tipo:"giocatore",chiave:p.name,tinta:c.c||"#8e1f33"};}
/* [giro 3087 · PO-3314] il colloquio col presidente: una domanda alla volta, tre risposte, e la sua reazione prima della domanda dopo. I testi e gli
   effetti sono in src/03 (colloquio3087); qui solo il foglio. Se si chiude a meta' non succede niente: si ricomincia dalla prima domanda. */
function Colloquio3087({player,onFine}){const C=React.useMemo(()=>colloquio3087(player),[]),[ids,setIds]=useState({}),n=Object.keys(ids).length,x=scambio3814(C.scambi[n]||null,ids),pr=n?scambio3814(C.scambi[n-1],ids):null,sc=pr&&pr.r.find(r=>r.id===ids[pr.k]),chi=chi2797("presidente",player);
  const fx=sc?testo3087(effetti3087(player,sc.fx)):C.mem&&C.mem.d?testo3087(effetti3087(player,{rap:C.mem.d})):"",am=(player.proStatus||"u18")==="pro"&&_g337()?ambizione337(player,(player.standings||[]).length):null;
  React.useLayoutEffect(()=>{const e=document.querySelector(".cpm-pan150 [data-cpm='colloquio3087']");let g=e;while(g&&!(g.scrollHeight>g.clientHeight+2&&/auto|scroll/.test(getComputedStyle(g).overflowY)))g=g.parentElement;if(g)g.scrollTop=0;},[n]);
  const lui=t=><div className="cin-dice" style={{fontSize:FS.body,fontWeight:700,color:TH.text,lineHeight:1.4}}>«{t}»</div>;
  return(<div data-cpm="colloquio3087" data-scambio={n}>
    <div key={n} className="cpm-rise" style={{marginBottom:SP.md}}>
      <span data-doppio2797="1" style={{float:"left",margin:"0 10px 2px 0"}}><Volto2797 tipo={chi&&chi.tipo} chiave={chi&&chi.chiave} tinta="#27303f" h={56}/></span>
      <div className="col3087">
        {sc&&<div data-tu3087="1" style={{fontSize:FS.caption,color:TH.muted,lineHeight:1.35}}>Tu: «{sc.t}»</div>}
        {sc&&lui(sc.re)}
        {!sc&&x&&lui(x.q)}
        {fx&&<div data-cpm="fx3087" style={{fontSize:FS.caption,fontWeight:700,color:TH.goldText,lineHeight:1.35}}>{fx}</div>}
        {sc&&x&&lui(x.q)}
        {x&&x.ob&&<div data-cpm="obiettivi3087" style={{fontSize:FS.caption,fontWeight:700,color:TH.text,lineHeight:1.4}}>{(player.seasonObjectives||[]).map(o=>o.label).join(" · ")}{am&&am.usato!=="posto"&&<span data-cpm="pres-ambizione337" data-amb337={am.usato} style={{color:TH.muted,fontWeight:400,display:"block"}}>Ambizione del club: {am.nome}</span>}</div>}
      </div></div>
    {x?<div className="cin-scelte" style={{display:"flex",flexDirection:"column",gap:SP.sm}}>{x.r.map(r=><Btn key={r.id} v="ghost" fw data-pres3087={r.id} onClick={()=>setIds(o=>({...o,[x.k]:r.id}))} style={{textAlign:"left",justifyContent:"flex-start",whiteSpace:"normal"}}>«{r.t}»</Btn>)}</div>
      :<Btn data-azione1536="1" data-pres3087="fine" v="primary" fw onClick={()=>onFine(ids)}>Grazie, Presidente</Btn>}
    <style>{".col3087>div+div{margin-top:6px}@media(max-height:700px){.col3087>[data-tu3087]{display:none}.col3087>[data-tu3087]+div{margin-top:0}}"}</style>{/* su un telefono basso la tua frase, appena toccata, lascia il posto alle risposte */}
    {n>0&&<style>{"[data-cpm=apertura3086-veloce]{display:none!important}"}</style>}{/* a colloquio cominciato «Veloce» sembrava una quarta risposta */}
  </div>);}
/* la risposta a quello che hai appena scelto, dove stavi guardando: l'avviso in basso da solo non si notava (settima prova al buio) */
/* una risposta data dal salto si capisce solo con la sua domanda: la prima frase del fatto, poi la risposta */
function riga2797(fatto,risposta){const p=t=>String(t||"").replace(_EMO2797,"").trim();let f=(p(fatto).match(/^.*?[.!?…»](?=\s|$)/)||[p(fatto)])[0];if(f.length>150)f=f.slice(0,150).replace(/\s+\S*$/,"")+"…";const r=p(risposta).replace(/^«|»\.?$/g,"");return f?f+" Risposta: «"+r+"»":r;}
const NOTA2797={t:0,q:0,k:"",msg:"",sw:"",txt:""};/* q = quando hai risposto: t cambia a ogni avviso, e la conferma restava anche la settimana dopo */
function Risposta2797({sw,log,chiavi}){const[txt,setTxt]=useState(NOTA2797.sw===sw?NOTA2797.txt:""),vivo=useRef({});vivo.current={log,chiavi,sw};
  useEffect(()=>{const su=e=>{const b=e.target&&e.target.closest&&e.target.closest(".f2794-corpo button"),m=b&&b.closest('[data-cpm="momento2794"]');if(!m)return;const k=m.dataset.k,l0=vivo.current.log,t0=Date.now(),lab=(b.textContent||"").replace(_EMO2797,"").trim();
      setTimeout(()=>{const v=vivo.current;if(v.chiavi.split("|").includes(k))return;const n=NOTA2797.t>=t0-50?NOTA2797.msg:v.log!==l0&&v.log?String(v.log):lab;const t=n.replace(_EMO2797,"").replace(/^La tua scelta: /,"");NOTA2797.sw=v.sw;NOTA2797.k="";NOTA2797.q=Date.now();NOTA2797.txt=t;setTxt(t);},450);};
    document.addEventListener("click",su,true);return()=>document.removeEventListener("click",su,true);},[]);
  /* anche la risposta a una scelta fatta in una finestra sopra la Home (l'impulso della settimana) sta qui, non in un avviso che copre la testata */
  useEffect(()=>{const f=()=>{const t=NOTA2797.msg.replace(_EMO2797,"").trim();if(!/^La tua scelta: /.test(t))return;NOTA2797.sw=vivo.current.sw;NOTA2797.k="";NOTA2797.q=Date.now();NOTA2797.txt=t.replace(/^La tua scelta: /,"");setTxt(NOTA2797.txt);vivo.imp=NOTA2797.txt;/* non sparisce da sola: spostava i tasti sotto il dito. Se ne va cambiando scheda, poi resta la riga «Hai scelto» */};window.addEventListener("cpm-nota2797",f);return()=>{if(vivo.imp&&NOTA2797.txt===vivo.imp)NOTA2797.txt="";window.removeEventListener("cpm-nota2797",f);};},[]);
  useEffect(()=>{if(NOTA2797.sw!==sw){if(NOTA2797.txt&&Date.now()-NOTA2797.q<3000)NOTA2797.sw=sw;else setTxt("");}},[sw]);
  const _c={v:["74,222,128","#4ade80","M5 12.500l4.500 4.500L19 7.500"],n:["229,231,235","#e5e7eb","M5 9h14M5 15h14"],p:["252,165,165","#fca5a5","M7 7l10 10M17 7L7 17"]}[NOTA2797.k||"v"];
  if(!txt)return null;return(<div data-cpm="risposta2797" role="status" className="cpm-rise" style={{display:"flex",alignItems:"center",gap:SP.sm,padding:"10px 14px",marginBottom:_sb(SP.sm),borderRadius:RAD.lg,background:"rgba("+_c[0]+",.10)",border:"1px solid rgba("+_c[0]+",.45)"}}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={_c[1]} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flexShrink:0}}><path d={_c[2]}/></svg><span style={{fontSize:FS.small,lineHeight:1.35,color:TINTE.testo,overflowWrap:"anywhere",display:"-webkit-box",WebkitBoxOrient:"vertical",WebkitLineClamp:testoGrande234()?4:3,overflow:"hidden"}}>{txt}</span></div>);}
/* la testa di «Tu»: il tuo giocatore, grande, nello stadio del tuo club */
function Eroe2797({player,sotto,destra,onApri,onAttributi}){const c=player.club||{};return(<header data-cpm="testa2794" data-eroe2797="1" style={{position:"relative",overflow:"hidden",display:"flex",alignItems:"stretch",minHeight:148,marginBottom:_sb(SP.sm),borderRadius:RAD.xl,border:"1px solid "+TINTE.bordo,background:scena2797(c)}}>
  <span style={{flex:"1 1 0",minWidth:0,padding:"14px 0 12px 16px",display:"flex",flexDirection:"column",justifyContent:"space-between",gap:6,position:"relative",zIndex:1}}>
    <span><span style={{display:"block",...fsTV(String(player.name||"").split(/\s+/).some(x=>x.length>10)?FS.title:FS.h,FW.black),lineHeight:1.05,color:TINTE.testo,overflowWrap:"anywhere"}}>{player.name}</span><span data-cpm="eroe-sotto-825" style={{display:"block",fontSize:FS.small,lineHeight:1.35,color:TINTE.testo,marginTop:3,overflow:"hidden"}}>{/* [bug carriera 30/12 · collaudo 825] «Italia · Attaccante ·» a fine riga: il punto che separa le voci restava in coda quando la riga andava a capo. Ora ogni voce porta il suo punto davanti e il punto di inizio riga sta fuori dal bordo (nascosto). Rosso __CPM_NO_GTU825, guardiano tu-825 */}{typeof sotto==="string"&&!(typeof window!=="undefined"&&window.__CPM_NO_GTU825)?<span style={{display:"flex",flexWrap:"wrap",marginLeft:"-1em"}}>{sotto.split(" · ").map((v,i)=><span key={i} data-voce825="1" style={{whiteSpace:v.length>24?"normal":"nowrap",minWidth:0}}><span aria-hidden="true" style={{display:"inline-block",width:"1em",textAlign:"center"}}>·</span>{v}</span>)}</span>:sotto}</span></span>
    <button type="button" data-cpm="eroe-attributi" aria-label={"OVR "+Math.round(player.ovr||60)+", apri gli attributi"} onClick={onAttributi} className="cpm-press cpm-focus" style={{display:"flex",flexWrap:"wrap",alignItems:"center",alignSelf:"flex-start",gap:"0 8px",minHeight:44,padding:0,border:0,background:"transparent",fontFamily:"inherit",textAlign:"left",cursor:"pointer"}}><b className="cpm-num" style={{...fsTV(FS.displayLg,FW.black),lineHeight:0.95,color:TINTE.oro}}>{Math.round(player.ovr||60)}</b><span style={{display:"flex",flexDirection:"column",lineHeight:1.2}}><span style={{fontSize:FS.small,color:TINTE.testo}}>OVR</span><span style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.oro,whiteSpace:"nowrap"}}>Attributi ›</span></span></button></span>
  <button type="button" data-cpm="figurina-testata" aria-label="Apri la figurina" onClick={onApri} className="cpm-press" style={{alignSelf:"flex-end",flexShrink:0,width:140,minHeight:146,marginRight:46,padding:0,border:0,background:"transparent",display:"flex",alignItems:"flex-end",justifyContent:"center",cursor:"pointer"}}><Volto2797 tipo="giocatore" chiave={player.name} tinta={c.c||"#8e1f33"} h={150} ripiego={<span style={{paddingBottom:12}}><FiguraV2 player={player} w={76}/></span>}/></button>
  <span style={{position:"absolute",top:10,right:10,zIndex:2}}>{destra}</span></header>);}
/* un momento della settimana: una scelta, grande, col suo contenuto gia' aperto */
function Momento2794({v,n,tot,corpo,onDopo,player}){const _chi0=chi2797(v.k,player),[par,setPar]=useState(""),_via=_g3093()&&(!_chi0||_eroe3093(_chi0,player)),_chi=_via?(_chi0?chi3093((v.t||"")+" "+par,player):null):_chi0,_cosa=_via&&!_chi?momento3093(v,par,player):null,_cl=(player&&player.club)||{};const rif=useRef(null),[solo,setSolo]=useState(false),[tit,setTit]=useState("");const che=v.k==="fase"||solo?"La tua storia":"Da decidere";/* una tappa della storia non e' una scelta */
  React.useLayoutEffect(()=>{/* «La tua storia» due volte: il titolo vero e' la prima riga in grassetto del racconto */if(!rif.current)return;spoglia2797(rif.current,".f2794-corpo");if(_g3093()){const c=rif.current.querySelector(".f2794-corpo"),w=c?parole3093(c):"";setPar(x=>x.slice(0,24)===w.slice(0,24)?x:w);}
    if(/^la tua storia$/i.test(String(v.t||"").trim()))for(const x of rif.current.querySelectorAll(".f2794-corpo div,.f2794-corpo span,.f2794-corpo b")){if(x.childElementCount||x.closest("button")||x.style.display==="none")continue;const q=(x.textContent||"").trim();if(+getComputedStyle(x).fontWeight>=700&&q.length>3&&q.length<48&&!/^la tua storia$/i.test(q)){x.style.display="none";setTit(q);break;}}});
  useEffect(()=>{/* la testa del momento dice gia' icona e titolo: nel corpo non si ripetono */if(rif.current)for(const x of rif.current.querySelectorAll(".f2794-corpo span,.f2794-corpo div")){if(x.childElementCount||x.closest("button"))continue;const q=(x.textContent||"").trim();if(q&&(q===String(v.e).trim()||q===String(v.t).trim()))x.style.display="none";}
    const L=rif.current?[...rif.current.querySelectorAll(".f2794-corpo button")]:[];setSolo(L.length===1&&!/negozia|firma|rispondi|scegli|apri|vai|parla|chiama/i.test(L[0].textContent||""));},[v.k,v.t]);
  return(<section ref={rif} data-cpm="momento2794" data-solo={solo?1:0} data-k={v.k} aria-label={che+": "+v.t} style={{marginBottom:_sb(SP.md),borderRadius:RAD.xl,background:TH.card,border:"1px solid "+TINTE.oro,overflow:"hidden"}}>
    <div data-cpm="scena2797" style={{position:"relative",minHeight:92,padding:"12px 0 0 16px",marginBottom:SP.sm,display:"flex",gap:SP.sm,alignItems:"stretch",background:scena2797(_cl),overflow:"hidden"}}>
      <span style={{flex:"1 1 0",minWidth:0,alignSelf:"center",paddingBottom:12}}>
        <span className="cpm-num" style={{display:"block",...fsTV(FS.caption,FW.bold),letterSpacing:"0.1em",textTransform:"uppercase",color:TINTE.oro}}>{che+(tot>1?" · "+n+" di "+tot:"")}</span>
        <span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,color:TINTE.testo,overflowWrap:"anywhere"}}>{tit||v.t}</span></span>
      {_cosa?<span data-cpm="cosa3093" style={{alignSelf:"flex-end",flexShrink:0,margin:"0 14px 6px 0"}}><Cosa2797 c={_cosa} club={_cl} h={84}/></span>:_chi?<Volto2797 {..._chi} h={92} style={{alignSelf:"flex-end",marginRight:10}} ripiego={<span aria-hidden="true" style={{alignSelf:"center",padding:"0 20px 12px 0",color:TINTE.testo}}><Ico2797 k={icoMom2797(v.k)} d={44}/></span>}/>:<span aria-hidden="true" style={{alignSelf:"center",padding:"0 20px 12px 0",color:TINTE.testo}}><Ico2797 k={icoMom2797(v.k)} d={44}/></span>}
    </div>
    {corpo}
    <button type="button" data-cpm="momento2794-dopo" onClick={onDopo} className="cpm-press" style={{display:"block",width:"100%",minHeight:44,background:"transparent",border:0,borderTop:"1px solid "+TINTE.bordo,color:TINTE.sec,fontFamily:"inherit",fontSize:FS.small,fontWeight:FW.semibold,cursor:"pointer"}}>Tienila per dopo ›</button>
  </section>);}
/* la settimana senza partita: che cosa succede adesso e chi arriva dopo */
function Settimana2794({cs,passi,gara,club}){const _av=gara&&CLUBS.find(x=>x.id===gara.opponentId);
  const l0=String(cs.label||"").replace(/^[^\p{L}\d]+/u,""),av=/^avanza/i.test(l0),vi=/^vivi la settimana/i.test(l0)&&!!cs.sub,su=String(cs.sub||"");
  /* il tasto in basso dice gia' che cosa fare: qui il titolo dice che settimana e' */
  const l=av?"Settimana di riposo":vi?(gara?(gara.isHome!==false?"Arriva "+gara.opponentName:"Si va da "+gara.opponentName):su.charAt(0).toUpperCase()+su.slice(1)):l0;
  return(<section data-cpm="settimana2794" style={{marginBottom:_sb(SP.md),padding:"18px 18px 16px",borderRadius:RAD.xl,background:TINTE.sup,border:"1px solid "+TINTE.bordo,display:"flex",flexDirection:"column",gap:SP.sm,...(club?{background:"linear-gradient(180deg,transparent 40%,"+TINTE.sup+" 100%),"+scena2797(club)}:{})}}>
    <span style={{display:"flex",alignItems:"center",gap:SP.md}}><span style={{flex:"1 1 0",minWidth:0,...fsTV(FS.display,FW.black),lineHeight:1.05,color:TINTE.testo,overflowWrap:"anywhere"}}>{l}</span>{vi&&_av&&<TeamBadge team={_av} size={56}/>}</span>
    {su&&!av&&(!vi||gara)&&<span style={{fontSize:FS.body,color:TINTE.testo,lineHeight:1.4}}>{su}</span>}
    {av?<span style={{fontSize:FS.body,color:TINTE.testo,lineHeight:1.4}}>Nessuna partita: quando vuoi, vai avanti.</span>:<Passi2545 passi={passi} style={{justifyContent:"flex-start",marginTop:4}}/>}
  </section>);}
/* il fondo di ogni scheda: il passo da fare e la freccia del tempo, sulla stessa riga */
/* [giro 3005 · PO-3232 · Antonio 26/12 13:34 «Il sostieni il progetto ed il problema/idee è molto nascosto. Migliora anche il menù opzioni»] nel filo i due
   servizi stavano solo dentro Opzioni: ora sono una riga in Adesso, sotto la testata delle settimane, e i primi due riquadri di Opzioni. «Sostieni»
   compare con la regola di sempre (`donazioneVisibile260`). Rosso __CPM_NO_G3005 = com'era. */
const _g3005=()=>_F2794()&&!(typeof window!=='undefined'&&window.__CPM_NO_G3005);
const servizi3005=()=>[donazioneVisibile260()&&{k:"sostieni",ico:"cuore",t:"Sostieni il progetto",s:"Aiuti il gioco a crescere",f:openDonation,col:TINTE.oro},{k:"segnala",ico:"idea",t:"Problemi e idee",s:"Scrivi a chi fa il gioco",f:apriSegnala1573}].filter(Boolean);
/* [giro 3302 · Antonio 28/12 «sposta anche problemi ed idee che ha troppa importanza nella schermata»] i due servizi non sono piu' due riquadri sotto la
   testata: in FONDO ad Adesso c'e' una riga sola, discreta, «Sostieni il progetto · Problemi e idee · versione» (come in Plinto): testo piccolo, senza riquadro,
   area di tocco alta 44. Restano anche in Opzioni (Cima3005). Rosso __CPM_NO_G3005 = com'era. */
function Servizi3005(){const v=servizi3005();return(<nav aria-label="Aiuta il gioco" data-cpm="servizi3005" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",columnGap:2,marginTop:SP.md,marginBottom:_sb(SP.sm)}}>
  {v.map((x,i)=><React.Fragment key={x.k}>{i>0&&<span aria-hidden="true" style={{color:TINTE.sec,fontSize:FS.caption}}>·</span>}<button type="button" data-servizio={x.k} onClick={x.f} className="cpm-press cpm-focus" style={{minHeight:44,padding:"0 10px",border:0,background:"transparent",color:TINTE.sec,fontFamily:"inherit",fontSize:FS.caption,fontWeight:FW.semibold,lineHeight:1.2,textDecoration:"underline",textUnderlineOffset:3,cursor:"pointer"}}>{x.t}</button></React.Fragment>)}
  <span style={{whiteSpace:"nowrap"}}><span aria-hidden="true" style={{color:TINTE.sec,fontSize:FS.caption}}>·</span><span data-cpm="versione3302" className="cpm-num" style={{padding:"0 10px",color:TINTE.sec,fontSize:FS.caption,lineHeight:1.2}}>v{GAME_VERSION}</span></span></nav>);}
/* Una riga di Opzioni: disegno, nome, a cosa serve. Tutte uguali, alte almeno 52. */
function Riga3005({v,prima}){return(<button type="button" data-cpm={v.cpm} data-riga3005={v.k} onClick={v.f} className="cpm-press cpm-focus" style={{display:"flex",alignItems:"center",gap:SP.md,width:"100%",minHeight:52,padding:"7px 14px",border:0,borderTop:prima?0:"1px solid "+TINTE.bordo,background:"transparent",color:TINTE.testo,fontFamily:"inherit",textAlign:"left",cursor:"pointer"}}>
  <Ico2797 k={v.ico} d={22} col={TINTE.sec}/>
  <span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",fontSize:FS.body,fontWeight:FW.bold,lineHeight:1.25}}>{v.t}</span>{v.s&&<span className="cpm-num" style={{display:"block",fontSize:FS.caption,color:TINTE.sec,lineHeight:1.35}}>{v.s}</span>}</span>
  <span aria-hidden="true" style={{color:TINTE.sec,fontSize:FS.bodyLg,lineHeight:1}}>›</span></button>);}
function Gruppo3005({t,righe,ordine,children}){const R=(righe||[]).filter(Boolean);return R.length||children?<section data-gruppo3005={t} style={{order:ordine,flexShrink:0}}>
  <h2 style={{margin:"0 2px 6px",...fsTV(FS.bodyLg,FW.bold),lineHeight:1.2,color:TINTE.testo}}>{t}</h2>
  {children||<div style={{borderRadius:RAD.lg,border:"1px solid "+TINTE.bordo,background:TINTE.sup,overflow:"hidden"}}>{R.map((v,i)=><Riga3005 key={v.k} v={v} prima={!i}/>)}</div>}</section>:null;}
function Cima3005(){return(<div data-cpm="cima3005" style={{order:-3,flexShrink:0,display:"flex",gap:SP.sm}}>{servizi3005().map(v=><button key={v.k} type="button" data-cpm={v.k==="segnala"?"segnala1573-opzioni":"sostieni3005"} onClick={v.f} className="cpm-press cpm-focus" style={{flex:(v.k==="sostieni"?"1.18":"1")+" 1 0",minWidth:0,minHeight:60,padding:"10px 11px",display:"flex",flexDirection:"column",alignItems:"flex-start",gap:3,borderRadius:RAD.lg,border:"1px solid "+(v.col||TINTE.bordo),background:"var(--f2797,"+TINTE.sup+")",color:TINTE.testo,fontFamily:"inherit",textAlign:"left",cursor:"pointer"}}>
  <span style={{display:"flex",alignItems:"center",gap:6,...fsTV(FS.bodyLg,FW.bold),lineHeight:1.15}}><Ico2797 k={v.ico} d={20} col={v.col||TINTE.testo}/>{v.t}</span><span style={{fontSize:FS.small,lineHeight:1.3}}>{v.s}</span></button>)}</div>);}
function Barra2794({bassa,cs,onGo,freccia,onFreccia,onFerma,corsa,ferma}){
  const b={minHeight:bassa?44:52,borderRadius:RAD.md,fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:1,padding:"3px 10px",minWidth:0};
  const sub=/^\W*vivi la settimana/i.test(String(cs.label||""))?(cs.lista4026?"poi la lista del CT":cs.riposo?"niente partita":"poi la partita"):cs.sub;
  return(<div data-cpm="barra2794" style={{display:"flex",gap:8,padding:"6px 10px",background:TINTE.bg,borderTop:"1px solid "+TH.cardBorder}}>
    {corsa?<button type="button" data-cpm="ferma2794" onClick={onFerma} className="cpm-press" style={{...b,flex:"1 1 0",border:"1px solid "+TINTE.testo,background:"transparent",color:TINTE.testo,...fsTV(FS.bodyLg,FW.bold),cursor:"pointer"}}>{ferma?"Mi fermo a fine settimana…":"Ferma il salto"}</button>:<>
    <button type="button" data-cpm="gioca2794" onClick={cs.disabled?undefined:onGo} disabled={!!cs.disabled} className={cs.disabled?"":"cpm-press"} style={{...b,flex:"1 1 0",border:0,background:cs.disabled?TH.track:TINTE.testo,color:cs.disabled?TH.faint:TINTE.bg,cursor:cs.disabled?"not-allowed":"pointer"}}>
      <span title={cs.label} style={{...fsTV(FS.bodyLg,FW.black),lineHeight:1.15,maxWidth:"100%",textAlign:"center",overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{String(cs.label||"").replace(/^[^\p{L}\d]+/u,"")}</span>
      {sub&&!bassa&&<span data-tronca263="" title={sub} style={{fontSize:FS.caption,fontWeight:FW.semibold,lineHeight:1.2,opacity:0.8,maxWidth:"100%",textAlign:"center",overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{String(sub).replace(_EMO2797,"")}</span>}
    </button>
    {/* a stagione chiusa o da aprire non c'e' niente da saltare */freccia&&!(freccia.off&&/^\W*(chiudi la|avvia) stagione/i.test(String(cs.label||"")))&&<button type="button" data-cpm="freccia2794" data-ferma={freccia.off?1:0} onClick={onFreccia} aria-label={freccia.off?"Salto in pausa: "+freccia.t:"Vai al prossimo momento, "+freccia.t} className="cpm-press" style={{...b,flex:"0 0 auto",minWidth:bassa?52:78,maxWidth:bassa?"42%":"34%",...(bassa?{flexDirection:"row",gap:6}:{}),border:"1px solid "+(freccia.off?TINTE.bordo:TINTE.oro),background:freccia.off?"transparent":TINTE.oro,color:freccia.off?TINTE.sec:TINTE.bg,cursor:"pointer"}}>
      <svg width="19" height="15" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{freccia.off?<path d="M8 4v12M16 4v12"/>:<path d="M4 3l7 7-7 7M13 3l7 7-7 7"/>}</svg>
      {/* fuori da Adesso la barra si fa bassa, ma la freccia dice sempre dove porta */<span className="cpm-num" style={{fontSize:FS.caption,...(bassa?{maxWidth:testoGrande234()?96:78}:{}),fontWeight:FW.bold,lineHeight:1.15,textAlign:"center"}}>{freccia.off?freccia.t:"Salta "+freccia.t}</span>}
    </button>}</>}
  </div>);}
const _tess2794={display:"flex",flexDirection:"column",alignItems:"flex-start",gap:3,minHeight:72,padding:"12px 14px",borderRadius:RAD.lg,background:TINTE.sup,border:"1px solid "+TINTE.bordo,fontFamily:"inherit",textAlign:"left",cursor:"pointer",color:TINTE.testo,minWidth:0};
function Porte2794({voci,alte}){return(<div data-cpm="porte2794" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8,marginBottom:_sb(SP.md)}}>
  {voci.filter(Boolean).map(v=><button key={v.t} type="button" data-porta={v.k} onClick={v.f} className="cpm-press cpm-focus" style={{..._tess2794,position:"relative",minHeight:alte?92:72,...(v.largo?{gridColumn:"1 / -1"}:{}),...(v.oro?{borderColor:TINTE.oro}:{})}}>
    {ICO2797[v.ico||v.k]&&<span aria-hidden="true" style={{position:"absolute",right:12,top:12,color:v.oro?TINTE.oro:TINTE.sec}}><Ico2797 k={v.ico||v.k} d={24}/></span>}
    <span style={{...fsTV(FS.bodyLg,FW.bold),lineHeight:1.2,overflowWrap:"anywhere",paddingRight:ICO2797[v.ico||v.k]?30:0}}>{v.t}{!ICO2797[v.ico||v.k]&&<span aria-hidden="true" style={{color:TINTE.sec}}> ›</span>}</span>
    {v.s&&<span className="cpm-num" style={{fontSize:FS.small,color:TINTE.sec,lineHeight:1.35,overflowWrap:"anywhere"}}>{v.s}</span>}</button>)}</div>);}
function Testa2794({t,s,destra,dietro,club}){return(<header data-cpm="testa2794" style={{display:"flex",alignItems:"center",gap:SP.sm,minHeight:48,marginBottom:_sb(SP.sm),...(club?{padding:"10px 10px 10px 16px",borderRadius:RAD.xl,border:"1px solid "+TINTE.bordo,background:scena2797(club)}:{}),...(dietro?{position:"sticky",top:0,zIndex:20,padding:"5px 12px 5px 6px",borderRadius:RAD.lg,border:"1px solid "+TINTE.bordo,background:"var(--f2797,"+TINTE.sup+")",boxShadow:"0 -24px 0 "+TINTE.bg}:{})}}>
  {dietro&&<button type="button" data-cpm="dietro2794" onClick={dietro.f} aria-label={"Torna a "+dietro.t} className="cpm-press cpm-focus" style={{flexShrink:0,minHeight:44,padding:"0 14px 0 10px",borderRadius:RAD.md,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(0,0,0,0.28)",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.small,fontWeight:FW.bold,cursor:"pointer"}}>‹ {dietro.t}</button>}
  <span style={{flex:"1 1 0",minWidth:0}}><span aria-hidden="true" style={{display:"block",...fsTV(FS.h,FW.bold),lineHeight:1.1,color:TINTE.testo,overflowWrap:"anywhere"}}>{t}</span>
    {s&&<span className="cpm-num" style={{display:"block",fontSize:FS.small,color:club?TINTE.testo:TINTE.sec,lineHeight:1.35}}>{s}</span>}</span>{destra}</header>);}
/* [giro 2798 · PO-3027] in cima alla Classifica intera: il tuo posto grande, quanti posti dall'obiettivo del club (o quanti punti dalla vetta), la forma */
function Posto2798({player,st}){const id=player.club&&player.club.id,i=st.findIndex(x=>x.id===id);if(i<0)return null;const gioc=st.some(x=>(x.played||0)>0),p=st[i],so=(player.seasonObjectives||[]).find&&(player.seasonObjectives||[]).find(o=>o&&o.type==="standing"&&o.target),t=so&&so.target,d=t?t-(i+1):0,
    pt=x=>x+(x===1?" punto":" punti"),su=i===0?(st[1]?(p.pts===st[1].pts?"In testa, a pari punti con la seconda":"In testa, "+pt(p.pts-st[1].pts)+" sulla seconda"):"In testa"):p.pts===st[0].pts?"A pari punti con la prima":"A "+pt(st[0].pts-p.pts)+" dalla prima",
    ob=!t?null:d===0?"In linea con l'obiettivo":Math.abs(d)+(Math.abs(d)===1?" posto ":" posti ")+(d>0?"sopra":"sotto")+" l'obiettivo",mia=!gioc?"Si parte da zero":!ob||(t<=3&&i===0)?su:ob;
  return(<section data-cpm="posto2798" data-pos={i+1} data-ob={t||""} style={{..._carta2795,display:"flex",alignItems:"center",gap:SP.md,padding:"12px 16px"}}>{gioc&&<b className="cpm-num" style={{...fsTV(FS.displayLg,FW.black),color:i===0?TINTE.oro:TINTE.testo,flexShrink:0}}>{(i+1)+"º"}</b>}
    <span style={{flex:"1 1 0",minWidth:0}}><b style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,color:gioc&&t&&d<0?TH.txRed:gioc&&t&&d>0?TH.txGreen:TINTE.testo}}>{mia}</b><span className="cpm-num" style={{display:"block",marginTop:3,fontSize:FS.body,color:TINTE.sec,lineHeight:1.35}}>{(t?"Il club chiede "+(t===1?"il primo posto":"i primi "+t)+". ":"")+(gioc&&mia!==su?su+".":"")}</span>
      {gioc&&<span style={{display:"flex",marginTop:7}}><FormaV2 lista={player.matchHistory} lato={20}/></span>}</span></section>);}
/* le strisce colorate dette a parole, dai colori veri di ogni riga: colore, cosa si vince, quali posti */
function Legenda2798({zone,colori,lega}){const sec=LEAGUE_PAIRS.some(([u,l])=>l===lega),nomi={champ:sec?"Primo, promosso":"Campione",promo:"Promozione",cl:nomeEC1665("UCL"),el:nomeEC1665("UEL"),conf:nomeEC1665("UECL"),rel:"Retrocessione"},G=[];
  zone.forEach((z,i)=>{if(!z)return;const u=G[G.length-1];if(u&&u.z===z&&u.a===i)u.a=i+1;else G.push({z,da:i+1,a:i+1});});
  return G.length?<div data-cpm="legenda2798" style={{display:"flex",flexWrap:"wrap",gap:"5px 14px",padding:"0 4px",fontSize:FS.small,lineHeight:1.3,color:TINTE.testo}}>{G.map(g=><span key={g.z+g.da} data-zona={g.z} style={{display:"inline-flex",alignItems:"center",gap:6}}><span aria-hidden="true" style={{width:5,height:16,borderRadius:RAD.pill,background:colori[g.z],flexShrink:0}}/><span>{nomi[g.z]} <span className="cpm-num" style={{color:TINTE.sec}}>{g.da===g.a?g.da+"º":g.da+"º-"+g.a+"º"}</span></span></span>)}</div>:null;}
/* cinque righe di classifica attorno alla tua */
function Classifica2794({player,onApri}){
  const st=ordinaClassifica259(player.standings||[],(a,b)=>(b.pts-a.pts)||((b.gd||0)-(a.gd||0))||((b.gf||0)-(a.gf||0))),id=player.club&&player.club.id,i=st.findIndex(x=>x.id===id);
  if(i<0||!st.some(x=>(x.played||0)>0))return null;const da=Math.max(0,Math.min(st.length-5,i-2));
  return(<button type="button" data-cpm="classifica2794" onClick={onApri} className="cpm-press cpm-focus" style={{..._tess2794,display:"block",width:"100%",padding:"10px 14px",marginBottom:_sb(SP.md)}}>
    <span style={{display:"flex",justifyContent:"space-between",paddingBottom:2}}><span style={{...fsTV(FS.bodyLg,FW.bold)}}>Classifica <span aria-hidden="true" style={{color:TINTE.sec}}>›</span></span><span style={{fontSize:FS.small,color:TINTE.sec,alignSelf:"center"}}>punti</span></span>
    {st.slice(da,da+5).map((t,k)=>{const io=t.id===id;return(<span key={t.id} style={{display:"flex",alignItems:"center",gap:10,minHeight:32,fontSize:FS.body,fontWeight:io?FW.bold:FW.regular,color:io?TINTE.oro:TINTE.testo}}>
      <span className="cpm-num" style={{width:22,textAlign:"right",color:io?TINTE.oro:TINTE.sec}}>{da+k+1}</span><TeamBadge team={t} size={20}/>
      <span style={{flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.n||t.name}</span><span className="cpm-num" style={{fontWeight:FW.bold}}>{t.pts}</span></span>);})}</button>);}
/* ===== [giro 2810 · PO-3037/3038] «ATTRIBUTI» E «STORIA E TROFEI» DEL FILO =====
   Prima le due porte di «Tu» aprivano la stessa colonna lunghissima (il Profilo). Ora sono due pagine che si leggono senza scorrere; il
   resto del Profilo sta in pagine brevi, una per argomento, dietro le porte della Storia. I pezzi sono QUELLI del Profilo di sempre: qui si
   sfoglia l'albero gia' costruito in src/18 (nessuna copia) e si mostra solo la parte della pagina aperta. Un pezzo nuovo del Profilo che
   nessuna pagina nomina finisce in «Ricordi» (`resto`): non sparisce mai in silenzio. FUORI2810 = i pezzi che nel filo hanno gia' casa
   altrove (numeri di stagione in Tu; contratto, mercato e prestito in Affari; squalifica in Adesso). `b` = nome corto sul tasto indietro.
   Solo col filo acceso; guardiano profilo-2810. */
const VISTE2810={
  attributi:{t:"Attributi",b:"Attributi"},
  storia:{t:"Storia e trofei",b:"Storia"},
  ruolo:{t:"Il tuo posto in squadra",da:"attributi",p:["gradino2810","capitano2810","premi238","profilo-status-u18","profilo-stile"]},
  trofei:{t:"Trofei e premi",da:"storia",p:["profilo-trofei","s24-record-premi-personali","profilo-corsa-premi","profilo-mvp-mese","profilo-maglie868"]},
  stagioni:{t:"Stagioni",da:"storia",p:["profilo-timeline","s24-statistiche-carriera","profilo-biografia"]},
  record:{t:"Record",da:"storia",p:["profilo-record","s24-record-di-carriera","CardGolTappe435"]},
  imprese:{t:"Imprese",da:"storia",p:["CardSfide390","profilo-milestone","profilo-achievement","s24-modalita-sfida","CardDieciAnni447"]},
  cuore:{t:"La squadra del cuore",b:"Squadra del cuore",da:"storia",p:["profilo-club-sogni"]},
  ricordi:{t:"Diario e ricordi",da:"storia",p:["profilo-diario","profilo-memoria","profilo-match-cuore","CardCartoline383","s24-la-citta-ti-ricorda","primavera-saluta-1135","primavera-2551"],resto:1},
  persone:{t:"Persone",da:"storia",p:["profilo-rivale","profilo-allenatori","profilo-stampa","Famiglia857"]},
  tifosi:{t:"Tifosi",da:"storia",p:["CardTarghe4067"]},
  ritiro:{t:"Fine carriera",da:"storia",p:["ritiro2433"]}};
const FUORI2810=["carriera-v2","profilo-statistiche","contratto2810","profilo-contratto","mercato2810","prestito2810","squalifica2810","profilo-attributi"];
const vista2810d=v=>VISTE2810[v]||VISTE2810.storia;
/* i componenti che si disegnano da soli: il campo del salvataggio che li riempie (vuoto = non c'e' niente da mostrare) */
const PIENO2810={CardTarghe4067:p=>_g4067()&&(p.targhe4067||[]).length>0,CardGolTappe435:p=>(p.golTappe435||[]).length>0,CardCartoline383:p=>(p.cartoline383||[]).length>0,CardDieciAnni447:p=>(p.dieciAnni447||[]).length>0,CardSfide390:p=>sfide390Attive(p).length>0,Famiglia857:p=>stirpe857(p).length>0};
function pezzi2810(albero,player){
  const tipi=new Map([[CardTarghe4067,"CardTarghe4067"],[CardGolTappe435,"CardGolTappe435"],[CardCartoline383,"CardCartoline383"],[CardDieciAnni447,"CardDieciAnni447"],[CardSfide390,"CardSfide390"],[Famiglia857,"Famiglia857"]]),out=[];
  const giro=x=>{if(Array.isArray(x)){x.forEach(giro);return;}if(!React.isValidElement(x))return;
    if(x===albero||x.type===React.Fragment||x.type===GruppoProfilo235){giro(x.props.children);return;}
    const n=tipi.get(x.type);if(n&&!PIENO2810[n](player))return;
    out.push({k:n||x.props.id||x.props["data-cpm"]||x.key||"senza-nome",el:x});};
  giro(albero);return out;}
/* su che cosa ti alleni davvero: lo stesso criterio di weeklyGrowthFields (src/18), il valore piu' basso decide il lavoro principale, che fa crescere una coppia: [il piu' basso, il compagno] */
const LAVORI2810=[["fisico","velocità"],["tecnica","tiro"],["passaggio","posizionamento"],["mentalità","dribbling"]];
function cresci2810(p){const o=Object.entries(p.stats||{}).sort((a,b)=>a[1]-b[1]),L=[];
  for(const [k] of o){const l=LAVORI2810.find(x=>x.includes(k));if(l){L.push(l);break;}}
  if(!L.length)return[];const k=o[0][0];return[k,L[0].find(x=>x!==k)];}
function Attributi2810({player,vai,onStaff,ruolo}){
  const st=player.stats||{},su=cresci2810(player),piano=trainerFocus281(player),anni=player.age||18,cap=k=>k.charAt(0).toUpperCase()+k.slice(1);
  const chi=[(player.position||"Attaccante"),piedeTesto369(player.foot),player.altezzaCm?player.altezzaCm+" cm":"",player.pesoKg?player.pesoKg+" kg":""].filter(Boolean).join(" · ");
  const posto=player.isCaptain?"Capitano":(player.proStatus||"u18")!=="pro"?"Primavera":({primavera:"Fuori rosa",riserva:"Riserva",rotazione:"In rotazione",titolare:"Titolare",leader:"Leader dello spogliatoio"}[player.squadRole||"riserva"]||"Riserva");
  return(<div data-cpm="attributi2810">
    <div style={{display:"flex",alignItems:"center",gap:SP.md,marginBottom:_sb(SP.md)}}>
      <span style={{flexShrink:0,display:"flex",flexDirection:"column",alignItems:"center"}}><span className="cpm-num" style={{...fsTV(FS.display,FW.black),lineHeight:1,color:TINTE.testo}}>{Math.round(player.ovr||60)}</span><span style={{fontSize:FS.caption,fontWeight:FW.bold,color:TINTE.sec}}>OVR</span></span>
      <span className="cpm-num" style={{flex:"1 1 0",minWidth:0,fontSize:FS.body,color:TINTE.testo,lineHeight:1.4}}>{chi}</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",columnGap:SP.lg,rowGap:_sb(SP.md),marginBottom:_sb(SP.lg)}}>
      {TRAINER_ATTR281.map(k=>{const v=Math.round(st[k]||0),c=su.includes(k)||piano===k;return(<div key={k} data-attr2810={k} data-cresce={c?1:0} style={{minWidth:0}}>
        <span style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:6}}>
          <span style={{fontSize:FS.small,color:c?TINTE.oro:TINTE.sec,minWidth:0,overflowWrap:"anywhere",lineHeight:1.25}}>{cap(k)}</span>
          {c&&<span aria-label="in crescita" style={{marginLeft:"auto",fontSize:FS.small,color:TINTE.oro}}>↑</span>}<span className="cpm-num" style={{...fsTV(FS.subhead,FW.black),lineHeight:1.1,color:TINTE.testo}}>{v}</span></span>
        <span aria-hidden="true" style={{display:"block",height:6,marginTop:4,borderRadius:RAD.pill,background:TINTE.tasto,overflow:"hidden"}}><span style={{display:"block",height:"100%",width:Math.max(0,Math.min(100,v))+"%",borderRadius:RAD.pill,background:c?TINTE.oro:TINTE.sec}}/></span></div>);})}
    </div>
    <button type="button" data-porta="piano2810" disabled={player.proStatus!=="pro"}/* in Primavera lo staff privato non c'e' ancora: portava a due pagine vuote */ onClick={onStaff} className="cpm-press cpm-focus" style={{..._tess2794,width:"100%",marginBottom:_sb(SP.sm)}}>
      <span style={{...fsTV(FS.body,FW.bold),color:TINTE.oro}}>Dove cresci</span>
      <span style={{fontSize:FS.small,color:TINTE.testo,lineHeight:1.4}}>{su.length?"Allenandoti cresci soprattutto in "+su[0]+" e "+su[1]+"."+(anni>=31?" Dai 31 anni il fisico cala.":""):"Ti alleni su dove sei più indietro."}</span>
      <span className="cpm-num" style={{fontSize:FS.small,color:TINTE.sec,lineHeight:1.4}}>{piano?(trainerFx281(player,staffLv24(player,"perkTrainer"))||"Piano su "+piano)+"\u00A0›":staffLv24(player,"perkTrainer")>0?"Scegli cosa migliorare col personal trainer\u00A0›":player.proStatus!=="pro"?"Col primo contratto da professionista un personal trainer ti fa scegliere cosa migliorare.":"Con un personal trainer scegli tu cosa migliorare\u00A0›"}</span></button>
    {ruolo&&<button type="button" data-porta="ruolo" onClick={()=>vai("ruolo")} className="cpm-press cpm-focus" style={{..._tess2794,width:"100%",minHeight:56}}>
      <span style={{...fsTV(FS.body,FW.bold)}}>{posto} <span aria-hidden="true" style={{color:TINTE.sec}}>›</span></span>
      <span style={{fontSize:FS.small,color:TINTE.sec}}>{(player.proStatus||"u18")!=="pro"?(_g4051()&&player.sogno4051&&player.sogno4051.s?"Il tuo sogno: "+player.sogno4051.s:"Verso la prima squadra"):player.squadRole==="leader"||player.isCaptain?"Il tuo posto in squadra":"Cosa ti manca per salire"}</span></button>}
  </div>);}
function Bacheca2810({player,onApri}){
  const T=player.trophies||[],a=player.playerAwards||{},n=T.length,premi=["palloneOros","scarpaOros","youngYears","leagueMvpYears","leagueTopScorerYears","teamOfYearYears"].reduce((s,k)=>s+((a[k]||[]).length),0)+(player.goldenBoys||[]).length+(player.mvpMonthAwards||[]).length;
  const naz=T.filter(t=>t.type==="int"||t.isNational).length,cop=T.filter(t=>t.type==="cup"&&!t.isNational).length,eu=T.filter(t=>t.type==="euro"&&!t.isNational).length,cam=n-naz-cop-eu;
  const righe=[[cam,"campionato","campionati"],[cop,"coppa nazionale","coppe nazionali"],[eu,"coppa europea","coppe europee"],[naz,"con la Nazionale","con la Nazionale"]].filter(r=>r[0]>0),u=T.slice().sort((x,y)=>(x.season|0)-(y.season|0))[n-1];
  const Tag=onApri?"button":"section";
  return(<Tag type={onApri?"button":undefined} data-cpm="bacheca2810" data-porta={onApri?"trofei":undefined} onClick={onApri||undefined} className={onApri?"cpm-press cpm-focus":undefined} style={{..._tess2794,width:"100%",cursor:onApri?"pointer":"default",padding:"14px 16px",marginBottom:_sb(SP.md),...(n?{borderColor:TINTE.oro}:{})}}>
    <span style={{display:"flex",alignItems:"center",gap:SP.md,width:"100%"}}>
      {n>0&&<span className="cpm-num" style={{...fsTV(FS.display,FW.black),lineHeight:1,color:TINTE.oro,flexShrink:0}}>{n}</span>}
      <span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15}}>{n?(n===1?"trofeo vinto":"trofei vinti"):"Il primo trofeo è da vincere"}{onApri&&<span aria-hidden="true" style={{color:TINTE.sec}}> ›</span>}</span>
        <span className="cpm-num" style={{display:"block",marginTop:3,fontSize:FS.small,color:TINTE.sec,lineHeight:1.4}}>{n?righe.map(r=>r[0]+" "+r[r[0]===1?1:2]).join(", "):"Arriva col campionato, con una coppa o con la Nazionale."}</span></span></span>
    {u&&<span className="cpm-num" style={{fontSize:FS.small,lineHeight:1.4}}>{"L'ultimo: "+(compLbl(u.league)||"Campionato")+", stagione "+u.season}</span>}
    <span className="cpm-num" style={{fontSize:FS.small,color:premi?TINTE.testo:TINTE.sec,lineHeight:1.4}}>{premi?(premi===1?"1 premio personale":premi+" premi personali"):"Nessun premio personale, per ora"}</span>
  </Tag>);}
function Profilo2810({vista,albero,player,setPlayer,vai,onStaff}){
  const v=VISTE2810[vista]?vista:"storia",P=pezzi2810(albero,player),note=new Set(FUORI2810.concat(...Object.values(VISTE2810).map(x=>x.p||[])));
  const di=k=>{const d=VISTE2810[k];return (d.p||[]).flatMap(id=>P.filter(x=>x.k===id)).concat(d.resto?P.filter(x=>!note.has(x.k)):[]);};
  if(typeof window!=="undefined"&&window.__CPM_V2810)window.__CPM_V2810={vista:v,pezzi:P.map(x=>x.k),resto:P.filter(x=>!note.has(x.k)).map(x=>x.k)};
  if(v==="attributi")return <Attributi2810 player={player} vai={vai} onStaff={onStaff} ruolo={di("ruolo").length>0}/>;
  if(v==="storia"){const H=player.history||[],club=new Set(H.map(h=>h&&h.club).filter(Boolean)).size,gol=Math.max(0,(player.records||{}).topSeasonGoals||0,...H.map(h=>(h&&h.goals)||0)),D=(player.diary||[]).length,r=player.rival,c=k=>di(k).length>0,porta=(k,t,s,x)=>c(k)&&{k,t,s,f:()=>vai(k),...x},pari=["stagioni","record","imprese","ricordi","persone","cuore"].filter(c).length%2===1;
    return(<div data-cpm="storia2810"><Bacheca2810 player={player} onApri={c("trofei")?()=>vai("trofei"):null}/>
      <Porte2794 voci={[
        porta("stagioni","Stagioni",H.length?(H.length===1?"1 conclusa":H.length+" concluse")+(club>1?", "+club+" club":""):"La prima è in corso"),
        porta("record","Record",gol>0?gol+" gol in una stagione":"Ancora da scrivere"),
        porta("imprese","Imprese",(player.achievements||[]).length+" su "+ACHIEVEMENTS.length),
        porta("ricordi","Diario",D?(D===1?"1 pagina":D+" pagine")+" e i ricordi":"Quello che ti è successo"),
        porta("persone","Persone",r&&r.name?"Il tuo rivale è "+r.name:"Allenatori e giornalisti"),
        porta("cuore","Squadra del cuore",(cuore2280(player)||{club:{}}).club.n),
        _g853()&&{k:"tifosi",largo:pari||c("ritiro")?0:1,t:"Tifosi",s:fmtSeguaci853(seguaci853(player))+" seguaci",f:()=>vai("tifosi")},
        porta("ritiro","Fine carriera","Scegli tu quando smettere",{largo:pari?1:0})]}/></div>);}
  const L=di(v);
  return(<div data-cpm="vista2810" data-vista={v} style={{display:"flex",flexDirection:"column",gap:_sb(9)}}>
    {v==="tifosi"?<><GruppoCtx235.Provider value={true}>{L.map((x,i)=><React.Fragment key={x.k+i}>{x.el}</React.Fragment>)}</GruppoCtx235.Provider><SocialProfilo853 player={player} setPlayer={setPlayer}/></>
      :L.length?<GruppoCtx235.Provider value={true}>{L.map((x,i)=><React.Fragment key={x.k+i}>{x.el}</React.Fragment>)}</GruppoCtx235.Provider>
      :<p style={{margin:0,padding:"14px 16px",borderRadius:RAD.lg,background:TINTE.sup,border:"1px solid "+TINTE.bordo,fontSize:FS.body,color:TINTE.sec,lineHeight:1.45}}>Qui non c'è ancora niente: si riempie giocando.</p>}
  </div>);}
/* ===== [giro 2795 · PO-3022/3023] «ROSA», «CLUB» E «CALENDARIO» DEL FILO =====
   Prima Rosa e Club erano la stessa colonna lunga (dalla porta «Rosa» si atterrava a meta') e il Calendario una lista e una griglia. Ora:
   Rosa = la formazione tipo col tuo posto, chi tira e chi porta la fascia, poi il resto dietro due porte; Club = porte brevi; Calendario = si
   apre sulla settimana di adesso, coi risultati raccolti. Come nel giro 2810 i pezzi sono QUELLI della scheda di sempre, sfogliati
   dall'albero gia' costruito in src/18. Un pezzo nuovo della scheda Club che nessuna pagina nomina finisce in «Stagioni del club» (`resto`) e fa
   cadere il guardiano. FUORI2795 = i pezzi che qui si leggono in altra forma (testata, rosa, obiettivi che stanno gia' in Squadra).
   Solo col filo acceso; guardiano squadra-2795. */
const VISTE2795={
  club:{t:"Club",b:"Club"},
  rosa:{t:"Rosa",b:"Rosa"},
  gerarchie:{t:"Chi tira, chi guida",da:"rosa"},
  spogliatoio:{t:"Lo spogliatoio",da:"rosa",p:["club-spogliatoio"]},
  tutti:{t:"Tutta la rosa",da:"rosa"},
  mister:{t:"Mister",da:"club",p:["club-allenatore","s24-staff-spogliatoio"]},
  presidente:{t:"Presidente e progetto",da:"club",p:["s24-sponsor-di-maglia"]},
  stadio:{t:"Stadio",da:"club",p:["s24-stadio"]},
  bacheca:{t:"Bacheca del club",da:"club",p:["club-bacheca","s24-bacheca"]},
  stagioni:{t:"Stagioni del club",da:"club",p:["club-storico"],resto:1}};
const FUORI2795=["club-v2","gradini235-club","club-anelli-v2","stagione337","club-rosa"];
const vista2795d=v=>VISTE2795[v]||VISTE2795.club;
const _carta2795={padding:"12px 14px",borderRadius:RAD.lg,background:TINTE.sup,border:"1px solid "+TINTE.bordo,color:TINTE.testo};
function cerca2795(x,id){if(Array.isArray(x)){for(const y of x){const r=cerca2795(y,id);if(r)return r;}return null;}
  if(!React.isValidElement(x))return null;return x.props["data-cpm"]===id||x.props.id===id?x:cerca2795(x.props.children,id);}
function cognome2795(n){const w=String(n||"").trim().split(/\s+/);return w.length>1?w.slice(1).join(" "):w[0]||"";}
/* [giro 2798 · PO-3027] LA FORMAZIONE TIPO SU UN CAMPO VERO: prato con le linee, attacco in alto, maglie disegnate coi colori e il disegno del club e il
   numero sopra (nei cerchi sembravano voti), la fascia sul braccio del capitano. Chi parte da riserva non e' disegnato fra gli undici. */
/* il numero sulla maglia, leggibile su ogni disegno: bianco col bordo scuro */
function Num2798({n}){const o="rgba(0,0,0,0.85)";return <span className="cpm-num" style={{position:"absolute",left:0,right:0,top:"44%",textAlign:"center",...fsTV(FS.body,FW.black),color:"#fff",textShadow:"0 0 2px "+o+",1px 0 1px "+o+",-1px 0 1px "+o+",0 1px 1px "+o+",0 -1px 1px "+o}}>{n}</span>;}
function Campo2795({xi,io,cap,club,alt}){const righe=rosterRows(xi),c=club||{},dis=kitPatternFor(c),por=[TINTE.giallo,TINTE.blu].find(x=>colorDist(x,c.c||TINTE.tasto)>120)||TINTE.testo,lin={fill:"none",stroke:"rgba(255,255,255,0.34)",strokeWidth:1.5,vectorEffect:"non-scaling-stroke"};
  return(<section data-cpm="campo2795" aria-label="Formazione tipo" style={{position:"relative",borderRadius:RAD.lg,overflow:"hidden",border:"1px solid "+TINTE.bordo,background:"repeating-linear-gradient(0deg,#2c6a2f 0 22px,#2f7334 22px 44px)",padding:"8px 4px 6px",marginBottom:_sb(SP.sm)}}>
    <svg aria-hidden="true" data-cpm="linee2798" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:"absolute",inset:6,width:"calc(100% - 12px)",height:"calc(100% - 12px)"}}><path {...lin} d="M0 0H100V100H0zM0 50H100M24 0V15H76V0M38 0V6H62V0M24 100V85H76V100M38 100V94H62V100"/><ellipse {...lin} cx="50" cy="50" rx="13" ry="13"/></svg>
    <div style={{position:"relative",display:"flex",flexDirection:"column",gap:_sb(5)}}>{righe.map((r,i)=><div key={i} style={{display:"flex",justifyContent:"space-around",gap:2}}>{r.map(q=>{const me=q.name===io,ca=q.name===cap;return(
      <span key={q.name} data-uomo2795={me?"io":"1"} data-cap2798={ca?"1":undefined} style={{flex:"1 1 0",minWidth:0,display:"flex",flexDirection:"column",alignItems:"center",gap:1}}>
        <span style={{position:"relative",display:"block",lineHeight:0,borderRadius:RAD.pill,...(me?{background:"radial-gradient(closest-side,"+TINTE.oro+"99,transparent)"}:{})}}><JerseyIcon color={q.role==="Portiere"||i===righe.length-1&&r.length===1?por:c.c||TINTE.tasto} color2={q.role==="Portiere"?null:c.c2} pattern={q.role==="Portiere"?null:dis} number="" name="" size={36}/><Num2798 n={q.jerseyNum||q.num}/>
          {ca&&<span role="img" aria-label="Capitano" style={{position:"absolute",right:0,top:14,width:16,height:16,borderRadius:RAD.xs,background:TINTE.oro,color:TINTE.bg,display:"flex",alignItems:"center",justifyContent:"center",...fsTV(FS.caption,FW.black)}}>C</span>}</span>
        <span style={{fontSize:r.length>4?"min("+FS.caption+"px,3.2vw)":FS.caption,fontWeight:me?FW.black:FW.bold,color:me?TINTE.bg:"#fff",background:me?TINTE.oro:"rgba(0,0,0,0.34)",borderRadius:RAD.xs,padding:r.length>4?"1px 3px":"1px 5px",lineHeight:1.2,textAlign:"center",maxWidth:"100%",boxSizing:"border-box",overflowWrap:"anywhere"}}>{me?(alt?"Tu o "+alt:"Tu"):cognome2795(q.name)}</span></span>);})}</div>)}</div>
  </section>);}
const panca2798=p=>(p.proStatus||"u18")==="pro"&&!p.isCaptain&&["riserva","primavera"].includes(p.squadRole||"riserva");
function Rosa2795({player,vai,compagni}){
  const io=player.name||"",R=rosaClub434(player),vera=R.slice(0,11),G=gerarchia416(player,"career",vera),F=fascia299(player,R),chi=v=>!v?null:(v.eroe||v.nome===io||v===io)?"Tu":(v.nome||v),
    rig=G?G.rig[0]:rigorista257(player,"career",vera),pun=G?G.pun[0]:punizionista(player,"career",vera);
  const pro=(player.proStatus||"u18")==="pro",ru=player.squadRole||"riserva",altro=R[11]&&R[R.length-1],panca=panca2798(player)&&!!altro,gira=pro&&!player.isCaptain&&ru==="rotazione"&&!!altro,nAlt=altro?cognome2795(altro.name):"";
  const xi=panca?vera.map(x=>x.name===io?{...altro,ln:x.ln,role:x.role}:x):vera,cap=F&&F.cap,capFuori=cap&&cap!==io&&!xi.some(x=>x.name===cap),tiro=[["Rigori",chi(rig)],["Punizioni",chi(pun)],["Capitano",cap&&chi(cap),capFuori||(cap===io&&panca)?(panca?"ora in panchina":"in panchina se giochi tu"):null]].filter(r=>r[1]);
  const [t,d]=player.isCaptain?["Sei il capitano","Il posto è tuo."]:!pro?["Giochi in Primavera","Il primo contratto da professionista si guadagna qui."]:ru==="primavera"?["Sei fuori dai titolari","Per il mister sei ancora un ragazzo."]:ru==="riserva"?["Parti dalla panchina","Davanti a te adesso c'è "+nAlt+"."]:ru==="rotazione"?["Ti giochi il posto","A volte parti, a volte entri per "+nAlt+"."]:ru==="leader"?["Sei un leader","Parti dall'inizio e la squadra ti segue."]:["Sei titolare","Se stai bene, parti dall'inizio."];
  const ch=Math.round(player.teamChemistry||60),c=player.club||{};
  return(<div data-cpm="rosa2795">
    <Campo2795 xi={xi} io={io} cap={cap} club={c} alt={gira?nAlt:null}/>
    <section data-cpm="posto2795" data-ruolo={panca?"panchina":gira?"rotazione":"campo"} style={{..._carta2795,display:"flex",alignItems:"center",gap:SP.md,padding:"7px 14px",marginBottom:_sb(SP.sm)}}>{panca&&<span style={{position:"relative",lineHeight:0,flexShrink:0}}><JerseyIcon color={c.c||TINTE.tasto} color2={c.c2} pattern={kitPatternFor(c)} number="" name="" size={36}/><Num2798 n={player.jerseyNum||10}/></span>}
      <span style={{flex:"1 1 0",minWidth:0}}><b style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,color:TINTE.oro}}>{t}</b><span style={{display:"block",marginTop:2,fontSize:FS.body,lineHeight:1.35,color:TINTE.sec}}>{d}</span></span></section>
    <button type="button" data-porta="gerarchie" onClick={()=>vai("gerarchie")} className="cpm-press cpm-focus" style={{..._tess2794,minHeight:0,width:"100%",flexDirection:"row",gap:SP.sm,padding:"8px 14px",marginBottom:_sb(SP.sm)}}>
      {tiro.map(([k,n,x])=><span key={k} data-chi2795={k} style={{flex:"1 1 0",minWidth:0,display:"block",lineHeight:1.25}}><span style={{display:"block",fontSize:FS.small,color:TINTE.sec}}>{k+" ›"}</span>
        <b style={{display:"block",fontSize:FS.body,color:n==="Tu"?TINTE.oro:TINTE.testo,overflowWrap:"anywhere"}}>{n==="Tu"?n:cognome2795(n)}</b>{x&&<span style={{display:"block",color:TINTE.sec,fontSize:FS.small}}>{x}</span>}</span>)}</button>
    <Porte2794 voci={[compagni&&{k:"spogliatoio",t:"Lo spogliatoio",s:"Intesa "+ch+" su 100",f:()=>vai("spogliatoio")},{k:"tutti",largo:compagni?0:1,t:"Tutta la rosa",s:R.length+" giocatori",f:()=>vai("tutti")}]}/></div>);}
/* un pezzo della scheda senza la sua testata a fisarmonica: su una pagina che ha gia' quel titolo sarebbe scritto due volte */
function nudo2795(el){return el.type===Fisarmonica?<div data-fis={el.props.id}>{React.Children.map(el.props.children,c=>React.isValidElement(c)&&c.type===Card?React.cloneElement(c,{style:{...c.props.style,borderRadius:RAD.lg,borderTop:"1px solid "+TINTE.bordo,padding:"12px 14px"}}):c)}</div>:el;}
function Club2795({vista,albero,player,vai,dati}){albero=disegni2798(albero);
  const v=VISTE2795[vista]?vista:"club",P=pezzi2810(albero,player),note=new Set(FUORI2795.concat(...Object.values(VISTE2795).map(x=>x.p||[]))),resto=P.filter(x=>!note.has(x.k)),c=player.club||{},pro=(player.proStatus||"u18")==="pro";
  const di=k=>{const d=VISTE2795[k];return (d.p||[]).flatMap(id=>P.filter(x=>x.k===id)).concat(d.resto?resto:[]);},{pj,cv,sf,prestige,posti,trofei,scala}=dati;
  if(typeof window!=="undefined"&&window.__CPM_V2795)window.__CPM_V2795={vista:v,pezzi:P.map(x=>x.k),resto:resto.map(x=>x.k)};
  const titolo=(t,s,k)=><section key={k||t} data-cpm={k} style={_carta2795}><span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.2}}>{t}</span>{s&&<span style={{display:"block",marginTop:4,fontSize:FS.body,color:TINTE.sec,lineHeight:1.45}}>{s}</span>}</section>;
  if(v==="rosa")return <Rosa2795 player={player} vai={vai} compagni={di("spogliatoio").length>0}/>;
  if(v==="club"){const porta=(k,t,s,x)=>di(k).length>0&&{k,t,s,f:()=>vai(k),...x},tr=GRADINI235.fiducia.p[gradoFiducia372(player.coachTrust||60)].toLowerCase(),nt=trofei|0,
      voci=[porta("mister","Mister",player.contractExpired?"Chi allena la squadra":"Verso di te: "+tr),pro&&{k:"presidente",t:"Presidente",s:pj?pj.t:"Il progetto e gli impegni",f:()=>vai("presidente")},
        porta("stadio","Stadio",posti>=1000?Math.round(posti/1000)+" mila posti":posti+" posti"),porta("bacheca","Bacheca",nt?(nt===1?"1 trofeo con te":nt+" trofei con te"):"Il primo trofeo è da vincere"),
        porta("stagioni","Stagioni del club","Com'è finita, anno per anno")].filter(Boolean);if(voci.length%2)voci[voci.length-1].largo=1;
    return(<div data-cpm="club2795"><section data-cpm="club2795-testa" style={{..._carta2795,display:"flex",alignItems:"center",gap:SP.md,padding:"14px 16px",marginBottom:_sb(SP.md)}}><TeamBadge team={c} size={56}/>
        <span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,overflowWrap:"break-word"}}>{c.n||c.name}</span>
          <span className="cpm-num" style={{display:"block",marginTop:3,fontSize:FS.body,color:TINTE.sec,lineHeight:1.4}}>{"Prestigio "+prestige+" su 100"}</span>
          {scala&&<span className="cpm-num" style={{display:"block",fontSize:FS.small,color:TINTE.oro,lineHeight:1.4}}>{"Con te è salito da "+scala.da+" a "+scala.ora}</span>}</span></section>
      <Porte2794 voci={voci}/></div>);}
  const L=di(v),pezzo=(id)=>{const e=cerca2795(albero,id);return e&&<section key={id} style={_carta2795}>{React.cloneElement(e,{style:{...e.props.style,borderTop:"none",paddingTop:0,marginTop:0,marginBottom:0,...(id==="tiratori"||id==="fascia434"?{background:"transparent",padding:0}:{})}})}</section>;};
  const card=cerca2795(albero,"club-rosa"),dentro=card?React.Children.toArray(React.Children.toArray(card.props.children)[0].props.children).filter(x=>!cerca2795(x,"tiratori")&&!cerca2795(x,"fascia434")):[];
  return(<div data-cpm="squadra2795" data-vista={v} style={{display:"flex",flexDirection:"column",gap:_sb(9),paddingBottom:_sb(SP.sm)}}>
    {v==="gerarchie"&&[pezzo("tiratori"),pezzo("fascia434")]}
    {v==="tutti"&&<section style={{..._carta2795,padding:"8px 8px"}}>{dentro}</section>}
    {v==="presidente"&&[pj&&titolo(pj.t,pj.d,"progetto2795"),pezzo("presidente1008"),pezzo("promesse873")]}
    <GruppoCtx235.Provider value={true}>{L.map((x,i)=><React.Fragment key={x.k+i}>{L.length>1||v==="presidente"?x.el:nudo2795(x.el)}</React.Fragment>)}</GruppoCtx235.Provider>
    {v==="stadio"&&cv&&titolo("La curva: "+cv.st.l.charAt(0).toLowerCase()+cv.st.l.slice(1),cv.contest?"Sette gare senza gol: la curva non canta più per te. Un gol e tornerà a farlo.":"È quello che sei per chi canta dietro la porta. Cresce con gli anni nel club, i gol e i trofei.","curva2795")}
    {v==="mister"&&sf&&titolo("In sede",(()=>{const d=!(typeof window!=='undefined'&&window.__CPM_NO_G4109)&&dsDelClub(player.club),m=d&&medicoDelClub(player.club);/* [giro 4109 · PO-4336] chi sono e che cosa fanno, non solo due cognomi */
      if(!d||!m)return "Direttore sportivo "+sf.ds+", medico sociale dottor "+sf.med+".";
      return "Direttore sportivo: "+d.completo+". "+({paterno:"Ex giocatore, protegge i suoi",diretto:"Poche parole e patti chiari",manager:"Giovane, tutto progetto e numeri"})[d.tratto]+": è lui che tratta con te rinnovi, offerte e prestiti. Medico sociale: "+m.completo+", ti segue negli infortuni e ti dice quanto rischi a rientrare prima.";})(),"sede2795")}
  </div>);}
/* il calendario: raccolti i risultati, poi la settimana di adesso, poi le prossime. `morta` = _isStaleMd di src/18 (turni di coppa non piu' da giocare) */
function Calendario2795({player,morta}){player=vela4026(player);
  const w=player.week||1,[ap,setAp]=useState(false),[tutte,setTutte]=useState(false),O={league:0,cup:1,euro_group:2,euro:2,national:3};
  const C=(player.calendar||[]).filter(m=>m&&(m.played||!morta(m))).slice().sort((a,b)=>a.week-b.week||(O[a.type||"league"]??4)-(O[b.type||"league"]??4));
  const ris=m=>m.played&&m.result&&m.result.homeScore!=null?m.result:null,mio=m=>(player.matchHistory||[]).find(h=>h&&h.week===m.week&&h.opponent===m.opponentName&&(h.season==null||h.season===(player.season||1)));
  const Fatte=C.filter(ris),Ora=C.filter(m=>m.week===w),Poi=C.filter(m=>m.week>w&&!m.played),n=f=>Fatte.filter(m=>f(ris(m))).length,V=n(r=>r.won),N=n(r=>r.drew&&!r.won),S=Fatte.length-V-N,ult=Fatte[Fatte.length-1];
  const comp=m=>m.type==="cup"?"Coppa Nazionale, "+(m.cupRoundName||"turno").toLowerCase():m.type==="euro_group"?euroSig(m.competition||(player.euro&&player.euro.competition)||"UCL")+", girone":m.type==="euro"?euroSig(m.competition||(player.euro&&player.euro.competition)||"UCL")+", "+(m.cupRoundName||KO_NOME659[m.euroPhase]||"eliminazione diretta").toLowerCase():m.type==="national"?(m.competition||"Nazionale"):m.matchday+"ª giornata";
  const sq=m=>m.opponentData||(m.type==="national"&&NAT_CLUB_DATA[m.opponentName]?{n:m.opponentName,...NAT_CLUB_DATA[m.opponentName]}:null)||CLUBS.find(c=>c.id===m.opponentId)||CLUBS.find(c=>c.n===m.opponentName)||{n:m.opponentName,a:String(m.opponentName||"?").slice(0,3).toUpperCase(),c:"#888",c2:"#fff"};
  const riga=(m,i,ora)=>{const r=ris(m),h=r&&mio(m),e=r&&(r.won?["Vinta","#4ade80"]:r.drew?["Pari",TINTE.testo]:["Persa","#fca5a5"]),d=!r&&dentroOFuori394(player,m,w),io=h&&[typeof h.rating==="number"&&"voto "+h.rating.toFixed(1).replace(".",","),h.goals>0&&h.goals+" gol",h.assists>0&&h.assists+" assist"].filter(Boolean).join(", "),
      al=h&&h.assistLinks,a2=al&&[(al.given||[]).length&&"Assist per "+al.given.map(x=>x.name).join(", "),(al.received||[]).length&&"Gol su assist di "+al.received.map(x=>x.name).join(", ")].filter(Boolean).join(". ");
    return(<div key={m.week+"|"+(m.type||"")+i} data-gara2795={r?"fatta":ora?"ora":"poi"} data-w={m.week} style={{display:"flex",alignItems:"center",gap:10,minHeight:52,padding:"6px 0",borderTop:i?"1px solid "+TINTE.bordo:"none"}}>
      {!ora&&<span className="cpm-num" aria-label={"Settimana "+m.week} style={{minWidth:28,textAlign:"center",fontSize:FS.body,fontWeight:FW.bold,color:TINTE.testo,lineHeight:1.15}}><span aria-hidden="true" style={{display:"block",fontSize:FS.caption,fontWeight:FW.regular,color:TINTE.sec}}>sett.</span>{m.week}</span>}
      <TeamBadge team={sq(m)} size={ora?44:28}/>
      <span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",...(ora?fsTV(FS.title,FW.bold):{fontSize:FS.body,fontWeight:FW.semibold}),lineHeight:1.2,overflowWrap:"break-word"}}>{m.opponentName}</span>
        <span className="cpm-num" style={{display:"block",marginTop:2,fontSize:FS.small,color:TINTE.sec,lineHeight:1.35}}>{(m.isHome!==false?"In casa":"Fuori casa")+" · "+comp(m)}{io?<span style={{display:"block",color:TINTE.testo}}>{"Tu: "+io}</span>:null}{a2?<span style={{display:"block"}}>{a2}</span>:null}{d?<b style={{display:"block",color:"#fca5a5"}}>{d==="scontro"?"Dentro o fuori, scontro diretto":"Dentro o fuori"}</b>:null}</span></span>
      {r&&<span style={{flexShrink:0,textAlign:"right"}}><span className="cpm-num" style={{display:"block",...fsTV(FS.subhead,FW.bold),lineHeight:1.1}}>{r.homeScore+"-"+r.awayScore}</span><span style={{fontSize:FS.small,fontWeight:FW.bold,color:e[1]}}>{e[0]}</span></span>}</div>);};
  const tasto=(cpm,su,f,t,s)=><button type="button" data-cpm={cpm} aria-expanded={su} onClick={f} className="cpm-press cpm-focus" style={{..._tess2794,width:"100%",minHeight:52,padding:"10px 14px",flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:SP.sm}}><span style={{minWidth:0}}><span className="cpm-num" style={{display:"block",fontSize:FS.body,fontWeight:FW.semibold,lineHeight:1.3}}>{t}</span>{s&&<span className="cpm-num" style={{display:"block",fontSize:FS.small,color:TINTE.sec,lineHeight:1.35}}>{s}</span>}</span><span aria-hidden="true" style={{color:TINTE.sec,transform:su?"rotate(-90deg)":"rotate(90deg)"}}>›</span></button>;
  const mostra=tutte?Poi:Poi.slice(0,5),altre=Poi.length-mostra.length,pl=(k,a,b)=>k+" "+(k===1?a:b);
  return(<div data-cpm="calendario2795" style={{display:"flex",flexDirection:"column",gap:_sb(9),paddingBottom:_sb(SP.sm)}}>
    {Fatte.length>0&&tasto("risultati2795",ap,()=>setAp(a=>!a),[V&&pl(V,"vinta","vinte"),N&&pl(N,"pari","pari"),S&&pl(S,"persa","perse")].filter(Boolean).join(", "),ap?"Dalla più recente. Prima i tuoi gol, poi i loro":"L'ultima: "+ult.opponentName+" "+ris(ult).homeScore+"-"+ris(ult).awayScore)}
    {ap&&<section data-cpm="fatte2795" style={{..._carta2795,padding:"4px 14px"}}>{Fatte.slice().reverse().map((m,i)=>riga(m,i))}</section>}
    <section data-cpm="ora2795" style={{..._carta2795,border:"1px solid "+TINTE.testo}}>
      <span className="cpm-num" style={{display:"block",marginBottom:4,fontSize:FS.small,fontWeight:FW.bold,color:TINTE.sec}}>{"Adesso, settimana "+w}</span>
      {Ora.length?Ora.map((m,i)=>riga(m,i,true)):<span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.3}}>Nessuna partita</span>}</section>
    {Poi.length>0?<section data-cpm="poi2795" style={{..._carta2795,padding:"4px 14px"}}>{mostra.map((m,i)=>riga(m,i))}</section>:<p style={{margin:0,..._carta2795,fontSize:FS.body,color:TINTE.sec}}>Non ci sono altre partite in programma.</p>}
    {(altre>0||tutte)&&tasto("altre2795",tutte,()=>setTutte(a=>!a),tutte?"Mostra solo le prossime cinque":altre===1?"E un'altra partita":"Altre "+altre+" partite fino a fine stagione")}
  </div>);}

/* ===== [giro 2796 · PO-3024/3025] «AFFARI» E «COPPE» DEL FILO =====
   Contratto e Offerte aprono con lo stato vero e la cosa da fare (svincolato, in scadenza, in prestito, mercato aperto o chiuso); Procuratore col
   compito della settimana; Staff e Proprietà con quello che hai e le porte verso il resto; Coppe con la prossima partita e una porta per coppa.
   I comandi sono QUELLI delle schede di sempre, trovati nell'albero gia' costruito in src/18 (data-cpm, id o key); le finestre del procuratore
   (Modal) si rendono sempre. FUORI2796 = i riquadri che qui si leggono in altra forma; un riquadro nuovo che nessuna pagina nomina compare in fondo
   alla prima pagina della sua scheda e fa cadere il guardiano. Solo col filo acceso; guardiano affari-2796. */
const VISTE2796={
  contr:{t:"Contratto",b:"Contratto"},merc:{t:"Offerte",b:"Offerte"},proc:{t:"Procuratore",b:"Procuratore"},conto:{t:"Conto",b:"Conto"},staff:{t:"Staff privato",b:"Staff"},prop:{t:"Proprietà",b:"Proprietà"},coppe:{t:"Coppe",b:"Coppe"},
  cessione:{t:"Lasciare il club",da:"merc",p:["agente-cessione"]},
  chiedi:{t:"Chiedigli",da:"proc",p:["agente-chiedi"]},piano:{t:"Piano e rapporto",da:"proc",p:["staff-consiglio"]},
  investi:{t:"Investimento",da:"conto",p:["uff-invest2466"]},
  accademia:{t:"Accademia",da:"prop"},compra:{t:"Da comprare",da:"prop",p:["uff-acquisti"]},voci:{t:"Cosa si dice di te",da:"prop"},
  nazionale:{t:"Coppa Nazionale",da:"coppe",b:"Coppa",p:["s24-coppa-nazionale-s-2","s24-capocannonieri-coppa-s"]},
  europa:{t:"Europa",da:"coppe",b:"Europa"},partite:{t:"Le tue partite",da:"europa"},marcatori:{t:"Marcatori",da:"europa",p:["s24-capocannonieri-europa-s"]},
  torneo:{t:"Con la Nazionale",da:"coppe",p:["s24-s"]},guida:{t:"Come funzionano",da:"coppe"},storico:{t:"Storico delle coppe",da:"coppe",p:["coppe340-storico"]}};
STAFF24.forEach(d=>{VISTE2796["s-"+d.k]={t:d.l,da:"staff"};});
const FUORI2796=["staff-patrimonio","uff-staff-privato","agente-mercato2466","s24-finestra-di-mercato-sett","s24-situazione-contratto","s24-stato-prestito","agente-task","s24-opinione-agente-offerta-atti","staff-procuratore","coppa-tabellone-2553"];
/* la pagina da mostrare: quella chiesta, se appartiene alla scheda aperta; altrimenti la prima della scheda */
const vista2796d=(tab,sub,v)=>{const base=tab==="coppe"?"coppe":sub,su=k=>VISTE2796[k].da?su(VISTE2796[k].da):k;return v&&VISTE2796[v]&&su(v)===base?v:base;};
function trova2796(x,f,out=[]){if(Array.isArray(x)){x.forEach(y=>trova2796(y,f,out));return out;}if(!React.isValidElement(x))return out;if(f(x)){out.push(x);return out;}return trova2796(x.props.children,f,out);}
const uno2796=(albero,k)=>trova2796(albero,x=>x.key===k||x.props.id===k||x.props["data-cpm"]===k)[0]||null;
/* un pezzo preso da dentro un riquadro: senza il filetto e i margini che aveva la' */
const sciolto2796=(el,st)=>el&&React.cloneElement(el,{style:{...el.props.style,borderTop:"none",marginTop:0,marginBottom:0,paddingTop:0,...st}});
function Decidi2796({t,s,tono,cpm,children}){return(<section data-cpm="decidi2796" data-stato={cpm} style={{..._carta2795,padding:"16px",border:"1px solid "+(tono==="male"?TH.txRed:tono==="ora"?TINTE.oro:TINTE.bordo),display:"flex",flexDirection:"column",gap:10}}>
  <span><span style={{display:"block",...fsTV(FS.h,FW.bold),lineHeight:1.12,overflowWrap:"break-word"}}>{t}</span>{s&&<span className="cpm-num" style={{display:"block",marginTop:6,fontSize:FS.body,color:TINTE.sec,lineHeight:1.45}}>{s}</span>}</span>{children}</section>);}
function Righe2796({r}){const R=r.filter(Boolean);return R.length?<section data-cpm="righe2796" style={{..._carta2795,padding:"4px 14px"}}>{R.map(([k,v,c],i)=><div key={k} style={{display:"flex",alignItems:"baseline",flexWrap:"wrap",columnGap:SP.md,padding:"9px 0",borderTop:i?"1px solid "+TINTE.bordo:"none",fontSize:FS.body,lineHeight:1.35}}><span style={{color:TINTE.sec,flex:"1 1 auto"}}>{k}</span><b className="cpm-num" style={{color:c||TINTE.testo,textAlign:"right",marginLeft:"auto"}}>{v}</b></div>)}</section>:null;}
function Affari2796({vista:v,albero,player,vai,apri,dati:d}){albero=disegni2798(albero);
  const pro=(player.proStatus||"u18")==="pro",k=player.contract||{},c=player.club||{},nc=c.n||c.name||"il club",ag=!!player.hasAgent,w=d.week,ln=player.loan,ferma=statoPausa913(player)==="ferma",addio=player.retireAnnounced===(player.season||1),conto=player.bankBalance||0;
  const P=id=>uno2796(albero,id),nudo=id=>{const e=P(id);return e&&<React.Fragment key={id}>{nudo2795(e)}</React.Fragment>;},carta=(kk,x,st)=>x&&<section key={kk} style={{..._carta2795,...st}}>{x}</section>,riapre=w<19?"alla settimana 19":"a inizio della prossima stagione";
  const fis=trova2796(albero,x=>x.type===Fisarmonica).map(x=>x.props.id),note=new Set(FUORI2796.concat(...Object.values(VISTE2796).map(x=>x.p||[]))),resto=fis.filter(x=>!note.has(x));
  if(typeof window!=="undefined"&&window.__CPM_V2796)window.__CPM_V2796={vista:v,pezzi:fis,resto};
  const finestre=trova2796(albero,x=>x.type===Modal),serve=(t,s)=><Decidi2796 cpm="senza" t={t} s={s}><Btn v="outline" fw onClick={()=>apri("agente","proc")}>Cerca un procuratore</Btn></Decidi2796>;
  const pagina=()=>{
    if(v==="contr"){
      if(!pro)return <Decidi2796 cpm="primavera" t="Sei nel settore giovanile" s={_g4050()?"A fine stagione firmi il primo contratto da professionista. Se convinci sali in prima squadra, altrimenti ti aspetta un posto da titolare in Lega B.":"Dopo due stagioni in Primavera arrivano le proposte per il primo contratto da professionista: più cresci, migliori saranno."}>{/* [giro 4050] */}
          <span data-cpm="strada2798" style={{display:"flex",gap:6}}>{(_g4050()?["Primavera","Primo contratto","Professionista"]:["Primo anno","Secondo anno","Contratto"]).map((n,i)=>{const o=_g4050()?0:Math.min(2,(player.u18Seasons||0)+1)-1;return <span key={n} style={{flex:"1 1 0",minWidth:0,textAlign:"center"}}><span style={{display:"block",height:8,borderRadius:RAD.pill,background:i===o?TINTE.oro:i<o?TINTE.verde:TINTE.tasto}}/><b style={{display:"block",marginTop:6,fontSize:FS.small,lineHeight:1.2,color:i===o?TINTE.oro:TINTE.sec}}>{n}</b></span>;})}</span>
          <span style={{display:"flex",gap:SP.sm,borderTop:"1px solid "+TINTE.bordo,paddingTop:12}}>{[[player.totalMatches|0,"presenza","presenze"],[player.totalGoals|0,"gol","gol"],[player.totalAssists|0,"assist","assist"]].map(x=><span key={x[2]} style={{flex:"1 1 0",minWidth:0,textAlign:"center"}}><b className="cpm-num" style={{display:"block",...fsTV(FS.display,FW.black)}}>{x[0]}</b><span style={{display:"block",marginTop:4,fontSize:FS.small,color:TINTE.sec}}>{x[0]===1?x[1]:x[2]}</span></span>)}</span></Decidi2796>;
      const an=d.seasonLeft|0,puo=(k.duration||2)<=1&&w<=35&&(player.renewalSeason||0)!==(player.season||1),bonus=Math.round((player.agentRenewalBonus||0)*100),prep=ag&&!d.compito&&bonus<30&&w<35,cerca=d.txOpen&&ag&&!player.windowOfferUsed;let su;
      const off=d.offerta&&d.offerta.o;
      if(d.scaduto)su=ferma?<Decidi2796 cpm="ferma" t="Anno fermo" s={"Hai scelto di fermarti. Si riparte nella stagione "+((player.season||1)+1)+"."}/>:
        <Decidi2796 cpm="svincolato" tono="male" t="Sei senza contratto" s={"Finché non firmi non giochi. "+(off?((off.club&&off.club.n)||"Un club")+" ti ha fatto un'offerta: rispondi prima della settimana "+d.offerta.scad+".":"Puoi rinnovare con "+nc+(cerca?" o cercare un'altra squadra: il mercato è aperto.":d.txOpen?". Il giro di mercato l'hai già fatto, ma altre offerte possono arrivare.":". Per un'altra squadra il mercato riapre "+riapre+"."))}>
          {off&&<Btn data-cpm="rispondi2796" v="outline" fw onClick={()=>d.rispondi(off)}>Guarda l'offerta</Btn>}<Btn data-cpm="tratta2796" v={off?"ghost":"outline"} fw onClick={d.tratta}>{"Tratta con "+nc}</Btn>{cerca&&!off&&<Btn data-cpm="altrove2796" v="ghost" fw onClick={()=>apri("agente","merc")}>Cerca un'altra squadra</Btn>}</Decidi2796>;
      else if(ln){const ty=ln.type||"prestito",madre=(ln.parentClub&&ln.parentClub.n)||"club proprietario",torni="torni "+artClub1426(madre,"a");su=<Decidi2796 cpm="prestito" t={"In prestito dal "+madre} s={"Adesso non c'è niente da firmare. A fine stagione "+(ty==="prestito con obbligo"?"resti se scatta l'obbligo di riscatto, altrimenti "+torni:ty==="prestito con opzione"?"resti se il club ti riscatta, altrimenti "+torni:torni)+"."}/>;}
      else if(addio)su=<Decidi2796 cpm="addio" t="È la tua ultima stagione" s="Hai annunciato il ritiro: non c'è più niente da firmare."/>;
      else if(puo)su=<Decidi2796 cpm="scadenza" tono="ora" t="Puoi trattare il rinnovo" s={(w<35?"Puoi rinnovare fino alla settimana 35, "+(35-w===1?"ne manca una":"ne mancano "+(35-w))+".":"È l'ultima settimana per rinnovare.")+(an<=0?" Dopo resti senza contratto.":"")+(prep?" Se prima il procuratore lo prepara, l'offerta sale del 10%.":"")}>
          <Btn data-cpm="tratta2796" v="outline" fw onClick={d.tratta}>Tratta il rinnovo</Btn>{prep&&<Btn data-cpm="prepara2796" v="ghost" fw onClick={d.assegna}>Prima fallo preparare</Btn>}{d.compito&&d.compito.k==="rinnovo"&&<span style={{fontSize:FS.small,color:TH.txGreen,lineHeight:1.4}}>Il procuratore lo sta preparando: l'offerta sale dalla prossima settimana.</span>}</Decidi2796>;
      else if(an<=0)su=<Decidi2796 cpm="chiusa" tono="male" t={w>35?"Rinnovo non più possibile":"Il rinnovo per ora è chiuso"} s={w>35?"Il tempo per rinnovare è finito. A fine stagione sei libero: potrai trattare col club o firmare altrove.":"Per questa stagione la trattativa è chiusa."}/>;
      else if(d.sottopagato)su=<Decidi2796 cpm="sottopagato" tono="ora" t="Meriti di più" s={"Altrove ti pagherebbero meglio. Il rinnovo si tratta nell'ultimo anno; prima, per guadagnare di più serve un'offerta."}><Btn v="outline" fw onClick={()=>apri("agente","merc")}>Vai alle offerte</Btn></Decidi2796>;
      else su=<Decidi2796 cpm="posto" t="Tutto a posto" s="Non c'è niente da firmare. Del rinnovo si parla nell'ultimo anno."/>;
      const sett=x=>fmtEuro23(x)+" a settimana",altrove=_ovrToWageWeekly133(player.ovr||65,c.p||60),tot=Math.max(1,k.duration||1,an+1),qui=ln?ln.parentClub||c:c,mx=Math.max(d.wage,altrove,1),barre=[["Tu",d.wage,TINTE.oro],["Altrove",altrove,d.sottopagato?TINTE.verde:TINTE.sec]];
      return <>{su}<section data-cpm="paga2798" style={{..._carta2795,padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>
          <span style={{display:"flex",alignItems:"center",gap:SP.md}}><TeamBadge team={c} size={48}/><span style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",fontSize:FS.small,color:TINTE.sec}}>{d.scaduto?"Il tuo ultimo stipendio":"Il tuo stipendio"}</span>
            <b className="cpm-num" data-cpm="stipendio2798" style={{display:"block",...fsTV(FS.display,FW.black),lineHeight:1.1,overflowWrap:"break-word"}}>{fmtEuro23(d.wage)}</b><span style={{display:"block",fontSize:FS.small,color:TINTE.sec}}>a settimana</span></span></span>
          <span data-cpm="altrove2798" style={{display:"flex",flexDirection:"column",gap:7}}><span style={{fontSize:FS.body,lineHeight:1.35}}>{Math.abs(altrove-d.wage)<=mx*0.05?"Altrove prenderesti più o meno lo stesso":altrove>d.wage?"Altrove prenderesti di più":"Altrove prenderesti di meno"}</span>{barre.map(([n,x,col])=><span key={n} style={{display:"flex",alignItems:"center",gap:SP.sm,fontSize:FS.small}}><span style={{width:"4.2em",color:TINTE.sec,flexShrink:0}}>{n}</span><span style={{flex:"1 1 0",height:10,borderRadius:RAD.pill,background:TINTE.tasto,overflow:"hidden"}}><span style={{display:"block",height:"100%",width:Math.max(3,x/mx*100)+"%",background:col,borderRadius:RAD.pill}}/></span><b className="cpm-num" style={{flexShrink:0,minWidth:"5.5em",textAlign:"right"}}>{fmtEuro23(x)}</b></span>)}</span>
          {!d.scaduto&&!ln&&an>=0&&<span data-cpm="scade2798" style={{display:"flex",flexDirection:"column",gap:7,borderTop:"1px solid "+TINTE.bordo,paddingTop:12}}><span style={{fontSize:FS.body,lineHeight:1.35}}>{an===0?<b style={{color:TINTE.oro}}>Scade alla fine di questa stagione</b>:<>Scade alla fine della stagione <b className="cpm-num">{d.expiresS}</b></>}</span>
            {tot>1&&tot<=8&&<span role="img" aria-label={"Stagione "+(tot-an)+" di "+tot} style={{display:"flex",gap:4}}>{Array.from({length:tot},(_,i)=>{const s=(player.season||1)-(tot-1-an)+i,ora=i===tot-1-an;return <span key={i} style={{flex:"1 1 0",minWidth:0}}><span style={{display:"block",height:8,borderRadius:RAD.pill,background:ora?TINTE.oro:i<tot-1-an?TINTE.sec:TINTE.tasto}}/><span className="cpm-num" style={{display:"block",marginTop:4,textAlign:"center",fontSize:FS.caption,color:ora?TINTE.oro:TINTE.sec,fontWeight:ora?FW.bold:FW.regular}}>{ora?"Adesso":"St. "+s}</span></span>;})}</span>}</span>}</section>
        <Righe2796 r={[ln&&((ln.untilSeason||1)-1>(player.season||1)?["Il prestito finisce a fine stagione",(ln.untilSeason||1)-1]:["Il prestito finisce","a fine stagione"]),ln&&ln.parentContract&&ln.parentContract.expiresAtSeason&&["Contratto col "+((ln.parentClub&&ln.parentClub.n)||"club proprietario"),"scade a fine stagione "+ln.parentContract.expiresAtSeason],ln&&ln.buyClause&&["Prezzo del riscatto",fmtEuro23(ln.buyClause)],ln&&(ln.minMatches||ln.type==="prestito con opzione")&&["Presenze per il riscatto",d.presenze>=(ln.minMatches||d.minOpz)?"raggiunte, "+d.presenze:d.presenze+" su "+(ln.minMatches||d.minOpz)],bonus>0&&["Preparato dal procuratore","+"+bonus+"%",TH.txGreen]]}/>
        {d.tetto>0&&!ln&&<p style={{margin:"0 2px",fontSize:FS.body,color:TINTE.sec,lineHeight:1.45}}>{"Sei pagato sopra il mercato: al rinnovo si partirà da circa "+sett(d.tetto)+"."}</p>}</>;}
    if(v==="merc"){
      if(!pro)return <Decidi2796 cpm="primavera" t="Ancora presto" s="Le offerte dei club arrivano da professionista. In Primavera conta farsi notare."/>;
      const fino=w<=5?5:23,off=d.offerta&&d.offerta.o;let su;
      if(off){const r=d.offerta.scad-w;su=<Decidi2796 cpm="offerta" tono="ora" t={((off.club&&off.club.n)||"Un club")+" ti vuole"} s={_eur49(off.wage||0)+" a settimana"+(off.duration?" per "+off.duration+(off.duration===1?" anno":" anni"):"")+(off.type?", "+off.type:"")+". "+(r>0?"Aspettano fino alla settimana "+d.offerta.scad+".":"Vogliono una risposta questa settimana.")}><Btn data-cpm="rispondi2796" v="outline" fw onClick={()=>d.rispondi(off)}>Guarda l'offerta</Btn></Decidi2796>;}
      else if(ferma)su=<Decidi2796 cpm="ferma" t="Anno fermo" s={"Nessun club ti cerca fino alla stagione "+((player.season||1)+1)+"."}/>;
      else if(ln)su=<Decidi2796 cpm="prestito" t="Ferme fino a fine stagione" s="Finché sei in prestito gli altri club non possono farti offerte."/>;
      else if(addio)su=<Decidi2796 cpm="addio" t="Nessuna offerta" s="Hai annunciato il ritiro a fine stagione: i club non ti cercano più."/>;
      else if(!ag)su=serve(d.scaduto?"Sei senza squadra":"Nessuno ti cerca squadra","È il procuratore che fa girare il tuo nome. "+(d.txOpen?"Il mercato è aperto fino alla settimana "+fino+".":"Il mercato riapre "+riapre+"."));
      else if(d.txOpen&&!player.windowOfferUsed)su=<Decidi2796 cpm="aperto" tono="ora" t={d.scaduto?"Trovati una squadra":"Il mercato è aperto"} s={(d.scaduto?"Il mercato è aperto fino":"Hai tempo fino")+" alla settimana "+fino+". Il procuratore può far girare il tuo nome una volta sola: se un club è interessato, l'offerta arriva subito."}><Btn data-cpm="cerca2796" v="outline" fw onClick={d.cerca}>Fai girare il nome</Btn>{d.scaduto&&<Btn data-cpm="resta2796" v="ghost" fw onClick={()=>apri("agente","contr")}>{"O rinnova con "+nc}</Btn>}</Decidi2796>;
      else if(d.txOpen)su=<Decidi2796 cpm="cercato" t="Il giro è già fatto" s={"Il procuratore ha già sentito i club. Fino alla settimana "+fino+" qualcuno può ancora farsi avanti; un nuovo giro si fa "+(w>=19?"in estate.":"a gennaio.")}>{d.scaduto&&<Btn data-cpm="resta2796" v="outline" fw onClick={()=>apri("agente","contr")}>{"Rinnova con "+nc}</Btn>}</Decidi2796>;
      else su=<Decidi2796 cpm="chiuso" tono={d.scaduto?"male":null} t="Il mercato è chiuso" s={"Riapre "+riapre+"."+(d.scaduto?" Fino ad allora puoi giocare solo se rinnovi con "+nc+".":"")}>{d.scaduto&&<Btn data-cpm="resta2796" v="outline" fw onClick={()=>apri("agente","contr")}>{"Rinnova con "+nc}</Btn>}</Decidi2796>;
      const tr=player.transferRequest,st=player.transferListed?"Sei in lista trasferimenti":tr&&tr.status==="pending"?"Il club sta valutando la richiesta":tr&&tr.status==="rejected"?"Il club ha detto no":"Chiedi al club di cederti";
      return <>{su}<Righe2796 r={[["Quanto vali",_eur49((player.value||0.5)*1e6)]]}/>{!d.scaduto&&(!ln||player.transferListed||player.transferRequest)&&(P("agente-cessione")||P("lista2796"))&&<Porte2794 voci={[{k:"cessione",t:"Lasciare il club",s:st,largo:1,f:()=>vai("cessione")}]}/>}{carta("voci",sciolto2796(P("voci2796")),{padding:"9px 14px"})}</>;}
    if(v==="cessione")return <>{sciolto2796(P("lista2796"),{padding:"12px 14px",paddingTop:12,borderRadius:RAD.lg})}{nudo("agente-cessione")}</>;
    if(v==="proc"){
      if(!ag)return P("nessuno2796");
      const nome=d.agentName,rap=player.agent&&agentRapportTier(player.agent.rapport),comp=sciolto2796(P("agente198-compito"),{paddingBottom:0}),pista=player.pistaAgente&&CLUBS.find(x=>x.id===player.pistaAgente.id);
      return <>{!d.proposta&&<section data-cpm="chi2796" style={{..._carta2795,display:"flex",flexDirection:"column",gap:8}}><span style={{display:"flex",alignItems:"center",gap:SP.md}}><Figurina tipo="procuratore" chiave={nome} larg={44}/><span style={{minWidth:0}}><span style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.2}}>{nome}</span>{rap&&<span style={{display:"block",fontSize:FS.small,color:rap==="conflittuale"?TH.txRed:TINTE.sec}}>{"Rapporto "+rap}</span>}</span></span>
          {sciolto2796(P("temi2796"))||<span style={{fontSize:FS.body,lineHeight:1.45}}>{"«"+d.discorso+"»"}</span>}</section>}
        {d.compito?<Decidi2796 cpm="compito" t={"Lavora a: "+d.compito.l.toLowerCase()} s={d.compito.d+". Il risultato arriva quando avanzi la settimana."}/>:carta("compito",comp,{border:"1px solid "+TINTE.oro})}
        <Porte2794 voci={[P("agente-chiedi")&&{k:"chiedi",t:"Chiedigli",s:pista?"Pista aperta: "+pista.n:"Cosa vorresti",f:()=>vai("chiedi")},P("staff-consiglio")&&{k:"piano",t:"Piano e rapporto",largo:P("agente-chiedi")?0:1,s:"Obiettivo e intesa",f:()=>vai("piano")}]}/></>;}
    if(v==="chiedi")return nudo("agente-chiedi");
    if(v==="piano")return <>{carta("piano",P("piano2796")&&sciolto2796(P("piano2796"),{background:"transparent",border:"none",padding:0}))}{carta("dice",<>{P("temi2796")&&<span style={{display:"block",fontSize:FS.body,lineHeight:1.45,marginBottom:6}}>{"«"+d.discorso+"»"}</span>}{sciolto2796(P("verso2796"))}{sciolto2796(P("rotto2796"),{marginTop:8,padding:"9px 10px"})}</>)}{P("proc2468")?carta("rapporto",sciolto2796(P("proc2468"))):nudo("staff-procuratore")}</>;
    if(v==="conto")return <>{nudo("staff-patrimonio")}{P("uff-invest2466")&&(()=>{const iv=player.invest24;return <Porte2794 voci={[{k:"investi",largo:1,t:"Investimento",s:iv&&iv.amt>0?_eur49(iv.amt)+" al lavoro fino a fine stagione":quarto659(conto)<10000?"Serve un conto di almeno 40 mila euro":"Puoi far lavorare "+_eur49(quarto659(conto)),f:()=>vai("investi")}]}/>;})()}</>;
    if(v==="investi")return nudo("uff-invest2466");
    if(v==="staff"){const tot=staffCostTot24(player);return <><p className="cpm-num" style={{margin:"0 2px",fontSize:FS.body,color:TINTE.sec,lineHeight:1.45}}>{tot>0?<>In tutto ti costano <b style={{color:TINTE.testo}}>{_eur49(tot)}</b> a settimana.</>:"Persone che paghi tu, ogni settimana, per rendere di più."}</p>
        <Porte2794 voci={STAFF24.map(x=>{const lv=staffLv24(player,x.k),m=Math.max(1,Math.min(3,(player[x.lv]|0)||1));return {k:"s-"+x.k,t:x.l,largo:1,oro:lv>0,s:lv?"Livello "+lv+" su 3, "+_eur49(staffCost24(player,x.k))+" a settimana. "+((x.k==="perkTrainer"&&trainerFx281(player,lv))||x.fx[lv-1]).split(" · ")[0]:"Non lavora per te. Da "+_eur49(staffCost24(player,x.k,m))+" a settimana",f:()=>vai("s-"+x.k)};})}/></>;}
    if(v.slice(0,2)==="s-")return sciolto2796(P("staff24-"+v.slice(2)),{padding:"12px 14px",paddingTop:12,borderRadius:RAD.lg});
    if(v==="prop"){const R=beniRighe759(player),miei=R.filter(x=>x.own),vend=R.filter(x=>!x.own),ok=vend.filter(x=>beneComprabile759(player,x.d)).length,ac=player.academy24,co=academyCost24(player);
      return <>{miei.length?<section data-cpm="miei2796" style={{..._carta2795,padding:"4px 14px"}}>{miei.map((x,i)=><div key={x.d.k} style={{display:"flex",alignItems:"baseline",gap:SP.sm,padding:"9px 0",borderTop:i?"1px solid "+TINTE.bordo:"none",lineHeight:1.35}}><span aria-hidden="true" style={{alignSelf:"center"}}>{disegni2798(x.d.e)}</span><span style={{minWidth:0}}><b style={{display:"block",fontSize:FS.body}}>{x.d.l}</b><span style={{fontSize:FS.small,color:TINTE.sec}}>{x.d.fx}</span></span></div>)}</section>
          :<Decidi2796 cpm="niente" t="Niente di tuo, per ora" s="Quello che compri cambia come ti vedono i tifosi, il mister e la stampa."/>}
        <Porte2794 voci={[{k:"accademia",t:"Accademia",s:!ac?"Un vivaio col tuo nome, "+_eur49(co.found):ac.paused?"In pausa":(ac.tot|0)+((ac.tot|0)===1?" ragazzo uscito":" ragazzi usciti"),f:()=>vai("accademia")},
          vend.length>0&&{k:"compra",t:"Da comprare",s:ok?ok+" alla tua portata":"Oggi niente alla tua portata",f:()=>vai("compra")},P("beni281-reazioni")&&{k:"voci",largo:1,t:"Cosa si dice di te",s:"Stampa e mister sul tuo stile di vita",f:()=>vai("voci")}]}/></>;}
    if(v==="accademia")return carta("accademia",sciolto2796(P("accademia24")));
    if(v==="voci")return carta("voci",sciolto2796(P("beni281-reazioni")));
    if(v==="compra"){const L=trova2796(albero,x=>/^bene24-/.test(x.props["data-cpm"]||"")&&x.props["data-own"]===0);return carta("compra",L.map((x,i)=>React.cloneElement(x,{style:{...x.props.style,padding:"10px 0",borderTop:i?"1px solid "+TINTE.bordo:"none"}})),{padding:"4px 14px"});}
    return null;};
  return(<div className="f2796" data-cpm="affari2796" data-vista={v} style={{display:"flex",flexDirection:"column",gap:_sb(9),paddingBottom:_sb(SP.sm)}}>{pagina()}{!VISTE2796[v].da&&v!=="staff"&&v!=="prop"&&resto.map(nudo)}{finestre.map((x,i)=><React.Fragment key={"f"+i}>{x}</React.Fragment>)}</div>);}
function Coppe2796({vista:v,albero,player,vai,morta,turni,ex}){albero=disegni2798(albero);player=vela4026(player);
  const pro=(player.proStatus||"u18")==="pro",cup=player.cup,eu=player.euro&&player.euro.active?player.euro:null,em=player.euroMondiale&&player.euroMondiale.active?player.euroMondiale:null,w=player.week||1,P=id=>uno2796(albero,id),basso=t=>{t=String(t||"");return t.charAt(0).toLowerCase()+t.slice(1).replace(" di Finale"," di finale");};
  const fis=trova2796(albero,x=>x.type===Fisarmonica).map(x=>x.props.id),note=new Set(FUORI2796.concat(...Object.values(VISTE2796).map(x=>x.p||[]))),resto=fis.filter(x=>!note.has(x));
  if(typeof window!=="undefined"&&window.__CPM_V2796)window.__CPM_V2796={vista:v,pezzi:fis,resto};
  const nudo=id=>{const e=P(id);return e&&<React.Fragment key={id}>{nudo2795(e)}</React.Fragment>;},carta=(k,x)=>x&&<section key={k} style={_carta2795}>{x}</section>;
  const sCup=!cup?null:cup.champion?"L'hai vinta":cup.lasciata950?"Lasciata col trasferimento":ex?"Giocata col "+ex:cup.eliminated?"Eliminato "+_roundPrep91(turni[cup.round-1]||"").toLowerCase():"In corsa: "+basso(turni[cup.round]||"primo turno");
  const G=eu&&(eu.groupOpponents||[]).length?euroGroupTable(eu,player.club):[],pos=G.findIndex(x=>x.isPlayer)+1,gare=(eu&&eu.groupResults||[]).length,totG=(eu&&eu.groupOpponents||[]).length*2,nomeE=eu&&(EURO_NOME1665[eu.competition]||"Coppa europea");
  const sEu=!eu?null:eu.champion?"L'hai vinta":eu.phase==="eliminated"?"Eliminato":eu.phase==="group"?(gare?pos+"º nel girone, "+gare+(gare===1?" partita su ":" partite su ")+totG:"Girone, "+totG+" partite da giocare"):"In corsa: "+basso(KO_NOME659[eu.phase]||"eliminazione diretta");
  const sEm=!em?null:em.champion?"L'avete vinto":em.eliminated?"Eliminati":em.phase==="qualificazioni"?(q=>"Qualificazioni, gara "+q.g+" di "+q.tot)(qual1662(player,em)):em.qualified?"Fase a eliminazione":"Girone, "+(em.groupPts||0)+" punti";
  const pagina=()=>{
    if(v==="coppe"){const n=(player.calendar||[]).filter(m=>m&&!m.played&&m.week>=w&&["cup","euro","euro_group"].includes(m.type)&&!morta(m)).sort((a,b)=>a.week-b.week)[0];
      const voci=[pro&&cup&&{k:"nazionale",ico:"coppe",t:"Coppa Nazionale",s:sCup,f:()=>vai("nazionale")},eu&&{k:"europa",t:nomeE,s:sEu,f:()=>vai("europa")},em&&{k:"torneo",ico:"nazionale",t:em.type||"Nazionale",s:sEm,f:()=>vai("torneo")},P("coppe340-storico")&&{k:"storico",t:"Storico",s:"Chi ha vinto, anno per anno",f:()=>vai("storico")}].filter(Boolean);if(voci.length%2)voci[voci.length-1].largo=1;
      const sq=n&&(CLUBS.find(x=>x.id===n.opponentId)||CLUBS.find(x=>x.n===n.opponentName)),comp=n&&(n.type==="cup"?"Coppa Nazionale, "+basso(n.cupRoundName||turni[cup&&cup.round]||"turno"):nomeE+", "+(n.type==="euro_group"?"girone":basso(n.cupRoundName||KO_NOME659[n.euroPhase]||"eliminazione diretta")));
      const an=trova2796(albero,x=>x.type===AnteprimaSezione)[0];
      const lg=player.club&&player.club.lg,sec=LEAGUE_PAIRS.some(([u,l])=>l===lg),anno=(player.season||1)+1,eur=nx=>sec?"Per l'Europa serve prima la promozione.":"In Europa ci va chi chiude il campionato nei primi "+postiEuropa530(lg)+(nx?": vale per la stagione "+anno:"")+".";
      const n0=((player.calendar||[]).find(m=>m&&!m.played&&m.type==="cup"&&m.week>=w&&!morta(m))||{}).week;
      const fine=(cup&&cup.champion)||(eu&&eu.champion),via=cup&&cup.eliminated&&!ex&&!cup.lasciata950?_roundPrep91(turni[cup.round-1]||"").toLowerCase():"",viva=cup&&!cup.eliminated&&!cup.champion&&!cup.lasciata950&&!ex;
      return <>{an&&!pro?<><Decidi2796 cpm="anteprima" t="Le coppe arrivano da professionista" s="In Primavera si gioca solo il campionato. Col primo contratto da professionista si aprono queste:"/><Righe2796 r={[["Coppa Nazionale","quattro turni, dalla settimana "+coppaW728()[1]],["Coppe europee","se l'anno prima arrivate in alto"],["Nazionale","tornei in estate"]]}/><Porte2794 voci={[{k:"guida",largo:1,t:"Come funzionano",s:"Come ci si arriva, turno per turno",f:()=>vai("guida")}]}/></>
          :n?<section data-cpm="prossima2796" data-w={n.week} style={{..._carta2795,display:"flex",alignItems:"center",gap:SP.md,padding:"16px"}}>{sq&&<TeamBadge team={sq} size={48}/>}<span style={{flex:"1 1 0",minWidth:0}}><span className="cpm-num" style={{display:"block",fontSize:FS.small,color:TINTE.sec,fontWeight:FW.bold}}>{n.week===w?"Questa settimana":"Settimana "+n.week+(n.week-w===1?", la prossima":", fra "+(n.week-w))}</span>
            <span style={{display:"block",...fsTV(FS.h,FW.bold),lineHeight:1.15,marginTop:2,overflowWrap:"break-word"}}>{n.opponentName||"Avversario da sorteggiare"}</span><span style={{display:"block",fontSize:FS.body,color:TINTE.sec,lineHeight:1.4,marginTop:3}}>{(n.isHome!==false?"In casa":"Fuori casa")+". "+comp}</span></span></section>
          :!pro?null:viva?<Decidi2796 cpm="attesa" t={(x=>x.charAt(0).toUpperCase()+x.slice(1))(basso(turni[cup.round]||"Prossimo turno"))} s={"Sei ancora in corsa nella Coppa Nazionale. Si gioca alla settimana "+(n0||cup.nextWeek||coppaW728()[Math.min(4,cup.round||1)])+"."}/>
          :fine?<Decidi2796 cpm="ferme" t="Coppa in bacheca" s="Per questa stagione le tue coppe sono finite, e una l'hai alzata."/>
          :via?<Decidi2796 cpm="ferme" t={"Eliminato "+via} s={"La tua Coppa Nazionale è finita lì: si riparte nella stagione "+anno+". "+(eu?"Anche in Europa sei fuori.":eur(1))}/>
          :cup?<Decidi2796 cpm="ferme" t="Coppe finite per quest'anno" s={(ex||cup.lasciata950?"La Coppa Nazionale l'hai giocata con la maglia di prima: con questa si riparte nella stagione "+anno+". ":"")+(eu?"In Europa sei fuori.":eur(1))}/>
          :<Decidi2796 cpm="fuori" t="Quest'anno niente coppe" s={"La Coppa Nazionale si sorteggia a inizio stagione e adesso non ci sei: la giochi dalla stagione "+anno+". "+(eu?"In Europa sei fuori.":eur(1))}/>}
        {an&&pro&&<Porte2794 voci={[{k:"guida",largo:1,t:"Come funzionano",s:"Come ci si arriva, turno per turno",f:()=>vai("guida")}]}/>}
        {cup&&!ex&&!cup.lasciata950&&<section data-cpm="cammino2798" style={{..._carta2795,padding:"12px 14px"}}><span style={{display:"block",fontSize:FS.small,color:TINTE.sec,fontWeight:FW.bold,marginBottom:9}}>Il tuo cammino in Coppa Nazionale</span>
          <span style={{display:"flex",gap:6}}>{["Ottavi","Quarti","Semi\u00ADfinale","Finale"].map((n,i)=>{const r=(cup.results||[]).find(x=>x.round===i+1),fuori=cup.eliminated&&i+1===(cup.round||1)-1,fatto=!fuori&&(cup.champion||i+1<(cup.round||1)),ora=!cup.eliminated&&!cup.champion&&i+1===(cup.round||1),mai=cup.eliminated&&i+1>=(cup.round||1);
            return <span key={n} data-turno={i+1} data-st={fuori?"fuori":fatto?"fatto":ora?"ora":mai?"mai":"poi"} style={{flex:"1 1 0",minWidth:0,textAlign:"center",opacity:mai?0.55:1}}><span style={{display:"block",height:8,borderRadius:RAD.pill,background:fuori?TINTE.rosso:fatto?TINTE.verde:ora?TINTE.oro:TINTE.tasto}}/><b style={{display:"block",marginTop:6,fontSize:FS.small,lineHeight:1.2,color:ora?TINTE.oro:TINTE.testo,overflowWrap:"anywhere"}}>{n}</b>
              <span className="cpm-num" style={{display:"block",marginTop:2,fontSize:FS.small,lineHeight:1.25,color:TINTE.sec}}>{r?r.homeScore+"-"+r.awayScore:fatto?"passati":fuori?"fuori":mai?"–":"sett. "+(ora&&n0||cup.nextWeek&&ora&&cup.nextWeek||coppaW728()[i+1])}</span></span>;})}</span></section>}
        {voci.length>0&&<Porte2794 voci={voci}/>}{resto.map(id=>nudo(id))}</>;}
    if(v==="guida")return trova2796(albero,x=>x.type===AnteprimaSezione).map((x,i)=><React.Fragment key={i}>{x}</React.Fragment>);
    if(v==="nazionale")return <>{nudo("s24-coppa-nazionale-s-2")}{P("s24-capocannonieri-coppa-s")}</>;
    const part=carta("partite",P("partite2796")||P("ko2796"));
    if(v==="europa"){const gir=P("girone2796"),ko=eu&&eu.phase!=="group",mar=P("s24-capocannonieri-europa-s");return <><Decidi2796 cpm="europa" t={nomeE||"Europa"} s={sEu?sEu+".":""}/>{ko&&part?part:carta("girone",gir)}
        <Porte2794 voci={[part&&{k:"partite",t:ko?"Girone e partite":"Le tue partite",largo:mar?0:1,s:"Risultati e prossime",f:()=>vai("partite")},mar&&{k:"marcatori",t:"Marcatori",s:"Chi segna di più in coppa",f:()=>vai("marcatori")}]}/></>;}
    if(v==="partite")return <>{part}{eu&&eu.phase!=="group"&&carta("girone",P("girone2796"))}</>;
    if(v==="marcatori")return nudo("s24-capocannonieri-europa-s");
    if(v==="torneo")return nudo("s24-s");
    return nudo("coppe340-storico");};
  return(<div className="f2796" data-cpm="coppe2796" data-vista={v} style={{display:"flex",flexDirection:"column",gap:_sb(9),paddingBottom:_sb(SP.sm)}}><GruppoCtx235.Provider value={true}>{pagina()}</GruppoCtx235.Provider></div>);}

/* ===== [giri 3000-3004 · PO-3227-3231, Antonio 26/12 «Tutti wizard iniziali-guida devono essere rivisti»] I PRIMI PASSI NELLA GRAFICA DEL FILO.
   Una cosa alla volta, a tutto schermo: in alto il luogo disegnato e chi sei, in basso poche parole e un tasto solo.
   3000 creazione in due schermate (volto e nome · nazione, piede e il facoltativo) · 3001 provini: niente scheda prima della pre-partita, vigilia ed esito
   corti · 3002 offerte: si tocca un club, si firma in fondo · 3003 arrivo: benvenuto e apertura di stagione insieme · 3004 guida in partita piu' corta e
   una riga alla prima visita di Tu, Squadra e Affari. Vale solo col filo (`_F2794`): le schermate di prima restano per il banco. Chi ha una carriera
   avviata non vede niente di nuovo (tutorialDone). Rossi window.__CPM_NO_G3000 … 3004. Guardiano primi-passi-3000. */
function _g3000(n){try{return _F2794()&&!window["__CPM_NO_G"+n];}catch(_e){return false;}}
const _GRANATA3000={c:"#7a1f2b",c2:"#e8c98f"};
/* l'altezza che si vede davvero: con la tastiera aperta il tasto resta sopra i tasti */
function useAlto3000(){const vv=typeof window!=="undefined"&&window.visualViewport;const[h,setH]=useState(null);
  useEffect(()=>{if(!vv)return;const f=()=>{let z=1;for(let e=document.querySelector('[data-scena3000]');e;e=e.parentElement)z*=parseFloat(getComputedStyle(e).zoom)||1;/* il gioco ingrandisce la pagina sui telefoni: l'altezza va riportata alla sua misura */setH(vv.height<window.innerHeight-60?Math.floor(vv.height/z):null);};vv.addEventListener("resize",f);return()=>vv.removeEventListener("resize",f);},[]);// eslint-disable-line
  return h;}
/* la schermata: `sopra` = il disegno in primo piano (si restringe da solo), `children` = scelte, `piede` = il tasto */
/* [giro 3018 · PO-3245, Antonio 26/12 «Speluega bene il gioco. Introduci anche i cronisti e spiega bene» · «Devono fare un po' da Caronte»] LE DUE VOCI DELLA
   TELECRONACA FANNO DA GUIDA. La prima coppia di TELECRONISTI si presenta in due schermate dopo «Nuova carriera» (solo senza carriere salvate), poi parla in ogni
   passaggio (creazione, provini, offerte, arrivo, lezioni della prima partita), e' in telecronaca nei provini e nel debutto e saluta alla prima Home. Lui (0)
   racconta, lei (1) spiega. Rosso window.__CPM_NO_G3018. */
const _coppia3018=()=>[TELECRONISTI[0].v,TELECRONISTI[0].t];
const _tipo3018=n=>TELECRONISTE_F23.has(n)?"giornalista_f":"giornalista";
const Tondo3018=({chi,d=44})=>{const n=_coppia3018()[chi];return <span data-cpm="volto3018" data-chi={chi} style={{width:d,height:d,flexShrink:0,borderRadius:RAD.pill,overflow:"hidden",border:"2px solid "+TINTE.oro,background:"#2a3346",display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo={_tipo3018(n)} chiave={n} tinta="#2a3346" h={d}/></span>;};
/* [giro 3781 · PO-4008] LA TESTATA DEL FUMETTO e' una striscia della schermata di benvenuto: i riflettori, il pubblico e tutti e due i cronisti. Chi parla sta davanti e in luce, l'altro
   dietro, in ombra; al saluto sono in luce tutti e due. */
const Testata3781=({chi,duo,n,tot,h=74})=>{const N=_coppia3018(),c=(DI2797.player&&DI2797.player.club)||_GRANATA3000,busto=(i,su)=><span key={i} {...(su?{"data-cpm":"volto3018","data-chi":i}:{})} style={{display:"block",height:h,overflow:"visible",flexShrink:0,marginLeft:i?-Math.round(h*0.34):0,zIndex:su&&!duo?2:1,filter:su?"none":"brightness(.42) saturate(.7)",transform:su?"none":"scale(.9)",transformOrigin:"50% 100%"}}><Volto2797 sagoma tipo={_tipo3018(N[i])} chiave={N[i]} tinta="#2a3346" h={h}/></span>;
  return <div data-g2655="testata" style={{position:"relative",height:h+8,margin:"-1px -1px 0",overflow:"hidden",borderRadius:RAD.lg+"px "+RAD.lg+"px 0 0",display:"flex",alignItems:"flex-end",gap:SP.md,padding:"0 16px 0 10px",borderBottom:"2px solid "+TINTE.oro,background:"radial-gradient(150px 90px at 6% 0,rgba(255,244,214,.34),transparent 72%),radial-gradient(170px 100px at 98% 0,rgba(255,244,214,.26),transparent 72%),linear-gradient(180deg,rgba(6,8,14,.1),rgba(6,8,14,.72)),radial-gradient(circle,rgba(255,236,196,.26) 1.3px,transparent 1.9px) 0 0/11px 9px,"+tinta2797(c.c||"#7a1f2b")}}>
    <span aria-hidden="true" style={{display:"flex",alignItems:"flex-end",flexShrink:0}}>{[0,1].map(i=>busto(i,duo||i===chi))}</span>
    <span style={{flex:"1 1 0",minWidth:0,paddingBottom:10,textShadow:"0 1px 4px rgba(0,0,0,.7)"}}><b style={{display:"block",...fsTV(FS.title,FW.black),lineHeight:1.1,color:TINTE.testo,overflowWrap:"anywhere"}}>{duo?N.map(x=>x.split(" ")[0]).join(" e "):N[chi]}</b>
      <span data-g2655="conto" style={{display:"block",marginTop:3,fontSize:FS.small,fontWeight:FW.bold,color:TINTE.oro,visibility:tot>1?"visible":"hidden"}}>{n} di {tot}</span></span></div>;};
const Nome3018=({chi})=><div style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.oro,lineHeight:1.3}}>{_coppia3018()[chi]}</div>;
const Voce3018=({chi=0,children})=><div data-cpm="voce3018" style={{display:"flex",gap:10,alignItems:"flex-start",marginTop:SP.sm}}><Tondo3018 chi={chi} d={48}/><div style={{flex:1,minWidth:0}}><Nome3018 chi={chi}/><div style={{fontSize:FS.bodyLg,lineHeight:1.35,color:TINTE.testo}}>{children}</div></div></div>;
/* [giro 3926 · PO-4153, scelta di Antonio 30/12 «Sì, ovunque»] il benvenuto c'e' a ogni carriera nuova, anche con altre salvate; col rosso __CPM_NO_G3926 solo alla prima */
function serveBenvenuto3018(){try{return _g3000(3018)&&(_g3926()||!["cpm-v3","cpm-v3-s2","cpm-v3-s3"].some(k=>localStorage.getItem(k)));}catch(_e){return false;}}
function Benvenuto3018({onIndietro,onFine}){const[n,setN]=useState(0),c=_GRANATA3000,N=_coppia3018(),rif=useRef(null),[h,setH]=useState(0);
  React.useLayoutEffect(()=>{const e=rif.current;if(!e)return;const f=()=>setH(Math.max(0,Math.min(250,e.clientHeight,e.clientWidth*0.56)));f();if(typeof ResizeObserver==="undefined")return;const ro=new ResizeObserver(f);ro.observe(e);return()=>ro.disconnect();},[]);
  const sopra=<div ref={rif} style={{flex:"1 1 0",minHeight:0,width:"100%",display:"flex",alignItems:"flex-end",justifyContent:"center",...(_g3781()?{WebkitMaskImage:"linear-gradient(#000 calc(100% - 46px),transparent)",maskImage:"linear-gradient(#000 calc(100% - 46px),transparent)"}:{})}}>{h>40&&N.map((x,i)=><Volto2797 key={x} sagoma tipo={_tipo3018(x)} chiave={x} tinta="#2a3346" h={h} style={_g3781()?{margin:i?"0 0 0 "+-Math.round(h*0.15)+"px":0,zIndex:i?1:2,WebkitMaskImage:"linear-gradient("+(i?270:90)+"deg,transparent,#000 13%)",maskImage:"linear-gradient("+(i?270:90)+"deg,transparent,#000 13%)"}/* [giro 3781] spalla a spalla, senza il taglio dritto delle spalle ai lati */:{margin:"0 -6px",WebkitMaskImage:"linear-gradient(#000 82%,transparent)",maskImage:"linear-gradient(#000 82%,transparent)"}}/>)}</div>;
  const r=(ico,t,x)=><div style={{display:"flex",gap:SP.md,alignItems:"flex-start",padding:"8px 0",borderTop:"1px solid rgba(255,255,255,0.14)"}}><span style={{color:TINTE.oro,flexShrink:0,marginTop:1}}><Ico2797 k={ico} d={24}/></span><span style={{minWidth:0}}><b style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.25}}>{t}</b><span style={{display:"block",fontSize:FS.body,lineHeight:1.35}}>{x}</span></span></div>;
  const salta=<button type="button" data-cpm="salta3018" onClick={onFine} className="cpm-press cpm-focus" style={{minHeight:44,border:0,background:"none",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.body,fontWeight:FW.bold,cursor:"pointer"}}>Salta</button>;
  if(!n)return(<Scena3000 key="b0" cpm="benvenuto3018" dati={{"data-passo":0}} luogo="stadio" club={c} indietro={onIndietro} sopra={sopra} occhiello={"In diretta su "+TELECRONISTI[0].em} titolo="Benvenuto!"
    piede={<><Tasto3000 cpm="benvenuto3018-avanti" onClick={()=>setN(1)}>Piacere mio</Tasto3000>{salta}</>}>
    <Voce3018 chi={0}>Sono la voce delle tue partite: ti racconto la gara mentre si gioca.</Voce3018><Voce3018 chi={1}>{_g3758()?"E io ti spiego come si gioca, un passo alla volta. Siamo con te nei tuoi primi passi.":"E io te la spiego. Ti accompagniamo noi fino alla tua prima squadra."}</Voce3018></Scena3000>);
  return(<Scena3000 key="b1" cpm="benvenuto3018" dati={{"data-passo":1}} luogo="citta" club={c} indietro={()=>setN(0)} sopra={<Busto3000 chiave="avatar-0" tinta={c.c}/>} titolo="Il calciatore sei tu" chi={1} voce={_g3758()?"Non guidi una squadra: guidi un solo giocatore, dai 17 anni al ritiro.":"Non alleni una squadra: sei un giocatore, e vivi la sua carriera dalla Primavera."}
    piede={<><Tasto3000 cpm="benvenuto3018-crea" onClick={onFine}>Crea il tuo calciatore</Tasto3000></>}>
        {/* [giro 3758 · PO-3985, Antonio 29/12 «spiega meglio»] da dove si parte, cosa si decide, cosa succede fra due partite, dove si arriva */}
        {_g3758()?<div data-cpm="spiega3758" style={{marginTop:SP.xs}}>{r("cerca","Si parte dai provini","Tre partite davanti agli osservatori, poi scegli fra i club che ti vogliono.")}{r("fulmine","In partita","Quando la palla arriva a te il gioco si ferma e decidi tu: tiri, passi o dribbli.")}{r("spogliatoio","Tra una partita e l'altra","Ti alleni, riposi e firmi contratti. Più il mister si fida di te, più giochi.")}{r("coppe","Dove puoi arrivare","Prima squadra, Nazionale, Trofeo d'Oro.")}</div>
        :<div style={{marginTop:SP.md}}>{r("fulmine","In partita","Quando la palla arriva a te il gioco si ferma, e scegli tu la giocata.")}{r("spogliatoio","In settimana","Ti alleni, recuperi le forze e ti guadagni la fiducia del mister.")}{r("affari","Fuori dal campo","Firmi contratti, spendi i tuoi soldi e decidi come vivere.")}</div>}</Scena3000>);}
function Scena3000({cpm,luogo,club,passo,tot,indietro,occhiello,titolo,sotto,sopra,children,piede,z=60,dati,voce,chi,stretta}){const alto=useAlto3000(),c=club||_GRANATA3000;
  return(<div data-cpm={cpm} data-scena3000="1" {...(dati||{})} style={{position:"fixed",top:0,left:0,right:0,...(alto?{height:alto}:{bottom:0}),zIndex:z,background:sfondo2797(luogo,c),color:TINTE.testo,overflow:"hidden"}}>
    <div style={{height:"100%",maxWidth:480,margin:"0 auto",boxSizing:"border-box",padding:"calc(14px + env(safe-area-inset-top,0px)) 18px calc(14px + env(safe-area-inset-bottom,0px))",display:"flex",flexDirection:"column",overflowY:"auto"}}>
      <div style={{display:"flex",alignItems:"center",gap:SP.md,minHeight:44,flexShrink:0,paddingRight:56}}>
        {indietro&&<button type="button" data-cpm="indietro3000" onClick={indietro} aria-label="Indietro" className="cpm-press cpm-focus" style={{width:44,height:44,flexShrink:0,padding:0,borderRadius:RAD.pill,border:"1px solid rgba(255,255,255,0.22)",background:"rgba(10,12,18,0.6)",color:TINTE.testo,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>}
        {tot>1&&<span data-cpm="passi3000" role="img" aria-label={"Passo "+passo+" di "+tot} style={{display:"flex",gap:6,flex:1}}>{Array.from({length:tot},(_,i)=><i key={i} style={{flex:1,height:5,borderRadius:RAD.pill,background:i<passo?TINTE.oro:"rgba(255,255,255,0.28)"}}/>)}</span>}
      </div>
      <div style={{flex:"1 1 0",minHeight:alto||stretta?0:voce&&_g3000(3018)?"min(100px,7vh)":"min(120px,12vh)",display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"center",overflow:"hidden"}}>{sopra}</div>
      <div style={{flexShrink:0,position:"relative",zIndex:0}}>
        <i aria-hidden="true" style={{position:"absolute",zIndex:-1,left:-18,right:-18,top:-44,bottom:"calc(-14px - env(safe-area-inset-bottom,0px))",pointerEvents:"none",background:"linear-gradient(rgba(10,12,18,0),rgba(10,12,18,0.86) 84px)"}}/>
        {occhiello&&<div style={{...fsTV(FS.small,FW.bold),letterSpacing:"0.08em",textTransform:"uppercase",color:TINTE.oro,marginTop:SP.sm}}>{occhiello}</div>}
        {titolo&&<h1 style={{...fsTV(FS.display,FW.black),lineHeight:1.05,margin:"2px 0 0",color:TINTE.testo,overflowWrap:"anywhere"}}>{titolo}</h1>}
        {voce&&_g3000(3018)?<Voce3018 chi={chi}>{voce}</Voce3018>:sotto&&<p style={{fontSize:FS.bodyLg,lineHeight:1.4,margin:"6px 0 0",color:TINTE.testo}}>{sotto}</p>}
        {children}
        {piede&&<div style={{position:"sticky",bottom:0,zIndex:1,background:"linear-gradient(rgba(10,12,18,0),rgba(10,12,18,0.9) 14px)",paddingTop:SP.sm,marginTop:SP.sm,display:"flex",flexDirection:"column",gap:SP.sm}}>{piede}</div>}
      </div>
    </div></div>);}
const Tasto3000=({cpm,onClick,off,secondo,children,sotto,dati})=><button type="button" data-cpm={cpm} {...(dati||{})} onClick={onClick} disabled={!!off} className="cpm-press cpm-focus" style={{width:"100%",minHeight:secondo?48:58,padding:"9px 16px",borderRadius:RAD.lg,cursor:off?"default":"pointer",fontFamily:"inherit",...(secondo?{border:"1px solid rgba(255,255,255,0.24)",background:"rgba(16,20,29,0.66)",color:TINTE.testo,fontSize:FS.bodyLg,fontWeight:FW.semibold}:{border:0,background:off?TINTE.tasto:TINTE.testo,color:off?TINTE.sec:TINTE.bg,...fsTV(FS.title,FW.black),lineHeight:1.15})}}>{children}{sotto&&<span style={{display:"block",fontFamily:"'Barlow','Segoe UI',sans-serif",fontSize:FS.small,fontWeight:FW.medium,letterSpacing:0,textTransform:"none",lineHeight:1.3,marginTop:2,opacity:.85}}>{sotto}</span>}</button>;
const Busto3000=({chiave,voltoId,tinta,max=330})=>{const rif=useRef(null),[h,setH]=useState(0);
  React.useLayoutEffect(()=>{const e=rif.current;if(!e)return;const f=()=>setH(Math.max(0,Math.min(max,e.clientHeight,e.clientWidth)));f();if(typeof ResizeObserver==="undefined")return;const ro=new ResizeObserver(f);ro.observe(e);return()=>ro.disconnect();},[max]);
  return <div ref={rif} style={{flex:"1 1 0",minHeight:0,width:"100%",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>{h>(_g3000(3018)?64:40)&&<Volto2797 sagoma tipo="giocatore" chiave={chiave} voltoId={voltoId} tinta={tinta} h={h} style={{WebkitMaskImage:"linear-gradient(#000 82%,transparent)",maskImage:"linear-gradient(#000 82%,transparent)"}}/>}</div>;};
/* [giro 3094 · PO-3321] nei primi passi il volto resta dove si parla di te (creazione, fine dei provini); altrove la cosa: pallone o scarpini, il contratto, la tua maglia */
const _g3094=()=>_g3093()&&!(typeof window!=='undefined'&&window.__CPM_NO_G3094);
const Cosa3094=({c,club,max=230})=>{const rif=useRef(null),[h,setH]=useState(0);
  React.useLayoutEffect(()=>{const e=rif.current;if(!e)return;const f=()=>setH(Math.max(0,Math.min(max,e.clientHeight-10,e.clientWidth)));f();if(typeof ResizeObserver==="undefined")return;const ro=new ResizeObserver(f);ro.observe(e);return()=>ro.disconnect();},[max]);
  return <div ref={rif} data-cpm="cosa3094" style={{flex:"1 1 0",minHeight:0,width:"100%",display:"flex",alignItems:"center",justifyContent:"center"}}>{h>64&&<span className="cpm-rise"><Cosa2797 c={c} club={club} h={h}/></span>}</div>;};
/* il fischio finale: il volto quando hai lasciato il segno (gol, voto da 8, serata grande), altrimenti la partita. null = volto */
function fine3094(d){if(!_g3094()||d.tono==="grande"||d.gol>0||d.voto>=8)return null;if(d.voto==null)return{che:"lavagna"};if(d.assist>0)return{che:"scarpini"};if(d.tono==="vinta")return{che:"sciarpa"};return d.tono==="persa"?cosa3093("maglia",{...(DI2797.player||{}),name:d.nome}).cosa:{che:"pallone"};}
/* ---- 3000 · la creazione ---- */
/* [giro 3758 · PO-3985, Antonio 29/12 «non c'è modo di scorrere i volti»] UNA STRISCIA CHE SCORRE CON TUTTO: dito, rotella, trascinamento col mouse, frecce della tastiera e due
   tasti ai lati che ci sono solo se da quella parte c'e' altro. Il riquadro scelto (`scelto` = la sua posizione) si porta sempre al centro. */
function Striscia3758({cpm,nome,scelto,children}){const rif=useRef(null),tr=useRef(null),[q,setQ]=useState([false,false]);
  const guarda=()=>{const e=rif.current;if(!e)return;const a=e.scrollLeft>4,b=e.scrollLeft<e.scrollWidth-e.clientWidth-4;setQ(x=>x[0]===a&&x[1]===b?x:[a,b]);};
  const vai=(x,piano)=>{const e=rif.current;if(e)e.scrollTo({left:x,behavior:piano&&!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches)?"smooth":"auto"});};
  React.useEffect(()=>{const e=rif.current;if(!e)return;guarda();const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(guarda):null;if(ro)ro.observe(e);
    const ruota=v=>{if(v.ctrlKey||Math.abs(v.deltaY)<=Math.abs(v.deltaX))return;const p=e.scrollLeft;e.scrollLeft+=v.deltaMode===1?v.deltaY*32:v.deltaY;if(e.scrollLeft!==p)v.preventDefault();};e.addEventListener("wheel",ruota,{passive:false});
    return()=>{if(ro)ro.disconnect();e.removeEventListener("wheel",ruota);};},[]);
  const primo=useRef(true);React.useEffect(()=>{const e=rif.current,f=e&&e.children[scelto];if(!f)return;vai(f.offsetLeft-e.offsetLeft-(e.clientWidth-f.offsetWidth)/2,!primo.current);primo.current=false;},[scelto]);
  const giu=v=>{if(v.pointerType==="mouse"&&v.button===0)tr.current={x:v.clientX,s:rif.current.scrollLeft,m:false};},muovi=v=>{const t=tr.current;if(!t||t.fine)return;if(!v.buttons){tr.current=null;return;}const d=v.clientX-t.x;if(!t.m&&Math.abs(d)<6)return;t.m=true;rif.current.scrollLeft=t.s-d;};
  const su=()=>{const t=tr.current;if(!t)return;if(t.m){t.fine=true;setTimeout(()=>{if(tr.current===t)tr.current=null;},0);}else tr.current=null;};
  const tasti=v=>{const d=v.key==="ArrowRight"?1:v.key==="ArrowLeft"?-1:0;if(!d)return;const L=[...rif.current.children],i=L.indexOf(document.activeElement),f=L[i+d];if(i<0||!f)return;v.preventDefault();f.focus();};
  const lato=d=><button type="button" data-cpm={cpm+(d>0?"-dopo":"-prima")} aria-label={d>0?"Vedi altri a destra":"Vedi altri a sinistra"} onClick={()=>vai(rif.current.scrollLeft+d*rif.current.clientWidth*0.7,true)} className="cpm-press cpm-focus" style={{position:"absolute",top:0,bottom:0,[d>0?"right":"left"]:0,width:46,padding:0,border:0,cursor:"pointer",color:TINTE.oro,background:"none",display:"flex",alignItems:"center",justifyContent:d>0?"flex-end":"flex-start"}}><i aria-hidden="true" style={{position:"absolute",inset:0,background:"linear-gradient("+(d>0?"90deg":"270deg")+",rgba(10,12,18,0),rgba(10,12,18,0.94) 46%)"}}/><svg style={{position:"relative"}} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d>0?"M9 5l7 7-7 7":"M15 5l-7 7 7 7"}/></svg></button>;
  return <div data-cpm={cpm} style={{position:"relative",margin:"10px -18px 0"}}><div ref={rif} role="group" aria-label={nome} onScroll={guarda} onPointerDown={giu} onPointerMove={muovi} onPointerUp={su} onPointerLeave={su} onClickCapture={v=>{if(tr.current&&tr.current.fine){v.preventDefault();v.stopPropagation();}}} onDragStart={v=>v.preventDefault()} onKeyDown={tasti} style={{display:"flex",gap:6,overflowX:"auto",padding:"2px 18px 4px",scrollbarWidth:"none"}}>{children}</div>{q[0]&&lato(-1)}{q[1]&&lato(1)}</div>;}
function Crea3000({name,setName,max,cognome,padre,legacyBonus,nation,setNation,avatarId,setAvatarId,avs,volti,volto,voltoVar,setVoltoVar,piede,setPiede,fis,dreamClub,setDreamClub,challengeId,setChallengeId,onBack,go}){
  const[primo]=useState(serveBenvenuto3018),[passo,setPasso]=useState(primo&&(_g3926()||!padre&&!legacyBonus)?0:1),[apri,setApri]=useState(null),[cerca,setCerca]=useState(""),c=_GRANATA3000,ok=!!name.trim(),N=volti.length;
  React.useEffect(()=>{preparaVolti3003(true);},[]);React.useEffect(()=>{if(N>1&&_g3000(3003)&&VOLTI23.idx)[1,2,-1].forEach(d=>prendiVolto3003(voltoUrl("giocatore","avatar-"+avatarId,volti[((voltoVar+d)%N+N)%N])));},[avatarId,voltoVar,N]);/* [giro 3003] i volti accanto arrivano prima del tocco sulla freccia */
  const gira=d=>setVoltoVar(v=>((v+d)%N+N)%N);
  const freccia=(d,t)=><button type="button" data-cpm={"volto3000-"+(d>0?"dopo":"prima")} aria-label={t} onClick={()=>gira(d)} className="cpm-press cpm-focus" style={{position:"absolute",top:"50%",marginTop:-26,[d>0?"right":"left"]:0,width:52,height:52,padding:0,borderRadius:RAD.pill,border:"1px solid rgba(255,255,255,0.24)",background:"rgba(10,12,18,0.6)",color:TINTE.testo,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d>0?"M9 5l7 7-7 7":"M15 5l-7 7 7 7"}/></svg></button>;
  const sopra=<div style={{position:"relative",flex:"1 1 0",minHeight:0,width:"100%",display:"flex"}}><Busto3000 chiave={"avatar-"+avatarId} voltoId={volto} tinta={c.c}/>{passo===1&&N>1&&<>{freccia(-1,"Volto precedente")}{freccia(1,"Volto successivo")}</>}</div>;
  if(passo===0)return <Benvenuto3018 onIndietro={onBack} onFine={()=>setPasso(1)}/>;/* [giro 3018] */
  if(passo===1)return(<Scena3000 cpm="crea3000" dati={{"data-passo":1}} luogo="spogliatoio" club={c} passo={1} tot={2} chi={0} voce={padre?"Un cognome che conosco già. Adesso tocca a lui.":_g3758()?"Scegli il volto, poi scrivi nome e cognome. Il cognome lo griderò ai tuoi gol!":"Scegli il volto e scrivi il tuo nome: è quello che griderò ai tuoi gol."} indietro={onBack} sopra={sopra} titolo={padre?"Tuo figlio":"Chi sei?"}
    piede={<Tasto3000 cpm="crea-avanti-v2" off={!ok} onClick={()=>setPasso(2)}>{ok?"Avanti":padre?"Scrivi il suo nome":_g3758()?"Scrivi nome e cognome":"Scrivi il tuo nome"}</Tasto3000>}>
    {_g3758()?<Striscia3758 cpm="aspetti3000" nome="Aspetto" scelto={avs.findIndex(a=>a.id===avatarId)}>{avs.map(a=>{const sel=a.id===avatarId;return(<button key={a.id} type="button" aria-label={a.label} aria-pressed={sel} onClick={()=>{setAvatarId(a.id);setVoltoVar(0);}} className="cpm-press cpm-focus" style={{flexShrink:0,width:58,height:58,padding:0,overflow:"hidden",borderRadius:RAD.md,border:"2px solid "+(sel?TINTE.oro:"rgba(255,255,255,0.18)"),background:"rgba(16,20,29,0.7)",cursor:"pointer",display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo="giocatore" chiave={"avatar-"+a.id} voltoId={sel?volto:voltiCrea3758(a.id)[0]} tinta={c.c} h={54}/></button>);})}</Striscia3758>
    :<div data-cpm="aspetti3000" role="group" aria-label="Aspetto" style={{display:"flex",gap:6,overflowX:"auto",margin:"10px -18px 0",padding:"2px 18px 4px",scrollbarWidth:"none"}}>{avs.map(a=>{const sel=a.id===avatarId;return(<button key={a.id} type="button" aria-label={a.label} aria-pressed={sel} onClick={()=>{setAvatarId(a.id);setVoltoVar(0);}} className="cpm-press cpm-focus" style={{flexShrink:0,width:58,height:58,padding:0,overflow:"hidden",borderRadius:RAD.md,border:"2px solid "+(sel?TINTE.oro:"rgba(255,255,255,0.18)"),background:"rgba(16,20,29,0.7)",cursor:"pointer",display:"flex",alignItems:"flex-end",justifyContent:"center"}}><Volto2797 sagoma tipo="giocatore" chiave={"avatar-"+a.id} voltoId={sel?volto:null} tinta={c.c} h={54}/></button>);})}</div>}
    <style>{`#cpm-nome401:focus{border-color:${TINTE.oro}!important;box-shadow:none!important}`}</style>
    {_g3758()&&<label htmlFor="cpm-nome401" data-cpm="etichetta3758" style={{display:"block",marginTop:10,fontSize:FS.body,fontWeight:FW.bold,color:TINTE.testo}}>{padre?"Il nome di tuo figlio":"Nome e cognome"}</label>}
    <input id="cpm-nome401" name="cpm-hero-name" aria-label={_g3758()?undefined:"Il tuo nome"} autoCapitalize="words" value={name} maxLength={max} placeholder={_g3758()?(padre?"Es. Matteo":"Es. Matteo Bellini"):"Il tuo nome"} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" onChange={e=>setName(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();e.target.blur();}}}
      style={{width:"100%",boxSizing:"border-box",minHeight:56,marginTop:_g3758()?4:10,padding:"8px 16px",borderRadius:RAD.lg,border:"2px solid "+(ok?"rgba(255,255,255,0.3)":TINTE.oro),background:"rgba(10,12,18,0.82)",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.title,fontWeight:FW.bold,textAlign:"center"}}/>
    {_g3758()&&!padre&&<div data-cpm="maglia3758" aria-live="polite" style={{marginTop:6,minHeight:"1.35em",fontSize:FS.small,lineHeight:1.35,textAlign:"center",color:TINTE.testo}}>{!ok?"Il cognome va anche sulla maglia":name.length>=max?"È il nome più lungo che ci sta":<>{/\s\S/.test(name.trim())?"":"Manca il cognome. "}Sulla maglia: <b style={{color:TINTE.oro}}>{_surnBG(name).toUpperCase()}</b></>}</div>}
    {(padre||!_g3758()&&name.length>=max)&&<div style={{marginTop:6,fontSize:FS.small,textAlign:"center",color:TINTE.testo}}>{padre?<>Cognome: <b>{cognome}</b>, come tuo padre</>:"È il nome più lungo che ci sta"}</div>}
  </Scena3000>);
  const sfida=challengeId?CHALLENGES.find(x=>x.id===challengeId):null;
  const extra=(k,t,v,invito,nota)=><button type="button" data-cpm={"extra3000-"+k} onClick={()=>setApri(k)} className="cpm-press cpm-focus" style={{flex:invito?"1.7 1 0":"1 1 0",minWidth:0,minHeight:52,padding:"7px 12px",borderRadius:RAD.md,border:"1px solid "+(invito?TINTE.oro:"rgba(255,255,255,0.2)"),background:"rgba(16,20,29,0.66)",color:TINTE.testo,fontFamily:"inherit",textAlign:"left",cursor:"pointer"}}><span style={{display:"block",fontSize:FS.body,fontWeight:FW.bold,lineHeight:1.2}}>{t}</span><span style={{display:"block",fontSize:FS.small,lineHeight:1.25,color:v?TINTE.oro:TINTE.sec,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:v?"nowrap":"normal"}}>{v||invito||nota||"Facoltativo"}</span></button>;
  const et={display:"block",fontSize:FS.small,fontWeight:FW.bold,color:TINTE.testo,margin:"14px 0 6px"};
  return(<><Scena3000 cpm="crea3000" dati={{"data-passo":2}} luogo="citta" club={c} passo={2} tot={2} chi={1} voce="Il piede conta: con l'altro tiri e crossi peggio." indietro={()=>setPasso(1)} sopra={sopra} titolo={"Piacere, "+name.trim().split(/\s+/)[0]}
    piede={<Tasto3000 cpm="crea-inizia3000" dati={{"data-pesante213":""}} onClick={go} sotto="Tre partite davanti agli osservatori">Inizia i provini</Tasto3000>}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:SP.md}}>
      <label style={{minWidth:0}}><span style={et}>Nazionalità</span><select data-cpm="crea-nazione" value={nation} disabled={!!padre} onChange={e=>setNation(e.target.value)} style={{width:"100%",minHeight:50,padding:"8px 10px",borderRadius:RAD.md,border:"1px solid rgba(255,255,255,0.24)",background:TINTE.sup,color:TINTE.testo,fontFamily:"inherit",fontSize:FS.bodyLg,fontWeight:FW.bold}}>{NATIONS.map(n=><option key={n}>{n}</option>)}</select></label>
      {setPiede&&<div style={{minWidth:0}}><span style={et}>Piede preferito</span><div data-cpm="crea-piede369" role="group" aria-label="Piede preferito" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,padding:3,borderRadius:RAD.md,border:"1px solid rgba(255,255,255,0.24)",background:TINTE.sup}}>{[["L","Sinistro"],["R","Destro"]].map(([k,t])=>{const sel=piede===k;return <button key={k} type="button" data-piede={k} aria-pressed={sel} onClick={()=>setPiede(k)} className="cpm-press cpm-focus" style={{minHeight:44,padding:"0 2px",border:0,borderRadius:RAD.sm,background:sel?TINTE.testo:"transparent",color:sel?TINTE.bg:TINTE.testo,fontFamily:"inherit",fontSize:FS.body,fontWeight:FW.bold,cursor:"pointer"}}>{t}</button>;})}</div></div>}
    </div>
    <div style={{display:"flex",gap:SP.sm,marginTop:14}}>{extra("sogno","Squadra del cuore",dreamClub&&dreamClub.n,_g3758()?"L'agente punterà a portarti lì":"Il tuo agente partirà da qui")}{extra("sfida","Sfida in più",sfida&&sfida.name,null,_g3758()?"Se ti va":null)}</div>
    {(padre||legacyBonus)&&<p data-cpm={padre?"figlio850-testa":undefined} style={{fontSize:FS.small,lineHeight:1.4,margin:"10px 0 0",color:TINTE.testo}}>{padre?"Figlio di "+padre.nome+", "+padre.gol+" gol in "+padre.presenze+" presenze.":"Eredità "+legacyBonus.label+"."}{legacyBonus&&legacyBonus.statBoost?" Parti con +"+legacyBonus.statBoost+" in tutti gli attributi.":""}</p>}
  </Scena3000>
  {apri==="sogno"&&<Modal open cpm="sogno3000" title="Squadra del cuore" onClose={()=>setApri(null)} quadro={{luogo:"stadio",chi:null,cinema:0}} footer={<Btn fw onClick={()=>setApri(null)}>{dreamClub?"Fatto":"Chiudi"}</Btn>}>
    <input aria-label="Cerca una squadra" value={cerca} onChange={e=>setCerca(e.target.value)} placeholder="Cerca una squadra" style={{width:"100%",boxSizing:"border-box",minHeight:46,padding:"8px 12px",borderRadius:RAD.md,border:"1px solid "+TINTE.bordo,background:TINTE.inc,color:TINTE.testo,fontFamily:"inherit",fontSize:FS.bodyLg,marginBottom:SP.sm}}/>
    <div data-cpm="sogni155" style={{height:270,overflowY:"auto",display:"flex",flexDirection:"column",gap:6}}>{CLUBS.filter(x=>!x.isU18&&(!cerca||(x.n+" "+x.a).toLowerCase().includes(cerca.toLowerCase()))).sort((a,b)=>b.p-a.p).map(x=>{const sel=dreamClub&&dreamClub.id===x.id;return(<button key={x.id} type="button" aria-pressed={!!sel} onClick={()=>setDreamClub(sel?null:x)} className="cpm-press cpm-focus" style={{flexShrink:0,minHeight:48,padding:"6px 12px",borderRadius:RAD.md,border:"2px solid "+(sel?TINTE.oro:"transparent"),background:TINTE.tasto,color:TINTE.testo,fontFamily:"inherit",cursor:"pointer",display:"flex",alignItems:"center",gap:SP.md,textAlign:"left"}}><TeamBadge team={x} size={30}/><b style={{flex:1,minWidth:0,fontSize:FS.body}}>{x.n}</b><span style={{fontSize:FS.small,color:TINTE.sec}}>{x.lg}</span></button>);})}</div></Modal>}
  {apri==="sfida"&&<Modal open cpm="sfida3000" title="Una sfida in più" onClose={()=>setApri(null)} quadro={{luogo:"campo",chi:null,cinema:0}} footer={<Btn fw onClick={()=>setApri(null)}>{sfida?"Fatto":"Chiudi"}</Btn>}>
    <div style={{display:"flex",flexDirection:"column",gap:6}}>{sfideScelta3775().map(x=>{const sel=challengeId===x.id;return(<button key={x.id} type="button" aria-pressed={sel} onClick={()=>setChallengeId(sel?null:x.id)} className="cpm-press cpm-focus" style={{padding:"10px 12px",borderRadius:RAD.md,border:"2px solid "+(sel?TINTE.oro:"transparent"),background:TINTE.tasto,color:TINTE.testo,fontFamily:"inherit",cursor:"pointer",textAlign:"left"}}><b style={{display:"block",fontSize:FS.body}}>{x.name}</b><span style={{display:"block",fontSize:FS.small,lineHeight:1.35}}>{x.desc}</span></button>);})}</div></Modal>}</>);
}
/* ---- 3001 · i provini: la vigilia e l'esito ---- */
const PROVINI3758=[/* i testi delle tre vigilie, tutti qui: voce del cronista, cosa ottieni */
  {voce:"Un provino è una partita di prova: i club mandano gli osservatori a cercare giocatori.",ottieni:"Dopo tre provini scegli fra i club che ti vogliono."},
  {voce:"Se hai poca energia, scegli la giocata più sicura: riesce più facilmente.",ottieni:"Dopo il prossimo provino arrivano i club."},
  {voce:"È l'ultima partita prima delle offerte. Fammi alzare la voce!",ottieni:"Finita questa, scegli il tuo club."}];
function Vigilia3001({n,casa,ospite,stadio,cielo,ora,onGioca,onSolo,testi,onStudia,guardia,torneo}){const nomi=["Primo provino","Secondo provino","Ultimo provino"];
  const chiaro=_g3758(),S=(t,tuo)=><div data-cpm={tuo?"tu3758":undefined} style={{flex:"1 1 0",minWidth:0,textAlign:"center"}}><div style={{display:"flex",justifyContent:"center",filter:"drop-shadow(0 8px 14px rgba(0,0,0,.5))"}}><TeamBadge team={t} size={torneo&&chiaro?76:104}/></div><div style={{...fsTV(FS.subhead,FW.bold),lineHeight:1.15,marginTop:10,color:TINTE.testo,overflowWrap:"anywhere"}}>{t.name||t.n}</div>{chiaro&&<span style={{display:"inline-block",fontSize:FS.small,fontWeight:FW.bold,lineHeight:1.3,marginTop:4,padding:"2px 10px",borderRadius:RAD.pill,background:tuo?TINTE.oro:"rgba(10,12,18,0.82)",color:tuo?TINTE.bg:TINTE.testo}}>{tuo?"La tua squadra":"Avversari"}</span>}</div>;
  /* [giro 3758 · PO-3985, Antonio 29/12 «spiega meglio»] cos'e' un provino, da che parte giochi, come ti fai notare, cosa ottieni, che differenza c'e' fra i due tasti */
  const riga=(t,x)=><div style={{display:"flex",gap:SP.sm,fontSize:FS.body,lineHeight:1.35,marginTop:4}}><b style={{width:92,flexShrink:0,color:TINTE.oro}}>{t}</b><span style={{minWidth:0}}>{x}</span></div>;
  return(<div onClickCapture={guardia}><Scena3000 cpm="vigilia3001" luogo="stadio" club={_GRANATA3000} passo={n+1} tot={3} occhiello={torneo?TORNEO3770+" · "+(n+1)+"ª giornata":nomi[n]||nomi[2]} titolo={["Fatti vedere","Lascia il segno","Convincili adesso"][n]||"Fatti vedere"}
    chi={n===1?1:0} voce={chiaro?PROVINI3758[Math.min(2,n)].voce:n===0?"Oggi ti raccontiamo noi. Gli osservatori guardano gol, assist e voto: dopo tre provini arrivano i club.":n===1?"Un consiglio: se hai poca energia, scegli la giocata più sicura. Contano ancora gol, assist e voto.":"Ultima occasione prima delle offerte. Fammi alzare la voce!"}
    sotto={n===0?"Gli osservatori guardano gol, assist e voto. Dopo tre provini arrivano i club.":n===1?"Gli osservatori sono tornati: contano ancora gol, assist e voto.":"È l'ultima occasione prima delle offerte."}
    sopra={<div style={{width:"100%",display:"flex",alignItems:"flex-start",gap:SP.sm,margin:"auto 0"}}>{S(casa,(casa||{}).id===GRANATA3017.id)}<span aria-hidden="true" style={{...fsTV(FS.h,FW.black),color:TINTE.oro,marginTop:38}}>VS</span>{S(ospite,(ospite||{}).id===GRANATA3017.id)}</div>}
    piede={<><Tasto3000 cpm="gioca-336" onClick={onGioca} sotto={chiaro?(n===0?"Consigliato: vedi tutta la gara e giochi le tue azioni.":"Vedi tutta la gara e giochi le tue azioni."):testi.gioca}>Gioca la partita</Tasto3000>
      {onSolo&&<Tasto3000 secondo cpm="solo-243" dati={{"data-pesante213":""}} onClick={onSolo} sotto={chiaro?"Più veloce: solo le tue azioni, una dopo l'altra.":testi.solo}>Gioca solo i momenti salienti</Tasto3000>}
      {onStudia&&<button type="button" data-cpm="analisi-392" onClick={onStudia} className="cpm-press cpm-focus" style={{minHeight:44,border:0,background:"none",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.body,fontWeight:FW.bold,cursor:"pointer"}}>Studia l'avversario ›</button>}</>}>
    {chiaro&&<div data-cpm="provino3758" style={{marginTop:SP.sm}}>{riga("Cosa fare","Segna, fai assist, prendi un bel voto.")}{riga("Cosa ottieni",PROVINI3758[Math.min(2,n)].ottieni)}</div>}
    {torneo&&<Girone3770 t={torneo}/>}
    <div style={{fontSize:FS.small,color:TINTE.testo,opacity:.85,marginTop:SP.sm}}>{[stadio,cielo,"ore "+ora].filter(Boolean).join(" · ")}</div></Scena3000></div>);}
/* ---- 3770 · PO-3997, Antonio 29/12 «i provini falli diventare un mini torneo, sempre stesse partite 3» ----
   TORNEO DELLE SELEZIONI: le tre avversarie dei provini e la Granata fanno un girone a quattro. L'eroe gioca le sue tre gare, l'altra gara di ogni giornata e'
   simulata (seme = nome, nazione e avversarie: riaprendo l'app i risultati non cambiano). A pari punti: differenza reti, gol fatti, scontro diretto, sorteggio.
   Le offerte NON leggono niente di qui: restano gol, assist e voto. Un salvataggio a meta' provini di prima (risultati senza punteggio della gara) finisce
   com'era cominciato, senza torneo. Uno stadio solo per le tre gare. Rosso window.__CPM_NO_G3770. Guardiano torneo-provini-3770. */
const TORNEO3770="Torneo delle Selezioni",CAL3770=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]]/* 0 = la Granata, 1-3 = le avversarie nell'ordine in cui le incontri */;
function torneo3770(chi,opps,res){if(!_g3000(3770)||!Array.isArray(opps)||opps.length!==3||(res||[]).some(r=>!r||!Number.isInteger(r.gf)||!Number.isInteger(r.gs)))return null;
  const sq=[GRANATA3017,...opps],seme=String((chi&&chi.name)||"")+"|"+String((chi&&chi.nation)||"")+"|"+opps.map(o=>o.id).join(),h=t=>(Math.abs(hashStr("torneo3770|"+seme+"|"+t))>>>0)||1;
  const gol=(r,m)=>{let k=0,p=Math.exp(-m),s=p;const u=r();while(u>s&&k<6){k++;p*=m/k;s+=p;}return k;};
  const altra=g=>{const[a,b]=CAL3770[g][1],r=seededRng(h("g"+g)),d=((sq[a].p||50)-(sq[b].p||50))*0.06;for(let i=0;i<5;i++)r();return[gol(r,Math.max(.4,1.35+d)),gol(r,Math.max(.4,1.35-d))];};
  const gare=l=>l.slice(0,3).flatMap((r,g)=>[[0,g+1,r.gf,r.gs],[...CAL3770[g][1],...altra(g)]]);
  const classifica=(l=res)=>{const G=gare(l),t=sq.map((s,i)=>({i,s,pt:0,g:0,gf:0,gs:0}));
    for(const[a,b,x,y]of G){const A=t[a],B=t[b];A.g++;B.g++;A.gf+=x;A.gs+=y;B.gf+=y;B.gs+=x;A.pt+=x>y?3:x===y?1:0;B.pt+=y>x?3:x===y?1:0;}
    const dir=(a,b)=>{const q=G.find(z=>(z[0]===a&&z[1]===b)||(z[0]===b&&z[1]===a));return q?(q[0]===a?q[3]-q[2]:q[2]-q[3]):0;};
    return t.sort((a,b)=>b.pt-a.pt||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||dir(a.i,b.i)||(G.length?h("s"+a.i)-h("s"+b.i):a.i-b.i));};
  const pos=l=>classifica(l).findIndex(x=>!x.i)+1,con=(c,o)=>[...res,{gf:c|0,gs:o|0}].slice(0,3);
  return{sq,n:res.length,altra:g=>{const[a,b]=CAL3770[g][1],[x,y]=altra(g);return{a:sq[a],b:sq[b],x,y};},classifica,pos,posCon:(c,o)=>pos(con(c,o)),vince:(c,o)=>res.length>=2&&pos(con(c,o))===1,stadio:STADIUMS[h("stadio")%STADIUMS.length]};}
if(typeof window!=="undefined")window.__CPM_TORNEO3770=torneo3770;/* solo collaudo */
/* la vigilia: le quattro squadre in ordine di classifica */
const Girone3770=({t})=>{const l=t.classifica();return(<div data-cpm="girone3770" style={{marginTop:SP.sm}}>
  <div style={{fontSize:FS.small,lineHeight:1.3,color:TINTE.testo}}>{t.n?"La classifica prima di giocare":"Quattro squadre, tre partite: vince chi fa più punti."}</div>
  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginTop:6}}>{l.map((r,i)=><div key={r.i} data-sq={r.s.id} data-pt={r.pt} title={r.s.n} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:5,minWidth:0,padding:"5px 4px",borderRadius:RAD.md,background:"rgba(16,20,29,0.72)",border:"1px solid "+(r.i?"rgba(255,255,255,0.14)":TINTE.oro)}}><TeamBadge team={r.s} size={28}/>{t.n>0&&<span style={{lineHeight:1.1}}><b className="cpm-num" style={{display:"block",fontSize:FS.bodyLg}}>{r.pt}</b><span style={{fontSize:FS.caption}}>{r.pt===1?"punto":"punti"}</span></span>}</div>)}</div></div>);};
/* la tabella, dopo ogni partita e alla fine */
const Classifica3770=({t,fitta})=>{const l=t.classifica(),q=t.n?t.altra(t.n-1):null,W={width:30,textAlign:"right"};return(<div data-cpm="classifica3770" style={{marginTop:SP.sm,borderRadius:RAD.md,background:"rgba(16,20,29,0.72)",border:"1px solid rgba(255,255,255,0.14)",padding:"4px 12px 6px"}}>
  <div style={{display:"flex",alignItems:"center",gap:SP.sm,minHeight:24,fontSize:FS.small,color:TINTE.sec}}><span style={{flex:1}}>{t.n>=3?"Classifica finale":"Classifica dopo la "+t.n+"ª giornata"}</span><span style={W} aria-label="Differenza reti">DR</span><span style={W} aria-label="Punti">Pt</span></div>
  {l.map((r,i)=>{const d=r.gf-r.gs;return <div key={r.i} data-sq={r.s.id} data-pt={r.pt} data-dr={d} style={{display:"flex",alignItems:"center",gap:SP.sm,minHeight:fitta?28:34,margin:"0 -8px",padding:"0 8px",borderRadius:RAD.sm,background:r.i?"none":"rgba(232,201,143,0.16)",fontSize:FS.body,fontWeight:r.i?FW.medium:FW.bold}}><b className="cpm-num" style={{width:12,color:i?TINTE.testo:TINTE.oro}}>{i+1}</b><TeamBadge team={r.s} size={22}/><span style={{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.s.n}</span><span className="cpm-num" style={W}>{(d>0?"+":"")+d}</span><b className="cpm-num" style={W}>{r.pt}</b></div>;})}
  {q&&<div data-cpm="altra3770" style={{marginTop:3,paddingTop:4,borderTop:"1px solid rgba(255,255,255,0.12)",fontSize:FS.small,lineHeight:1.3}}>{"Nell'altra partita: "+q.a.a+" "+q.x+"-"+q.y+" "+q.b.a}</div>}</div>);};
/* il finale: chi ha vinto. Dopo, il riepilogo di sempre e le offerte */
function Finale3770({t,onAvanti}){const l=t.classifica(),p=t.pos(),v=l[0],noi=l[p-1],pt=n=>n+(n===1?" punto":" punti");
  return(<Scena3000 cpm="finale3770" dati={{"data-pos":p}} luogo="stadio" club={p===1?GRANATA3017:v.s} passo={3} tot={3} occhiello={TORNEO3770} titolo={p===1?"Il torneo è vostro!":"Siete "+["","secondi","terzi","quarti"][p-1]} chi={0}
    sopra={<Cosa3094 c={{che:"coppetta"}} club={v.s} max={150}/>}
    sotto={p===1?"Avete chiuso primi con "+pt(noi.pt)+".":"Vince "+v.s.n+" con "+pt(v.pt)+"."}
    voce={(p===1?"Primi con "+pt(noi.pt)+": la coppa la alzate voi!":"Vince "+v.s.n+" con "+pt(v.pt)+", voi ne avete "+(noi.pt===1?"uno":noi.pt||"zero")+".")+" Ma i club hanno guardato te: contano i tuoi gol, i tuoi assist e il tuo voto."}
    piede={<Tasto3000 cpm="finale3770-avanti" onClick={onAvanti}>Vedi com'è andata a te</Tasto3000>}><Classifica3770 t={t}/></Scena3000>);}
function EsitoProvino3001({player,club,n,last,results,opps,titolo,misura,fine,guida,onAvanti,torneo}){const v=x=>String(x).replace(".",",");
  const dato=(t,x,k)=><div {...(k?{"data-g2655":k}:{})} style={{flex:"1 1 0",textAlign:"center",padding:torneo&&!fine?"6px 4px":"10px 4px",borderRadius:RAD.md,background:"rgba(16,20,29,0.72)",border:"1px solid rgba(255,255,255,0.14)"}}><b className="cpm-num" style={{display:"block",...fsTV(FS.displayLg,FW.black),lineHeight:1,color:TINTE.testo}}>{x}</b><span style={{fontSize:FS.small,color:TINTE.testo}}>{t}</span></div>;
  return(<><Scena3000 cpm="provino-post" dati={{"data-guida2655":guida.k||undefined}} luogo="stadio" club={club} passo={n} tot={3} sopra={_g3094()&&!fine?<Cosa3094 c={{che:(last.goals||0)>0?"pallone":"scarpini"}} club={club}/>:<Busto3000 chiave={player.name} voltoId={player.voltoEroe} tinta={club.c}/>}
    stretta={!!torneo&&!fine} occhiello={fine?"Provini finiti":"Provino "+n+" di 3 finito"} titolo={titolo} sotto={misura} chi={1} voce={(misura||"")+(n===1&&!fine&&!torneo?" Più alto è il voto, più i club ti notano.":"")}
    piede={<Tasto3000 cpm={fine?"provini-offerte":"provino-avanti3001"} dati={fine?undefined:{"data-g2655":"avanti"}} onClick={onAvanti}>{fine?"Vedi le offerte":n===1?"Vai al secondo provino":"Vai all'ultimo provino"}</Tasto3000>}>
    {fine?<div data-cpm="provini-riepilogo" style={{marginTop:SP.md,borderRadius:RAD.md,background:"rgba(16,20,29,0.72)",border:"1px solid rgba(255,255,255,0.14)",padding:"2px 14px"}}>{results.slice(0,3).map((r,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:SP.sm,minHeight:40,borderTop:i?"1px solid rgba(255,255,255,0.12)":0,fontSize:FS.body}}><span style={{flex:1,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{opps[i]?opps[i].n:"Provino "+(i+1)}</span><span className="cpm-num" style={{whiteSpace:"nowrap"}}>{(r.goals||0)+" gol, "+(r.assists||0)+" assist"}</span><b className="cpm-num" style={{minWidth:34,textAlign:"right",color:TINTE.oro}}>{v(r.rating)}</b></div>)}</div>
      :<div style={{display:"flex",gap:SP.sm,marginTop:SP.md}}>{dato("Gol",last.goals||0)}{dato("Assist",last.assists||0)}{dato("Voto",v(last.rating),"voto-finale")}</div>}
    {torneo&&!fine&&<Classifica3770 t={torneo} fitta/>}
  </Scena3000>{guida.nodo}</>);}
/* ---- 3002 · le offerte ---- */
function Offerte3002({player,offers,prom,top,sel,setSel,gol,media,forti,vivaio,onChoose}){const s=offers[sel]||offers[0],nome=c=>String(c.name||c.n).replace(_g4048()?/ (U18|Primavera)$/:/ U18$/,"");/* [giro 4048] «Primavera 1» e' gia' la riga sotto: col nome lungo tre offerte non stavano a 360x640 */
  const riga=(t,x)=><div style={{display:"flex",gap:SP.sm,fontSize:FS.body,lineHeight:1.4}}><span style={{width:72,flexShrink:0,color:TINTE.sec}}>{t}</span><span style={{minWidth:0}}>{x}</span></div>;
  return(<Scena3000 cpm="offerte3002" stretta={offers.length>2&&_g3000(3018)}/* [giro 3018] tre offerte a 360x640: la terza finiva sotto il tasto */ luogo="ufficio" club={{c:s.c,c2:s.c2}} sopra={_g3094()?<Cosa3094 c={{che:"contratto"}} club={s}/>:<Busto3000 chiave={player.name} voltoId={player.voltoEroe} tinta={s.c}/>} titolo={offers.length+" club ti vogliono"}
    sotto={gol+" gol e media "+media+" nei provini."+(forti?(_g4048()?" C'è anche una grande!":" Sono fra i più forti."):"")} chi={1} voce={forti&&_g4048()?"C'è anche una grande! Tocca un club e guarda se parti titolare.":"Tocca un club e guarda se parti titolare e quanto cresci."}
    piede={<Tasto3000 cpm="firma3002" dati={{"data-pesante213":""}} onClick={()=>onChoose(s,prom[offers.indexOf(s)])}>{"Firma con "+nome(s)}</Tasto3000>}>
    <div role="radiogroup" aria-label="Scegli il club" style={{display:"flex",flexDirection:"column",gap:SP.sm,marginTop:SP.md}}>{offers.map((c,i)=>{const on=i===offers.indexOf(s),p=prom[i];return(
      <button key={c.id} type="button" role="radio" aria-checked={on} data-cpm="offerta915" onClick={()=>setSel(i)} className="cpm-press cpm-focus" style={{width:"100%",padding:"10px 14px",borderRadius:RAD.lg,border:"2px solid "+(on?TINTE.oro:"rgba(255,255,255,0.16)"),background:on?"rgba(16,20,29,0.9)":"rgba(16,20,29,0.66)",color:TINTE.testo,fontFamily:"inherit",textAlign:"left",cursor:"pointer"}}>
        <span style={{display:"flex",alignItems:"center",gap:SP.md}}><TeamBadge team={c} size={on?54:offers.length>2?36:42}/><span style={{flex:1,minWidth:0}}><b style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15}}>{nome(c)}</b><span style={{display:"block",fontSize:FS.small,color:TINTE.testo,lineHeight:1.35}}>{c.lg+(vivaio&&c.id===vivaio?" · il club di tuo padre":"")}{i===top&&_g3000(3018)&&<b style={{color:TINTE.oro}}> · Il più forte</b>}</span></span>
          {i===top&&!_g3000(3018)&&<b style={{fontSize:FS.small,color:TINTE.oro,flexShrink:0}}>Il più forte</b>}</span>
        {on&&p&&<span style={{display:"block",marginTop:SP.sm,paddingTop:SP.sm,borderTop:"1px solid rgba(255,255,255,0.14)"}}>{riga("Tu",<b>{p.titolare?"Titolare dalla prima":"Parti dalla panchina"}</b>)}{p.mister&&riga("Mister",String(p.mister.name).replace(/^Mister /,"")+", "+String(p.mister.style||"").toLowerCase())}{p.stadio&&riga("Stadio",(p.stadio.cap||0).toLocaleString("it-IT")+" posti")}{riga("Crescita","+"+p.crescita+"% in allenamento")}</span>}
      </button>);})}</div></Scena3000>);}
/* ---- 3003 · l'arrivo: benvenuto e apertura di stagione in una schermata ---- */
function Arrivo3003({player,onParti,onPassi}){React.useEffect(()=>{try{AudioMgr.arrivo85(true);}catch(_e){}return()=>{try{AudioMgr.arrivo85(false);}catch(_e){}};},[]);/* [giro 3585] */const c=player.club||{},ob=(player.seasonObjectives||[]).slice(0,2);
  const r=(ico,t,x)=><div style={{display:"flex",gap:SP.md,alignItems:"flex-start",padding:"9px 0",borderTop:"1px solid rgba(255,255,255,0.14)"}}><span style={{color:TINTE.oro,flexShrink:0,marginTop:1}}><Ico2797 k={ico} d={24}/></span><span style={{minWidth:0}}><b style={{display:"block",fontSize:FS.bodyLg,lineHeight:1.25}}>{t}</b><span style={{display:"block",fontSize:FS.body,lineHeight:1.35}}>{x}</span></span></div>;
  return(<Scena3000 cpm="arrivo3003" z={9999} luogo="spogliatoio" club={c} sopra={_g3094()?<Cosa3094 c={cosa3093("maglia",player).cosa} club={c}/>:<Busto3000 chiave={player.name} tinta={c.c||"#8e1f33"}/>} occhiello={c.n||c.name} titolo={"Benvenuto, "+String(player.name||"").split(/\s+/)[0]} chi={0} voce="Ce l'hai fatta, hai una squadra! Ogni settimana ti alleni, prendi le tue decisioni e poi giochi."
    piede={_g3086()?<><Tasto3000 cpm="arrivo3003-passi" onClick={onPassi}>Inizia la stagione</Tasto3000><Tasto3000 secondo cpm="arrivo3003-via" onClick={onParti}>Veloce: vai subito alla Home</Tasto3000></>/* [giro 3086] */:<><Tasto3000 cpm="arrivo3003-via" onClick={onParti}>Inizia la stagione</Tasto3000><Tasto3000 secondo cpm="arrivo3003-passi" onClick={onPassi}>Prima scelgo maglia e presentazione</Tasto3000></>}>
    <div style={{marginTop:SP.md}}>{ob.length>0&&r("coppe","Il presidente ti chiede",ob.map(o=>o.label).join(" · "))}{r("spogliatoio","La tua maglia","Numero "+(player.jerseyNum||10))}{!_g3000(3018)&&r("fulmine","Cosa fare","Tocca sempre il tasto bianco in basso: è la tua prossima mossa.")}</div></Scena3000>);}
/* ---- 3004 · una riga alla prima visita di una scheda, solo nella prima stagione ---- */
const PRIMA3004={get tu(){return _g3000(3018)?"Qui ci sei tu. Più è alta la fiducia del mister, più spesso giochi dall'inizio.":"Qui ci sei tu: forma, attributi e storia.";},squadra:"Qui trovi classifica, calendario, coppe e compagni.",affari:"Qui ci sono contratto, offerte e soldi."};
function PrimaVisita3004({k,player}){const ch="cpm-prima3004-"+k,[su,setSu]=useState(()=>{try{return _g3000(3004)&&(player.season||1)===1&&(player.week||1)<=8&&player.tutorialDone===true&&localStorage.getItem(ch)!=="1";}catch(_e){return false;}});
  useEffect(()=>{if(su)try{localStorage.setItem(ch,"1");}catch(_e){}},[]);// eslint-disable-line
  if(!su||!PRIMA3004[k]||(_g3772()&&casaDi3926(player)))return null;/* [giro 3772] le schede le spiegano i cronisti */
  return(<div data-cpm="prima3004" style={{display:"flex",alignItems:"center",gap:SP.md,padding:"4px 4px 4px 14px",marginBottom:_sb(SP.sm),borderRadius:RAD.md,border:"1px solid "+TINTE.oro,background:TINTE.sup,color:TINTE.testo,fontSize:FS.body,lineHeight:1.35}}><span style={{flex:1}}>{PRIMA3004[k]}</span><button type="button" aria-label="Chiudi il suggerimento" onClick={()=>setSu(false)} className="cpm-press cpm-focus" style={{minWidth:44,minHeight:44,border:0,background:"none",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.title,cursor:"pointer"}}>×</button></div>);}
/* [giro 3019 · PO-3246 — Antonio 27/12 «La home dei provini è ancora questa??», «è proprio la grafica che è scadente rispetto al gioco»]
   IL TITOLO DI CHI NON HA ANCORA UNA CARRIERA: una scena vera del gioco a tutto schermo (le foto dell'apertura, gia' nel pacchetto e gia' in
   memoria dopo il primo avvio), il marchio grande, un solo tasto principale, i tre passi su una riga. Stesse voci di prima: Nuova carriera,
   Come si inizia, Crediti, Leggende, installazione, barra in basso. Non scorre a 384x758 ne' a 360x640. Finche' la foto non arriva si vede il
   cielo di notte: il tasto c'e' subito. Rosso window.__CPM_NO_G3019 = titolo di prima. */
/* [giro 4153, copertina · Antonio 2/1/2027 «spingi sull'immagine di copertina della schermata iniziale, è il biglietto da visita iniziale»; fra tre copertine ha scelto la 2] il 10 di spalle davanti alla curva: calciatore
   e stadio girati nel 3D del gioco, luci e coriandoli aggiunti al montaggio; il volto non si vede, quindi vale per qualsiasi calciatore. Ha un file suo (foto-3 resta al filmato) con l'impronta nel nome, perche' sw.js non riscarica un nome
   uguale; il numero finisce a VOLTO. Se non arriva torna la foto di prima. Rosso __CPM_NO_COPERTINA4153. */
const LOCANDINA4153="./assets/apertura/locandina-5a010c615b84.webp";
function Titolo3019({onVai,onCrediti,provini=null,carriera=null}){
  const VOLTO=0.425/* dove finisce il volto nella foto */,[ok,setOk]=useState(false),[mis,setMis]=useState(null);
  const rad=React.useRef(null),testi=React.useRef(null),vecchia=typeof _fo2995==='function'?_fo2995(3):"",[src,setSrc]=useState(_g4153()&&!window.__CPM_NO_COPERTINA4153?LOCANDINA4153:vecchia);
  /* la foto (648x1296) si alza quanto serve perche' il volto resti sopra il marchio: dipende da quanto spazio prendono i testi (telefono piccolo,
     testo grande, riga dell'installazione), quindi si misura e si rimisura quando cambia */
  React.useLayoutEffect(()=>{const f=()=>{try{const R=rad.current,T=testi.current;if(!R||!T)return;const n=[R.clientWidth,R.clientHeight,T.offsetTop].map(Math.round);setMis(p=>p&&p.every((x,i)=>x===n[i])?p:n);}catch(_e){}};
    f();const t=setTimeout(f,600);window.addEventListener("resize",f);let ro=null;try{ro=new ResizeObserver(f);ro.observe(testi.current);}catch(_e){}
    return()=>{clearTimeout(t);window.removeEventListener("resize",f);if(ro)ro.disconnect();};},[]);
  const L=mis?mis[0]:400,H=mis?mis[1]:760,su=mis?mis[2]:380,pc=L>=640,basso=H<660;
  const lf=pc?Math.max(L*0.5,H*0.62):L,af=lf*2,topF=pc?-af*0.09:Math.min(0,Math.max(-af*0.2,su-14-VOLTO*af));
  const om="0 2px 14px rgba(5,8,16,0.9)",dk=a=>"rgba(13,15,20,"+a+")";
  const kw=basso?(carriera?44:58):pc?84:66;
  const marchio=<div style={{textAlign:"center"}}>
    <div {...(_g401()?{role:"heading","aria-level":1,"aria-label":"Korward Elite","data-cpm":"home401-titolo"}:{})} style={{filter:"drop-shadow(0 3px 12px rgba(5,8,16,0.75))",lineHeight:1,whiteSpace:"nowrap"}}>
      <div style={{fontFamily:"'Barlow','Segoe UI',system-ui,-apple-system,Roboto,Arial,sans-serif",fontWeight:900,fontSize:kw,letterSpacing:-0.5,lineHeight:1,color:TINTE.testo}}>K<BallO em={0.74} va="-0.04em"/>rward</div>
      <div style={{fontFamily:"'KWScript','Segoe Script','Snell Roundhand','Apple Chancery',cursive",fontSize:Math.round(kw*0.74),lineHeight:1,letterSpacing:1,color:TINTE.oro,marginTop:-Math.round(kw*0.1)}}>Elite</div></div>
    {!carriera&&<div style={{fontSize:FS.body,fontWeight:FW.semibold,color:TINTE.testo,marginTop:basso?4:8,textShadow:om}}>Simulatore di carriera calcistica</div>}
    {!carriera&&<div style={{fontSize:FS.small,color:TINTE.testo,opacity:.85,marginTop:2,textShadow:om}}>Da promessa a leggenda</div>}</div>;
  return(<div ref={rad} data-cpm="titolo3019" data-foto={ok?1:0} style={{position:"fixed",inset:0,zIndex:1,overflow:"hidden",background:"radial-gradient(120% 60% at 50% 0%,#2a2350 0%,"+TINTE.bg+" 70%)"}}>
    <style>{`@keyframes t3019z{from{transform:scale(1.07)}to{transform:scale(1)}}@keyframes t3019s{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
      ${_g4153()?"":`.cpm-root .cpm-v2nav{background:transparent!important}.cpm-root .cpm-v2nav .cpm-nav-tabs{background:rgba(13,15,20,0.5)!important;border-color:rgba(255,255,255,0.1)!important}
      .cpm-root .cpm-v2nav .cpm-nav-tabs button.cpm-tab-act{background:transparent!important}.cpm-root .cpm-v2nav .cpm-nav-tabs button.cpm-tab-act::before{background:${TINTE.oro}!important}
      .cpm-root .cpm-v2nav .cpm-nav-tabs button div{color:${TINTE.testo}!important}`}
      @media (prefers-reduced-motion: reduce){[data-cpm="titolo3019"] *{animation:none!important}}`}</style>
    {pc&&<img src={src} alt="" aria-hidden="true" style={{position:"absolute",inset:"-6%",width:"112%",height:"112%",objectFit:"cover",filter:"blur(30px) brightness(.4)"}}/>}
    <div style={{position:"absolute",top:topF,height:af,width:lf,...(pc?{right:0,WebkitMaskImage:"linear-gradient(90deg,transparent 0%,#000 34%)",maskImage:"linear-gradient(90deg,transparent 0%,#000 34%)"}:{left:(L-lf)/2})}}>
      <img data-cpm="titolo3019-foto" src={src} alt="" fetchpriority="high" decoding="async" onLoad={()=>setOk(true)} onError={()=>{if(src!==vecchia)setSrc(vecchia);}} style={{display:"block",width:"100%",height:"100%",objectFit:"cover",transformOrigin:"50% 35%",opacity:ok?1:0,transition:"opacity .5s ease",animation:ok?"t3019z 7s cubic-bezier(.2,.6,.3,1) both":"none"}}/></div>
    {pc?<div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,"+dk(0.9)+" 0%,"+dk(0.75)+" 45%,"+dk(0)+" 75%)"}}/>:
      <div style={{position:"absolute",left:0,right:0,bottom:0,top:su-60,background:"linear-gradient(180deg,"+dk(0)+" 0px,"+dk(0.45)+" 70px,"+dk(0.88)+" 150px,"+dk(0.97)+" 250px,"+TINTE.bg+" 100%)"}}/>}
    <VersioneTestata269 col="rgba(255,255,255,0.85)" style={{position:"absolute",top:"calc("+(_g4153()?(basso?25:64):12)+"px + env(safe-area-inset-top, 0px))",right:pc?64:basso&&_g4153()?180:12,zIndex:1}}/>{/* [giro 4153] sotto la scelta della lingua; sui telefoni bassi fra audio e lingua, o finiva sul marchio */}
    {_g4153()&&<LinguaMenu/>}
    <div ref={testi} style={{position:"absolute",display:"flex",flexDirection:"column",gap:basso?10:16,...(pc?{left:"calc(50% - 350px)",width:400,padding:"0 20px",top:"50%",transform:"translateY(-50%)",gap:22}:{left:0,right:0,padding:"0 20px",bottom:"calc("+(_g4153()?(basso?84:94):basso?74:80)+"px + env(safe-area-inset-bottom, 0px))"}),...(carriera?{maxHeight:pc?"calc(100% - 40px)":"calc(100% - "+(basso?144:160)+"px)",overflowY:"auto",overflowX:"hidden",overscrollBehavior:"contain"}:{})}}>
      <div style={{animation:"t3019s .5s ease-out both"}}>{marchio}</div>
      {carriera}
      {!carriera&&!provini&&_g401()&&<ol data-cpm="home401-come" aria-label="Come si inizia" style={{listStyle:"none",margin:0,padding:0,display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:8}}>
        {["Crea il tuo calciatore","Gioca tre provini","Scegli il club"].map((t,i)=><li key={i} style={{display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:4,minWidth:0}}>
          <span aria-hidden="true" style={{fontFamily:"'Barlow Condensed','Barlow',sans-serif",fontSize:FS.title,fontWeight:800,lineHeight:1,color:TINTE.oro}}>{i+1}</span>
          <span style={{fontSize:FS.small,lineHeight:1.25,color:TINTE.testo,fontWeight:FW.semibold,textWrap:"balance"}}>{t}</span></li>)}</ol>}
      {provini&&<button data-cpm="provini4069" onClick={provini.fn} className="cpm-press cpm-focus" style={{width:"100%",minHeight:basso?54:60,padding:"12px 18px",border:"none",borderRadius:RAD.md,background:TINTE.testo,color:TINTE.bg,fontFamily:"'Barlow Condensed','Barlow',sans-serif",fontSize:FS.h,fontWeight:800,lineHeight:1.1,cursor:"pointer"}}>{provini.offerte?"Torna alle offerte dei club":"Riprendi i provini"}</button>}{/* [giro 4069] chi e' uscito dai provini li ritrova qui: al posto dei tre passi, e «Nuova carriera» diventa il secondo tasto */}
      {!carriera&&<button data-cpm="home-cta" data-main1535="1" onClick={onVai} className="cpm-press cpm-focus" style={{width:"100%",minHeight:basso?54:60,padding:"12px 18px",border:"none",borderRadius:RAD.md,background:TINTE.testo,color:TINTE.bg,fontFamily:"'Barlow Condensed','Barlow',sans-serif",fontSize:FS.h,fontWeight:800,lineHeight:1.1,cursor:"pointer",boxShadow:"0 12px 34px -12px rgba(232,180,74,0.65)",...(provini?{minHeight:48,background:"rgba(255,255,255,0.1)",color:TINTE.testo,fontSize:FS.bodyLg,boxShadow:"none"}:{})}}>Nuova carriera</button>}
      <PwaInstallBanner/><BottoneLeggende382/>
      {!carriera&&crediti238On()&&<button data-cpm="crediti254-pulsante" onClick={onCrediti} className="cpm-press cpm-focus" style={{alignSelf:"center",minHeight:44,margin:"-8px 0",padding:"0 20px",border:"none",background:"transparent",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.small,fontWeight:FW.semibold,cursor:"pointer"}}>Crediti</button>}
    </div></div>);}
/* [giro 4153 · PO-4380 — Antonio 1/1/2027 «La schermata iniziale non mi convince proprio», «Il menù è pure diverso»; scelta sulla scheda: «1 Locandina, subito»]
   CHI HA GIA' UNA CARRIERA VEDE LA STESSA LOCANDINA DI CHI COMINCIA (Titolo3019): l'ultima carriera giocata in una scheda coi colori del club e «Continua», le altre
   in righe come quelle di Opzioni, poi Nuova carriera, Salva una copia e Crediti; la barra in basso ha le icone come in carriera e la lingua si sceglie in alto. Prima c'erano
   lo stadio a forme piatte e tasti di un altro stile. Tre carriere col testo grande: la colonna scorre. Guardiano locandina-4153, rosso __CPM_NO_G4153 = schermata di prima. */
function _g4153(){return !(typeof window!=="undefined"&&window.__CPM_NO_G4153);}
Object.assign(ICO2797,{casaMenu:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",importa:"M12 4v10M8 10.500l4 4 4-4M5 19h14",piu:"M12 5v14M5 12h14",cestino:"M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"});
const clubMenu=s=>{const n=_renameClub6(s.club);return [...CLUBS,...U18_CLUBS,...U18_CLUBS_P2].find(c=>c.n===n)||{n,c:"#8e1f33",c2:"#f4f1ea",a:n.slice(0,3).toUpperCase()};};
const doveMenu=s=>s.retired?"Carriera conclusa, stagione "+s.season:"Stagione "+s.season+", settimana "+s.week;
function EliminaMenu({i,onNo,onSi}){return(<Modal open quadro={{cinema:0}} onClose={onNo} width={340} title="Eliminare il salvataggio?"><div style={{fontSize:FS.body,color:TH.text,lineHeight:1.45,marginBottom:SP.lg}}>I progressi della carriera nello slot {i+1} saranno persi per sempre.</div>
  <div style={{display:"flex",gap:SP.sm}}><Btn onClick={onNo} v="secondary" fw>Annulla</Btn><Btn onClick={onSi} v="danger" fw>Elimina</Btn></div></Modal>);}
/* [giro 4153, seguito] posti pieni: prima di partire si conferma col nome. La carriera vecchia resta nel telefono finche' la nuova non ha scelto il club (onChoose, src/19) */
function SostituisciMenu({nome,onNo,onSi}){return(<Modal open quadro={{cinema:0}} onClose={onNo} width={340} title={"Sostituire "+nome+"?"}><div data-cpm="sostituisci4153" style={{fontSize:FS.body,color:TH.text,lineHeight:1.45,marginBottom:SP.lg}}>Questa carriera resta finché non scegli il club di quella nuova. Da quel momento sarà persa per sempre.</div>
  <div style={{display:"flex",gap:SP.sm}}><Btn onClick={onNo} v="secondary" fw>Annulla</Btn><Btn onClick={onSi} v="danger" fw>Sostituisci</Btn></div></Modal>);}
/* la stessa forma delle scelte di Opzioni (Scelte3757) */
function LinguaMenu({style,corta}){return(<div data-cpm="lingua-menu" style={{position:"absolute",top:"calc(12px + env(safe-area-inset-top, 0px))",right:window.innerWidth>=640?64:12,zIndex:3,flexShrink:0,width:"max-content",minWidth:corta?102:158,...style}}>
  <Scelte3757 nome="Lingua" senzaLingua v={window.__CPM_LANG||"it"} f={vaiLingua3410} voci={[["it",corta?"IT":"Italiano",0,"Italiano"],["en",corta?"EN":"English",0,"English"]]}/></div>);}
const ContinuaMenu=({onClick,t="Continua",h=60,style,prima=true})=><button type="button" data-main1535={prima?"1":undefined} onClick={onClick} className="cpm-press cpm-focus" style={{width:"100%",minHeight:h,padding:"10px 18px",border:"none",borderRadius:RAD.md,background:TINTE.testo,color:TINTE.bg,...fsTV(FS.h,800),lineHeight:1.1,cursor:"pointer",...style}}>{t}</button>;
const CestinoMenu=({onClick,nome})=><button type="button" aria-label={"Elimina "+nome} onClick={onClick} className="cpm-press cpm-focus" style={{flexShrink:0,width:48,minHeight:48,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:RAD.md,border:"1px solid "+TINTE.bordo,background:TINTE.tasto,color:TINTE.sec,cursor:"pointer"}}><Ico2797 k="cestino" d={22}/></button>;
/* la scheda di una carriera: fascia del club, «Continua» e il suo cestino. Tutte alte uguali: il logo sopra non si sposta mai */
const SchedaCarriera=({s,prima,attiva,sola,onVai,onElimina})=>{const rotta=s.corrupted||s.error,club=rotta?null:clubMenu(s),riga={display:"block",fontSize:FS.small,lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"};
  return(<div style={{height:"100%",boxSizing:"border-box",display:"flex",flexDirection:"column",borderRadius:RAD.lg,border:"1px solid "+(attiva?TINTE.oro:TINTE.bordo),background:"rgba(26,30,39,0.94)",overflow:"hidden"}}>
    <div style={{flex:1,display:"flex",alignItems:"center",gap:SP.md,minHeight:sola?113:87,padding:(sola?21:8)+"px 14px"/* da sola e' 26 px piu' alta: il posto dei puntini, cosi' il logo non si sposta */,background:rotta?TINTE.sup:scena2797(club)}}>{rotta?<Ico2797 k="segno" d={30} col={TINTE.rosso}/>:<VoltoSalvataggio s={s} larg={44}/>}
      <span style={{flex:1,minWidth:0}}><b style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:rotta?"normal":"nowrap"}}>{rotta?"Salvataggio non leggibile":s.name}</b>{!rotta&&<><span style={riga}>{club.n}</span><span className="cpm-num" style={riga}>{doveMenu(s)}</span>{s.figlioDi&&!_no857()&&<span data-cpm="figlio857-slot" style={{...riga,color:TINTE.oro,fontWeight:FW.semibold}}>Figlio di {s.figlioDi}</span>}</>}</span>{!rotta&&<OvrRing value={s.ovr} size={46}/>}</div>
    <div style={{display:"flex",gap:SP.sm,padding:10,justifyContent:"flex-end"}}>{!rotta&&<ContinuaMenu t={s.retired?"Rivivi il finale":"Continua"} h={56} prima={prima} onClick={onVai}/>}<CestinoMenu nome={s.name||"il salvataggio"} onClick={onElimina}/></div></div>);};
/* [giro 4153, seguito · Antonio 2/1/2027 «ma non è meglio a scorrimento? altrimenti la scritta sale e viene coperta la copertina?»] LE CARRIERE SCORRONO DI LATO, una
   scheda alla volta, la prima e' l'ultima giocata; il bordo della vicina spunta e i puntini dicono quante sono. Si cambia col dito, toccando i puntini o la scheda che
   spunta, e con le frecce della tastiera. Le schede partono a 20 px dal bordo: il gesto Indietro di Android resta libero. */
function CaroselloCarriere({voci,onVai,onElimina,vista}){const box=useRef(null),[q,setQ]=useState(0),n=voci.length,k=Math.min(q,n-1);
  useEffect(()=>{if(vista)vista.current=voci[k]&&!voci[k].s.corrupted&&!voci[k].s.error?voci[k].i:null;});
  const passo=()=>{const b=box.current;return b&&b.children.length>1?b.children[1].offsetLeft-b.children[0].offsetLeft:0;};
  const vai=x=>{const b=box.current,p=passo();x=Math.max(0,Math.min(n-1,x));if(!b||!p)return;const calmo=document.documentElement.classList.contains("cpm-riduci234")||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);setQ(x);b.scrollTo({left:x*p,behavior:calmo?"auto":"smooth"});};
  const tasto=e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d&&n>1){e.preventDefault();vai(k+d);}};
  React.useEffect(()=>{if(n<2)return;const f=e=>{if(_scrive386(e)||document.querySelector('[role=dialog]'))return;tasto(e);};window.addEventListener("keydown",f);return()=>window.removeEventListener("keydown",f);});
  return(<div data-cpm="carriere4153" role="group" aria-label="Le tue carriere">
    <style>{".carriere4153::-webkit-scrollbar{display:none}"}</style>
    <div ref={box} className="carriere4153" onScroll={()=>{const p=passo();if(p)setQ(Math.round(box.current.scrollLeft/p));}} style={{display:"flex",gap:6,margin:"0 -20px",padding:"0 20px",overflowX:n>1?"auto":"hidden",overflowY:"hidden",scrollSnapType:"x mandatory",scrollPaddingInline:20,scrollbarWidth:"none",overscrollBehaviorX:"contain"}}>
      {voci.map((x,j)=><div key={x.i} data-carriera={x.i} aria-current={j===k?"true":undefined} onClickCapture={e=>{if(j!==k){e.preventDefault();e.stopPropagation();vai(j);}}} style={{flex:"0 0 100%",minWidth:0,scrollSnapAlign:"start",scrollSnapStop:"always"}}><SchedaCarriera s={x.s} prima={!j} attiva={j===k} sola={n<2} onVai={()=>onVai(x.i)} onElimina={()=>onElimina(x.i)}/></div>)}</div>
    {n>1&&<div data-cpm="puntini4153" style={{display:"flex",justifyContent:"center",marginTop:-10,marginBottom:-8,position:"relative"}}>{voci.map((x,j)=><button key={x.i} type="button" aria-label={"Carriera "+(j+1)+" di "+n} aria-current={j===k?"true":undefined} onClick={()=>vai(j)} className="cpm-focus" style={{width:44,height:44,padding:0,border:0,background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}><span aria-hidden="true" style={{width:j===k?20:8,height:8,borderRadius:RAD.pill,background:j===k?TINTE.oro:"rgba(244,241,234,0.55)",transition:"width .2s"}}/></button>)}</div>}</div>);}
/* l'ultima carriera giocata fra quelle leggibili, -1 se non ce n'e' */
function ultimaMenu(slots){let m=-1;(slots||[]).forEach((s,i)=>{if(s&&!s.corrupted&&!s.error&&(m<0||(s.savedAt||0)>(slots[m].savedAt||0)))m=i;});return m;}
function MenuCarriere({slots,provini,onLoad,onNew,onElimina,onCrediti,copia,onCopia,vista}){
  const libero=slots.findIndex(s=>!s),voci=slots.map((s,i)=>({s,i})).filter(x=>x.s).sort((x,y)=>{const g=z=>z.s.corrupted||z.s.error?-1:z.s.savedAt||0;return g(y)-g(x)||x.i-y.i;});
  const nomeDi=i=>(slots[i]&&slots[i].name)||"Salvataggio "+(i+1);const [scelta,setScelta]=useState(false),[via,setVia]=useState(null),nuova=()=>libero>=0?onNew(libero):setScelta(true);
  const foglio=scelta&&<BottomSheet onClose={()=>setScelta(false)} title="Quale carriera sostituisci?"><div style={{padding:SP.lg,display:"flex",flexDirection:"column",gap:SP.sm}}><div style={{fontSize:FS.body,color:TINTE.testo}}>I tre posti sono pieni. Scegli quale lasciare: poi ti chiediamo conferma.</div>{slots.map((x,i)=><Btn key={i} v="secondary" fw onClick={()=>{setScelta(false);setVia(i);}}>{nomeDi(i)}</Btn>)}</div></BottomSheet>;
  const voce=(t,f,cpm)=><Btn key={t} v="secondary" data-cpm={cpm} onClick={f} style={{flex:"1 1 0",minWidth:0,minHeight:50,padding:"6px 4px",fontSize:FS.small,lineHeight:1.15}}>{t}</Btn>;/* il tasto secondario del gioco */
  const terna=<div style={{display:"flex",gap:SP.sm,flexShrink:0}}>{voce("Nuova carriera",nuova)}{voce("Salva una copia",onCopia,"copia-331-tasto")}{voce("Crediti",onCrediti,"crediti254-pulsante")}</div>;
  const esito=copia&&<div role="status" data-cpm="copia-331-testo" style={{fontSize:FS.small,color:TINTE.testo,textAlign:"center",lineHeight:1.35}}>{copia}</div>;
  return(<>{foglio}{via!==null&&<SostituisciMenu nome={nomeDi(via)} onNo={()=>setVia(null)} onSi={()=>onNew(via)}/>}<Titolo3019 provini={provini} carriera={<div style={{display:"flex",flexDirection:"column",gap:SP.sm,animation:"t3019s .5s .08s ease-out both"}}>
    <CaroselloCarriere voci={voci} onVai={onLoad} onElimina={onElimina} vista={vista}/>
    {terna}{esito}</div>}/></>);}
/* [giro 4109 · PO-4336] LA VOCE DI UNA PERSONA DEL CLUB (direttore sportivo, medico): ruolo, nome e cio' che dice, nato dai fatti veri
   (paroleDS/paroleMedico in src/09). Il nome sta in un nodo suo: la traduzione inglese riconosce le frasi intere. */
function Voce4109({ruolo,nome,frasi,tinta,cpm}){if(!frasi||!frasi.length)return null;return(
  <div data-cpm={cpm||"voce4109"} style={{background:TH.surface2,borderRadius:RAD.sm,padding:"9px 12px",marginBottom:10,borderLeft:"3px solid "+(tinta||TH.primary)}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,fontWeight:FW.bold}}>{ruolo}</div>
    <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,marginBottom:4}}>{nome}</div>
    {frasi.map((f,i)=><div key={i} style={{fontSize:FS.body,color:TH.text,lineHeight:1.55,fontStyle:"italic",marginTop:i?4:0}}>{f}</div>)}
  </div>);}
