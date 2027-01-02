/* ========================================================================
 * KORWARD ELITE — frammento n° 11  (dei 21, numerati da 00 a 20)
 * src/11-ui-kit-highlight.jsx
 *
 * UI KIT · COSTANTI HIGHLIGHT 3D · BUFFER DI PARTITA
 *
 * I 20 componenti di base dell’interfaccia (Card, Btn, StatBar, OvrRing, Notif,
 * Sparkline, SectionHeader, Badge, MatchBadge, Meter, KpiTile, EmptyState, Skeleton,
 * Modal, BottomSheet, Tabs, Tooltip, DataTable, Bracket, Toast), le costanti
 * dell’highlight 3D (ATE3_*, HL_ZONE_3D, CELEBRATIONS, HL_ZONE_COL, INTENT_TITLE) e i
 * buffer di telemetria MATCH_TL / MATCH_EV.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 9280-11308   ·   2029 righe di 41427
 * La prima riga dopo questa intestazione è la riga 9280 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 9254 del file generato.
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
   UI COMPONENTS  (light theme – req #1)
======================================== */
/* Card — refactor Ondata 1: default pinnati (radius 14 · pad "16px 18px" · TH.shadow) → zero regressione.
   Nuovi prop opt-in: elevation(1|2|3) · tone(win|draw|loss|primary|info|warn|neutral) · interactive · header/footer · density(tight|loose). ...rest → onClick ora arriva al div (fix riga Coppe 6.8.1). */
const _CARD_TONE={win:["winBg","winBd"],draw:["drawBg","drawBd"],loss:["lossBg","lossBd"],primary:["primaryTint","primaryBorder"],info:["bgBlue","bdBlue"],warn:["bgAmber","bdAmber"],neutral:["surface2","divider"]};
/* [G10 · 22/09, rilievo PO «ancora tanti box molto lunghi, farei accordion o altre soluzioni a te piu'
   congeniali» + «la schermata e' ancora lunghissima»] IL MOMENTO E' UNA FISARMONICA.
   MISURATO (griglia mobile, tabella «dove stanno i pixel»): la Dashboard e' alta 2718 px = 2,97 schermate
   del telefono del PO, e OTTO riquadri narrativi — storia, mondo fuori, vita privata, procuratore,
   progetto del club, sponsor, Primavera, «adesso guardano te» — ne occupano 1399, cioe' il 51 %. Sono
   tutti aperti insieme, uno sotto l'altro, e nessuno di loro e' l'azione della settimana.
   Con `momento="titolo"` il riquadro si presenta CHIUSO: una riga da 40 px col suo titolo e la freccia,
   e il contenuto (testo e bottoni) arriva al tocco. Niente e' nascosto: e' a un dito di distanza, che e'
   esattamente quello che il PO ha chiesto. La riga chiusa resta sopra i 44 px di bersaglio tattile
   (padding compreso) e porta `aria-expanded`, cosi' la fisarmonica esiste anche per chi non vede. */
/* [7.999.173 PO-066, giro 68] una fisarmonica della home ripeteva il proprio titolo: «La tua storia» in testa e, aperta, l'occhiello
   maiuscolo «LA TUA STORIA» come primo figlio (idem «Il progetto del club»). Se il primo figlio e' un <div> di solo testo UGUALE al
   momento (senza maiuscole/spazi), non si mostra: il titolo c'e' gia'. Gli occhielli che aggiungono un dato (settimana, stagione)
   restano. Rosso __CPM_NO_DUP068. Guardiano tests/visual/home-066.mjs, controllo D1. */
const dup068On=()=>!(typeof window!=='undefined'&&window.__CPM_NO_DUP068);/* i doppioni con markup diverso si spengono a mano col medesimo rosso */
const _senzaDoppione068=(children,momento)=>{
  if(typeof momento!=="string"||(typeof window!=='undefined'&&window.__CPM_NO_DUP068))return children;
  const _k=React.Children.toArray(children);const _f=_k[0];const _n=t=>String(t).trim().replace(/\s+/g," ").toLowerCase();
  if(_f&&_f.type==="div"&&_f.props&&typeof _f.props.children==="string"&&_n(_f.props.children)===_n(momento))return _k.slice(1);
  return children;
};
const Card=({children,style={},border,bg,shadow=true,elevation,tone,interactive=false,header,footer,density,className="",momento,momentoAperto=false,momentoNota,momentoInk,...rest})=>{
  const [_ap,_setAp]=React.useState(!!momentoAperto);
  const el=elevation===3?TH.el3:elevation===2?TH.el2:elevation===1?TH.el1:(shadow?TH.shadow:"none");
  const t=tone&&_CARD_TONE[tone];
  /* [21/09 · direttiva PO: «riduci lo spazio dei box da tutte le schermate, devono essere piu' compatte.
     Non e' un sito ma un gioco manageriale»] LA DENSITA' E' UNA SCELTA DICHIARATA, NON UN'ABITUDINE.
     Le imbottiture scendono del ~30% in VERTICALE e del ~15% in ORIZZONTALE: il respiro laterale serve
     ancora alla leggibilita' della riga, quello verticale era aria. Stessa compressione sui ritmi fra i
     box (marginBottom 16→12 · 14→10 · 12→9 · 10→8). Il metro sono le tredici altezze della griglia
     mobile, e i difetti NON devono muoversi: comprimere fino a far toccare i bordi sarebbe barare
     sull'altezza pagando in leggibilita'. */
  const pad=density==="tight"?"7px 11px":density==="loose"?"14px 18px":"11px 15px";
  /* [giro 91 PO-296] PUNTO UNICO dello spazio fra riquadri: il margine inferiore che un chiamante da' a una Card (8-16 px, le 100 e passa Card impilate dell'app)
     e' lo spazio FRA due riquadri, e vale SP.box. Fuori da 8-16 (0, 4, 6 e i valori grandi di proposito) non si tocca; con __CPM_NO_SPAZIO296 resta il valore scritto dal chiamante. */
  const _mb296=style&&style.marginBottom,_st296=(typeof _mb296==="number"&&_mb296>=8&&_mb296<=16)?{...style,marginBottom:_sb(_mb296)}:style;
  const _padM=momento?(_ap?pad:"6px 12px"):pad;
  return(<div className={(interactive?"cpm-int ":"")+className} style={{background:bg||(t?TH[t[0]]:TH.card),border:`1px solid ${border||(t?TH[t[1]]:TH.cardBorder)}`,borderRadius:_g110(25)?RAD.lg/* [giro 110 G180-25] le tavole dicono 14-24 px per i riquadri: il riquadro-carta era a 12 (17 riquadri su 28 a 360, 25 su 38 sul PC), pillole e tasti piccoli restano a 6-8 */:RAD.md,padding:_padM,boxShadow:el,..._st296}} {...rest}>
    {momento!=null&&(
      <button type="button" onClick={()=>_setAp(v=>!v)} aria-expanded={_ap} className="cpm-focus cpm-t40 cpm-t40h"
        style={{display:"flex",alignItems:"center",gap:8,width:"100%",minHeight:_tocco292()?44:(_mouse110()?36:32),padding:"3px 0",background:"transparent",border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:FS.body/* [G10] il corpo si DICHIARA: un `button` non eredita la taglia del testo, la prende dal browser (13,333 px di ripiego) — e una riga di fisarmonica che dipende dal ripiego non e' nel sistema */,color:momentoInk||"inherit"/* [G10] l'inchiostro della riga chiusa lo dichiara il chiamante: questi riquadri hanno fondi scuri, e `inherit` avrebbe portato il testo della pagina (scuro) su un fondo scuro */,textAlign:"left"}}>
        <span className="cpm-mom400"/* [giro 400] col carattere di sistema ingrandito va a capo invece di tagliarsi (src/19, testoGrande400) */ style={{flex:1,minWidth:0,fontSize:FS.body,fontWeight:800,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{momento}</span>
        {momentoNota&&!_ap?<span className="cpm-momn400" style={{fontSize:FS.small,opacity:.75,flexShrink:0}}>{momentoNota}</span>:null}
        <span aria-hidden style={{fontSize:FS.small,opacity:.7,flexShrink:0,transform:_ap?"rotate(90deg)":"none",transition:"transform .15s"/* [G10] la freccia e' quella di casa: le fisarmoniche gia' spedite (Record, Bacheca, Storico) usano il chevron, non il triangolo pieno */}}>›</span>
      </button>)}
    {momento!=null&&!_ap?null:(<>{header!=null&&<div style={{marginBottom:8}}>{header}</div>}{_senzaDoppione068(children,momento)}{footer!=null&&<div style={{marginTop:10}}>{footer}</div>}</>)}</div>);
};
/* [giro 235 · PO-458 / G195-11] UNA REGOLA SOLA PER IL TASTO PRINCIPALE, scritta partendo da PO-411 (il tasto del momento, giro 194):
   PIENO NEL COLORE DEL CLUB, scritta in carattere TV maiuscolo e nero-grassetto, l'inchiostro scelto dal contrasto (inkSu945, quindi
   i club chiari hanno il testo scuro). Due casi della stessa regola, non due stili:
     · il colore del club si confonde col fondo scuro della pagina (contrasto < 3:1, es. i neri #0f0f0f): il fondo resta il colore del
       club e un filo chiaro attorno ne disegna il bordo;
     · il tasto sta SOPRA un riquadro che e' gia' nel colore del club (la «Prossima» della Home, data-club106): il negativo crema,
       altrimenti il tasto sparirebbe nel suo riquadro.
   Senza club (menu iniziale, creazione, provino prima della firma) il tasto e' crema: e' il colore di marca del tema unico.
   _TP235.c lo scrive CareerApp a ogni disegno (il club del giocatore), App lo azzera fuori dalla carriera.
   Rosso __CPM_NO_G235: i quattro stili di prima (crema · bordeaux · verde · contorno oro). */
const _TP235={c:null};
/* [giro 2940 · PO-3167 · Antonio 26/12 «Occhio solo a rendere graficamente tutto omogeneo a volte ci sono vecchie schermate»] col filo acceso il
   tasto principale e' uno solo, crema e scritto normale, in ogni finestra e scena. A filo spento non cambia niente. */
const _filo2940=()=>typeof _F2794==="function"&&_F2794();
function tasto235(suClub,tinta){
  const c=_filo2940()?null:tinta||_TP235.c;/* [giro 1120 · PO-1350] tinta: il colore della squadra per cui si gioca (la Nazionale), al posto del club del giocatore */
  if(!c||suClub||typeof c!=="string"||c[0]!=="#")return{bg:TINTE.testo,ink:TINTE.bg,bordo:"none"};
  const filo=_rap944(c,TINTE.bg)<3;
  return{bg:c,ink:inkSu945(c),bordo:filo?"1px solid "+TINTE.sec:"none"};}
const stileTasto235=(suClub,tinta)=>{const t=tasto235(suClub,tinta);if(_filo2940())return{background:t.bg,color:t.ink,border:t.bordo,fontFamily:FONT_TV,fontWeight:FW.bold,textTransform:"none",letterSpacing:0};return{background:t.bg,color:t.ink,border:t.bordo,fontFamily:FONT_TV,fontWeight:FW.black,textTransform:"uppercase",letterSpacing:"0.04em"};};
/* Btn — refactor Ondata 1: default 'md' == output attuale (pad "10px 18px" · minHeight 40 · fs 13).
   Nuovi prop opt-in: size(sm|md|lg) · icon · loading. .cpm-press → hover/active (nessun cambio a frame statico). */
const _BTN_SIZE={sm:{padding:"7px 12px",minHeight:36,get fontSize(){return FS.small;}},md:{padding:"10px 18px",minHeight:40,get fontSize(){return FS.body;}},lg:{padding:"13px 22px",minHeight:48,get fontSize(){return FS.bodyLg;}}};/* [giro 2797] letti a ogni disegno: accendendo il testo grande a gioco aperto i tasti restavano piccoli */
/* [giro 2985 · PO-3212] IL SECONDO TOCCO NON SCEGLIE SULLA SCHERMATA NUOVA. Vero se il tocco e' nato prima che la schermata si vedesse, o entro
   ATTESA2985 ms: si legge l'ora del TOCCO (timeStamp), non quella in cui il gestore gira, cosi' vale anche col telefono occupato a caricare.
   Tastiera e lettori di schermo (detail 0) passano sempre. Rosso window.__CPM_NO_G2985. Guardiano tocco-doppio-2985. */
const ATTESA2985=typeof window!=='undefined'&&window.__CPM_NO_G3891?700:350;/* [giro 3891 · PO-4118] era 700: chi tocca «Gioca» mezzo secondo dopo averlo visto non deve toccare due volte */
/* da quando la schermata SI VEDE: il secondo fotogramma dopo il montaggio (su un telefono lento fra montaggio e disegno passa anche mezzo secondo); prima, ogni tocco e' ancora di quella vecchia */
const vista2985=ref=>{ref.current=Infinity;let a=requestAnimationFrame(()=>{a=requestAnimationFrame(()=>{ref.current=performance.now();});});return()=>cancelAnimationFrame(a);};
const tocco2985=(e,nata)=>{try{if(window.__CPM_NO_G2985||nata==null)return false;const n=(e&&e.nativeEvent)||e;if(!n||!n.detail)return false;const no=n.timeStamp-nata<ATTESA2985;if(no)lascia4193(n);return no;}catch(_e){return false;}};
/* [giro 4193 · PO-4420 · collaudo sulla 869] un tocco scartato qui non fa partire niente, ma lo strato dei tasti (tocco213, src/19) restava ad aspettare l'azione e ingoiava i tocchi dopo per 4 secondi:
   «Gioca la partita» sembrava morto. Chi scarta un tocco libera il suo tasto. Rosso __CPM_NO_G4193 */
const _g4193=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G4193);
const lascia4193=n=>{const b=n.target&&n.target.closest&&n.target.closest('button,[role="button"]');if(b&&_g4193())setTimeout(()=>{try{window.__CPM_LASCIA213(b);}catch(_e){}},0);};
/* [giro 4193 · PO-4420] L'APP NASCOSTA FERMA L'OROLOGIO DELLE SCENE: millisecondi passati con la pagina nascosta, compreso il tratto in corso. Una scena a tempo sposta in avanti il suo inizio di quanto cresce
   questo numero; senza, al ritorno l'arrivo era gia' finito. Rosso __CPM_NO_G4193 */
const nascosta4193=(()=>{let tot=0,da=null;const ora=()=>performance.now();if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden){if(da==null)da=ora();}else if(da!=null){tot+=ora()-da;da=null;}},true);
  return()=>_g4193()?tot+(da!=null?ora()-da:0):0;})();
const Btn=({children,onClick,v="primary",disabled=false,style={},fw=false,size="md",icon,loading=false,className="",suClub=false,tinta235=null,...rest})=>{
  if(_g235()&&v==="green")v="primary";/* [giro 235] «Fai girare il nome» era il quarto stile del tasto principale: ora e' il tasto principale */
  const vs={
    primary:{background:TINTE.testo,color:TINTE.bg,fontWeight:700},/* [PO-302 V2] il tasto principale e' chiaro su fondo scuro (#f4f1ea su #0d0f14, 17:1) */
    green:{background:TH.success,color:inkSu945(TH.success),fontWeight:700},/* [G8.6] il bianco su #16a34a fa 3,30:1: l'inchiostro lo sceglie il contrasto */
    secondary:{background:TINTE.tasto,color:TINTE.testo,border:"1px solid "+TINTE.tasto},/* [PO-302 V2] tasto secondario #262b37, testo 12,8:1 */
    success:{background:TH.bgGreen,color:TH.txGreen,border:"1px solid "+TH.bdGreen,fontWeight:700},/* [7.103.0] token semantici (theme-aware) al posto degli hex light hardcoded */
    danger:{background:TH.bgRed,color:TH.txRed,border:"1px solid "+TH.bdRed,fontWeight:700},
    outline:{background:"transparent",color:TH.brandText,border:"1px solid "+TH.primaryBorder,fontWeight:700},/* [G3.2 grafica] azione di marca ma NON primaria: una sola piena per vista */
    ghost:{background:"transparent",color:TH.faint,border:"1px solid "+TH.cardBorder},
    gold:{background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#fff",fontWeight:800},
    festa:{background:TH.festaGrad,color:TH.festaInk,fontWeight:FW.black,boxShadow:"0 8px 30px "+TH.festaGlow},/* [giro 23 PO-251 «Oro da festa»] SOLO momenti di trofeo (festa «CAMPIONI!», coppe): oro pieno, inchiostro scuro */
  };
  if(typeof _F2794==="function"&&_F2794()){vs.ghost={background:"transparent",color:TINTE.testo,border:"1px solid "+TINTE.sec};vs.outline={background:TINTE.oro+"2b",color:TINTE.oro,border:"1px solid "+TINTE.oro,fontWeight:700};}/* [giro 2794] nella prova al buio il tasto grigio su scuro sembrava spento */
  if(_g235())vs.primary={...stileTasto235(suClub,tinta235),fontSize:Math.round((_BTN_SIZE[size]||_BTN_SIZE.md).fontSize*1.15),borderRadius:RAD.md};/* [giro 235] la regola unica; il carattere TV e' stretto: corpo +15% per la stessa lettura */
  const sz=_BTN_SIZE[size]||_BTN_SIZE.md;
  const isOff=disabled||loading;
  return<button data-suono={(v==="primary"||v==="green"||v==="gold"||v==="festa")?"conferma":undefined}/* [giro 172 PO-370] il tasto pieno della vista e' la conferma importante: l'unico che suona */ onClick={isOff?undefined:onClick} disabled={isOff} className={(isOff?"":"cpm-press ")+"cpm-focus "+className} style={{padding:sz.padding,minHeight:_tocco292()?Math.max(sz.minHeight||0,40):sz.minHeight,borderRadius:RAD.sm,border:"none",cursor:isOff?"not-allowed":"pointer",fontFamily:"inherit",fontSize:sz.fontSize,letterSpacing:.3,transition:"all .15s",opacity:isOff&&!loading?.4:1,width:fw?"100%":"auto",display:(icon||loading)?"inline-flex":undefined,alignItems:(icon||loading)?"center":undefined,justifyContent:(icon||loading)?"center":undefined,gap:(icon||loading)?6:undefined,...vs[v],...style}} {...rest}>{loading&&<span style={{width:13,height:13,border:"2px solid currentColor",borderTopColor:"transparent",borderRadius:"50%",display:"inline-block",animation:"spin .7s linear infinite",opacity:.85}}/>}{icon}{children}</button>;
};
/* [giro 290 · PO-549, decisione PO 17/11 + risposta 19/11 «dove vuoi basta che sia in unico punto per tutte le partite»] AVVISO DEI SALIENTI.
   Il tasto «Gioca solo i momenti salienti» resta in UN punto, la pre-partita (giro 246). Dove si preme «Gioca» PRIMA della pre-partita
   (finestra della settimana, card «Prossima» della home, convocazione e lobby della Nazionale, provino) c'e' solo questa riga che dice
   dove trovarlo: nessun secondo tasto, nessun cambio di percorso. Chi la mette la mostra solo dove la pre-partita che segue ha il tasto
   (stessa condizione del giro 246: giocatore non infortunato). Rosso __CPM_NO_G290 = com'era (nessuna riga). */
const AvvisoSalienti290=({style})=>{
  if(typeof window!=='undefined'&&(window.__CPM_NO_G290||window.__CPM_NO_G246||window.__CPM_NO_G243||window.__CPM_NO_G166))return null;
  return <div data-cpm="avviso-290" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.4,textAlign:"center",overflowWrap:"anywhere",...(style||{})}}>{/* [giro 318 · PO-605] testo del PO; rosso __CPM_NO_G318 = il testo vecchio */}{typeof window!=='undefined'&&window.__CPM_NO_G318?"Nella pre-partita puoi giocare solo i momenti salienti":"Vuoi giocare solo i momenti salienti? Lo scegli nel pre-partita"}</div>;
};
/* [giro 929 · PO-714 pezzo 2] SUGGERIMENTI DEL PRIMO GIORNO. Tre nuvolette, una volta sola ciascuna, sul posto: alla prima partita
   (le due strade), al primo momento saliente (scegli l'azione: compare al calcio d'inizio, a partita in pausa, prima che una scena possa
   aprirsi: mai dentro l'highlight) e al primo avanzamento veloce (Simula o «Vai al prossimo momento»). Un tocco ovunque la chiude e la segna in
   player.suggerimenti929 (salvataggio, migrazione additiva in migratePlayer). Mai sopra il wizard d'apertura o un'altra finestra.
   Sul banco (?cpmtest=1) sono spente: le accende solo window.__CPM_TIP929 (il guardiano). Rosso __CPM_NO_G929 = nessun suggerimento. */
const _g929=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G929)&&(!_CPM_TEST||!!(typeof window!=='undefined'&&window.__CPM_TIP929));
const CORTI2654={
  saliente:{icona:"⚽",titolo:"Come si gioca",testo:"Ora guarda la partita: quando la palla arriva a te si ferma tutto e scegli tu la giocata. Il numero accanto a ogni giocata è la tua abilità: più è alto, più spesso riesce."},
  veloce:{icona:"⏩",titolo:"Hai poco tempo?",get testo(){return _F2794()?"«Simula», sotto la partita, la gioca da sola. «Salta settimane», in basso a destra, va avanti di quanto vuoi tu e si ferma sulle scelte che contano.":"«Simula» gioca da sola la partita di questa settimana. La freccia in basso a destra, «Vai al prossimo momento», salta le settimane tranquille e si ferma quando serve una tua scelta.";}},
};
const TESTI929={
  partita:{icona:"⚽",titolo:"Prima del calcio d'inizio: due strade",testo:"«Gioca la partita» te la fa vivere tutta: formazioni, ingresso in campo e la partita con la cronaca, che si ferma quando l'azione arriva a te. «Gioca solo i momenti salienti» salta il resto: giochi solo le tue azioni e la partita scorre veloce. Il risultato lo decide la stessa partita."},
  saliente:{icona:"🎯",titolo:"I tuoi momenti salienti",testo:"Quando l'azione arriva a te la partita si ferma e la scena si avvicina: a volte puoi prima spostarti con le frecce, poi scegli la giocata coi tasti in basso. Riesce più spesso se è adatta ai tuoi attributi e al punto del campo in cui sei."},
  veloce:{icona:"⏩",titolo:"Hai poco tempo?",testo:"«Simula», accanto al tasto in cima, fa giocare da sola la partita di questa settimana e ti dà subito il risultato. In basso a destra c'è la freccia «Vai al prossimo momento»: fa scorrere da solo le settimane di routine e si ferma sulle partite che contano, sulle scelte e sulle offerte. Lo puoi fermare quando vuoi."},
};
const Suggerimento929=({k,onChiudi,dentro=false,sopra=false})=>{/* sopra: la nuvoletta in alto, per lasciare visibili i tasti di cui parla */
  const t=(k==="veloce"&&_F2794())?{icona:"⏩",titolo:"Hai poco tempo?",testo:"«Simula», sotto la partita, gioca da sola questa settimana. «Salta settimane», in basso a destra, passa quelle tranquille e si ferma quando serve una tua scelta."}:(_g2654()&&CORTI2654[k])||TESTI929[k];if(!t)return null;
  return <div data-cpm="sugg929" data-sugg929={k} data-pausa417ok="" role="dialog" aria-label={t.titolo} onClick={onChiudi}
    style={{position:dentro?"absolute":"fixed",inset:0,zIndex:dentro?31:9990,background:"rgba(5,8,20,0.62)",display:"flex",alignItems:sopra?"flex-start":"flex-end",justifyContent:"center",padding:sopra?"calc(16px + env(safe-area-inset-top,0px)) 16px 16px":"16px 16px calc(24px + env(safe-area-inset-bottom,0px))",cursor:"pointer"}}>
    <div data-cpm="sugg929-nuvola" style={{width:"100%",maxWidth:380,background:TH.card,color:TH.text,border:"1px solid "+TH.cardBorder,borderRadius:RAD.lg,boxShadow:TH.shadow,padding:SP.lg,textAlign:"left"}}>
      <div style={{display:"flex",gap:SP.sm,alignItems:"center",marginBottom:SP.sm}}><span aria-hidden="true" style={{fontSize:FS.title,lineHeight:1}}>{t.icona}</span><b style={{fontSize:FS.bodyLg,fontWeight:FW.black,lineHeight:1.25}}>{t.titolo}</b></div>
      <div style={{fontSize:FS.body,lineHeight:1.5,color:TH.text}}>{t.testo}</div>
      {/* [giro 1574 · PO-1801] «Tocca per continuare» e' un TASTO vero (era un testo): col tasto Indietro di Android la regola del giro 1570
         trovava una finestra senza tasti e diceva «Scegli una risposta per chiudere la finestra», lasciando il tester nuovo bloccato sul suo
         primo suggerimento; da tastiera non si raggiungeva. Il clic risale alla nuvoletta e la chiude una volta sola. Rosso __CPM_NO_G1574. */}
      {(typeof window!=='undefined'&&window.__CPM_NO_G1574)?<div data-cpm="sugg929-chiudi" style={{marginTop:SP.md,fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textAlign:"center",letterSpacing:"0.04em"}}>Tocca per continuare</div>
      :<button type="button" data-cpm="sugg929-chiudi" className="cpm-focus" style={{display:"block",width:"100%",minHeight:44,marginTop:SP.sm,padding:0,background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textAlign:"center",letterSpacing:"0.04em"}}>Tocca per continuare</button>}
    </div></div>;
};
/* [giro 2655 · PO-2882, richiesta PO 25/12 «Il wizard alla prima partita deve essere super utile e comprensibile»] LA GUIDA ALLA PRIMA PARTITA.
   S'impara facendo: una cosa alla volta, nel momento in cui serve, con l'elemento vero illuminato e il resto dello schermo in ombra. Nelle
   lezioni «fai» il foro lascia passare il tocco sul tasto vero e la lezione si chiude da sola quando la cosa e' fatta; nelle lezioni «leggi»
   basta «Ho capito». Mentre si legge il tempo e' fermo (LiveMatch: pausa in gioco fluido, `fermo2655` negli highlight).
   Una lezione esce solo se il suo elemento e' a schermo e niente lo copre (elementFromPoint): mai sopra un'altra finestra. Una lezione che in
   quella scena non serve (scena senza frecce, calcio piazzato senza numeri) aspetta la scena dopo, anche nel provino o nella partita dopo.
   Memoria in localStorage `cpm-guida2655` {attiva,saltata,visti}: parte da sola al primo provino, si salta, si rivede dalla pausa e
   dall'ingranaggio. Sul banco (?cpmtest=1) e' spenta: la accende window.__CPM_GUIDA2655. Rosso __CPM_NO_G2655 = la nuvoletta di prima. */
const _g2655=()=>typeof window!=='undefined'&&!window.__CPM_NO_G2655&&(!_CPM_TEST||!!window.__CPM_GUIDA2655);
const LEZIONI2655=[
  {id:"inizio",attende:true,sel:'[data-cpm="solo-166-velo"],[data-cpm="campo2d"]',testo:()=>document.querySelector('[data-cpm="solo-166-velo"]')?"La partita corre veloce. Quando la palla arriva a te si ferma, e scegli tu cosa fare.":"Questo puntino sei tu. Quando la palla arriva a te il gioco si ferma, e scegli tu cosa fare."},
  {id:"mossa",fai:true,sel:'[data-cpm="dpad"],[data-g2655="pad-pc"]',testo:()=>"Tocca una freccia per spostare il tuo giocatore."},
  {id:"scegli",fai:true,sel:'[data-cpm="scegli"]',testo:()=>"Ora tocca «Scegli» per vedere cosa puoi fare."},
  {id:"numero",sel:'[data-g2655="numero"]',ctx:'[data-cpm="scelta-v2"]',testo:()=>"Il numero è la tua bravura in quella giocata, da 1 a 99. Più è alto, più spesso riesce."},
  {id:"rischio",sel:'[data-cpm="rv389"]',ctx:'[data-cpm="scelta-v2"],[data-g2655="scelte-pc"] button',testo:()=>"Qui leggi il rischio e cosa ci guadagni. «Più sicura» riesce più spesso di «Più rischiosa»."},
  {id:"tempo",sel:'[data-cpm="tempo-hl-v2"],[data-cpm="pressione"]',ctx:'[data-cpm="scelte"],[data-cpm="mossa"]',testo:()=>"Questa barra è il tempo per scegliere. Se si svuota, l'avversario arriva prima di te."},
  {id:"scelta",fai:true,sel:'[data-cpm="scelte-righe"],[data-g2655="scelte-pc"]',testo:()=>"Tocca la giocata che preferisci. Il tempo è fermo: fai con calma."},
  {id:"esito",sel:'[data-cpm="voto-hl-v2"]',ctx:'[data-cpm="esito"]',rit:1800,testo:d=>(d.ok?"Bravo! ":"Capita a tutti, si riprova. ")+"Questo è il tuo voto, da 4 a 10: lo alzano giocate riuscite, gol e assist."},
  {id:"energia",attende:true,sel:'[data-g2655="energia"]',rit:700,testo:()=>"Questa è la tua energia: ogni giocata ne toglie un po'. Quando è bassa, la palla ti arriva meno spesso."},
  {id:"voto",porta:true,attende:true,sel:'[data-g2655="voto-finale"]',rit:700,testo:()=>"Il tuo voto finale. Se è alto, i club ti notano e giochi di più."},
  {id:"avanti",fai:true,porta:true,attende:true,sel:'[data-g2655="avanti"]',testo:()=>"Dopo ogni partita vedi com'è andata. Poi tocca qui per andare avanti."},
  {id:"fiducia",porta:true,attende:true,sel:'[data-cpm="gradini235-home"] > *:first-child',rit:700,testo:()=>"Questa è la fiducia del mister. Più è alta, più spesso giochi dall'inizio."},
];
/* [giro 3004 · PO-3231] nel filo la guida e' piu' corta: numero e rischio stanno sulla stessa riga e si spiegano insieme; il voto e' gia' spiegato
   dall'esito e il tasto per andare avanti e' l'unico della schermata. Rosso __CPM_NO_G3004 = le dodici di prima. */
const _corta3004=()=>typeof _g3000==="function"&&_g3000(3004);
const _TESTI3004={numero:"Il numero è la tua bravura: più è alto, più spesso riesce. Accanto leggi rischio e premio.",tempo:"Questa barra è il tempo per scegliere. Quando finisce, arriva l'avversario.",energia:"Questa è la tua energia. Quando è bassa, la palla ti arriva meno spesso."};
/* [giro 3018 · PO-3245, Antonio 26/12 «Speluega bene il gioco. Introduci anche i cronisti» · «Devono fare un po' da Caronte»] le stesse lezioni le dicono i due
   cronisti: lui racconta, lei spiega. La fiducia del mister sta nella riga di «Tu»; l'ultima lezione e' il saluto, sul tasto principale della prima Home. */
const _TESTI3018={inizio:()=>"Siamo in diretta! "+(document.querySelector('[data-cpm="solo-166-velo"]')?"Quando la palla arriva a te il gioco si ferma, e scegli tu cosa fare.":"Questo puntino sei tu. Quando la palla arriva a te il gioco si ferma, e scegli tu cosa fare."),
  numero:()=>"Il numero è la tua bravura: più è alto, più spesso riesce. Accanto leggi quanto rischi e cosa ci guadagni."};
const _CHI3018={numero:1,tempo:1,scelta:1,energia:1};
const _SALUTO3018={id:"saluto",attende:true,rit:900,sel:'[data-cpm="gioca2794"]',testo:()=>"Questo tasto è sempre la tua prossima mossa. Da qui cammini da solo: noi ci ritroviamo in telecronaca. Buona carriera!"};
const lezioni2655=()=>_corta3004()&&_g3000(3018)?LEZIONI2655.filter(x=>!["rischio","voto","avanti","fiducia"].includes(x.id)).map(x=>_TESTI3018[x.id]?{...x,testo:_TESTI3018[x.id]}:_TESTI3004[x.id]?{...x,testo:()=>_TESTI3004[x.id]}:x).concat(_SALUTO3018):_corta3004()?LEZIONI2655.filter(x=>!["rischio","voto","avanti"].includes(x.id)).map(x=>_TESTI3004[x.id]?{...x,testo:()=>_TESTI3004[x.id]}:x):LEZIONI2655;
const CHIAVE2655="cpm-guida2655";
const leggi2655=()=>{try{const s=JSON.parse(localStorage.getItem(CHIAVE2655)||"null");return s&&typeof s==="object"?{...s,visti:s.visti||{}}:null;}catch(_e){return null;}};
const scrivi2655=s=>{try{localStorage.setItem(CHIAVE2655,JSON.stringify(s));}catch(_e){}try{window.dispatchEvent(new Event("cpm2655"));}catch(_e){}};
const avvia2655=()=>{if(_g2655()&&!leggi2655())scrivi2655({attiva:true,visti:{}});};/* primo provino di chi non l'ha mai vista */
const rivedi2655=carriera=>scrivi2655({attiva:true,riv:carriera?1:0,visti:carriera&&!_corta3004()?{voto:true,avanti:true}:{},tot:carriera&&!_corta3004()?LEZIONI2655.length-2:undefined});/* in carriera le due lezioni del dopo provino non servono */
/* pronte: le lezioni che adesso hanno senso, decise da chi chiama; scena: chiave della scena in corso */
function useGuida2655(pronte,scena,dati){
  const [st,setSt]=React.useState(leggi2655);const [salta,setSalta]=React.useState({});const [bene,setBene]=React.useState(null);const [su,setSu]=React.useState(null);
  React.useEffect(()=>{const f=()=>setSt(leggi2655());window.addEventListener("cpm2655",f);return()=>window.removeEventListener("cpm2655",f);},[]);
  React.useEffect(()=>{if(!bene)return;const t=setTimeout(()=>setBene(null),1500);return()=>clearTimeout(t);},[bene]);
  const viva=_g2655()&&!!st&&!!st.attiva&&!st.saltata;const visti=(st&&st.visti)||{};
  const l=viva?lezioni2655().find(x=>pronte.includes(x.id)&&!visti[x.id]&&!salta[scena+x.id]):null;const k=l?l.id:null;
  const fatta=(id,parola)=>{const s=leggi2655();if(!s||s.visti[id])return;const v={...s.visti,[id]:true};scrivi2655({...s,visti:v,attiva:!lezioni2655().every(x=>v[x.id])});if(parola)setBene(parola);
    try{if(window.__CPM_G2655)window.__CPM_G2655.push({fatta:id,t:Date.now()});}catch(_e){}};
  const chiudi=()=>{scrivi2655({...(leggi2655()||{visti:{}}),attiva:false,saltata:true});setBene("Guida saltata. La ritrovi quando metti in pausa.");};
  const n=Object.keys(visti).length+1-((st&&st.tot)?2:0),tot=(st&&st.tot)||lezioni2655().length;
  const nodo=<>{l&&<Guida2655 key={scena+k} l={l} n={n} tot={tot} dati={dati||{}} onMostrata={()=>setSu(k)} onAssente={()=>setSalta(x=>({...x,[scena+k]:true}))} onAvanti={()=>fatta(k,k==="fiducia"?"Guida finita. Buona carriera!":k==="saluto"?"Buona carriera!":undefined)} onSalta={chiudi}/>}
    {bene&&<div data-cpm="bene2655" role="status" style={{position:"fixed",top:"calc(14px + env(safe-area-inset-top,0px))",left:0,right:0,zIndex:99991,display:"flex",justifyContent:"center",pointerEvents:"none",padding:"0 16px"}}>
      <div style={{...(_filo2940()?{background:TINTE.testo,color:TINTE.bg}:{background:TH.success,color:"#06210f"}),fontSize:FS.bodyLg,fontWeight:FW.black,borderRadius:RAD.pill,padding:"9px 18px",boxShadow:TH.shadow,textAlign:"center"}}>{bene}</div></div>}</>;
  return {k,visti,viva,mostrata:k&&su===k?k:null,fatta,nodo};
}
/* [giro 3772 · PO-3999, Antonio 29/12 «spiega appena ha una squadra, con i due caronte» · «devi spiegare menù pulsanti ecc»] LA GUIDA DEI TASTI. Prima, arrivati alla
   prima Home, i cronisti dicevano solo il saluto (e nemmeno quello a chi aveva saltato la guida della partita). Ora Corrado e Nadia mostrano uno per uno
   i tasti di Adesso, e le altre tre schede la prima volta che si aprono: stesso motore della guida alla partita (foro, anello, fumetto), sceneggiatura sua.
   Memoria nella CARRIERA (player.casa3772 = passo per scheda), scritta solo all'arrivo nel club: una volta per carriera, mai in quelle gia' avviate, vale anche
   se la guida della partita e' stata saltata. Si salta subito; si rivede dalle Opzioni (riv). Un elemento che non c'e' (classifica prima di
   giocare) si passa oltre. Rosso __CPM_NO_G3772 = solo il saluto di prima. */
const _g3772=()=>_g2655()&&_corta3004()&&_g3000(3018)&&_F2794()&&!window.__CPM_NO_G3772;
const CASA3772={
  dashboard:[
    {id:"gioca",chi:0,rit:900,sel:'[data-cpm="gioca2794"]',t:"Eccoti a casa! Questo tasto è la tua prossima mossa: prima vivi la settimana, poi giochi la partita.",avv:"Bentornato! Siamo Corrado e Nadia: la prima volta che apri una pagina, te la spieghiamo noi. Questo tasto è la tua prossima mossa."},
    {id:"salta",chi:1,sel:'[data-cpm="freccia2794"]',t:"Questo invece corre: scegli quante settimane saltare e il gioco le fa da solo. Si ferma quando tocca a te decidere."},
    {id:"settimane",chi:0,sel:'.f2794-filo',t:"La tua stagione: ogni casella è una settimana, con la sigla dell'avversario. Toccane una per i dettagli."},
    {id:"gara",chi:1,sel:'.f2794-gara > *',t:"Il prossimo avversario: quanto è forte (il prestigio) e chi parte favorito."},
    {id:"opzioni",chi:1,sel:'[data-cpm="filo2794"] [aria-label="Opzioni"]',t:"L'ingranaggio apre le opzioni: audio, testo più grande, salvataggi. Da lì rivedi anche questa guida."},
    {id:"notizie",chi:0,sel:'[data-cpm="altre2794"]',t:"Qui dentro ci sono le notizie e le voci della settimana. Aprilo quando vuoi sapere che aria tira."},
    {id:"menu",chi:1,sel:'.cpm-nav-tabs',t:"Il menù ha quattro voci.\nAdesso: la settimana e le scelte da fare.\nTu: attributi, storia e trofei.\nSquadra: classifica, calendario, compagni.\nAffari: contratto, procuratore, offerte."},
    {id:"saluto",sel:'[data-cpm="gioca2794"]',t:"Se non sai cosa fare, premi sempre questo. Da qui cammini da solo: noi ci ritroviamo in telecronaca. Buona carriera!",avv:"Se non sai cosa fare, premi sempre questo. Noi ci ritroviamo nelle altre pagine, quando le apri. Buona partita!"}],
  tu:[
    {id:"tu-valore",chi:0,rit:700,sel:'[data-eroe2797]',t:"Questo sei tu. Il numero grande è quanto vali oggi: cresce con gli allenamenti e con le partite."},
    {id:"tu-fiducia",chi:1,sel:'[data-cpm="gradini235-home"] > *:first-child',t:"Questa è la fiducia del mister. Più è alta, più spesso giochi dall'inizio."},
    {id:"tu-porte",chi:0,sel:'[data-cpm="porte2794"]',t:"Da qui apri i tuoi attributi, la tua storia coi trofei e la Nazionale."}],
  squadra:[
    {id:"sq-calendario",chi:1,rit:700,sel:'[data-porta="calendario"]',t:"Nel calendario ci sono tutte le tue partite. Accanto trovi le coppe."},
    {id:"sq-club",chi:0,sel:'[data-porta="club"]',t:"Qui il mister e lo stadio. In «Rosa» conosci i compagni."},
    {id:"sq-classifica",chi:1,rit:700,sel:'[data-cpm="classifica2794"]',se:p=>(p.standings||[]).some(x=>(x.played||0)>0),t:"La classifica: la tua squadra è quella in oro. Toccala per vederla tutta."}],/* in fondo: compare solo dopo la prima giornata */
  affari:[
    {id:"af-porte",chi:1,rit:700,sel:'[data-cpm="porte2794"]',t:"Il tuo contratto e il procuratore, cioè chi tratta con i club al posto tuo."},
    {id:"af-chiuso",chi:0,sel:'[data-cpm="chiuso2796"]',t:"Offerte, soldi e proprietà si aprono col primo contratto da professionista. È il tuo primo traguardo!"}]};
/* [giro 3781 · PO-4008, Antonio 29/12 «È importante che il giocatore la prima volta che accede ad una schermata abbia una guida che poi può saltare»] LA GUIDA AL PRIMO INGRESSO IN OGNI
   SCHERMATA dietro le quattro schede: una o due battute, vere per quello che la pagina mostra anche quando e' vuota. Chiave = scheda e pagina (qui3781); «a.s» vale per tutto lo staff.
   Una pagina nuova di VISTE2810/2795/2796 aggiunge qui la sua battuta (lo pretende il guardiano guida-schermate-3781). Rosso __CPM_NO_G3781. */
const _T3781='[data-cpm="testa2794"]',_d3781=k=>'.cpm-scroll [data-cpm="'+k+'"]',_p3781=k=>'.cpm-scroll [data-porta="'+k+'"]';
const SCHERMATE3781=(()=>{const u=(t,chi,sel)=>[[t,chi,sel]],G={
  "p.attributi":[["I tuoi attributi. Quelli in oro con la freccia sono i due in cui cresci di più allenandoti.",0,_d3781("attributi2810")+" > div:nth-child(2)"],["Da professionista puoi avere un personal trainer: scegli tu cosa migliorare.",1,_p3781("piano2810")]],
  "p.ruolo":u("Qui leggi a che gradino sei in squadra e cosa ti manca per salire.",1),
  "p.storia":[["La tua bacheca: i trofei e i premi che vinci finiscono qui.",0,_d3781("bacheca2810")],["Il resto è la tua carriera scritta: stagioni, imprese, persone e tifosi.",1,_d3781("porte2794")]],
  "p.trofei":u("Tutti i trofei e i premi che hai vinto.",0),"p.stagioni":u("Ogni stagione che finisci lascia qui la sua riga, con gol, assist e presenze.",0),
  "p.record":u("I tuoi numeri migliori, da battere.",0),"p.imprese":u("I traguardi della carriera. Quelli in verde li hai già raggiunti.",1),
  "p.ricordi":u("Le cartoline e le pagine di diario di quello che ti succede.",0),"p.persone":u("Chi ti sta intorno: qui vedi com'è il rapporto coi giornalisti, e più avanti con chi incontri.",1),
  "p.cuore":u("La squadra per cui tifi da bambino. Se è un'altra, cambiala da qui: il tuo procuratore lo terrà a mente.",1),
  "p.tifosi":u("I tuoi seguaci. Gli sponsor li guardano: più ne hai, più valgono le loro offerte.",1),"p.ritiro":u("Da qui annunci la tua ultima stagione. Decidi tu quando.",0),
  nazionale:u("La tua Nazionale: chi la allena, i prossimi tornei e cosa serve per essere chiamato.",0),
  calendar:u("In cima c'è la partita di questa settimana. Sotto, le prossime; quando le giochi, qui trovi i risultati.",0,_d3781("ora2795")),
  standings:u("La classifica completa. Se vuoi vedere gli altri campionati, scegli la lega in alto.",0),
  "c.club":[["Il tuo club. Il prestigio, su 100, dice quanto è forte e conosciuto.",0,_d3781("club2795-testa")],["Tocca «Mister» per sapere cosa pensa di te, «Stadio» per vedere dove giochi.",1,_d3781("porte2794")]],
  "c.rosa":[["Il tuo posto di oggi: qui leggi se parti titolare, in rotazione o dalla panchina.",0,_d3781("posto2795")],["Chi tira rigori e punizioni, e chi è il capitano. Tocca per vedere a che punto sei tu.",1,_p3781("gerarchie")]],
  "c.gerarchie":u("Chi viene prima di te per i rigori e le punizioni. Si sale con il tiro, i voti e la fiducia del mister.",1),
  "c.spogliatoio":u("Il legame coi compagni. Sotto ogni nome c'è il prossimo traguardo e cosa ci guadagni.",1),"c.tutti":u("Tutti i compagni, ruolo per ruolo. L'ultimo numero è quanto valgono; tu sei quello con la stella.",0),
  "c.mister":u("Chi ti allena e come gioca. La barra è la sua fiducia in te: più sale, più giochi.",1),"c.presidente":u("Cosa ha in mente il club e com'è il rapporto col presidente. Le promesse mantenute lo fanno crescere.",1),
  "c.stadio":u("Lo stadio di casa, e quanta gente ci sta.",0),"c.bacheca":u("I trofei del club.",0),"c.stagioni":u("Com'è finita ogni stagione del club, anno per anno.",0),
  "a.contr":[["In cima c'è scritto cosa fare col contratto, anche quando non c'è niente da fare.",1,_d3781("decidi2796")],["Il tuo stipendio a confronto con quello che prenderesti altrove. Appena sotto, quando scade.",0,_d3781("altrove2798"),p=>(p.proStatus||"u18")==="pro"]],
  "a.merc":u("Qui leggi se il mercato è aperto e se un club ti vuole.",1,_d3781("decidi2796")),"a.cessione":u("Se vuoi cambiare squadra, chiedilo da qui. Attento: la fiducia del mister scende.",1),
  "a.proc":[["Il procuratore tratta con i club al posto tuo e si tiene una parte dello stipendio.",1,_T3781],["Ogni settimana puoi dargli un compito. Quello con la stella te lo consiglia lui.",0,_d3781("agente198-compito"),p=>(p.proStatus||"u18")==="pro"&&!!p.hasAgent&&!p.agentTask]],
  "a.chiedi":u("Digli cosa vorresti: si muoverà per quello.",0),"a.piano":u("Quanto vuole farti valere entro fine stagione, e cosa pensa di te. Da qui puoi anche cambiarlo.",1),
  "a.conto":u("Quanti soldi hai, quanto entra e quanto esce ogni settimana.",1),"a.investi":u("Qui metti al lavoro una parte dei tuoi soldi.",1),
  "a.staff":u("Persone che paghi tu, ogni settimana, per rendere di più. Lavorano solo se le attivi.",1),"a.s":u("«Attiva» lo mette al lavoro per te. Il costo esce ogni settimana, finché non lo fermi.",0),
  "a.prop":u("Quello che possiedi. Ogni acquisto cambia come ti vedono i tifosi, il mister e la stampa.",0),"a.accademia":u("Un vivaio col tuo nome. Serve un bel conto in banca.",1),
  "a.compra":u("Sotto ogni acquisto leggi quanto costa e cosa cambia per te, nel bene e nel male.",1),"a.voci":u("Cosa si dice in giro di te e di quello che compri.",0),
  "a.coppe":[["Qui leggi a che punto sei con le coppe.",0,_d3781("decidi2796")],["Per sapere come ci si arriva, turno per turno, apri questo.",1,_p3781("guida")]],
  "a.nazionale":u("La Coppa Nazionale: chi perde esce.",0),"a.europa":u("Il tuo cammino in Europa.",0),"a.partite":u("Le tue partite in Europa, coi risultati.",0),"a.marcatori":u("Chi segna di più in Europa.",0),
  "a.torneo":u("Il torneo che giochi con la Nazionale.",0),"a.guida":u("Come funziona ogni coppa: chi ci va, quando si gioca, quanti turni.",1),"a.storico":u("Chi ha vinto le coppe, anno per anno.",0)};
  const o={};for(const k in G)o[k]=G[k].map(([t,chi,sel,se],i)=>({id:k+"."+i,chi,t,rit:i?250:700,sel:sel||_T3781,se}));return o;})();
/* dove si trova il giocatore, col nome che usa la guida */
const qui3781=(tab,pro,clu,aff)=>!_g3781()?tab:tab==="profile"?"p."+(pro||"storia"):tab==="club"?"c."+(clu||"club"):["agente","ufficio","coppe"].includes(tab)?"a."+(/^s-/.test(aff)?"s":aff):tab;
const arrivo3772=p=>p.tutorialDone===true||!_g3772()?p.casa3772:{};/* solo chi arriva adesso nel suo primo club */
/* [giro 3926 · PO-4153, scelta di Antonio 30/12 «Sì, ovunque»] LA GUIDA ANCHE NELLE CARRIERE GIA' AVVIATE. Nadia e Corrado parlavano solo a chi nasceva col giro 3772: una carriera di prima non li
   vedeva mai. Ora anche li' ogni pagina si spiega la prima volta che si apre (`avv` = carriera gia' avviata: due battute diverse), sempre con Salta. Rosso __CPM_NO_G3926. */
const _g3926=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3926);
const casaDi3926=p=>p&&(p.casa3772||(_g3926()&&_g3772()&&_g3781()&&p.tutorialDone===true?{avv:1}:undefined));
const casaViva3772=p=>{const c=casaDi3926(p);return _g3772()&&!!c&&typeof c==="object"&&!c.basta&&(_g3781()/* si apre quando ci entri, anche se succede alla terza stagione */||!!c.riv||((p.season||1)===1&&(p.week||1)<=8));};
function useCasa3772(player,setPlayer,tab,libera,onFine){
  const [bene,setBene]=React.useState(null);React.useEffect(()=>{if(!bene)return;const t=setTimeout(()=>setBene(null),1800);return()=>clearTimeout(t);},[bene]);
  const viva=casaViva3772(player),L=(CASA3772[tab]||(_g3781()&&SCHERMATE3781[tab])||[]).filter(x=>!x.se||x.se(player)),mem=casaDi3926(player)||{},i=viva?(mem[tab]|0):0,l=viva&&libera?L[i]:null;
  const torna=()=>{const s=document.querySelector('.cpm-scroll');if(s)s.scrollTo({top:0,behavior:"smooth"});};
  const vai=()=>{setPlayer(p=>({...p,casa3772:{...(casaDi3926(p)||{}),[tab]:i+1}}));if(i+1>=L.length)torna();if(l.id==="saluto"){if(!mem.avv)setBene("Buona carriera!");onFine();}};
  const pagina=()=>{setPlayer(p=>({...p,casa3772:{...(casaDi3926(p)||{}),[tab]:99}}));torna();if(tab==="dashboard")onFine();};/* [giro 3781] solo questa schermata: le altre si presentano quando ci entri */
  const basta=()=>{setPlayer(p=>({...p,casa3772:{basta:1}}));torna();setBene("Guida saltata. La ritrovi nelle Opzioni.");onFine();};
  return {k:l?l.id:null,nodo:<>{l&&<Guida2655 key={"casa"+l.id} l={{...l,casa:1,porta:true,attende:true,testo:()=>mem.avv&&l.avv||l.t}} n={i+1} tot={L.length} dati={{}} onMostrata={()=>{}} onAssente={vai} onAvanti={vai} onSalta={basta} onPagina={pagina}/>}
    {bene&&<div data-cpm="bene3772" role="status" style={{position:"fixed",top:"calc(14px + env(safe-area-inset-top,0px))",left:0,right:0,zIndex:99991,display:"flex",justifyContent:"center",pointerEvents:"none",padding:"0 16px"}}>
      <div style={{background:TINTE.testo,color:TINTE.bg,fontSize:FS.bodyLg,fontWeight:FW.black,borderRadius:RAD.pill,padding:"9px 18px",boxShadow:TH.shadow,textAlign:"center"}}>{bene}</div></div>}</>};
}
const _tasto3781=(k,t,f,st,pieno)=><button type="button" data-g2655={k} className="cpm-focus" onClick={f} style={{minHeight:48,padding:"6px 10px",borderRadius:RAD.sm,border:pieno?"none":"1px solid "+TH.cardBorder,background:pieno?TINTE.testo:"transparent",color:pieno?TINTE.bg:TH.text,fontFamily:"inherit",fontSize:pieno?FS.bodyLg:FS.body,fontWeight:pieno?FW.black:FW.bold,lineHeight:1.2,cursor:"pointer",...st}}>{t}</button>;
const Guida2655=({l,n,tot,dati,onMostrata,onAssente,onAvanti,onSalta,onPagina})=>{const g81=_g3781()&&_g3000(3018),[chiede,setChiede]=React.useState(false),rChiede=React.useRef(false);rChiede.current=chiede;
  const radice=React.useRef(null),nuvola=React.useRef(null),t0=React.useRef(Date.now()),mostrata=React.useRef(false),portata=React.useRef(false),manca=React.useRef(0),alza=React.useRef(0),torna=React.useRef(null);
  const [b,setB]=React.useState(null);const [scossa,setScossa]=React.useState(0);const testo=React.useRef(null);
  React.useEffect(()=>{let vivo=true;
    const giro=()=>{if(!vivo)return;const R=radice.current;if(!R)return;
      /* il puntino dell'eroe sul campo 2D: la tela dice dov'e' (src/15) */
      const punto=e=>{const q=e.__eroe2655;if(!q||performance.now()-q.t>1500&&!mostrata.current)return null;const r=e.getBoundingClientRect(),s=r.width/(e.clientWidth||r.width);return new DOMRect(r.left+(q.x-q.r)*s,r.top+(q.y-q.r)*s,q.r*2*s,q.r*2*s);};
      const rett=e=>e.dataset.cpm==="campo2d"?punto(e):l.id==="menu"&&e.lastElementChild?(r=>new DOMRect(r.left,r.top,r.width,Math.min(r.height,Math.max(...[...e.querySelectorAll("button")].map(x=>x.getBoundingClientRect().bottom))-r.top+4)))(e.getBoundingClientRect())/* da PC la colonna del menu' e' lunga e vuota */:e.getBoundingClientRect();
      const vis=e=>{if(!rett(e))return false;const r=e.getBoundingClientRect();return r.width>2&&r.height>1&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=="hidden";};
      const e=[...document.querySelectorAll(l.sel)].find(vis);const eta=Date.now()-t0.current;
      if(!e&&l.porta&&!portata.current){const f=document.querySelector(l.sel);const sc=f&&f.closest(".cpm-scroll"),h=document.elementFromPoint(innerWidth/2,innerHeight*0.6);/* mai spostare la pagina sotto una finestra aperta */
        if(f&&(!sc||(sc.contains(h)&&![...document.querySelectorAll('[role="dialog"]')].some(x=>x.offsetWidth)))){portata.current=true;if(l.id==="fiducia"&&sc)torna.current=[sc,sc.scrollTop];f.scrollIntoView({block:"center"});t0.current=Date.now();return;}}
      if(l.casa&&!e){const a=document.querySelector('[data-cpm="barra2794"]'),r=a&&a.getBoundingClientRect(),h=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);/* la schermata e' libera e l'elemento non c'e': si passa oltre */
        if(mostrata.current||h&&a.contains(h)){if(++manca.current>12){vivo=false;onAssente();return;}}}else manca.current=0;
      /* [giro 3965 · PO-4192] una scena si apre SOPRA la pagina dopo che la guida e' comparsa (riunione tecnica del big match): il foro restava dove sta il tasto,
         cioe' sul testo del mister, e il fumetto copriva la scena. Ora la guida si ritira e riaspetta che il tasto torni libero. Rosso __CPM_NO_GCOPRE, guardiano guida-riunione-3965 */
      if(l.casa&&mostrata.current&&e&&!window.__CPM_NO_GCOPRE){const r=rett(e),h=(document.elementsFromPoint(r.left+r.width/2,Math.min(Math.max((Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2,1),innerHeight-2))||[]).find(x=>!R.contains(x));
        if(h&&!(h===e||e.contains(h)||h.contains(e))&&h.closest('[role="dialog"]')){mostrata.current=false;portata.current=true;t0.current=Date.now();setB(null);return;}}
      if(!mostrata.current){
        let libero=false;if(e&&eta>=(l.rit||250)){const r=rett(e),y=Math.min(Math.max((Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2,1),innerHeight-2);
          const h=document.elementFromPoint(r.left+r.width/2,y);libero=!!h&&(h===e||e.contains(h)||h.contains(e)||(getComputedStyle(e).pointerEvents==="none"&&!!e.parentElement&&e.parentElement.contains(h)));}
        if((!libero&&eta>900||libero&&_g3926()&&rett(e).top<0&&rett(e).height<innerHeight*0.6/* [giro 3926] il pezzo di sopra era fuori dallo schermo */)&&l.casa&&e&&!portata.current&&e.closest('.cpm-scroll')){portata.current=true;e.scrollIntoView({block:"center"});return;}/* mezza sotto la barra: la si porta in vista */
        if(!libero){if((!l.attende||(e&&e.dataset.cpm==="solo-166-velo"))/* le altre non fermano il tempo: si aspetta */&&eta>(l.rit||0)+(e?6000:1500)){vivo=false;onAssente();}return;}
        mostrata.current=true;testo.current=l.testo(dati);onMostrata();try{(window.__CPM_G2655=window.__CPM_G2655||[]).push({id:l.id,testo:testo.current,t:Date.now()});}catch(_e){}
      }
      if(!e){if(!l.fai)return;setB(null);return;}
      const o=R.getBoundingClientRect(),z=(o.width/R.offsetWidth)||1,r=!(l.ctx&&e.closest(l.ctx))?rett(e):e.closest(l.ctx).getBoundingClientRect(),a=rett(e),m=l.fai&&r.height>300?0:6;/* foro: la riga o la scheda intera (il fumetto non la copre mai); anello: la cosa di cui si parla */
      const W=R.offsetWidth,H=R.offsetHeight,x1=Math.max(0,(r.left-o.left)/z-m),y1=Math.max(0,(r.top-o.top)/z-m),x2=Math.min(W,(r.right-o.left)/z+m),y2=Math.min(H,(r.bottom-o.top)/z+m);
      const h=nuvola.current?nuvola.current.offsetHeight:170;
      const sopra=y1,sotto=H-y2;const g=v=>Math.min(14,(v-h)/2),y=sopra>=h+4&&(sopra>=sotto||sotto<h+4)?y1-h-g(sopra):sotto>=h+4?y2+g(sotto):Math.max(4,H-h-8);
      if(l.casa&&alza.current<3&&nuvola.current&&y<y2&&y+h>y1){const sc=e.closest('.cpm-scroll');alza.current++;if(sc)sc.scrollTop+=(y2+h+18-H)*z;}/* schermo basso: la scheda sale quanto serve al fumetto per starle sotto */
      let lx=null,ly=y;if(l.casa&&W>=900)lx=Math.min(Math.max(8,(x1+x2)/2-200),W-408);if(l.casa&&W>=900&&x2<W*0.4){lx=x2+16;ly=Math.min(Math.max(8,y1),H-h-8);}/* PC: il menu' sta a sinistra, il fumetto gli sta accanto */
      const ax=Math.max(0,(a.left-o.left)/z-5),ay=Math.max(0,(a.top-o.top)/z-4),aw=Math.min(W-ax,a.width/z+10),taglia=l.casa&&_g3926()&&W<900&&ly<y2&&ly>y1+80?ly-10:H/* [giro 3926] con piu' righe il riquadro arriva fin sopra al fumetto, non dietro */,ah=Math.min(taglia-ay,(_g3926()?(a.bottom-o.top)/z+4-ay:a.height/z+8));
      setB(q=>q&&Math.abs(q.ax-ax)+Math.abs(q.ay-ay)+Math.abs(q.aw-aw)+Math.abs(q.ah-ah)+Math.abs(q.x1-x1)+Math.abs(q.y1-y1)+Math.abs(q.x2-x2)+Math.abs(q.y2-Math.min(y2,taglia))+Math.abs(q.y-ly)<2?q:{x1,y1,x2,y2:Math.min(y2,taglia),y:ly,lx,ax,ay,aw,ah});
    };
    giro();const iv=setInterval(giro,120);window.addEventListener("resize",giro);
    return()=>{vivo=false;clearInterval(iv);window.removeEventListener("resize",giro);if(torna.current)torna.current[0].scrollTo({top:torna.current[1],behavior:"smooth"});};},[]);// eslint-disable-line
  /* tastiera: mentre si legge i tasti non devono arrivare alla scena sotto */
  React.useEffect(()=>{if(!b||l.fai)return;const f=e=>{if(e.key==="Tab")return;e.stopImmediatePropagation();if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!e.repeat){if(rChiede.current)setChiede(false);else onAvanti();}}};
    window.addEventListener("keydown",f,true);return()=>window.removeEventListener("keydown",f,true);},[!!b]);// eslint-disable-line
  const ombra=st=><div data-g2655="ombra" onClick={()=>setScossa(x=>x+1)} style={{position:"absolute",background:"rgba(4,7,16,0.72)",pointerEvents:"auto",...st}}/>;
  return <div ref={radice} data-cpm="guida2655" data-lezione={l.id} data-pausa417ok="" style={{position:"fixed",inset:0,zIndex:99990,pointerEvents:"none"}}>{b&&<>
    <style>{"@keyframes cpmAnello2655{0%,100%{box-shadow:0 0 0 0 rgba(245,196,81,.55)}50%{box-shadow:0 0 0 7px rgba(245,196,81,.12)}}@keyframes cpmScossa2655{0%,100%{transform:none}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}@media (prefers-reduced-motion:reduce){[data-g2655=anello],[data-g2655=nuvola]{animation:none!important}}"}</style>
    {ombra({left:0,right:0,top:0,height:b.y1})}{ombra({left:0,right:0,top:b.y2,bottom:0})}{ombra({left:0,width:b.x1,top:b.y1,height:b.y2-b.y1})}{ombra({left:b.x2,right:0,top:b.y1,height:b.y2-b.y1})}
    {!l.fai&&<div onClick={()=>setScossa(x=>x+1)} style={{position:"absolute",left:b.x1,top:b.y1,width:b.x2-b.x1,height:b.y2-b.y1,pointerEvents:"auto"}}/>}
    <div data-g2655="anello" style={{position:"absolute",left:b.ax,top:b.ay,width:b.aw,height:b.ah,boxSizing:"border-box",border:"2px solid "+TINTE.oro,borderRadius:RAD.md,pointerEvents:"none",animation:"cpmAnello2655 1.6s ease-in-out infinite"}}/>
    <div ref={nuvola} key={"n"+scossa} data-g2655="nuvola" role="dialog" aria-label={"Guida, passo "+n+" di "+tot} style={{position:"absolute",left:16,right:16,top:b.y,margin:"0 auto",...(b.lx!=null?{left:b.lx,right:"auto",margin:0,width:400}:{}),maxWidth:400,boxSizing:"border-box",pointerEvents:"auto",background:TH.card,color:TH.text,border:"1px solid "+TH.cardBorder,borderRadius:RAD.lg,boxShadow:TH.shadow,padding:g81?0:l.id==="saluto"?"14px 16px 14px":"14px 16px 8px",animation:scossa?"cpmScossa2655 .22s ease-in-out 2":undefined}}>
      {g81?<><Testata3781 chi={l.casa?l.chi:_CHI3018[l.id]||0} duo={l.id==="saluto"} n={n} tot={tot} h={window.innerHeight<700?60:74}/>
        {/* [giro 3781 · PO-4008, Antonio 29/12 «Chiedi conferma prima di saltare però, perché poi non gli compare più»] */}
        <div style={{padding:"12px 14px 12px"}}>{chiede?<div data-g2655="conferma"><div data-g2655="testo" aria-live="polite" style={{fontSize:FS.subhead,fontWeight:FW.bold,lineHeight:1.3}}>{l.casa?"Vuoi saltare la guida?":"Vuoi saltare la guida della partita?"}</div>
            <div style={{marginTop:4,fontSize:FS.body,lineHeight:1.35,color:TH.muted}}>{l.casa?"Se la salti tutta non compare più da sola: la ritrovi nelle Opzioni.":"Non compare più da sola: la ritrovi quando metti in pausa."}</div>
            {_tasto3781("resta","Continua la guida",()=>setChiede(false),{width:"100%",marginTop:SP.md},1)}
            <div style={{display:"flex",gap:SP.sm,marginTop:SP.sm}}>{l.casa&&onPagina&&_tasto3781("salta-pagina","Salta questa schermata",onPagina,{flex:"1 1 0"})}{_tasto3781("salta-tutto",l.casa?"Salta tutta la guida":"Sì, salta",onSalta,{flex:"1 1 0"})}</div></div>
          :<><div data-g2655="testo" aria-live="polite" style={{fontSize:FS.subhead,fontWeight:FW.bold,lineHeight:1.3,whiteSpace:"pre-line"}}>{testo.current}</div>
            <div style={{display:"flex",gap:SP.sm,marginTop:SP.md,justifyContent:"flex-end"}}>{l.id!=="saluto"&&_tasto3781("salta","Salta",()=>setChiede(true),{flex:l.fai?"0 0 auto":"0 0 30%"})}{!l.fai&&_tasto3781("capito",l.id==="saluto"?"Grazie, vado":"Ho capito",onAvanti,{flex:"1 1 0"},1)}</div></>}</div></>
      :<>{_g3000(3018)?<div style={{display:"flex",gap:10,alignItems:"flex-start"}}>{l.id==="saluto"?<span style={{display:"flex",flexDirection:"column",gap:4}}><Tondo3018 chi={0} d={46}/><Tondo3018 chi={1} d={46}/></span>:<Tondo3018 chi={l.casa?l.chi:_CHI3018[l.id]||0} d={46}/>}<div style={{flex:1,minWidth:0}}>{l.id==="saluto"?<div style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.oro,lineHeight:1.3}}>{_coppia3018().map(x=>x.split(" ")[0]).join(" e ")}</div>:<Nome3018 chi={l.casa?l.chi:_CHI3018[l.id]||0}/>}<div data-g2655="testo" aria-live="polite" style={{fontSize:FS.subhead,fontWeight:FW.bold,lineHeight:1.3,whiteSpace:"pre-line"}}>{testo.current}</div></div></div>
      :<div data-g2655="testo" aria-live="polite" style={{fontSize:FS.subhead,fontWeight:FW.bold,lineHeight:1.35}}>{testo.current}</div>}
      {!l.fai&&<button type="button" data-g2655="capito" className="cpm-focus" onClick={onAvanti} style={{display:"block",width:"100%",minHeight:48,marginTop:SP.md,border:"none",borderRadius:RAD.sm,background:TINTE.testo,color:TINTE.bg,fontFamily:"inherit",fontSize:FS.bodyLg,fontWeight:FW.black,cursor:"pointer"}}>{l.id==="saluto"?"Grazie, vado":"Ho capito"}</button>}
      <div style={{display:l.id==="saluto"?"none":"flex",alignItems:"center",justifyContent:"space-between",marginTop:4,color:TH.muted,fontSize:FS.small}}><span data-g2655="conto">{n} di {tot}</span>
        <button type="button" data-g2655="salta" className="cpm-focus" onClick={onSalta} style={{minHeight:44,padding:"0 4px",background:"none",border:"none",color:TH.muted,fontFamily:"inherit",fontSize:FS.small,fontWeight:FW.bold,cursor:"pointer"}}>Salta la guida</button></div></>}
    </div></>}</div>;
};
/* [giro 531 · PO-728, foto PO 01/12 «evita Scroll»] LE FINESTRE-DIALOGO STANNO IN UNA SCHERMATA. Nel confronto col procuratore (e nel
   primo incontro, stesso impianto) le risposte erano tasti «lg» (13 px sopra e sotto, 71 px su due righe) e le parole avevano interlinea
   1,6: al telefono del PO (testo ~10% piu' grande del banco) l'ultima risposta toccava il bordo e la finestra scorreva. Stesso testo e
   meno aria: tasto-risposta 8 px sopra e sotto con interlinea 1,3 (tocco >= 44 px) e corpo FS.body come le parole, parole a interlinea 1,4, riquadro 8 px sopra e sotto, 4 px fra
   le battute e 8 px sotto la figurina; nel primo incontro le quattro ambizioni (brevi) su due colonne. La cornice (testa, corpo, piede) resta quella del ModalPannello. Rosso __CPM_NO_G531 = com'era. */
function _g531(){return !(typeof window!=='undefined'&&window.__CPM_NO_G531);}
const risposta531=()=>_g531()?{padding:`${SP.sm}px ${SP.lg}px`,minHeight:44,lineHeight:1.3,fontSize:FS.body}:{};/* corpo delle risposte = corpo delle parole del procuratore (FS.body) */
const parole531=()=>_g531()?1.4:1.6;
const riquadro531=()=>_g531()?`${SP.sm}px ${SP.lg}px`:`${SP.md}px ${SP.lg}px`;/* riquadro delle parole: 8 px sopra e sotto invece di 12 */
const testata531=m=>_g531()?SP.sm:m;/* aria fra la figurina e le parole */
const battuta531=()=>_g531()?SP.xs:SP.sm;
/* StatBar — refactor Ondata 1: default (ramp 80/65 · track TH.cardBorder · mb 8 · h 4) invariato.
   tone opt-in: 'attribute' = ramp NON allarmante · 'win'/'draw'/'loss'/... = colore semantico. */
const StatBar=({label,value,tone,track,height=4,mb=8})=>{
  const c=tone==="attribute"?(value>=75?TH.success:value>=55?TH.energy:value>=40?TH.warning:TH.danger)
        :(tone&&TH[tone+"Fg"])?TH[tone+"Fg"]
        :(value>=80?TH.success:value>=65?TH.warning:TH.danger);
  return<div style={{marginBottom:mb}}><div style={{display:"flex",justifyContent:"space-between",fontSize:FS.caption,marginBottom:3}}><span style={{color:TH.muted,textTransform:"uppercase",letterSpacing:1}}>{label}</span><span className="cpm-num" style={{color:legCol944(c),fontWeight:700}}>{value}</span></div><div style={{height,background:track||TH.cardBorder,borderRadius:RAD.pill,overflow:"hidden"}}><div style={{height:"100%",width:`${value}%`,background:c,borderRadius:RAD.pill,transition:"width .5s"}}/></div></div>;
};
/* OvrRing — refactor Ondata 1: track → TH.track (light == #e2e8f0, pinnato) · label default 'OVR' (era 'LVL': errato per un calciatore). */
const OvrRing=({value,size=60,label="OVR"})=>{
  const c=value>=80?TH.success:value>=65?TH.warning:TH.danger;
  return<div style={{width:size,height:size,borderRadius:"50%",flexShrink:0,background:`conic-gradient(${c} ${value}%,${TH.track} 0)`,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:size-10,height:size-10,borderRadius:"50%",background:TH.card,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}><div className="cpm-num" style={{fontSize:fsScala(Math.max(FS.caption,size*.27))/* [C4] pavimento 11 px */,fontWeight:900,color:legCol944(c),lineHeight:1}}>{value}</div><div style={{fontSize:FS.caption,color:TH.faint}}>{label}</div></div></div>;
};
/* [24/09 POC — commento PO sull'anteprima «i toast devono essere piu' carini»] IL TOAST DEL KIT: pannello chiaro con la
   striscia colorata a sinistra, l'emoji iniziale del messaggio in un bollino, testo in inchiostro della pagina; sta in BASSO
   sopra la barra di navigazione, cosi' non copre piu' la testata («Simulazione…» sopra il nome). Rosso __CPM_NO_TOAST23. */
const _NotifVecchio=({msg,color})=>msg?<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:TH.card,border:`2px solid ${color}`,color,padding:"10px 24px",borderRadius:40,fontSize:FS.body,fontWeight:700,zIndex:9999,letterSpacing:.4,pointerEvents:"none",boxShadow:`0 4px 24px ${color}33`}}>{msg}</div>:null;
const Notif=({msg,color,alto})=>{if(typeof window!=='undefined'&&window.__CPM_NO_TOAST23)return _NotifVecchio({msg,color});if(!msg)return null;
  const m=String(msg).match(/^\s*((?:\p{Extended_Pictographic}|\p{Emoji_Presentation})(?:\uFE0F|\u200D(?:\p{Extended_Pictographic}|\p{Emoji_Presentation}))*)\s*/u);const ic=m?m[1]:null,tx=m?String(msg).slice(m[0].length):String(msg);
  const c=(typeof legCol944==='function'?legCol944(color||TH.primary):(color||TH.primary));
  /* [24/09 POC] centrato da un contenitore flex a tutta larghezza: `cpm-rise` anima `transform` e cancellava il translateX(-50%) -> toast spostato a destra e tagliato (anteprima 04/05) */
  /* [giro 19 PO-247, collaudo 164 N4] con una finestra che tiene le risposte in basso (intervista) il toast sale in alto: in basso copriva la terza risposta. Rosso __CPM_NO_TOAST247 */
  /* [giro 1249 · PO-1476] censimento 1246: il «96 px» sopra il fondo era l'altezza di una barra di navigazione che poi e' cresciuta (striscia
     Sostieni/Idee, suggerimenti dei tasti): il toast si posava SOPRA «Sostieni il progetto / Idee e feedback» (~20 volte a stagione).
     Ora si misura la barra vera (.cpm-nav-bar) e il toast sta 8 px sopra il suo bordo; senza barra (partita) resta a 96. Rosso __CPM_NO_G1249 */
  let _b1249=null;if(!(typeof window!=='undefined'&&window.__CPM_NO_G1249))try{const nb=document.querySelector('.cpm-nav-bar');const _r1249=nb&&nb.getBoundingClientRect();if(_r1249&&_r1249.height>0){const t=_r1249.top,H=window.innerHeight||0;if(t>H*0.5&&t<H)_b1249=Math.round(H-t)+8;}}catch(_e1249){}
  const _alto247=!!(alto&&!(typeof window!=='undefined'&&window.__CPM_NO_TOAST247));
  if(typeof _F2794==='function'&&_F2794()&&NOTA2797.txt&&NOTA2797.txt===tx.replace(_EMO2797,"").trim().replace(/^La tua scelta: /,""))return null;/* la risposta e' gia' scritta in cima */
  if(typeof _F2794==='function'&&_F2794()&&document.querySelector('[data-cpm="barra2794"]'))/* [giro 2797] nel filo l'avviso e' una striscia bassa sopra la barra, senza emoji: copre meta' di prima */
    return(<PostoToast1937 alto={_alto247} basso={_b1249!=null?_b1249-4:96} calc={_b1249==null} chiave={String(msg)}><div data-cpm="toast23" role="status" className="cpm-rise" style={{display:"flex",alignItems:"center",gap:SP.sm,maxWidth:360,minWidth:0,minHeight:34,background:TINTE.testo,borderRadius:RAD.md,padding:"6px 14px",boxShadow:TH.el3}}>
      <span aria-hidden="true" style={{width:8,height:8,borderRadius:"50%",background:color||TH.primary,flexShrink:0}}/><span style={{fontSize:FS.small,fontWeight:FW.semibold,color:TINTE.bg,lineHeight:1.25,minWidth:0,overflowWrap:"anywhere"}}>{tx}</span></div></PostoToast1937>);
  return(<PostoToast1937 alto={_alto247} basso={_b1249!=null?_b1249:96} calc={_b1249==null} chiave={String(msg)}><div data-cpm="toast23" role="status" className="cpm-rise" style={{
    display:"flex",alignItems:"center",gap:SP.sm,maxWidth:380,minWidth:0,background:TH.surface3,border:"1px solid "+TH.divider,borderLeft:"4px solid "+c,borderRadius:RAD.md,padding:"9px 14px 9px 10px",boxShadow:TH.el3}}>
    {ic&&<span style={{width:30,height:30,borderRadius:"50%",background:TH.surface2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,flexShrink:0}}>{ic}</span>}
    <span style={{fontSize:FS.small,fontWeight:FW.semibold,color:TH.text,lineHeight:1.35,minWidth:0,overflowWrap:"anywhere"}}>{tx}</span>
  </div></PostoToast1937>);};
/* [giro 1937 · PO-2164] seconda stagione da tester a 360x640 col testo grande: l'avviso in basso (8 px sopra la barra, giro 1249)
   si posava sopra un tasto della Home 36 volte in due stagioni (risultato sopra «Vai alla partita», mercato sopra l'offerta di
   sponsor, «Offerta ufficiale» sopra «Simula fino alla sett. 24 / Annulla» della conferma del salto). Ora l'avviso guarda dove sta:
   se in basso copre un tasto e in alto ne copre meno, sale in alto (sotto la tacca); ricontrolla quando la pagina scorre e ogni mezzo
   secondo. In alto non contano i tasti piccoli della testata (salva, opzioni: meno di 60 px). Gli avvisi che chiedono gia' l'alto
   (intervista, giro 19) restano in alto. Rosso __CPM_NO_G1937 = sempre in basso, com'era. Solo posizione: testo e tempi invariati. */
function PostoToast1937({alto,basso,calc,chiave,children}){
  const ref=React.useRef(null);const[su,setSu]=React.useState(false);
  React.useLayoutEffect(()=>{if(alto||(typeof window!=='undefined'&&(window.__CPM_NO_G1937||window.__CPM_NO_G1200D||window.__CPM_NO_TOAST247||window.__CPM_NO_G1249||window.__CPM_NO_TOAST256)))return;/* i rossi dei guardiani degli avvisi di prima misurano il posto di prima */let raf=0;
    const misura=()=>{try{const box=ref.current&&ref.current.firstChild;if(!box)return;const q=box.getBoundingClientRect();if(!(q.height>0))return;const H=window.innerHeight||0,h=q.height,_f2794=typeof _F2794==='function'&&_F2794()&&(()=>{const a=document.querySelector('[data-cpm="barra2794"]');if(!a)return false;const r=a.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!e&&a.contains(e);})()/* con una finestra aperta sopra vale la regola di sempre */;
      const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>!box.contains(b)&&!(b.closest&&b.closest('.cpm-nav-bar'))&&(!_f2794||!!b.closest('[data-cpm="momento2794"],.f2794-gara,[data-cpm="salta163-conferma"]'))/* col filo conta solo quello che stai decidendo: in alto coprirebbe club, settimana e stagione */);
      const conta=(t,bt,piccoli)=>bs.filter(b=>{const r=b.getBoundingClientRect();if(!(r.width>0&&r.height>0))return false;if(!piccoli&&r.width<60)return false;return r.left<q.right&&r.right>q.left&&r.top<bt&&r.bottom>t;}).length;
      const nB=conta(H-basso-h,H-basso,true),nT=conta(14,14+h,false);const _pr2759=(t,bt)=>window.__CPM_NO_G2759?false:bs.some(b=>{if(!/\b(Gioca|Simula|Vivi la settimana|Avanza)/i.test(b.textContent||''))return false;const r=b.getBoundingClientRect();return r.width>0&&r.height>0&&r.left<q.right&&r.right>q.left&&r.top<bt&&r.bottom>t;});/* [giro 2759 · PO-2986] il tasto principale vale piu' di tutto: se sta sotto l'avviso in basso e non in alto, l'avviso sale (prima, a parita' di tasti coperti, restava su Gioca) */
      const _bp=_pr2759(H-basso-h,H-basso),_tp=_pr2759(14,14+h);const v=(_bp!==_tp)?_bp:(nB>0&&nT<nB);setSu(x=>x===v?x:v);
      try{window.__CPM_T1937={su:v,nB,nT,msg:chiave.slice(0,40)};}catch(_e){}}catch(_e){}};
    misura();const sc=document.querySelector('.cpm-scroll');const on=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(misura);};
    if(sc)sc.addEventListener('scroll',on,{passive:true});window.addEventListener('resize',on);const iv=setInterval(misura,500);
    return()=>{cancelAnimationFrame(raf);clearInterval(iv);if(sc)sc.removeEventListener('scroll',on);window.removeEventListener('resize',on);};},[alto,basso,chiave]);
  const alt=alto||su;
  return(<div ref={ref} data-cpm="toast-posto" data-su1937={su?"1":undefined} style={{position:"fixed",left:0,right:0,...(alt?{top:"calc(14px + env(safe-area-inset-top, 0px))"}:{bottom:calc?"calc(96px + env(safe-area-inset-bottom, 0px))":basso+"px"}),zIndex:9999,pointerEvents:"none",display:"flex",justifyContent:"center",padding:"0 16px"}}>{children}</div>);}
/* [PO-302 · grafica V2, tappa 1] I MATTONI DELLA V2: numeri in carattere TV, anello conico, forma V/N/P, ritratto e
   figurina con cornice. Solo presentazione: leggono i dati gia' nel salvataggio, nessun campo nuovo.
   Cornice: il gioco non aveva una regola oro/argento per l'eroe; scelta prudente (consegna PO-302): ORO da OVR 85, ARGENTO sotto. */
const fsTV=(size,peso)=>({fontFamily:FONT_TV,fontWeight:peso||FW.black,fontSize:size,lineHeight:1,fontVariantNumeric:"tabular-nums"});
const corniceV2=(ovr)=>((+ovr||0)>=85?TINTE.oroCornice:TINTE.argCornice);
function AnelloV2({v,max=100,col,label,size=46}){
  const n=Math.round(+v||0),pct=Math.max(0,Math.min(100,Math.round(n/max*100))),ins=size-10;
  return(<div data-cpm="anello-v2" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flexShrink:0}}>
    <div role="img" aria-label={(label||"")+": "+n} style={{width:size,height:size,borderRadius:"50%",background:`conic-gradient(${col} 0 ${pct}%, ${TINTE.anello} 0)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div className="cpm-num" style={{width:ins,height:ins,borderRadius:"50%",background:TINTE.sup,display:"flex",alignItems:"center",justifyContent:"center",...fsTV(FS.bodyLg,FW.bold),color:TINTE.testo}}>{n}</div></div>
    {label&&<span style={{fontSize:FS.caption,fontWeight:FW.semibold,letterSpacing:"0.08em",textTransform:"uppercase",color:TINTE.sec}}>{label}</span>}
  </div>);}
/* forma: le ultime partite come quadratini col segno V/N/P (inchiostro scuro su tinta chiara: >=7:1 su ognuna) */
function FormaV2({lista,lato=18,vps=false}){
  const L=(lista||[]).slice(-5);if(!L.length)return null;
  /* [giro 1009 · PO-555] vps: V/P/S (vittoria · pareggio · sconfitta) come li legge il giocatore; di default restano V/N/P degli altri posti. Rosso __CPM_NO_G1009 = V/N/P anche nella «Prossima». */
  const es=vps&&!(typeof window!=="undefined"&&window.__CPM_NO_G1009)?((m)=>m.won?["V","#4ade80"]:m.drew?[PARI3410,"#e5e7eb"]:["S","#fca5a5"]):((m)=>m.won?["V","#4ade80"]:m.drew?["N","#e5e7eb"]:["P","#fca5a5"]);
  const seg=typeof _F2794==="function"&&_F2794()?((l)=>({V:"✓",N:"=",P:vps?"=":"✕",S:"✕"})[l]):((l)=>l);/* [giro 2794] nel filo segni al posto delle lettere: «P» qui era pari, in classifica persa */
  return(<div data-cpm="forma-v2" role="img" aria-label={"Forma: "+L.map(m=>es(m)[0]).join(" ")} style={{display:"flex",gap:3}}>
    {L.map((m,i)=>{const e=es(m);const r=(m.homeScore!=null&&m.awayScore!=null)?(" "+m.homeScore+"-"+m.awayScore):"";
      return <span key={i} title={(m.opponent||"")+r} style={{width:lato,height:lato,borderRadius:RAD.xs,background:e[1],color:TINTE.bg,display:"inline-flex",alignItems:"center",justifyContent:"center",...fsTV(FS.caption,FW.bold)}}>{seg(e[0])}</span>;})}
  </div>);}
/* il ritratto dell'eroe: lo stesso volto della testata (catalogo VOLTI23), ripiego sull'avatar disegnato */
function RitrattoV2({nome,avatarId,w,h}){
  const [,rif]=React.useReducer(x=>x+1,0);
  React.useEffect(()=>{try{if(VOLTI23.idx)return;VOLTI23.ascolta.add(rif);_caricaVolti23();return ()=>{VOLTI23.ascolta.delete(rif);};}catch(_e){}},[]);
  let url=null;try{url=voltoUrl("giocatore",nome);}catch(_e){url=null;}
  if(url)return <img src={url} alt="" width={w} height={h} loading="lazy" decoding="async" style={{width:w,height:h,objectFit:"cover",objectPosition:"50% 12%",display:"block",borderRadius:RAD.sm}}/>;
  return <div style={{width:w,height:h,display:"flex",alignItems:"flex-end",justifyContent:"center",overflow:"hidden"}}><AvatarSVG id={avatarId||0} size={Math.min(w,h)}/></div>;}
const _abbr3V2=(t,d)=>String(t||d||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z]/g,"").slice(0,3).toUpperCase()||d;
/* la figurina V2. piccola (home): OVR + ruolo. grande (Carriera › Profilo): OVR, ruolo, nazione, volto, cognome, sei attributi */
function FiguraV2({player,w=54,grande=false}){
  const p=player||{},ovr=Math.round(p.ovr||60),club=(p.club&&p.club.c)||"#8e1f33",ink=inkSu945(club);
  const ruolo=_abbr3V2(p.position,"ATT"),h=Math.round(w*1.4);
  const righe={backgroundImage:"repeating-linear-gradient(115deg, rgba(255,255,255,0.06) 0 14px, rgba(255,255,255,0) 14px 28px)"};
  if(!grande)return(
    <div data-cpm="figurina-v2" title={"OVR "+ovr} style={{width:w,height:h,borderRadius:RAD.sm,padding:2,background:corniceV2(ovr),flexShrink:0}}>
      <div style={{width:"100%",height:"100%",borderRadius:RAD.xs,background:club,...righe,color:ink,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between",padding:"6px 0"}}>
        <span className="cpm-num" style={fsTV(FS.title,FW.black)}>{ovr}</span>
        <span style={{...fsTV(FS.caption,FW.bold),letterSpacing:"0.08em"}}>{ruolo}</span>
      </div></div>);
  const S=p.stats||{},cogn=String(p.name||"").trim().split(/\s+/).slice(-1)[0].toUpperCase();
  const att=[["tiro","TIR"],["passaggio","PAS"],["dribbling","DRI"],["velocità","VEL"],["fisico","FIS"],["tecnica","TEC"]];
  const lib=w-28,fsC=[24,20,17].find(z=>cogn.length*z*0.5<=lib)||FS.subhead;/* il cognome si restringe, non si taglia (Barlow Condensed ~0,5 em) */
  const naz=_abbr3V2(p.nation,"");
  /* [giro 199 · PO-409, foto PO «box rosso con figurina piu' piccolo, c'e' tanto spazio vuoto»] la figurina grande non ha piu'
     l'altezza fissa w*1,4: e' alta quanto il suo contenuto (riga OVR+volto, poi subito la fascia del nome), quindi niente fascia rossa
     vuota fra volto e nome. Rosso __CPM_NO_G199 = altezza fissa e fascia spinta in fondo (marginTop auto). */
  const _c199=!(typeof window!=='undefined'&&window.__CPM_NO_G199);
  /* [giro 1649 · PO-1876] col testo grande del gioco le sei voci della figurina grande («69 TIR») non stavano nella loro colonna e si attaccavano alla vicina («69 TIR69 PAS68 DRI», Profilo a 360x640): col testo grande la riga scende a FS.body con spazio 3. Rosso __CPM_NO_G1649 */
  const _t1649=!(typeof window!=='undefined'&&window.__CPM_NO_G1649)&&(typeof livelloTesto235==='function'?livelloTesto235()>0:false);
  return(
    <div data-cpm="figurina-v2-grande" data-g199={_c199?"compatta":"vecchia"} style={{width:w,height:_c199?"auto":h,borderRadius:RAD.xl,padding:4,background:corniceV2(ovr),boxShadow:"0 24px 48px rgba(0,0,0,0.55)",flexShrink:0}}>
      <div style={{position:"relative",width:"100%",height:"100%",borderRadius:RAD.lg,overflow:"hidden",background:club,...righe,color:ink,display:"flex",flexDirection:"column"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",padding:"14px 14px 0",gap:6}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
            <span className="cpm-num" style={fsTV(w>=220?FS.displayLg:FS.display,FW.black)}>{ovr}</span>
            <span style={{...fsTV(FS.bodyLg,FW.bold),letterSpacing:"0.12em"}}>{ruolo}</span>
            {naz&&<span style={{marginTop:6,fontSize:FS.caption,fontWeight:FW.bold,background:"rgba(0,0,0,0.6)",color:"#ffffff",borderRadius:RAD.xs,padding:"2px 6px"}}>{naz}</span>}
          </div>
          <RitrattoV2 nome={p.name} avatarId={p.avatarId} w={Math.round(w*0.5)} h={Math.round(w*0.56)}/>
        </div>
        <div style={{marginTop:_c199?SP.md:"auto",background:"rgba(0,0,0,0.62)",color:"#ffffff",padding:"10px 14px 14px",display:"flex",flexDirection:"column",gap:8}}>
          <span style={{...fsTV(fsC,FW.black),letterSpacing:"0.06em",textAlign:"center",whiteSpace:"nowrap"}}>{cogn}</span>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",rowGap:4,columnGap:6}}>
            {att.map(([k,a])=>(<span key={a} data-cpm="att1649" className="cpm-num" style={{display:"flex",justifyContent:"center",gap:_t1649?3:5,...fsTV(_t1649?FS.body:FS.bodyLg,FW.bold)}}><span style={{fontWeight:FW.black}}>{Math.round(S[k]||0)}</span><span style={{fontWeight:FW.semibold,letterSpacing:"0.06em"}}>{a}</span></span>))}
          </div>
        </div>
      </div></div>);}
/* [PO-302 tappa 2] il titolo di scheda V2 (V2Stagione/V2Agente/V2Ufficio): occhiello maiuscolo, titolo in carattere TV, a destra un dato */
/* [giro 182 · PO-378 «nomi di squadra lunghi: SELEZIONE GRAN...»] FUNZIONE UNICA dei nomi di squadra dove lo spazio e' poco.
   Ordine deciso dal PO: (1) il nome INTERO se ci sta; (2) il nome abbreviato col dizionario (Selezione→Sel., Polisportiva→Pol.,
   Atletico→Atl., Sporting→Sp., Unione Sportiva→U.S., Associazione Calcio→A.C., Football Club→FC, Deportivo→Dep.; «Real» resta
   Real); (3) la sigla del club se ancora non ci sta. MAI i tre puntini su un nome di squadra: il testo si misura sul posto
   (scrollWidth contro clientWidth) e si scende di un gradino solo se il nome non ci sta davvero. Rosso __CPM_NO_G182_NOMI =
   il comportamento di prima (nome intero coi puntini). */
const _DIZ_SQUADRA182=[["Associazione Calcio","A.C."],["Unione Sportiva","U.S."],["Football Club","FC"],["Polisportiva","Pol."],["Selezione","Sel."],["Deportivo","Dep."],["Atletico","Atl."],["Sporting","Sp."]];
function abbreviaSquadra182(nome){let n=String(nome==null?"":nome);for(const[k,v]of _DIZ_SQUADRA182){n=n.replace(new RegExp("(^|[\\s(])"+k+"(?=$|[\\s),.])","gi"),(m,a)=>a+v);}return n;}
/* [giro 190 · PO-396/397] due gradini in piu' fra l'intero e la sigla, nello stesso ordine «dal piu' lungo al piu' corto»:
   (a) PO-396 «Primavera» si accorcia in «U19» (FC Nerazzurri Primavera → FC Nerazzurri U19) prima di ogni altra cosa;
   (b) PO-397 il NOME ABBREVIATO: cade la sigla societaria in testa (FC/AC/CF/AT…: 285 club su 295 cominciano cosi'),
       «FC Nerazzurri» → «Nerazzurri», «FC Nerazzurri U19» → «Nerazzurri U19», poi «Nerazzurri» da solo; la sigla del club resta l'ultimo gradino.
   Rossi: __CPM_NO_G190D toglie (a), __CPM_NO_G190E toglie (b). */
const _PREF_SOC190=/^(?:FC|AC|CF|AT|SC|SS|US|AS|U\.S\.|A\.C\.|A\.S\.)\s+(?=\S)/;
function _no211(){return typeof window!=='undefined'&&!!window.__CPM_NO_G211;}
function _no190(k){return typeof window!=='undefined'&&!!window["__CPM_NO_G190"+k];}
function candidatiSquadra182(team,fb){const n=String((team&&(team.n||team.name))||fb||"");const out=[n];const add=(x)=>{x=String(x||"").trim();if(x&&out.indexOf(x)<0)out.push(x);};
  const u19=_no190("D")?n:n.replace(/(^|\s)Primavera(?=$|\s)/g,"$1U19");add(u19);
  const ab=abbreviaSquadra182(u19);
  /* [giro 211 · PO-472] il NOME CORTO (senza la categoria) per i club senza sigla societaria in testa, fra il nome con la
     categoria e la sigla: «Manchester Rovers U19» → «Manchester Rovers» → «MCR» (esempio aggiornato al giro 251: era «Torino Athletic»,
     oggi «FC Zebre»). Coi club «FC …» il nome corto c'e' gia' («Nerazzurri»). Rosso __CPM_NO_G211 = scala di prima. */
  const g211=!_no211()&&!_PREF_SOC190.test(ab);const senzaCat=(x)=>{const y=x.replace(/\s+U19$/,"");return y!==x&&y.length>=3?y:"";};
  if(g211)add(senzaCat(u19));
  add(ab);
  if(g211)add(senzaCat(ab));
  if(!_no190("E")){const corto=ab.replace(_PREF_SOC190,"");if(corto!==ab){add(corto);const nudo=corto.replace(/\s+U19$/,"");if(nudo!==corto&&nudo.length>=3)add(nudo);}}
  /* [giro 296 PO-535] il NOME CORTO APPOSTA del club (tabella in src/02), ultimo gradino prima della sigla. `out.corto296` = il suo posto
     nella scala (-1 se il club non ne ha uno diverso dai gradini di prima). Rosso __CPM_NO_G296. */
  out.corto296=-1;try{const _c296=(typeof nomeCorto296==="function")?nomeCorto296({n:n}):"";if(_c296){add(_c296);out.corto296=out.indexOf(_c296);}}catch(_e296){}
  const sg=team&&(team.a||team.abbr);if(sg)add(sg);return out;}
function _no182nomi(){return typeof window!=='undefined'&&!!window.__CPM_NO_G182_NOMI;}
/* [giro 203 · PO-460] prop `adatta`: quando anche l'ULTIMO gradino (la sigla) non entra, il corpo del testo scende fino a
   ADATTA203_MIN px (il minimo della scala tipografica FS) invece di farsi tagliare. Usata solo dalla barra della partita.
   Rosso __CPM_NO_G203 = come prima (sigla ritagliata). */
const ADATTA203_MIN=12;
/* [giro 783 · PO-1016] «NRZ NRZ»: il nome corto «Nerazzurri» (10 lettere) a 12 px entrava per 1 px di meno (54,4 contro 53,4 px a 375): la
   spaziatura fra le lettere (0,5 px × 10) e' l'eccesso. Quando il nome corto si stringe al minimo, la spaziatura va a 0 prima di cedere alla sigla.
   Rosso __CPM_NO_G783 = come prima. */
function _no783(){return typeof window!=='undefined'&&!!window.__CPM_NO_G783;}
function _no203(){return typeof window!=='undefined'&&!!window.__CPM_NO_G203;}
/* [giro 254 · rapporto 248 dubbio 6] «FC Lyon» usciva di 0,7 px dalla casella a 360 px: la casella e' larga 40,70 px, ma
   clientWidth e scrollWidth sono INTERI e arrotondano entrambi a 41 → il controllo «scrollWidth>clientWidth+0.5» non vedeva il
   taglio. Ora l'eccesso si misura sub-pixel: larghezza VERA del testo (Range) contro la casella vera (rettangolo meno padding e
   bordi). Rosso __CPM_NO_G254 = il controllo intero di prima. */
function _no254(){return typeof window!=='undefined'&&!!window.__CPM_NO_G254;}
function _ecc254(el){if(_no254())return{fuori:el.scrollWidth>el.clientWidth+0.5,box:el.clientWidth,testo:el.scrollWidth};
  try{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);const pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+(parseFloat(cs.borderLeftWidth)||0)+(parseFloat(cs.borderRightWidth)||0);
    const box=r.width-pad;const rg=document.createRange();rg.selectNodeContents(el);const testo=rg.getBoundingClientRect().width;
    return{fuori:testo>box+0.05,box,testo};}catch(_e){return{fuori:el.scrollWidth>el.clientWidth+0.5,box:el.clientWidth,testo:el.scrollWidth};}}
/* [giro 1985 · PO-2212 «la grafica della partita come una vera diretta»] IL RIQUADRO DELLA SQUADRA SI VEDE ANCHE COI COLORI SCURI.
   Nella barra in alto il riquadro di ogni squadra e' pieno del colore sociale: col nero del Tyneside (#0f0f0f) sul fondo della barra
   (#0d0f14) il contrasto era 1,0 e il riquadro spariva, mentre quello degli ospiti era un blocco rosso pieno. Come nelle grafiche
   delle dirette, ogni riquadro porta in basso una fascia del secondo colore (3 px, dentro il riquadro) e, se il colore sociale si
   stacca poco dal fondo (meno di 1,6), anche un filo del secondo colore tutto intorno. Solo ombre interne: nessuno spazio cambia e
   niente si ridisegna nel ciclo della partita. Rosso __CPM_NO_G1985 = riquadro di prima. Guardiano `npm run barra-1985`. */
function bordoStriscia1985(c,c2){try{if(typeof window!=='undefined'&&window.__CPM_NO_G1985)return {};
  const bg=(typeof TINTE!=='undefined'&&TINTE.bg)||'#0d0f14';const sec=(x)=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
  let a=sec(c2)?c2:'#ffffff';if(sec(c)&&typeof _rap944==='function'&&_rap944(a,c)<1.6)a=_rap944('#ffffff',c)>=_rap944(bg,c)?'#ffffff':'#9aa3b2';
  const debole=!sec(c)||(typeof _rap944==='function'&&_rap944(c,bg)<1.6);
  return {boxShadow:'inset 0 -3px 0 '+a+(debole?', inset 0 0 0 1.5px '+a:'')};}catch(_e){return {};}}
function NomeSquadra182({team,fb,testo,style={},as="div",cpm,adatta,...rest}){
  const cand=testo!=null?candidatiSquadra182({...(team||{}),n:testo},fb):candidatiSquadra182(team,fb);
  const key=cand.join("|");
  const[liv,setLiv]=useState(0);const ref=useRef(null);const[,setGiro]=useState(0);const dec=useRef(0);
  const[fs203,setFs203]=useState(0);/* 0 = corpo dello stile; >0 = corpo ridotto in px (solo con `adatta`) */
  const rosso=_no182nomi();const ad203=!!adatta&&!_no203();
  useEffect(()=>{setLiv(0);setFs203(0);},[key]);
  /* si scende di un gradino solo se il testo non ci sta; si ricorda quanto era largo il contenitore quando si e' scesi */
  (React.useLayoutEffect||useEffect)(()=>{if(rosso)return;const el=ref.current;if(!el)return;
    const e254=_ecc254(el);
    /* [giro 296 PO-535] con `adatta` (la striscia della partita) il NOME CORTO, prima di cedere il posto alla sigla, prova a stringere il
       corpo fino al minimo della scala (12 px), come gia' fa la sigla dal giro 203: «mai la sigla accanto allo stemma con la stessa
       sigla» finche' il nome corto ci sta. Se a 12 px non entra si scende alla sigla col corpo pieno. */
    if(e254.fuori&&ad203&&cand.corto296>=0&&liv===cand.corto296&&liv<cand.length-1){
      const cur=parseFloat(getComputedStyle(el).fontSize)||13;const nuovo=Math.max(ADATTA203_MIN,Math.floor(cur*e254.box/e254.testo*10)/10);
      /* [giro 1438 · PO-1665] col testo grande del telefono (text-size-adjust 130%) il corpo CALCOLATO e' 1,3 volte quello scritto: chiesti
         12 px se ne leggono 15,6, «nuovo < cur» resta vero per sempre e la scala non scendeva mai alla sigla («ALTOAD» tagliato nella
         barra). Se il corpo scritto e' gia' quello che si chiederebbe, si scende al gradino dopo. Rosso __CPM_NO_G1438 = come prima. */
      const _fermo1438=!(typeof window!=='undefined'&&window.__CPM_NO_G1438)&&fs203>0&&nuovo>=fs203-0.05;
      if(nuovo<cur-0.05&&!_fermo1438){if(!dec.current)dec.current=(el.parentElement&&el.parentElement.clientWidth)||0;setFs203(nuovo);return;}
      dec.current=(el.parentElement&&el.parentElement.clientWidth)||0;setFs203(0);setLiv(liv+1);return;}
    if(e254.fuori&&liv<cand.length-1){dec.current=(el.parentElement&&el.parentElement.clientWidth)||0;setLiv(liv+1);}
    else if(ad203&&liv>=cand.length-1&&e254.fuori){/* [giro 203] ultimo gradino che non entra: si riduce il corpo, mai sotto il minimo */
      const cur=parseFloat(getComputedStyle(el).fontSize)||13;const nuovo=Math.max(ADATTA203_MIN,Math.floor(cur*e254.box/e254.testo*10)/10);
      if(nuovo<cur-0.05){if(!dec.current)dec.current=(el.parentElement&&el.parentElement.clientWidth)||0;setFs203(nuovo);}}});
  /* si risale al nome intero quando lo spazio CRESCE (contenitore piu' largo di quando si e' scesi, finestra, carattere caricato);
     si riscende se il testo non ci sta piu'. Mai su un restringimento causato dal proprio testo piu' corto: niente oscillazioni */
  useEffect(()=>{if(rosso)return;const el=ref.current;if(!el)return;
    const azzera=()=>{dec.current=0;setLiv(0);setFs203(0);setGiro(g=>g+1);};
    let w=window.innerWidth;const onR=()=>{if(Math.abs(window.innerWidth-w)>0.5){w=window.innerWidth;azzera();}};window.addEventListener("resize",onR);
    let vivo=true;try{document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{if(vivo)azzera();});}catch(_e){}
    /* [giro 332 · PO-620] il ResizeObserver gira DOPO il layout e PRIMA del disegno: un setState da qui finiva in un compito successivo,
       quindi il fotogramma veniva disegnato col nome intero tagliato e la scala scendeva solo dopo. MISURATO sul runner del treno
       45066026690 (412 px, «FC Biancocelesti Primavera» 142>75 px nella riga del salvataggio della Home, poi «Biancocelesti»): un lampo
       che il banco veloce non vedeva e un telefono lento si'. Ora la discesa si fa dentro il callback con flushSync: la scala arriva al
       gradino giusto prima che il fotogramma venga disegnato. Rosso window.__CPM_NO_G332 = come prima. */
    const _sub332=(f)=>{if(!(typeof window!=='undefined'&&window.__CPM_NO_G332)&&ReactDOM&&ReactDOM.flushSync){try{ReactDOM.flushSync(f);return;}catch(_e332){}}f();};
    let ro=null;if(typeof ResizeObserver!=="undefined"){ro=new ResizeObserver(()=>{const pe=el.parentElement;
      if(dec.current&&pe&&pe.clientWidth>dec.current+1){_sub332(azzera);return;}
      if(_ecc254(el).fuori)_sub332(()=>setGiro(g=>g+1));});ro.observe(el);if(el.parentElement)ro.observe(el.parentElement);}
    return()=>{vivo=false;window.removeEventListener("resize",onR);if(ro)ro.disconnect();};},[rosso]);
  const L=Math.min(liv,cand.length-1);
  const T=as;
  return(<T ref={ref} data-cpm={cpm||"nome-squadra-182"} data-nome182={L} data-intero182={cand[0]} data-cand182={key} data-corto296={cand.corto296>=0?cand[cand.corto296]:undefined} title={cand[0]} {...rest}
    data-corpo203={ad203&&fs203?fs203:undefined}
    style={{...style,...(ad203&&fs203?{fontSize:fs203}:{}),...(ad203&&fs203&&cand.corto296>=0&&L===cand.corto296&&!_no783()?{letterSpacing:0}:{}),overflow:"hidden",whiteSpace:"nowrap",textOverflow:rosso?"ellipsis":"clip",minWidth:0}}>{rosso?cand[0]:cand[L]}</T>);
}
/* [giro 1304 · PO-1531] IL NOME SU DUE RIGHE, MAI SPEZZATO A META' PAROLA. Dove il nome di squadra ha due righe (tabellone di fine
   partita) il testo andava a capo con overflowWrap:break-word: a 360 px col testo grande «POLISPORTI / VA CENTRO». Qui si va a capo
   solo fra le parole; se una parola non entra nella colonna, o servono piu' di `righe` righe, si scende lungo la stessa scala di
   NomeSquadra182 (intero → abbreviato → senza sigla → nome corto → sigla). Rosso __CPM_NO_G1304 = il nome intero spezzato come prima. */
function NomeSquadraRighe1304({team,fb,righe=2,style={},cpm,...rest}){
  const cand=candidatiSquadra182(team,fb);const key=cand.join("|");
  const rosso=typeof window!=='undefined'&&!!window.__CPM_NO_G1304;
  const[liv,setLiv]=useState(0);const ref=useRef(null);const[,setRev3012]=useState(0);/* [bug 31/12] rifa' la misura anche col gradino gia' a 0 */
  useEffect(()=>{setLiv(0);},[key]);
  (React.useLayoutEffect||useEffect)(()=>{if(rosso)return;const el=ref.current;if(!el||liv>=cand.length-1)return;
    const lh=parseFloat(getComputedStyle(el).lineHeight)||((parseFloat(getComputedStyle(el).fontSize)||16)*1.15);
    const parola=el.scrollWidth>el.clientWidth+0.5,troppe=el.scrollHeight>lh*righe+1.5;
    if(parola||troppe)setLiv(liv+1);});
  useEffect(()=>{if(rosso)return;const on=()=>setLiv(0);window.addEventListener("resize",on);return()=>window.removeEventListener("resize",on);},[rosso]);
  /* [bug 31/12] il carattere ingrandito dal telefono (130/200%) o una colonna che cambia larghezza senza «resize» della finestra: il nome
     restava al gradino scelto col carattere di prima e usciva tagliato a fine partita («Selezione Granata» 54 px oltre a 200%). La scala
     riparte quando cambiano la larghezza disponibile o il corpo del carattere (non l'altezza: cambiare gradino non riaccende la ripartenza).
     Rosso __CPM_NO_GNOMI3012. */
  useEffect(()=>{if(rosso||typeof ResizeObserver==='undefined'||(typeof window!=='undefined'&&window.__CPM_NO_GNOMI3012))return;const el=ref.current;if(!el)return;let k0=null;
    const ro=new ResizeObserver(()=>{try{const k=(el.parentElement?el.parentElement.clientWidth:0)+'|'+getComputedStyle(el).fontSize;if(k0!==null&&k!==k0){setLiv(0);setRev3012(r=>r+1);}k0=k;}catch(_e){}});ro.observe(el);if(el.parentElement)ro.observe(el.parentElement);return()=>ro.disconnect();},[rosso]);
  const L=rosso?0:Math.min(liv,cand.length-1);
  return(<div ref={ref} data-cpm={cpm||"nome-righe-1304"} data-nome1304={L} title={cand[0]} {...rest}
    style={rosso?{...style,overflowWrap:"break-word",display:"-webkit-box",WebkitLineClamp:righe,WebkitBoxOrient:"vertical",overflow:"hidden"}:{...style,overflowWrap:"normal",wordBreak:"normal",hyphens:"manual",whiteSpace:"normal",overflow:"hidden"}}>{cand[L]}</div>);
}
if(typeof window!=='undefined'){window.__CPM_NOMI182={abbrevia:abbreviaSquadra182,candidati:candidatiSquadra182};}
/* [giro 190 · PO-380a · G181-01 «consiglio tagliato coi puntini: Nessun taglio in profondita':…»] UN TESTO DI FRASI INTERE.
   Si mostrano le frasi del testo dalla prima in poi, quante ne stanno in `righe` righe: mai una frase a meta', mai i tre puntini.
   Se nemmeno la prima frase ci sta, la prima frase va a capo per intero (il riquadro cresce, il testo resta leggibile). */
function FraseIntera190({testo,righe=2,style={},cpm}){
  const fr=String(testo||"").match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)||[String(testo||"")];
  const parti=fr.map(x=>x.trim()).filter(Boolean);const key=parti.join("|");
  const[n,setN]=useState(parti.length);const ref=useRef(null);
  useEffect(()=>{setN(parti.length);},[key]);// eslint-disable-line
  (React.useLayoutEffect||useEffect)(()=>{const el=ref.current;if(!el)return;const lh=parseFloat(getComputedStyle(el).lineHeight)||16;
    if(el.scrollHeight>lh*righe+2&&n>1)setN(n-1);});
  return(<div ref={ref} data-cpm={cpm||"frase-intera-190"} data-frasi190={n+"/"+parti.length} style={{...style,whiteSpace:"normal",overflowWrap:"anywhere"}}>{parti.slice(0,Math.max(1,n)).join(" ")}</div>);}
function TitoloV2({occhiello,titolo,destra,cpm}){
  return(<div data-cpm={cpm||"titolo-v2"} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:"6px 12px",flexWrap:"wrap",padding:"2px 2px 0"}}>
    <div style={{display:"flex",flexDirection:"column",gap:2,minWidth:0}}>
      {occhiello&&<span style={{fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:"0.14em",textTransform:"uppercase",color:TINTE.sec}}>{occhiello}</span>}
      <h2 style={{margin:0,...fsTV(FS.display,FW.bold),textTransform:"uppercase",letterSpacing:"0.02em",color:TINTE.testo,overflowWrap:"anywhere"}}>{titolo}</h2>
    </div>
    {destra||null}
  </div>);}
/* [PO-302 tappa 2b · V2Stagione] etichetta a blocchetto (CASA / FUORI / COPPA / competizione): maiuscolo spaziato sull'incasso, colore = significato */
function TagV2({t,c,cpm}){return(<span data-cpm={cpm||"tag-v2"} style={{display:"inline-flex",alignItems:"center",fontSize:FS.caption,fontWeight:FW.bold,letterSpacing:"0.1em",textTransform:"uppercase",lineHeight:1.3,padding:"2px 7px",borderRadius:RAD.xs,background:TH.surface2,color:c||TH.muted,whiteSpace:"nowrap"}}>{t}</span>);}
/* tacche d'intensita' (interesse di mercato, livello del trainer): n accese su tot, colore unico */
function TaccheV2({n,tot=3,col,label,w=14}){
  return(<span data-cpm="tacche-v2" role="img" aria-label={label||(n+" su "+tot)} style={{display:"inline-flex",gap:3,flexShrink:0}}>
    {Array.from({length:tot}).map((_,i)=><span key={i} style={{width:w,height:6,borderRadius:3,background:i<n?(col||TINTE.verde):TINTE.anello}}/>)}</span>);}
/* [giro 235 · PO-458 / G195-13, dentro PO-391 «popolarita' e fiducia a gradini, non a barra»] LA STESSA GRANDEZZA HA SEMPRE LA STESSA
   FORMA: fiducia del mister e popolarita' erano barre in Home e anelli in Club. Ora un solo disegno in tutte e due le schede: cinque
   gradini (tacche), la parola del gradino e il numero piccolo. Le soglie della fiducia sono quelle del giudizio «Allenatore» del Club
   (85/70/50/30: In crisi · In dubbio · Neutro · Fiducioso · Fiducia totale), cosi' tacche e parole non si contraddicono; la
   popolarita' sale per quinti (20/40/60/80). Rosso __CPM_NO_G235: barre in Home e anelli in Club. */
const GRADINI235={fiducia:{s:SOGLIE_FIDUCIA372/* [giro 372] la stessa sorgente dei testi del mister (src/08) */,p:["In crisi","In dubbio","Neutro","Fiducioso","Fiducia totale"],col:TINTE.verde},
  popolarita:{s:[20,40,60,80],p:["Poco conosciuto","Conosciuto","Apprezzato","Popolare","Idolo"],col:TINTE.oro}};
function GradiniV235({k,l,v}){
  const g=GRADINI235[k]||GRADINI235.fiducia;const x=Math.round(+v||0);const n=1+g.s.filter(t=>x>=t).length;
  return(<div data-gradini235={k} role="img" aria-label={l+": "+g.p[n-1]+", "+x+" su 100"} style={{background:TINTE.sup,border:"1px solid "+TINTE.bordo,borderRadius:RAD.lg,padding:"10px 12px",display:"flex",flexDirection:"column",gap:6,minWidth:0}}>
    {/* [giro 1384 · PO-1611] «Fiducia del mister» va su due righe e «Popolarità» su una: tacche e parole stavano ad altezze diverse
       nelle due caselle affiancate. L'etichetta prende lo spazio in piu', tacche e parola stanno in fondo, alla stessa altezza. Rosso __CPM_NO_G1384. */}
    <span style={{fontSize:FS.caption,fontWeight:FW.semibold,letterSpacing:"0.06em",textTransform:"uppercase",color:TINTE.sec,...((typeof window!=='undefined'&&window.__CPM_NO_G1384)?{}:{flex:"1 0 auto"})}}>{l}</span>
    <span data-cpm="tacche1384" style={{display:"flex",gap:4}}>{[1,2,3,4,5].map(i=><span key={i} style={{flex:"1 1 0",height:8,borderRadius:RAD.xs,background:i<=n?g.col:TINTE.anello}}/>)}</span>
    <span style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:6,...((typeof window!=="undefined"&&window.__CPM_NO_G2657)?{}:{flexWrap:"wrap",columnGap:6,rowGap:0})}}>{/* [giro 2657 · PO-2884] «64/100» col testo grande usciva dal riquadro di 36 px: ora va a capo sotto il gradino. Rosso __CPM_NO_G2657 */}<span style={{fontSize:FS.small,fontWeight:FW.bold,color:TINTE.testo}}>{g.p[n-1]}</span><span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.semibold,color:TINTE.sec}}>{x}/100</span></span>
  </div>);}
/* Sprint 33 C4 — SVG Sparkline */
/* [giro 2657 · PO-2884] due caselle affiancate (Fiducia · Popolarità): se una parola non ci sta nella sua casella
   («POPOLARITÀ» col testo grande a 360 px) le caselle vanno una sotto l'altra. */
function colonnaSola2657(el){
  if(!el||el._cs2657||(typeof window!=="undefined"&&window.__CPM_NO_G2657))return;el._cs2657=1;
  const misura=()=>{el.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";
    const esce=[...el.children].some(c=>{const q=c.getBoundingClientRect();return [...c.querySelectorAll("*")].some(x=>{if(x.children.length||!(x.textContent||"").trim())return false;const r=x.getBoundingClientRect();return r.width&&(r.right>q.right-2||x.scrollWidth>x.clientWidth+1);});});
    if(esce)el.style.gridTemplateColumns="minmax(0,1fr)";};
  misura();try{requestAnimationFrame(misura);if(typeof ResizeObserver!=="undefined"){let w=0;new ResizeObserver(()=>{const v=el.clientWidth;if(v!==w){w=v;misura();}}).observe(el);}}catch(_e){}
}
/* [giro 2656 · PO-2883] riga di numeri a colonne (Partite/Gol/Assist/Voto medio): se anche una colonna non ci sta (testo grande, telefono stretto)
   le colonne diventano due per riga, mai tre più una. Si rimisura al cambio di larghezza. */
function dueRighe2656(el){
  if(!el||el._dr2526)return;el._dr2526=1;
  const misura=()=>{const k=[...el.children];k.forEach(c=>{c.style.flex="1 1 0";c.style.minWidth="0";});
    const stretta=k.some(c=>c.scrollWidth>c.clientWidth+1||[...c.querySelectorAll("*")].some(x=>!x.children.length&&x.scrollWidth>x.clientWidth+1));
    k.forEach(c=>{c.style.flex=stretta?"1 1 calc(50% - 4px)":"1 1 0";c.style.minWidth=stretta?"min-content":"0";});};
  misura();try{requestAnimationFrame(misura);if(typeof ResizeObserver!=="undefined"){let w=0;new ResizeObserver(()=>{const v=el.clientWidth;if(v!==w){w=v;misura();}}).observe(el);}}catch(_e){}
}
function Sparkline({data,color,width,height}){
  var w=width||100;var h=height||30;var c=legCol944(color||TH.primary);/* [7.944] la tinta si alza sul fondo scuro: qui il colore arriva dal club, non dalla palette */
  if(!data||data.length<2)return <svg width={w} height={h}></svg>;
  var mn=data[0];var mx=data[0];
  for(var i=1;i<data.length;i++){if(data[i]<mn)mn=data[i];if(data[i]>mx)mx=data[i];}
  var rng=mx-mn||1;
  var pts="";
  for(var j=0;j<data.length;j++){var px=Math.round(j/(data.length-1)*(w-6)+3);var py=Math.round(h-3-(data[j]-mn)/rng*(h-6));pts+=(j>0?" ":"")+px+","+py;}
  var lp=pts.split(" ").slice(-1)[0].split(",");
  /* [7.75.0 UI Kit] area sfumata + baseline tenue (look KpiTile del prototipo) — additivo, props invariati */
  var poly="3,"+(h-1)+" "+pts+" "+(w-3)+","+(h-1);
  return(
    <svg width={w} height={h} style={{overflow:"visible"}}>
      <line x1="3" y1={h-2.5} x2={w-3} y2={h-2.5} stroke={c} strokeWidth="1" opacity="0.12"/>
      <polygon points={poly} fill={c} fillOpacity="0.13" stroke="none"/>
      <polyline points={pts} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={lp[0]} cy={lp[1]} r="2.5" fill={c}/>
    </svg>
  );
}

/* ============================================================================
   DESIGN SYSTEM · PRIMITIVE LIBRARY (FASE 1 · Ondata 1)
   Componenti additivi, theme-aware, consumati dalle ondate 2-7. Nessun uso qui
   → zero regressione. Tutti leggono i token TH/FS/FW/SP/RAD/MO.
   ========================================================================== */

/* SectionHeader — intestazione di sezione unificata (retira il pattern "fontSize:FS.caption·uppercase·letterSpacing" ripetuto ~40×). */
function SectionHeader({children,icon,right,style={}}){
  return(<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:SP.md,...style}}>
    <div style={{display:"flex",alignItems:"center",gap:6,fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint,textTransform:"uppercase",letterSpacing:1.2}}>{icon&&<span style={{fontSize:FS.body}}>{icon}</span>}{children}</div>
    {right!=null&&<div>{right}</div>}
  </div>);
}

/* [G8.3 · direttiva PO 21/09 «se una schermata e' troppo lunga valuta se mettere degli accordion»]
   FISARMONICA — una sezione che si apre e si chiude.
   IL NUMERO CHE L'HA CHIESTA. La griglia mobile misura l'altezza dello scorritore vero
   (div.cpm-scroll, non il documento: il documento risponde sempre 915 px ed e' falso).
   A 412 px, in schermate da 915: Carriera · Profilo 3.394 px = 3,71 schermate ·
   Dashboard 2.704 = 2,96 · Club 2.341 = 2,56. Le altre cinque stanno in una schermata sola.
   REGOLE, perche' un accordion mal fatto nasconde il gioco invece di ordinarlo:
     · si chiude quello che si CONSULTA (albo, storico, record), mai quello che si USA;
     · il cappello dice sempre QUANTO c'e' dentro (il numero di voci), cosi' chiuso non mente;
     · la scelta del giocatore RESTA (safeLS per id) — riaprire la stessa sezione a ogni
       ingresso sarebbe peggio di non averla chiusa;
     · e' un <button> vero con aria-expanded: chi naviga da tastiera o con la voce lo trova;
     · corpo del cappello >= FS.caption (11 px, il pavimento dichiarato) e colori dai token,
       cosi' non apre un buco nel contrasto misurato dalla griglia. */
/* [giro 235 · PO-457 / G195-09] IL PROFILO IN CINQUE GRUPPI. Venti fisarmoniche in fila, con nomi che si confondevano («Statistiche» e
   «Statistiche carriera», «Record di carriera» e «Record personali», tre voci di premi) e due parole inglesi («Milestone», «Achievement»),
   diventano cinque gruppi con nomi chiari: Numeri · Premi e traguardi · Storia · Persone · Contratto e attributi. Il GRUPPO e' la sola
   cosa che si apre e si chiude (stesse regole della Fisarmonica: e' un <button> con aria-expanded, il cappello dice quante sezioni ha,
   la scelta resta per id); dentro, ogni vecchia fisarmonica diventa una SEZIONE fissa col suo titolo (role heading, livello 3) e il
   nome nuovo di NOMI235. Un gruppo senza sezioni (carriera giovane) non si disegna. Rosso __CPM_NO_G235: le venti fisarmoniche. */
const GruppoCtx235=React.createContext(false);
const NOMI235={"profilo-statistiche":"Questa stagione","s24-statistiche-carriera":"Andamento negli anni","profilo-record":"Massimi di carriera",
  "s24-record-di-carriera":"Piazzamenti e titoli","profilo-trofei":"Bacheca dei trofei","s24-record-premi-personali":"Premi individuali",
  "profilo-corsa-premi":"Corsa ai premi della stagione","profilo-mvp-mese":"Giocatore del mese","profilo-milestone":"Traguardi","profilo-achievement":"Imprese",
  "s24-modalita-sfida":"La tua sfida","profilo-biografia":"Biografia","profilo-timeline":"Stagione per stagione","profilo-diario":"Diario di carriera",
  "profilo-memoria":"Memoria della carriera","profilo-match-cuore":"Partita del cuore","s24-la-citta-ti-ricorda":"La città ti ricorda",
  "profilo-allenatori":"I tuoi allenatori","profilo-stampa":"La stampa","profilo-attributi":"Attributi","profilo-status-u18":(_g260()?"Stato Primavera":"Stato Under 18")/* [giro 260 · decisione PO D] */,
  "profilo-contratto":"Contratto"};
function GruppoProfilo235({id,titolo,nota,aperta=false,children}){
  const figli=React.Children.toArray(children).filter(Boolean);
  const _k="cpm-gr235-"+id;const _tutteAperte=(typeof window!=='undefined'&&window.__CPM_FIS_APERTE)||false;
  const[apr,setApr]=useState(()=>{try{if(_tutteAperte)return true;const v=safeLS.get(_k);return v==null?!!aperta:v==="1";}catch(_e){return !!aperta;}});
  const cambia=()=>{setApr(p=>{const n=!p;try{safeLS.set(_k,n?"1":"0");}catch(_e){}return n;});};
  if(!_g235())return <>{figli}</>;
  if(!figli.length)return null;
  const _no1386=typeof window!=='undefined'&&!!window.__CPM_NO_G1386;const _sez1386=figli.length===1?"1 sezione":figli.length+" sezioni";const _v2648=!(typeof window!=="undefined"&&window.__CPM_NO_G2648);/* [giro 2648 · PO-2875] «4 sezioni» non aiuta a scegliere cosa aprire: resta la riga che dice cosa c'e' dentro */
  return(
    <section data-gruppo235={titolo} aria-label={titolo} style={{display:"flex",flexDirection:"column"}}>
      <button onClick={cambia} aria-expanded={apr} className="cpm-press cpm-t40 cpm-t40h"
        style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 13px",minHeight:_tocco292()?48:(_mouse110()?40:undefined),cursor:"pointer",
          background:TINTE.sup,border:"1px solid "+TINTE.bordo,borderRadius:apr?(RAD.lg+"px "+RAD.lg+"px 0 0"):(RAD.lg+"px"),fontFamily:"inherit",textAlign:"left"}}>
        <span style={{display:"flex",flexDirection:"column",gap:2,minWidth:0,flex:1}}>
          <span role="heading" aria-level={2} style={{...fsTV(FS.subhead,FW.bold),textTransform:"uppercase",letterSpacing:"0.04em",color:TINTE.testo}}>{titolo}</span>
          {/* [giro 1386 · PO-1613] «3 sezioni» stava in una colonna a destra e rubava ~70 px al titolo: a 360 px col testo grande
             «CONTRATTO E ATTRIBUTI» andava su due righe. Il conto passa in coda alla riga di spiegazione. Rosso __CPM_NO_G1386. */}
          {(nota||(!_no1386&&!_v2648))&&<span data-cpm="nota1386" style={{fontSize:FS.caption,color:TINTE.sec,lineHeight:1.3}}>{nota}{_no1386||_v2648?null:<span className="cpm-num" style={{fontWeight:FW.bold,whiteSpace:"nowrap"}}>{(nota?" · ":"")+_sez1386}</span>}</span>}
        </span>
        {_no1386&&<span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TINTE.sec,flexShrink:0}}>{_sez1386}</span>}
        <span aria-hidden style={{fontSize:FS.subhead,color:TINTE.sec,lineHeight:1,transform:apr?"rotate(90deg)":"none",transition:"transform "+MO.fast+"ms"}}>&#8250;</span>
      </button>
      {apr&&<div style={{display:"flex",flexDirection:"column",gap:_sb(9),padding:"10px 8px 8px",border:"1px solid "+TINTE.bordo,borderTop:"none",borderRadius:"0 0 "+RAD.lg+"px "+RAD.lg+"px"}}>
        <GruppoCtx235.Provider value={true}>{figli}</GruppoCtx235.Provider></div>}
    </section>);
}
/* [giro 257 PO-496 seguito] il segno: «R» piccola a fianco del nome, posizione assoluta dove serve (le righe della Rosa non si allargano) */
function SegnoR257({abs=false,size=14,dc="rigorista257"/* [giro PUN] il riquadro «Tiratori» usa un altro data-cpm: la «R» della riga resta una sola */}){return <span data-cpm={dc} title="Rigorista" aria-label="Rigorista" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:size,height:size,borderRadius:RAD.xs,background:TINTE.oro,color:TINTE.bg,fontSize:Math.round(size*0.72),fontWeight:FW.black,lineHeight:1,flexShrink:0,...(abs?{position:"absolute",top:-3,right:-3,boxShadow:"0 0 0 1px "+TINTE.bg}:{})}}>R</span>;}
/* [giro PUN] lo stesso pallino oro della R per il punizionista: «PU» (la «P» sola e' gia' il reparto dei portieri nella stessa riga) */
function SegnoPun({size=14,dc="punizionista"}){return <span data-cpm={dc} title="Punizioni" aria-label="Punizioni" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:size,height:size,padding:"0 2px",boxSizing:"border-box",borderRadius:RAD.xs,background:TINTE.oro,color:TINTE.bg,fontSize:Math.round(size*0.72),fontWeight:FW.black,lineHeight:1,flexShrink:0}}>PU</span>;}
/* [giro 299 PO-563, scelta PO «C e VC come la R» — rosso window.__CPM_NO_G299] lo stesso pallino della R (stessa altezza, stesso oro, stesso
   raggio): «C» il capitano, «VC» il vice. La sigla di due lettere allarga il pallino, non lo alza. */
function SegnoFascia299({sigla="C",size=14}){const vc=sigla==="VC";return <span data-cpm="fascia299" data-fascia={sigla} title={vc?"Vice-capitano":"Capitano"} aria-label={vc?"Vice-capitano":"Capitano"} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:size,height:size,padding:vc?"0 2px":0,boxSizing:"border-box",borderRadius:RAD.xs,background:TINTE.oro,color:TINTE.bg,fontSize:Math.round(size*0.72),fontWeight:FW.black,lineHeight:1,flexShrink:0}}>{sigla}</span>;}
/* [giro 299 PO-564 «angoli non arrotondati correttamente, fai un check su tutti i box» — rosso window.__CPM_NO_G299]
   REGOLA UNICA DEGLI ANGOLI DEI RIQUADRI (misurata dal censimento docs/sviluppo/giro299/CENSIMENTO-ANGOLI.md, guardiano rosa-angoli-299):
   1. un riquadro (Card, fisarmonica, sezione) ha raggio RAD.lg; un riquadro DENTRO un altro riquadro ha raggio <= quello del padre
      (sezione dentro un gruppo: RAD.md);
   2. TESTATA + CORPO attaccati sono un riquadro solo: la testata e' tonda sopra e squadrata sotto, il corpo squadrato sopra e tondo
      sotto, con lo STESSO raggio; il lato che si tocca e' squadrato da tutti e due e senza filo doppio;
   3. la regola 2 la applica la Fisarmonica al primo e all'ultimo figlio del corpo ([data-corpo299], CSS in src/19): chi la usa non
      deve piu' scrivere «0 0 6px 6px» sulla sua Card, e chi non l'aveva scritto (Rosa, Allenatore: la foto del PO) e' a posto lo stesso.
   Prima: testata RAD.xs (6) e corpo a volte 6 a volte 16 con gli angoli alti tondi sotto una testata squadrata. */
const RAGGI299={riquadro:RAD.lg,annidato:RAD.md};
const _g299=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G299);
function Fisarmonica({id,titolo,icona,quante,aperta=false,children,style={}}){
  const _gr235=React.useContext(GruppoCtx235)&&_g235();
  if(_gr235){/* [giro 235] dentro un gruppo del Profilo: sezione col nome nuovo. [giro 341 PO-618] si chiude dalla testata */
    const _suf=typeof titolo==="string"?((titolo.match(/\s\([^)]*\)$/)||[""])[0]):"";const t=NOMI235[id]?NOMI235[id]+_suf:titolo;/* «Achievement (4/34)» → «Imprese (4/34)» */
    const _k341="cpm-sez341-"+id;
    const[apr341,setApr341]=useState(()=>{try{if(typeof window!=='undefined'&&window.__CPM_FIS_APERTE)return true;const v=safeLS.get(_k341);return v==null?true:v==="1";}catch(_e){return true;}});
    if(_g341()){const _ra=_g299()?RAGGI299.annidato:RAD.xs;
      const cambia341=()=>{setApr341(p=>{const n=!p;try{safeLS.set(_k341,n?"1":"0");}catch(_e){}return n;});};
      return(
      <div data-sezione235={typeof t==="string"?t:id} data-sez341={id} data-fis={id} style={{...style,marginBottom:0}}>
        <button onClick={cambia341} aria-expanded={apr341} className="cpm-press cpm-t40 cpm-t40h"
          style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"7px 11px",minHeight:_tocco292()?44:(_mouse110()?36:undefined),cursor:"pointer",
            background:TH.card,border:"1px solid "+TH.cardBorder,borderRadius:apr341?(_ra+"px "+_ra+"px 0 0"):(_ra+"px"),
            borderBottom:apr341?"none":"1px solid "+TH.cardBorder,fontFamily:"inherit",textAlign:"left"}}>
          {icona&&<span style={{fontSize:FS.body,flexShrink:0}}>{icona}</span>}
          <span role="heading" aria-level={3} style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.text,textTransform:"uppercase",letterSpacing:1.2}}>{t}</span>
          {quante!=null&&<span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint}}>{quante}</span>}
          <span aria-hidden data-freccia341="1" style={{marginLeft:"auto",fontSize:FS.body,color:TH.faint,lineHeight:1,
            transform:apr341?"rotate(90deg)":"none",transition:"transform "+MO.fast+"ms"}}>&#8250;</span>
        </button>
        {apr341&&<div data-corpo299={_g299()?"1":undefined} style={_g299()?{"--r299":_ra+"px"}:undefined}>{children}</div>}
      </div>);}
    return(
      <div data-sezione235={typeof t==="string"?t:id} style={{...style,marginBottom:0}}>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"7px 11px",background:TH.card,border:"1px solid "+TH.cardBorder,borderBottom:"none",borderRadius:(_g299()?RAGGI299.annidato:RAD.xs)+"px "+(_g299()?RAGGI299.annidato:RAD.xs)+"px 0 0"}}>
          {icona&&<span style={{fontSize:FS.body,flexShrink:0}}>{icona}</span>}
          <span role="heading" aria-level={3} style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.text,textTransform:"uppercase",letterSpacing:1.2}}>{t}</span>
          {quante!=null&&<span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint}}>{quante}</span>}
        </div>
        <div data-corpo299={_g299()?"1":undefined} style={_g299()?{"--r299":RAGGI299.annidato+"px"}:undefined}>{children}</div>
      </div>);
  }
  const _k="cpm-fis-"+id;const _R299=_g299()?RAGGI299.riquadro:RAD.xs;
  /* [G8.5] UN METRO CHE NON GUARDA DENTRO PREMIA CHI NASCONDE. Misurato: chiudendo Rosa e
     Bacheca del Club i nodi sotto soglia di contrasto sono scesi da 49 a 17 — ventinove di
     quelli spariti erano difetti VERI, non risolti. Con `__CPM_FIS_APERTE` ogni fisarmonica
     nasce aperta: la griglia mobile misura allora il contenuto che il giocatore vede quando
     apre, e nascondere smette di far scendere il numero. Non e' una scorciatoia di collaudo:
     e' la condizione perche' la misura resti onesta man mano che le sezioni aumentano. */
  const _tutteAperte=(typeof window!=='undefined'&&window.__CPM_FIS_APERTE)||false;
  const[apr,setApr]=useState(()=>{try{if(_tutteAperte)return true;const v=safeLS.get(_k);return v==null?!!aperta:v==="1";}catch(_e){return !!aperta;}});
  const cambia=()=>{setApr(p=>{const n=!p;try{safeLS.set(_k,n?"1":"0");}catch(_e){}return n;});};
  return(
    <div data-cpm-fis="1" data-fis={id} style={{marginBottom:_sb(SP.md),...style}}>{/* [giro 91 PO-296] data-cpm-fis: dentro una colonna flex con `gap` lo spazio lo da' il gap, non il margine (regola in src/19) */}
      <button onClick={cambia} aria-expanded={apr} className="cpm-press cpm-t40 cpm-t40h"
        style={{width:"100%",display:"flex",alignItems:"center",gap:8,padding:"7px 11px",minHeight:_tocco292()?44:(_mouse110()?36:undefined),cursor:"pointer",
          background:TH.card,border:"1px solid "+TH.cardBorder,borderRadius:apr?(_R299+"px "+_R299+"px 0 0"):(_R299+"px"),
          borderBottom:apr?"none":"1px solid "+TH.cardBorder,fontFamily:"inherit",textAlign:"left"}}>
        {icona&&<span style={{fontSize:FS.body,flexShrink:0}}>{icona}</span>}
        <span style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.text,textTransform:"uppercase",letterSpacing:1.2}}>{titolo}</span>
        {quante!=null&&<span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint}}>{quante}</span>}
        <span aria-hidden style={{marginLeft:"auto",fontSize:FS.body,color:TH.faint,lineHeight:1,
          transform:apr?"rotate(90deg)":"none",transition:"transform "+MO.fast+"ms"}}>&#8250;</span>
      </button>
      {apr&&<div data-corpo299={_g299()?"1":undefined} style={_g299()?{"--r299":_R299+"px"}:undefined}>{children}</div>}
    </div>);
}

/* Badge / Chip — pill semantica. tone: neutral|primary|win|draw|loss|info|warn|gold|record|energy. */
const _BADGE_TONE={
  neutral:["surface2","muted","divider"],primary:["primaryTint","primary","primaryBorder"],
  win:["winBg","winFg","winBd"],draw:["drawBg","drawFg","drawBd"],loss:["lossBg","lossFg","lossBd"],
  info:["bgBlue","txBlue","bdBlue"],warn:["bgAmber","txAmber","bdAmber"],
  gold:["bgAmber","goldText","bdAmber"],record:["bgBlue","record","bdBlue"],energy:["bgBlue","energy","bdBlue"],
};
function Badge({children,tone="neutral",solid=false,icon,size="md",style={}}){
  const t=_BADGE_TONE[tone]||_BADGE_TONE.neutral;
  const sm=size==="sm";
  const base=solid?{background:TH[t[1]],color:"#fff",border:"none"}:{background:TH[t[0]],color:TH[t[1]],border:`1px solid ${TH[t[2]]}`};
  return(<span style={{display:"inline-flex",alignItems:"center",gap:4,padding:sm?"1px 7px":"3px 9px",borderRadius:RAD.pill,fontSize:FS.caption/* [C4] la variante piccola scendeva a 10: sotto il pavimento dichiarato. La densita' la fa il padding, non un corpo illeggibile. */,fontWeight:FW.bold,lineHeight:1.4,whiteSpace:"nowrap",...base,...style}}>{icon}{children}</span>);
}

/* MatchBadge — esito V/N/P unificato (vinta/pareggio/persa, [7.999.49 parte A]). r=result 'W'|'D'|'L' o won/drew. */
function MatchBadge({r,size=22,title}){
  const kind=r==="W"||r==="win"||r===true?"win":(r==="D"||r==="draw"?"draw":"loss");
  const letter=kind==="win"?"V":kind==="draw"?"N":"P"; // [7.999.49 parte A] vocabolario unico V/N/P (P = persa)
  const bg=kind==="win"?TH.winFg:kind==="draw"?TH.drawFg:TH.lossFg;
  return(<div title={title} className="cpm-num" style={{width:size,height:size,borderRadius:RAD.xs,background:bg,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:fsScala(Math.max(FS.caption,size*.45))/* [C4] pavimento 11 px anche quando il quadratino e' piccolo */,fontWeight:FW.black,color:(typeof window!=='undefined'&&window.__CPM_NO_G218)?"#fff":TH.bg/* [giro 218] bianco su verde/giallo/rosso chiari del tema notte era 1,7-2,8:1: inchiostro scuro */,flexShrink:0}}>{letter}</div>);
}


/* Meter — barra 0-100 generica con tone semantica (base per attributi/indicatori, ramp non allarmante). */
function Meter({value,max=100,tone,color,height=6,track,label,right,mb=0,showValue=false}){
  const pct=Math.max(0,Math.min(100,(value/max)*100));
  const c=legCol944(color||(tone==="attribute"?(value>=75?TH.success:value>=55?TH.energy:value>=40?TH.warning:TH.danger):(tone&&TH[tone+"Fg"])?TH[tone+"Fg"]:TH.primary));/* [7.944] idem */
  return(<div style={{marginBottom:mb}}>
    {(label!=null||right!=null||showValue)&&<div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
      {label!=null&&<span style={{fontSize:FS.caption,color:TH.muted,fontWeight:FW.medium}}>{label}</span>}
      {(right!=null||showValue)&&<span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:legCol944(c)}}>{right!=null?right:Math.round(value)}</span>}
    </div>}
    <div style={{height,background:track||TH.track,borderRadius:RAD.pill,overflow:"hidden"}}><div style={{height:"100%",width:pct+"%",background:c,borderRadius:RAD.pill,transition:`width ${MO.slow}ms ${MO.easeOut}`}}/></div>
  </div>);
}

/* KpiTile — cella KPI (numero grande + label + delta/trend). Sostituisce i "numero in fila + barra 3px". */
function KpiTile({label,value,unit,icon,tone,delta,spark,sparkColor,sub,onClick,style={}}){
  const c=tone&&TH[tone+"Fg"]?TH[tone+"Fg"]:tone&&TH[tone]?TH[tone]:TH.text;
  const dUp=delta!=null&&delta>0,dDn=delta!=null&&delta<0;
  const dc=dUp?TH.growth:dDn?TH.regression:TH.muted;
  return(<div onClick={onClick} className={onClick?"cpm-int":""} style={{background:TH.card,border:`1px solid ${TH.cardBorder}`,borderRadius:RAD.lg,padding:SP.lg,cursor:onClick?"pointer":"default",display:"flex",flexDirection:"column",gap:2,...style}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <span style={{fontSize:FS.caption,color:TH.muted,fontWeight:FW.medium,textTransform:"uppercase",letterSpacing:.6}}>{icon&&<span style={{marginRight:5}}>{icon}</span>}{label}</span>
      {delta!=null&&<span className="cpm-num" style={{fontSize:FS.caption,fontWeight:FW.bold,color:dc}}>{dUp?"▲":dDn?"▼":"■"} {Math.abs(delta)}</span>}
    </div>
    <div style={{display:"flex",alignItems:"baseline",gap:3}}>
      <span className="cpm-num" style={{fontSize:FS.display,fontWeight:FW.black,color:legCol944(c),lineHeight:1.05}}>{value}</span>
      {unit&&<span style={{fontSize:FS.small,color:TH.faint,fontWeight:FW.semibold}}>{unit}</span>}
    </div>
    {sub&&<span style={{fontSize:FS.caption,color:TH.faint}}>{sub}</span>}
    {spark&&spark.length>1&&<div style={{marginTop:4}}><Sparkline data={spark} color={sparkColor||c} width={110} height={26}/></div>}
  </div>);
}

/* EmptyState — stato vuoto coerente. */
function EmptyState({icon="📭",title,sub,action,style={}}){
  return(<div style={{textAlign:"center",padding:`${SP.xxxl}px ${SP.lg}px`,color:TH.faint,...style}}>
    <div style={{fontSize:34,marginBottom:SP.sm,opacity:.7}}>{icon}</div>
    {title&&<div style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:TH.muted,marginBottom:4}}>{title}</div>}
    {sub&&<div style={{fontSize:FS.small,lineHeight:1.5,maxWidth:320,margin:"0 auto"}}>{sub}</div>}
    {action&&<div style={{marginTop:SP.lg}}>{action}</div>}
  </div>);
}

/* [giro 1260 · PO-1487, Antonio 22/12 «nuovi template di stati, perche' molto spesso sono tutti uguali»] QUATTRO STATI, QUATTRO FACCE.
   Un riquadro vuoto, una cosa che arrivera', una cosa chiusa e una cosa finita erano tutte la stessa riga di testo grigio: non si capiva
   se aspettare, fare qualcosa o niente. Ora:
   · vuoto    — non c'e' ancora niente: bordo tratteggiato, icona spenta, una riga su cosa lo riempira'.
   · attesa   — arrivera' da solo: fondo pieno, filo colorato a sinistra, pillola «quando» (es. «a fine stagione»).
   · bloccato — si apre facendo qualcosa: lucchetto sull'icona, requisito in ambra, eventuale avanzamento «n di m».
   · completo — fatto: fondo verde, spunta.
   compatto=true per stare dentro un elenco o una scheda gia' incorniciata. Rosso window.__CPM_NO_G1260: i chiamanti tornano al testo di prima. */
const _g1260=()=>!(typeof window!=="undefined"&&window.__CPM_NO_G1260);
/* [giro 1291 · PO-1518] Carriera > Nazionale leggibile col testo grande (etichette corte, lista del CT senza puntini). */
const _g1291=()=>!(typeof window!=="undefined"&&window.__CPM_NO_G1291);
/* [giro 1293 · PO-1520] Carriera > Profilo: statistiche e proiezione leggibili col testo grande. */
const _g1293=()=>!(typeof window!=="undefined"&&window.__CPM_NO_G1293);
const _g1297=()=>!(typeof window!=="undefined"&&window.__CPM_NO_G1297);
function Stato1260({tipo="vuoto",icona,titolo,testo,quando,requisito,avanz,azione,compatto=false,style={},...rest}){
  const T={vuoto:{ic:"📭",bg:"transparent",bd:"1px dashed "+TH.cardBorder,acc:TH.muted},attesa:{ic:"⏳",bg:TH.surface2,bd:"1px solid "+TH.cardBorder,acc:TH.brandText},
    bloccato:{ic:"🔒",bg:TH.surface2,bd:"1px solid "+TH.cardBorder,acc:TH.txAmber},completo:{ic:"✅",bg:TH.winBg,bd:"1px solid "+TH.bdGreen,acc:TH.txGreen}}[tipo]||{};
  const lato=compatto?32:44;
  return(<div data-cpm="stato1260" data-stato1260={tipo} data-tipo={tipo} role="status" {...rest} style={{display:"flex",alignItems:"flex-start",gap:compatto?SP.sm:SP.md,padding:compatto?(SP.sm+"px "+SP.md+"px"):(SP.md+"px "+SP.lg+"px"),
      background:T.bg,border:T.bd,borderLeft:tipo==="attesa"?("3px solid "+T.acc):T.bd,borderRadius:compatto?RAD.md:RAD.lg,textAlign:"left",...style}}>
    <span aria-hidden="true" style={{position:"relative",flexShrink:0,width:lato,height:lato,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:RAD.md,
      background:tipo==="vuoto"?"transparent":TH.card,border:"1px solid "+TH.cardBorder,fontSize:compatto?FS.body:FS.title,lineHeight:1,opacity:tipo==="vuoto"?0.6:1,filter:tipo==="vuoto"?"grayscale(1)":"none"}}>
      {icona||T.ic}
      {tipo==="bloccato"&&icona&&<span style={{position:"absolute",right:-6,bottom:-6,width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:RAD.pill,background:TH.card,border:"1px solid "+TH.bdAmber,fontSize:FS.caption}}>🔒</span>}
      {tipo==="completo"&&icona&&<span style={{position:"absolute",right:-6,bottom:-6,width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:RAD.pill,background:TH.card,border:"1px solid "+TH.bdGreen,color:TH.txGreen,fontSize:FS.caption,fontWeight:FW.bold}}>✓</span>}
    </span>
    <span style={{flex:"1 1 0",minWidth:0,display:"flex",flexDirection:"column",gap:compatto?2:SP.xs}}>
      {titolo&&<span style={{...fsTV(compatto?FS.small:FS.body,FW.bold),color:tipo==="vuoto"?TH.muted:TH.text,lineHeight:1.3}}>{titolo}</span>}
      {testo&&<span className="cpm-leggi289" style={{fontSize:compatto?FS.caption:FS.small,color:TH.muted,lineHeight:1.45}}>{testo}</span>}
      {requisito&&<span style={{fontSize:FS.caption,fontWeight:FW.semibold,color:T.acc,lineHeight:1.4}}>{requisito}{avanz?<span className="cpm-num"> · {avanz[0]} di {avanz[1]}</span>:null}</span>}
      {avanz&&<span aria-hidden="true" style={{display:"block",height:4,borderRadius:RAD.pill,background:TH.track||TH.cardBorder,overflow:"hidden",marginTop:2}}><span style={{display:"block",height:"100%",width:Math.max(0,Math.min(100,Math.round(avanz[0]/Math.max(1,avanz[1])*100)))+"%",background:T.acc}}/></span>}
      {quando&&<span style={{alignSelf:"flex-start",display:"inline-flex",alignItems:"center",gap:4,marginTop:2,padding:"2px 8px",borderRadius:RAD.pill,border:"1px solid "+T.acc,color:T.acc,...fsTV(FS.caption,FW.semibold)}}>{typeof _F2794==="function"&&_F2794()?"":"⏳ "}{quando}</span>}
      {azione&&<span style={{marginTop:SP.xs}}>{azione}</span>}
    </span>
  </div>);
}

/* Skeleton — placeholder shimmer unico (retira gli 8 shimmer artigianali). */
function Skeleton({w="100%",h=14,r=RAD.sm,style={}}){
  return(<div style={{width:w,height:h,borderRadius:r,background:`linear-gradient(90deg,${TH.surface2} 25%,${TH.divider} 37%,${TH.surface2} 63%)`,backgroundSize:"200% 100%",animation:`cpmShimmer 1.3s ${MO.easeStd} infinite`,...style}}/>);
}

/* Modal / Dialog — un unico scrim+pannello (retira 8+ backdrop ad-hoc). */
/* [7.999.161 PO-230 «tutte le finestre che compaiono in primo piano devono avere una grafica standard»] LA CORNICE DELLA
   FINESTRA E' UNA SOLA: quella del Modal. Le finestre che non passano dal Modal (impulsi PO-224, momento di carriera, tutorial,
   scelta in partita) prendono da qui fondo, bordo, raggio e ombra. Rosso __CPM_NO_FIN230 (ognuna torna alla sua grafica). */
const finestraStd=(T)=>{const t=T||TH;if(_filo2940())return{background:TINTE.sup,borderRadius:RAD.xl,boxShadow:"none",border:"1px solid "+TINTE.bordo};return{background:t.surface3,borderRadius:RAD.xl,boxShadow:t.el3||TH.el3,border:`1px solid ${t.divider}`};};/* [7.999.162 PO-230] T = tema (la scelta in partita usa TH_DARK): i valori vengono da QUI, non ripetuti a mano */
const finestraOn230=()=>!(typeof window!=='undefined'&&window.__CPM_NO_FIN230);
/* [7.999.162 PO-230, decisione PO 13/10 «la finestra standard e' il Modal del gioco»] IL PANNELLO DEL MODAL E' UN COMPONENTE: fondo chiaro,
   angoli arrotondati, UN SOLO titolo in testa (riga con filo sotto), contenuto, pulsanti d'azione in fondo (riga con filo sopra). Lo usano
   il Modal e le finestre degli impulsi della home (_pop224, via cardInFinestra230). cpm = data-cpm del pannello. */
/* [giro 26 PO-256, collaudo 169 D3] REGISTRO DEI MODALI APERTI: ogni ModalPannello (quindi ogni Modal e le finestre degli impulsi
   della home) si conta al montaggio e si scala allo smontaggio; chi ascolta (la coda dei toast di CareerApp) viene avvisato a ogni
   cambio. Principio: un toast non copre mai un Modal aperto, aspetta che si chiuda (come popup-224 e l'intervista PO-247).
   Solo presentazione: decide QUANDO si mostra un avviso, non cosa dice. Rosso __CPM_NO_TOAST256. */
const _modali256={n:0,ascolta:new Set()};
const modaleAperto256=()=>_modali256.n>0&&!(typeof window!=='undefined'&&window.__CPM_NO_TOAST256);
const _avvisaModali256=()=>{_modali256.ascolta.forEach(f=>{try{f(_modali256.n);}catch(_e){}});};
/* [giro 2940 · PO-3167] LA TESTA DELLE FINESTRE NEL FILO: la fascia del club coi riflettori, l'occhiello in oro, il titolo grande, il volto o il
   disegno a destra. Le finestre scritte prima avevano tutte la loro testa (emoji grande, occhiello maiuscolo, titolo al centro): `smonta2940` la
   riconosce nei primi figli e la ridisegna qui, cosi' la forma e' una sola senza riscrivere cinquanta finestre. */
const Dentro2940=React.createContext(false);
const club2940=()=>({c:_TP235.c||"#8e1f33"});
/* chi sta nella testata di una finestra e' chi si vede grande nel quadro sopra (il volto piccolo allora si toglie: due volte la stessa faccia) */
const Chi2797=React.createContext(null);
function Testa2940({occhiello,titolo,sotto,vis,ico,onClose,onBack,id,piena=true,club,cpm}){
  const _di=React.useContext(Chi2797),_p=_di&&React.isValidElement(vis)?vis.props:{},_vc=_p.coachName||_p.chiave||null,_vt=_p.coachName?"mister":_p.tipo||"giocatore";
  useEffect(()=>{if(_di&&_vc)_di({tipo:_vt,chiave:_vc,tinta:_p.tinta});},[_vc,_vt,_di]);
  const v=vis||(ico&&ICO2797[ico]?<Ico2797 k={ico} d={34}/>:null);
  return(<div data-cpm={cpm||"testa2940"} style={{position:"relative",overflow:"hidden",display:"flex",alignItems:"center",gap:SP.md,minHeight:76,padding:"12px 14px 12px 16px",color:TINTE.testo,background:scena2797(club||club2940()),textAlign:"left",flexShrink:0,...(piena?{borderBottom:"1px solid "+TINTE.bordo}:{borderRadius:RAD.lg,border:"1px solid "+TINTE.bordo})}}>
    {onBack&&<button type="button" onClick={onBack} aria-label="Indietro" className="cpm-press cpm-focus" style={{flexShrink:0,minWidth:44,minHeight:44,padding:0,borderRadius:RAD.md,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(0,0,0,0.28)",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.h,lineHeight:1,cursor:"pointer"}}>‹</button>}{/* [giro 3757] prima del titolo: e' anche il tasto che preme l'Indietro del telefono */}
    <span style={{flex:"1 1 0",minWidth:0,display:"block"}}>
      {occhiello&&<span data-cpm="testa2940-occhiello" style={{display:"block",...fsTV(FS.caption,FW.bold),letterSpacing:"0.08em",textTransform:"uppercase",color:TINTE.oro,lineHeight:1.3}}>{occhiello}</span>}
      <span data-cpm="finestra-titolo" id={id} role="heading" aria-level={2} style={{display:"block",...fsTV(FS.title,FW.bold),lineHeight:1.15,color:TINTE.testo,overflowWrap:"anywhere"}}>{titolo}</span>
      {sotto&&<span data-cpm="testa2940-sotto" style={{display:"block",marginTop:2,fontSize:FS.small,lineHeight:1.35,color:TINTE.testo,overflowWrap:"anywhere"}}>{sotto}</span>}
    </span>
    {v&&<span style={{flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}} data-doppio2797={_vc?"1":undefined}>{v}</span>}
    {onClose&&<button type="button" onClick={onClose} aria-label="Chiudi" className="cpm-press cpm-focus" style={{flexShrink:0,minWidth:44,minHeight:44,padding:0,borderRadius:RAD.md,border:"1px solid rgba(255,255,255,0.18)",background:"rgba(0,0,0,0.28)",color:TINTE.testo,fontFamily:"inherit",fontSize:FS.h,lineHeight:1,cursor:"pointer"}}>×</button>}
  </div>);}
const _soloTesto2940=x=>{const k=_figli2940(x);return k.length>0&&k.every(c=>typeof c==="string"||typeof c==="number")?k.join(""):null;};
const _figli2940=x=>{const o=[];React.Children.toArray(x).forEach(c=>{if(React.isValidElement(c)&&c.type===React.Fragment)o.push(..._figli2940(c.props.children));else if(React.isValidElement(c)&&c.type===Emo2940)o.push(c.props.t);else o.push(c);});return o;};
const _segno2940=t=>{EMO2798.lastIndex=0;return EMO2798.test(t)&&t.replace(EMO2798,"").trim()==="";};
/* un'emoji in testa a una scritta: la scritta pulita e il suo disegno (se c'e') */
function pulisci2940(t){const x=String(t),m=x.match(_EMOF2797),e=m?m[0].replace(/[\uFE0F\s]/g,""):"";return{t:m&&x.length>m[0].length?x.slice(m[0].length):x,ico:SEGNI2798[e]||_ALTRI2940[e]||null};}
const _ALTRI2940={"📞":"agente","🌙":"dashboard","🔔":"dashboard","📰":"post","📱":"post","🎩":"agente","🛡":"squadra","✋":"chiuso","⛔":"chiuso","🏥":"staff","🩺":"staff","👕":"spogliatoio","💡":"fulmine","🌟":"fulmine","⚡":"fulmine","🎤":"microfono","🎙":"microfono","📸":"foto","🧑‍💼":"agente","💶":"affari","💼":"affari","✈":"offerte","🎂":"calendario","🗓":"calendario","📅":"calendario","❤":"mano","🧠":"attributi","💪":"attributi","👔":"agente","🏅":"coppe","📝":"contratto","✍":"contratto","🗣":"voci","🔥":"fulmine","⭐":"fulmine","🏳":"nazionale","🔄":"offerte","🚪":"cessione","👨‍⚕":"staff","⏭":"calendario","👑":"coppe","🎖":"coppe","👟":"marcatori","📉":"investi","🌱":"attributi","🩹":"infortunio","🏛":"hotel","📩":"offerte","📨":"offerte","✉":"offerte","🎉":"coppe","🎬":"foto","🚀":"fulmine","💎":"fulmine","💥":"tiro","🌀":"finta","🔁":"triangolo","🔀":"triangolo","🌧":"pioggia","☔":"pioggia","⛈":"pioggia","🌦":"pioggia","☁":"nuvola","⛅":"nuvola","🌥":"nuvola","🌫":"nuvola","❄":"neve","🌨":"neve","🚑":"infortunio","🥶":"neve","🧱":"club","🏃":"fulmine","🏋":"attributi","📊":"investi","💸":"affari","📢":"immagine","📡":"cerca","🔭":"cerca","🔎":"cerca","🗞":"post","🧤":"mano","🎪":"club","📍":"piano","🎱":"europa","🔊":"immagine","🔇":"silenzio","🗑":"cessione","💾":"contratto","⚙":"opzioni","📘":"guida","ℹ":"guida","👤":"profilo","🧑":"profilo","⚔":"piano","📐":"piano","🚩":"nazionale","🏁":"nazionale","🔗":"offerte","🧊":"silenzio","🥅":"marcatori","🦶":"marcatori","🪑":"rosa","🚌":"auto","🏴":"nazionale","🎁":"offerte","🛒":"compra","🔑":"chiuso","🧣":"curva","👏":"mano","🙌":"mano","🤜":"mano","🤫":"silenzio","☀":"sole","🏕":"mare","👶":"mano","👨‍👩‍👧":"mano","👨":"profilo","🔮":"cerca","🎵":"microfono","📚":"storia","📖":"storia","🗺":"nazionale","🌐":"nazionale","🔐":"chiuso","📤":"offerte","📥":"offerte","🆚":"piano","✊":"mano","👊":"mano","💔":"mano","💙":"mano","💛":"mano","💚":"mano","💜":"mano","💖":"mano","🖤":"mano","🫂":"mano","🙏":"mano","👍":"mano","👎":"mano","👋":"mano","💍":"mano","👨‍👦":"mano","👨‍👩‍👦":"mano","🧒":"mano","👦":"mano","🌹":"mano","🥀":"mano","🌷":"mano","🕊":"mano","💌":"mano","🫡":"mano","🖐":"mano","🙋":"mano","😄":"sorriso","😊":"sorriso","😌":"sorriso","🥹":"sorriso","😍":"sorriso","🙂":"sorriso","😎":"sorriso","😂":"sorriso","😏":"sorriso","🤩":"sorriso","🥳":"sorriso","😉":"sorriso","🤗":"sorriso","🙃":"sorriso","😅":"sorriso","😤":"broncio","😡":"broncio","😱":"broncio","😔":"broncio","😬":"broncio","😐":"broncio","😶":"broncio","😨":"broncio","😰":"broncio","😠":"broncio","😩":"broncio","🤬":"broncio","😑":"broncio","😓":"broncio","😖":"broncio","🤔":"broncio","😟":"broncio","😞":"broncio","😕":"broncio","😮":"broncio","😳":"broncio","😲":"broncio","😪":"broncio","🤷":"broncio","🤦":"broncio","💢":"broncio","😮‍💨":"broncio","😴":"broncio","💨":"vento","🌬":"vento","🌪":"vento","✨":"fulmine","💫":"fulmine","🦁":"fulmine","🎆":"fulmine","🚶":"fulmine","🏹":"fulmine","🔋":"fulmine","💣":"fulmine","🌋":"fulmine","🐺":"fulmine","💯":"fulmine","🦵":"marcatori","🎯":"marcatori","🛑":"club","🏢":"hotel","🏗":"hotel","🏦":"hotel","🧯":"club","🤼":"tutti","👯":"tutti","🤸":"finta","🧘":"silenzio","⚖":"piano","🧭":"piano","📌":"piano","📏":"piano","🎮":"partite","🕹":"partite","🎧":"microfono","🎺":"microfono","🎶":"microfono","📻":"microfono","☕":"tavola","🍕":"tavola","🥗":"tavola","🍽":"tavola","🥂":"tavola","🥤":"tavola","🥐":"tavola","🍿":"tavola","🍻":"tavola","🥦":"tavola","🍖":"tavola","🍳":"tavola","🍲":"tavola","🍷":"tavola","🎽":"spogliatoio","🧦":"spogliatoio","🧢":"spogliatoio","🖼":"arte","🎭":"arte","🎲":"arte","🖌":"arte","🧵":"arte","🪄":"arte","🎊":"coppe","🔝":"coppe","🔱":"coppe","🧳":"offerte","📦":"offerte","🎟":"offerte","👁":"cerca","👀":"cerca","🙈":"cerca","🕵":"cerca","🔬":"cerca","👓":"cerca","🌊":"mare","🏝":"mare","🌴":"mare","🏔":"neve","⛰":"neve","⛄":"neve","🛠":"opzioni","🔩":"opzioni","🔧":"opzioni","🧰":"opzioni","📺":"foto","📽":"foto","🎥":"foto","🎞":"foto","📹":"foto","📷":"foto","📄":"contratto","🧾":"contratto","📓":"contratto","📁":"contratto","📒":"contratto","🗳":"contratto","🖊":"contratto","🚨":"chiuso","🚫":"chiuso","🚧":"chiuso","🤕":"infortunio","🤒":"infortunio","💊":"infortunio","🩻":"infortunio","🌡":"infortunio","🥵":"infortunio","🧑‍⚕":"infortunio","🧑‍🏫":"agente","🧍":"profilo","🤖":"profilo","🤳":"profilo","🎒":"accademia","🕰":"dashboard","🕐":"dashboard","📲":"post","📵":"post","💭":"post","📮":"post","💦":"pioggia","💧":"pioggia","🚿":"pioggia","🌩":"pioggia","🌅":"sole","🌄":"sole","🌆":"sole","🌈":"sole","🏷":"compra","🛍":"compra"};
/* la riga «volto o stemma + nome + ruolo» che molte finestre hanno in cima */
function _riga2940(c){if(!React.isValidElement(c)||c.type!=="div"||((c.props.style||{}).display!=="flex"))return null;const k=_figli2940(c.props.children);if(k.length!==2||!React.isValidElement(k[1])||k[1].type!=="div")return null;
  const v=_volto2940(k[0])?k[0]:null,e=!v&&React.isValidElement(k[0])?_soloTesto2940(k[0].props.children):null;if(!v&&!(e&&_segno2940(e)))return null;
  const D=_figli2940(k[1].props.children),t=_leggi2940(D);return t&&t.n===D.length?{...t,vis:v,ico:v?null:pulisci2940(e+" x").ico}:null;}
function _leggi2940(L){/* L = figli in fila: segno, occhiello, titolo, righe sotto. Torna la testa e quanti figli ha usato */
  const r={sotto:[]};let n=0;for(const c of L){if(!React.isValidElement(c)){if(typeof c==="string"&&!c.trim()){n++;continue;}break;}
    const st=(c.props&&c.props.style)||{},t=(c.type==="div"||c.type==="span"||c.type==="b"||c.type==="h2")?_soloTesto2940(c.props.children):null;
    if(t==null){if(r.titolo||r.vis||c.type===Btn||c.type==="button")break;if(_volto2940(c)){r.vis=c;n++;continue;}
      const g=_riga2940(c);if(g){n++;return{...g,occhiello:r.occhiello||g.occhiello,salta:r.salta,n};}
      if(r.occhiello&&!r.salta){r.salta=c;n++;continue;}break;}
    if(_segno2940(t)){if(r.titolo)break;r.ico=pulisci2940(t+" x").ico||r.ico;n++;continue;}
    const forte=+st.fontWeight>=700,su=st.textTransform==="uppercase";
    if(su&&!r.titolo){if(r.occhiello)break;r.occhiello=t;n++;continue;}
    if(forte&&!r.titolo){const q=pulisci2940(t);r.titolo=q.t;r.ico=r.ico||q.ico;n++;continue;}
    if(!r.titolo||r.sotto.length>=2||t.length>90||st.background||st.border)break;r.sotto.push(t);n++;}
  return r.titolo?{...r,n}:null;}
function smonta2940(children,liv=0){const L=_figli2940(children);if(!L.length)return null;if(React.isValidElement(L[0])&&L[0].type==="style"){const g=smonta2940(L.slice(1),liv);return g&&{testa:g.testa,corpo:[L[0],...g.corpo]};}const a=L[0];if(!React.isValidElement(a))return null;
  if(a.type==="div"){const K=_figli2940(a.props.children),t=_leggi2940(K);
    if(t&&(t.n===K.length||((a.props.style||{}).textAlign==="center"&&K.length-t.n<=3))){const resto=K.slice(t.n);return{testa:t,corpo:[...(t.salta?[t.salta]:[]),...(resto.length?[React.cloneElement(a,{key:"r2940"},...resto)]:[]),...L.slice(1)]};}
    if(L.length===1&&liv<3&&_soloTesto2940(a.props.children)==null){const g=smonta2940(a.props.children,liv+1);if(g)return{testa:g.testa,corpo:[React.cloneElement(a,{key:"g2940"},...g.corpo)]};}}
  const t=_leggi2940(L);return t?{testa:t,corpo:[...(t.salta?[t.salta]:[]),...L.slice(t.n)]}:null;}
/* finestra col suo titolo e, nel corpo, chi ti parla: il titolo diventa l'occhiello, la persona sale nella testa */
function persona2940(children,liv=0){const L=_figli2940(children),g=L.length?_riga2940(L[0]):null;if(g)return{testa:g,corpo:L.slice(1)};
  if(L.length===1&&liv<2&&React.isValidElement(L[0])&&L[0].type==="div"){const q=persona2940(L[0].props.children,liv+1);if(q)return{testa:q.testa,corpo:[React.cloneElement(L[0],{key:"p2940"},...q.corpo)]};}return null;}
function Pannello2940({children,testa:_te,title,footer,onClose,dismissable,width,style,cpm,foglia}){
  const rif=useRef(null),idT=React.useMemo(()=>"fin2940-"+Math.random().toString(36).slice(2,8),[]);
  let testa=null,corpo=children;if(_te)testa={sotto:[],..._te};
  else if(title!=null){const q=typeof title==="string"?pulisci2940(title):{t:title};testa={titolo:q.t,ico:q.ico,sotto:[]};let g=null;try{g=typeof q.t==="string"&&persona2940(children);}catch(_e){}if(g){testa={...g.testa,occhiello:q.t};corpo=g.corpo;}}
  else{let g=null;try{g=smonta2940(children);}catch(_e){}if(g){testa=g.testa;corpo=g.corpo;}}
  const chiudi=dismissable&&onClose?onClose:null;
  React.useLayoutEffect(()=>{spoglia2797(rif.current,null,_EMOF2797);});
  const{border:_b,borderRadius:_r,background:_g,boxShadow:_o,...st}=style||{};
  return(<div ref={rif} data-cpm={cpm} data-pan2940="1" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true" {...(testa?{"aria-labelledby":idT}:{"aria-label":"Finestra"})} className="cpm-rise cpm-pan150" style={{...finestraStd(),maxWidth:width,width:"100%",maxHeight:alto4044(90),overflow:"auto",...st,...(foglia||{})}}>
    {testa&&<Testa2940 cpm="finestra-testa" id={idT} occhiello={testa.occhiello} titolo={testa.titolo} sotto={testa.sotto.join(" · ")} vis={testa.vis} ico={testa.ico} club={testa.club} onClose={chiudi}/>}
    <Dentro2940.Provider value={true}><div data-cpm="finestra-corpo" style={{padding:`${SP.lg}px ${SP.lg}px`,position:"relative"}}>{!testa&&chiudi&&<button type="button" onClick={chiudi} aria-label="Chiudi" className="cpm-press cpm-focus" style={{float:"right",minWidth:44,minHeight:44,padding:0,background:"transparent",border:0,color:TINTE.sec,fontSize:FS.title,lineHeight:1,cursor:"pointer"}}>×</button>}{corpo}</div></Dentro2940.Provider>
    {footer!=null&&<div data-cpm="finestra-piede" style={{padding:`${SP.md}px ${SP.lg}px`,borderTop:"1px solid "+TINTE.bordo,display:"flex",gap:SP.sm,justifyContent:"flex-end",position:"sticky",bottom:0,zIndex:4,background:TINTE.sup,borderRadius:`0 0 ${RAD.xl}px ${RAD.xl}px`}}>{footer}</div>}
  </div>);}
function ModalPannello({children,testa,title,footer,onClose,dismissable=true,width=440,style={},cpm}){
  useEffect(()=>{_modali256.n++;_avvisaModali256();return()=>{_modali256.n=Math.max(0,_modali256.n-1);_avvisaModali256();};},[]);
  if(_filo2940())return <Pannello2940 {...{testa,title,footer,onClose,dismissable,width,style,cpm}}>{children}</Pannello2940>;
  const g=_g234(),idT=React.useMemo(()=>"fin234-"+Math.random().toString(36).slice(2,8),[]);/* [giro 234 PO-459 · G195-06] ogni finestra del kit e' un dialog modale col suo titolo come nome (prima: 0 segnali di finestra aperta). Solo attributi. Rosso __CPM_NO_G234 */
  return(<div data-cpm={cpm} onClick={e=>e.stopPropagation()} {...(g?{role:"dialog","aria-modal":"true",...(title!=null?{"aria-labelledby":idT}:{"aria-label":"Finestra"})}:{})} className="cpm-rise cpm-pan150" style={{...finestraStd(),maxWidth:width,width:"100%",maxHeight:alto4044(90),overflow:"auto",...style}}>
      {title!=null&&<div data-cpm="finestra-testa" style={{padding:`${SP.lg}px ${SP.xl}px`,borderBottom:`1px solid ${TH.divider}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div data-cpm="finestra-titolo" id={g?idT:undefined} role={g?"heading":undefined} aria-level={g?2:undefined} style={{fontSize:FS.subhead,fontWeight:FW.bold,color:TH.text}}>{title}</div>
        {dismissable&&onClose&&<button onClick={onClose} aria-label={g?"Chiudi":undefined} className="cpm-press cpm-focus cpm-t40" style={{background:"none",border:"none",fontSize:FS.title,color:TH.faint,cursor:"pointer",lineHeight:1,padding:4,...(_tocco292()?{minWidth:44,minHeight:44}:{})}}>×</button>}
      </div>}
      <div data-cpm="finestra-corpo" style={{padding:`${SP.xl}px`}}>{children}</div>
      {footer!=null&&<div data-cpm="finestra-piede" style={{padding:`${SP.md}px ${SP.xl}px`,borderTop:`1px solid ${TH.divider}`,display:"flex",gap:SP.sm,justifyContent:"flex-end",...(!(typeof window!=='undefined'&&window.__CPM_NO_G1160)?{position:"sticky",bottom:0,zIndex:4/* [giro 2797] una foto che scorre passa sotto ai tasti (la cornice della figurina sta a 3) */,background:"inherit",borderRadius:`0 0 ${RAD.xl}px ${RAD.xl}px`}:{})/* [stress da player] il piede (Chiudi / azione) resta sempre in vista anche se il corpo e' piu' alto dello schermo (412x915: «Quindici anni di te» lo teneva sotto la piega). Rosso __CPM_NO_G1160 */}}>{footer}</div>}
    </div>);
}
/* [giro 1266 · PO-1493] LA TESTA DELLE FINESTRE E' UNA SOLA. Il censimento del giro 1246 ha trovato quattro teste diverse per finestre
   dello stesso tipo (chi ti parla + cosa succede): l'impulso con l'occhiello sopra e la casella a sinistra, la verifica del mister
   centrata con l'emoji nell'occhiello, «Il mister ti cerca» col volto a 52 e il nome colorato. Qui la testa comune: a sinistra il
   volto o l'icona (44), a destra occhiello maiuscolo piccolo, titolo, riga di dettaglio colorata. Rosso __CPM_NO_G1266 (in chi la usa). */
const _g1266=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1266);
function TestaFinestra1266({vis,occhiello,titolo,sotto,sottoColore,id}){
  const _in=React.useContext(Dentro2940);
  if(_filo2940()){const q=typeof titolo==="string"?pulisci2940(titolo):{t:titolo},e=typeof vis==="string"?pulisci2940(vis+" x").ico:null;
    return <div data-cpm="testa1266" style={_in?{margin:`-${SP.lg}px -${SP.lg}px 0`}:undefined}><Testa2940 piena={_in} occhiello={occhiello} titolo={q.t} sotto={sotto} id={id} vis={typeof vis==="string"?null:vis} ico={typeof vis==="string"?(e||"fulmine"):null}/></div>;}
  return(<div data-cpm="testa1266" style={{display:"flex",alignItems:"center",gap:SP.md,textAlign:"left"}}>
    <div data-cpm="testa1266-vis" style={{width:44,height:44,flexShrink:0,borderRadius:RAD.md,overflow:"hidden",background:TH.surface2,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.title}}>{vis}</div>
    <div style={{minWidth:0,flex:"1 1 0",display:"flex",flexDirection:"column",gap:2}}>
      {occhiello&&<div data-cpm="testa1266-occhiello" style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.muted,textTransform:"uppercase",letterSpacing:.8,lineHeight:1.3}}>{occhiello}</div>}
      <div data-cpm="testa1266-titolo" id={id} style={{fontSize:FS.subhead,fontWeight:FW.bold,color:TH.text,lineHeight:1.2}}>{titolo}</div>
      {sotto&&<div data-cpm="testa1266-sotto" style={{fontSize:FS.small,fontWeight:FW.bold,color:sottoColore||TH.brandText,lineHeight:1.3}}>{sotto}</div>}
    </div>
  </div>);
}
/* z = livello dello scrim (le finestre-impulso stanno a 9997, sotto i dialoghi bloccanti); cpm/pannelloCpm = data-cpm di scrim e pannello. */
function Modal({open=true,onClose,children,testa,title,footer,width=440,dismissable=true,style={},z=9998,cpm,pannelloCpm,foglio=false,quadro}){
  const[_chi,_setChi]=useState(null);if(!open)return null;const _q=_filo2940()&&!(typeof window!=="undefined"&&window.__CPM_NO_G2797Q);/* [giro 2797] nel filo ogni finestra e' un foglio in basso, e sopra c'e' un quadro: mai mezza schermata vuota */
  const _cq=_q&&!window.__CPM_NO_CINEMA&&!(quadro&&quadro.cinema===0);/* su PC ogni finestra e' a due meta': il luogo a sinistra, domande e risposte a destra (il CSS e _cinema guardano le misure). quadro={{cinema:0}} per le finestre di servizio */
  return(<div data-cpm={cpm} onClick={dismissable?onClose:undefined} className={"cpm-fade cpm-velo150"+((foglio||_q)&&_g114()?" cpm-foglio114":"")+(_cq?" cpm-cinema"+(quadro&&quadro.cinema?"":" cin-gen"):"")/* [giro 114 G184-06] sul telefono la finestra e' un foglio ancorato in basso (azioni sotto il pollice), centrata da 900 px */} style={{position:"fixed",inset:0,background:TH.scrim,zIndex:z,display:"flex",alignItems:"center",justifyContent:"center",padding:SP.lg,"--cin":_cq?club2940().c:undefined}}>
    {_q&&<Quadro2797 q={_cq?{...(quadro||{}),cinema:1}:quadro} testa2797={_chi}/>}
    <Chi2797.Provider value={_q?_setChi:null}><ModalPannello testa={testa} title={title} footer={footer} onClose={onClose} dismissable={dismissable} width={width} style={style} cpm={pannelloCpm}>{children}</ModalPannello></Chi2797.Provider>
  </div>);
}
/* [conferma Simula · Antonio 31/12 «Il simula questa partita deve avere un messaggio di conferma, perché un giocatore per sbaglio può premerlo»]
   UNA SOLA FINESTRA DI CONFERMA PER OGNI «SIMULA» DI UNA PARTITA (club, Nazionale, Coppa delle Nazioni, Europeo/Mondiale, pre-partita, 3D che
   non arriva). Dice avversario e competizione e che non si torna indietro; «Annulla» a sinistra e «Simula» a destra, lontani; Annulla, il velo e
   Indietro del telefono (data-indietro3984, letto da __CPM_BACK_APP) chiudono senza toccare niente. Un tocco nei primi 450 ms dall'apertura non
   conta: il secondo tocco di un doppio tocco cade a vuoto. Testi in italiano e in inglese (cpm-lang). Rosso __CPM_NO_GSIMCONF = si simula al
   primo tocco come prima. Guardiano conferma-simula. */
const _gSimConf=()=>!(typeof window!=='undefined'&&window.__CPM_NO_GSIMCONF);
const _enSimConf=()=>{try{return (typeof safeLS!=='undefined'&&safeLS.get("cpm-lang"))==="EN";}catch(_e){return false;}};
/* [collaudo finale 31/12] la lingua del gioco e' window.__CPM_LANG (giro 3410, Opzioni → cpm-lingua): il motore traduce a schermo
   l'italiano, ma i testi della finestra non erano nel dizionario e in inglese restava in italiano → voci in tools/lingua/diz/zz-simconf.json.
   E sulla Nazionale (Europeo/Mondiale) mancava l'avversario e la fase: compEM3991/oppEM3991. Rosso __CPM_NO_GSIMCONF2 = senza avversario
   e senza fase (le voci del dizionario restano: il rosso dell'inglese e' una partita senza dizionario, braccio del guardiano). */
function oppEM3991(em){if(!em||(typeof window!=='undefined'&&window.__CPM_NO_GSIMCONF2))return null;const ph=em.phase;
  const x=ph==="qualificazioni"?(em.qualOpponents||[])[em.qualMatchIdx||0]:(ph==="group"||ph==="gironi")?(em.groupOpponents||[])[em.groupMatchIdx||0]:em.koOpponent;
  return x?(x.n||x.name||(typeof x==="string"?x:null)):null;}
function compEM3991(em,en){const t=(em&&em.type)||(en?"National team":"Nazionale");if(!em)return t;if(typeof window!=='undefined'&&window.__CPM_NO_GSIMCONF2)return t;
  const ph=em.phase;return t+" · "+(ph==="qualificazioni"?(en?"qualifier":"qualificazione"):(ph==="group"||ph==="gironi")?(en?"group":"girone"):((typeof EM_KO_LABEL!=="undefined"&&EM_KO_LABEL[em.koPhase])||"KO"));}
function compSimConf(md,en){const t=md&&md.type;if(t==="national")return en?"National team":"Nazionale";if(t==="cup")return (en?"National Cup":"Coppa Nazionale")+(md.cupRoundName?" · "+md.cupRoundName:"");
  if(t==="euro_group"||t==="euro")return en?"European cup":"Coppa europea";const g=md&&+md.matchday;return (en?"League":"Campionato")+(g>0?(en?" · matchday "+g:" · "+g+"ª giornata"):"");}
function ConfermaSimula({info,onSi,onNo}){
  const en=_enSimConf(),t0=React.useRef(Date.now()),fatto=React.useRef(false);
  /* il dito che tocca due volte: i tocchi arrivati mentre la pagina disegna la finestra vengono consegnati dopo il disegno, quindi i 450 ms contano dal disegno, non dal calcolo */
  React.useEffect(()=>{t0.current=Date.now();const r=requestAnimationFrame(()=>{t0.current=Date.now();});return()=>cancelAnimationFrame(r);},[]);
  const si=()=>{if(fatto.current||Date.now()-t0.current<450){try{window.__CPM_SIMCONF_VUOTO=(window.__CPM_SIMCONF_VUOTO|0)+1;}catch(_e){}return;}fatto.current=true;onSi();};
  const no=()=>{if(fatto.current)return;fatto.current=true;onNo();};
  const opp=info&&info.opp,comp=info&&info.comp;
  return(<Modal open dismissable onClose={no} width={400} z={10060} cpm="simconf" pannelloCpm="simconf-pannello" quadro={{cinema:0}} title={en?"Simulate this match?":"Simulare questa partita?"}>
    <div data-cpm="simconf-corpo" style={{display:"flex",flexDirection:"column",gap:SP.md}}>
      {(opp||comp)&&<div style={{display:"flex",flexDirection:"column",gap:2}}>
        {opp&&<div data-cpm="simconf-avv" style={{fontSize:FS.bodyLg,fontWeight:FW.bold,color:TH.text,lineHeight:1.25}}>{(en?"vs ":"contro ")+opp}</div>}
        {comp&&<div data-cpm="simconf-comp" style={{fontSize:FS.small,fontWeight:FW.semibold,color:TH.muted,lineHeight:1.3}}>{comp}</div>}</div>}
      <div style={{fontSize:FS.small,color:TH.text,lineHeight:1.45}}>{en?"The result is decided by the simulation. You won't be able to go back and play it.":"Il risultato lo decide la simulazione. Non potrai tornare indietro a giocarla."}</div>
      {info&&info.nota&&<div data-cpm="simconf-nota" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.45}}>{info.nota}</div>}
      <div style={{display:"flex",justifyContent:"space-between",gap:SP.xl,marginTop:SP.xs}}>
        <Btn data-cpm="simconf-no" data-indietro3984="1" v="secondary" onClick={no} style={{flex:"0 1 42%",minHeight:48}}>{en?"Cancel":"Annulla"}</Btn>
        <Btn data-cpm="simconf-si" v="primary" onClick={si} style={{flex:"0 1 42%",minHeight:48}}>{en?"Simulate":"Simula"}</Btn>
      </div>
    </div>
  </Modal>);}
function useConfermaSimula(){
  const[c,setC]=useState(null);
  const chiedi=(info,fn,annulla)=>{if(!_gSimConf()||(_CPM_TEST&&window.__CPM_SIMCONF_SALTA===1)/* sul banco (harness) le prove di prima simulano al primo tocco: chi prova la finestra scrive __CPM_SIMCONF_SALTA = 0 */){fn();return;}try{(window.__CPM_SIMCONF=window.__CPM_SIMCONF||[]).push({t:Date.now(),opp:info&&info.opp||null,comp:info&&info.comp||null});}catch(_e){}setC({info:info||{},fn,annulla});};
  const nodo=c?<ConfermaSimula key={c.info.opp||"x"} info={c.info} onSi={()=>{const f=c.fn;setC(null);f();}} onNo={()=>{const a=c.annulla;setC(null);if(a)a();}}/>:null;
  return{chiedi,nodo,aperta:!!c};
}
/* [7.999.162 PO-230, foto PO sulla 7.999.160: «La tua storia» in finestra mostrava il titolo con la freccia della fisarmonica e poi
   «LA TUA STORIA» dentro, con l'aspetto del riquadro della home] UNA CARD DELLA HOME IN FINESTRA DIVENTA UN MODAL. Si smonta la Card:
   titolo = il titolo della fisarmonica (momento) o, se manca, l'occhiello maiuscolo in testa (o il titolo in grassetto in testa); l'occhiello
   che ripete il titolo esce; la nota della fisarmonica («episodio 2 di 4») resta come riga piccola; l'ultimo figlio fatto di soli pulsanti
   va nel piede del Modal. Niente fisarmonica, niente freccia. Ritorna {title, body, footer}. Rosso __CPM_NO_MOD230 (in _pop224). */
const _isOcchiello230=(el)=>React.isValidElement(el)&&el.type==="div"&&!!el.props.style&&el.props.style.textTransform==="uppercase";
const _isTitoletto230=(el)=>React.isValidElement(el)&&el.type==="div"&&!!el.props.style&&(+el.props.style.fontWeight>=800)&&React.Children.toArray(el.props.children).every(c=>!React.isValidElement(c));
const _isAzioni230=(el)=>{if(!React.isValidElement(el))return false;if(el.type===Btn)return true;if(el.type!=="div")return false;const k=React.Children.toArray(el.props.children);return k.length>0&&k.every(c=>React.isValidElement(c)&&c.type===Btn);};
function cardInFinestra230(card){
  const P=card.props||{};let kids=React.Children.toArray(P.children);let title=null;
  if(P.momento!=null){title=P.momento;if(kids.length&&_isOcchiello230(kids[0]))kids=kids.slice(1);}
  else if(kids.length&&_isOcchiello230(kids[0])){title=kids[0].props.children;kids=kids.slice(1);}
  else if(kids.length&&_isTitoletto230(kids[0])){title=kids[0].props.children;kids=kids.slice(1);}
  let footer=null;
  if(kids.length&&_isAzioni230(kids[kids.length-1])){const a=kids[kids.length-1];kids=kids.slice(0,-1);
    footer=<div style={{flex:1,minWidth:0}}>{a.type===Btn?a:React.cloneElement(a,{style:{...(a.props.style||{}),marginBottom:0,marginTop:0}})}</div>;}
  if(kids.length){const u=kids[kids.length-1];if(React.isValidElement(u)&&u.props&&u.props.style)kids[kids.length-1]=React.cloneElement(u,{style:{...u.props.style,marginBottom:0}});}
  const body=<React.Fragment>{P.momentoNota?<div style={{fontSize:FS.caption,color:TH.muted,marginBottom:SP.sm}}>{P.momentoNota}</div>:null}{kids}</React.Fragment>;
  return{title,body,footer};
}

/* [7.992.0 PO «un po' sintetico, spiega cosa ci sara'»] ANTEPRIMA DI UNA SEZIONE NON ANCORA ATTIVA: invece di
   «Solo per giocatori pro» dice COSA arrivera', QUANDO e COME ci si arriva. voci:[{e,t,d}] · nota: riga finale. */
function AnteprimaSezione({icona,titolo,sotto,voci=[],nota}){
  return(<Card style={{padding:"16px 14px"}}><div data-cpm="anteprima-sezione">
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
      <div style={{fontSize:FS.display,lineHeight:1}}>{icona}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text,textWrap:"balance"}}>{titolo}</div>
        {sotto&&<div className="cpm-leggi289" style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>{sotto}</div>}
      </div>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      {voci.map(function(v,i){return(<div key={i} data-cpm="anteprima-voce1030" style={{display:"flex",gap:12,alignItems:"flex-start",padding:"12px",background:TH.surface2,border:"1px solid "+TH.cardBorder,borderRadius:RAD.md}}>
        <span aria-hidden style={{flexShrink:0,width:40,height:40,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.title,lineHeight:1,background:TH.card,border:"1px solid "+TH.cardBorder,borderRadius:RAD.md}}>{v.e}</span>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"4px 8px"}}><span style={{fontSize:FS.body,fontWeight:FW.bold,color:TH.text}}>{v.t}</span>{v.q&&<span style={{fontSize:FS.caption,fontWeight:FW.semibold,color:TH.brandText,border:"1px solid "+TH.primaryBorder,borderRadius:RAD.pill,padding:"1px 8px",whiteSpace:"nowrap"}}>{v.q}</span>}</div>
          <div className="cpm-leggi289" style={{fontSize:FS.small,color:TH.muted,lineHeight:1.5,marginTop:3}}>{v.d}</div></div></div>);})}
    </div>
    {nota&&<div style={{fontSize:FS.caption,color:TH.brandText,fontWeight:FW.semibold,marginTop:10}}>{nota}</div>}
  </div></Card>);
}

/* BottomSheet — foglio mobile (scrim + pannello dal basso). */
function BottomSheet({open=true,onClose,children,title,style={}}){
  if(!open)return null;
  if(_filo2940())return(<div onClick={onClose} className="cpm-fade cpm-velo150 cpm-foglio114" style={{position:"fixed",inset:0,background:TINTE.bg,zIndex:9998,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
    {!(typeof window!=="undefined"&&window.__CPM_NO_G2797Q)&&<Quadro2797/>}
    <Pannello2940 title={title} onClose={onClose} dismissable={true} width={640} style={{maxHeight:alto4044(88),...style}}>{children}</Pannello2940></div>);
  return(<div onClick={onClose} className="cpm-fade" style={{position:"fixed",inset:0,background:TH.scrim,zIndex:9998,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
    <div onClick={e=>e.stopPropagation()} style={{background:TH.surface3,borderRadius:`${RAD.xl}px ${RAD.xl}px 0 0`,boxShadow:TH.el3,width:"100%",maxWidth:640,maxHeight:alto4044(88),overflow:"auto",animation:`cpmSheetUp ${MO.slow}ms ${MO.easeOut} both`,...style}}>
      <div style={{display:"flex",justifyContent:"center",padding:"8px 0 2px"}}><div style={{width:36,height:4,borderRadius:RAD.pill,background:TH.divider}}/></div>
      {title!=null&&<div style={{padding:`4px ${SP.xl}px ${SP.sm}px`,fontSize:FS.subhead,fontWeight:FW.bold,color:TH.text}}>{title}</div>}
      <div style={{padding:`${SP.sm}px ${SP.xl}px ${SP.xxl}px`}}>{children}</div>
    </div>
  </div>);
}

/* Tabs — segmented control coerente. items:[{id,label,icon}] · value · onChange. */
/* [giro 110 G180-20] col MOUSE (puntatore preciso) le righe-fisarmonica e le sottoschede stavano a 31-33 px: pavimento 36, come il tasto "sm" del kit. Rosso __CPM_NO_G110_20. */
function _mouse110(){try{return _g110(20)&&!!(window.matchMedia&&window.matchMedia("(pointer: fine)").matches&&!window.matchMedia("(pointer: coarse)").matches);}catch(_e){return false;}}
function Tabs({items=[],value,onChange,style={},size="md"}){
  const sm=size==="sm";
  const g=_g234();/* [giro 234 PO-455/459] la voce attiva si dichiara (aria-selected) e, col testo grande, l'icona va sopra la parola invece di tagliarla («📅Calendario −8»). Rosso __CPM_NO_G234 */
  return(<div className="cpm-tabs40" role={g?"tablist":undefined} style={{display:"flex",gap:4,background:TH.surface2,borderRadius:RAD.md,padding:3,...style}}>
    {items.map(it=>{const act=it.id===value;return(
      <button key={it.id} onClick={()=>onChange&&onChange(it.id)} {...(g?{role:"tab","aria-selected":act}:{})} className="cpm-focus" style={{flex:1,minWidth:0,minHeight:_mouse110()?36:undefined,padding:sm?"5px 8px":"7px 10px",borderRadius:RAD.sm,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:sm?FS.caption:FS.small,fontWeight:FW.bold,background:act?TH.card:"transparent",color:act?TH.brandText:TH.muted,boxShadow:act?TH.el1:"none",transition:`all ${MO.fast}ms ${MO.easeOut}`,display:"flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",...(g?{flexWrap:"wrap",rowGap:0,overflow:"visible",textOverflow:"clip"}:{})}}>{it.icon&&<span aria-hidden={g?"true":undefined}>{it.icon}</span>}{(g&&!(typeof window!=="undefined"&&window.__CPM_NO_G2523))?<span lang="it" style={{minWidth:0,maxWidth:"100%",overflowWrap:"anywhere",hyphens:"auto",whiteSpace:"normal",textAlign:"center"}}>{it.label}</span>/* [giro 2523 · PO-2750] col testo grande una parola lunga («Procuratore» a 412/200%) usciva dal tasto: ora va a capo dentro */:it.label}</button>);})}
  </div>);
}

/* Tooltip — hint su hover/focus (CSS-only, nessun JS di posizionamento). */
function Tooltip({children,text,style={}}){
  return(<span title={text} style={{cursor:"help",borderBottom:`1px dotted ${TH.faint}`,...style}}>{children}</span>);
}

/* DataTable — tabella coerente con zebra + evidenza riga. cols:[{key,label,w,align,render}] · rows · highlightRow(row,i)->bool. */
function DataTable({cols=[],rows=[],highlightRow,keyOf,compact=false,stickyFirst=false,style={}}){
  return(<div style={{overflowX:"auto",WebkitOverflowScrolling:"touch",...style}}>
    <table style={{width:"100%",borderCollapse:"collapse",fontSize:compact?FS.caption:FS.small}}>
      <thead><tr>{cols.map((c,ci)=>(<th key={c.key} style={{textAlign:c.align||"left",padding:compact?"6px 8px":"9px 10px",fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint,textTransform:"uppercase",letterSpacing:.6,borderBottom:`2px solid ${TH.divider}`,width:c.w,position:stickyFirst&&ci===0?"sticky":undefined,left:stickyFirst&&ci===0?0:undefined,background:stickyFirst&&ci===0?TH.card:undefined,whiteSpace:"nowrap"}}>{c.label}</th>))}</tr></thead>
      <tbody>{rows.map((row,ri)=>{const hi=highlightRow&&highlightRow(row,ri);return(
        <tr key={keyOf?keyOf(row,ri):ri} style={{background:hi?TH.primaryTint:(ri%2?TH.surface2:"transparent")}}>
          {cols.map((c,ci)=>(<td key={c.key} className={typeof(row[c.key])==="number"?"cpm-num":undefined} style={{textAlign:c.align||"left",padding:compact?"6px 8px":"9px 10px",color:hi?TH.brandText:TH.text,fontWeight:hi?FW.bold:FW.regular,borderBottom:`1px solid ${TH.divider}`,position:stickyFirst&&ci===0?"sticky":undefined,left:stickyFirst&&ci===0?0:undefined,background:stickyFirst&&ci===0?(hi?TH.primaryTint:(ri%2?TH.surface2:TH.card)):undefined,whiteSpace:"nowrap"}}>{c.render?c.render(row,ri):row[c.key]}</td>))}
        </tr>);})}</tbody>
    </table>
  </div>);
}

/* Bracket — tabellone KO visivo. rounds:[{name,ties:[{home,away,hs,as,homeWon}]}]. */
function Bracket({rounds=[],style={}}){
  return(<div style={{display:"flex",gap:SP.md,overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:SP.sm,...style}}>
    {rounds.map((rd,i)=>(<div key={i} style={{display:"flex",flexDirection:"column",justifyContent:"space-around",gap:SP.sm,minWidth:150}}>
      <div style={{fontSize:FS.caption,fontWeight:FW.bold,color:TH.faint,textTransform:"uppercase",letterSpacing:.8,textAlign:"center",marginBottom:2}}>{rd.name}</div>
      {(rd.ties||[]).map((t,j)=>(<div key={j} style={{background:TH.card,border:`1px solid ${TH.cardBorder}`,borderRadius:RAD.sm,overflow:"hidden",boxShadow:TH.el1}}>
        {[[t.home,t.hs,t.homeWon],[t.away,t.as,t.homeWon===false]].map(([nm,sc,won],k)=>(
          <div key={k} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 9px",borderBottom:k===0?`1px solid ${TH.divider}`:"none",background:won?TH.winBg:"transparent"}}>
            <span style={{fontSize:FS.small,fontWeight:won?FW.bold:FW.regular,color:won?TH.winFg:TH.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nm||"—"}</span>
            {sc!=null&&<span className="cpm-num" style={{fontSize:FS.small,fontWeight:FW.bold,color:won?TH.winFg:TH.muted,marginLeft:8}}>{sc}</span>}
          </div>))}
      </div>))}
    </div>))}
  </div>);
}

/* Toast — notifica transitoria (stack gestito dal chiamante). tone semantica. */
function Toast({children,tone="info",icon,onClose,style={}}){
  const t=_BADGE_TONE[tone]||_BADGE_TONE.info;
  return(<div className="cpm-rise" style={{display:"flex",alignItems:"center",gap:8,background:TH.surface3,border:`1px solid ${TH[t[2]]}`,borderLeft:`3px solid ${TH[t[1]]}`,borderRadius:RAD.md,padding:"7px 12px",boxShadow:TH.el2,maxWidth:360,...style}}>
    {icon&&<span style={{fontSize:FS.bodyLg}}>{icon}</span>}
    <span style={{fontSize:FS.small,color:TH.text,fontWeight:FW.medium,flex:1,lineHeight:1.4}}>{children}</span>
    {onClose&&<button onClick={onClose} className="cpm-press" style={{background:"none",border:"none",color:TH.faint,fontSize:FS.bodyLg,cursor:"pointer",lineHeight:1}}>×</button>}
  </div>);
}

/* ========================================
   CROWD + STADIUM (Three.js)
======================================== */
// 5.45.0 (Sprint B — TIFOSI ANIMATI): la folla non è più una texture statica.
// Restituisce {tex, redraw}: redraw(now,goalSide,excite) RIDISEGNA il canvas ogni tick →
// bob continuo (movimento), e al gol chi tifa il marcatore ESULTA (salto+braccia su+sciarpa alzata),
// l'altra metà si DISPERA (si accascia). Seedato/deterministico (no Math.random → setup riproducibile).
/* CROWD 2.0 (§1/§2/§3/§4) — texture settore ad alta densità con LOD in-texture.
   spec: {key, homeHex, awayHex, width(unità mondo), fill, intensity, isAway, isMobile, seedKey,
          sector:{team,ultras,flags,scarves,banner,seated,families,wedge,vip}, wedgeFill}
   Il canvas è diviso in DUE bande: quella BASSA (anello inferiore, tifosi GRANDI e dettagliati = LOD2)
   e quella ALTA (anello superiore, figure piccole e semplificate = LOD3/4, più file e più fitte).
   Ritorna {texLow,texUp,texFull,redraw}: texLow/texUp campionano le rispettive bande via offset/repeat
   (stessa canvas → un solo redraw anima entrambi gli anelli). I posti vuoti mostrano il SEDILE di
   plastica nei colori del club di casa → l'affluenza si LEGGE dagli spalti (§6). */
/* [giro 2478 · PO-2705 — rosso __CPM_NO_G2478] I TERRAPIENI DEI CAMPI PICCOLI. Erano una lastra d'erba liscia col muretto davanti verde menta: ora la
   scarpata e' a gradoni (traversa di legno, erba, terra calpestata) con le scale di cemento, muretto di cemento e ringhiera davanti; e i pochi spettatori
   stanno vicino al campo, non in cima. Gradoni e colori sono dipinti nella tela che c'era gia': nessun disegno in piu' oltre alle ringhiere. */
const _g2478=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2478);
function gradoni2478(ctx,W,H,seats,seme){
  let h=(seme>>>0)||1;const R=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};
  const file=[],viste=new Set();for(const s of seats)if(!viste.has(s.by)){viste.add(s.by);file.push([s.by,s.rH]);}
  const ERBA=["#4f7034","#587a3a","#476730","#5f7a3c"],TERRA=["#7a6647","#6b5a3e","#84704f"];
  ctx.fillStyle="#4b6a32";ctx.fillRect(0,0,W,H);
  for(const [y,rH] of file){
    for(let x=0;x<W;){const w=14+R()*46;ctx.fillStyle=ERBA[(R()*ERBA.length)|0];ctx.fillRect(x,y,w+1,rH*0.74);x+=w;}
    for(let k=0,n=Math.round(W/70);k<n;k++){ctx.fillStyle=TERRA[(R()*TERRA.length)|0];ctx.globalAlpha=0.30+R()*0.45;ctx.fillRect(R()*W,y+rH*(0.34+R()*0.12),8+R()*34,rH*(0.16+R()*0.20));}
    ctx.globalAlpha=0.5;for(let k=0,n=Math.round(W/9);k<n;k++){ctx.fillStyle=R()<0.5?"#6f8f48":"#38552a";ctx.fillRect(R()*W,y+R()*rH*0.62,1.2,Math.max(1,rH*0.14));}
    ctx.globalAlpha=1;for(let x=-R()*40;x<W;){const w=34+R()*12;ctx.fillStyle="#a58d68";ctx.fillRect(x,y+rH*0.74,w-1,rH*0.07);ctx.fillStyle=R()<0.5?"#6a5238":"#5d4830";ctx.fillRect(x,y+rH*0.81,w-1,rH*0.19);ctx.fillStyle="#2c2318";ctx.fillRect(x+w-1,y+rH*0.74,1,rH*0.26);x+=w;}
  }
  for(const s of seats)if(s.aisle){const n=s.rH/2;for(let k=0;k<2;k++){ctx.fillStyle="#8d8a82";ctx.fillRect(s.bx-0.5,s.by+k*n,s.cW+1,n*0.55);ctx.fillStyle="#54514b";ctx.fillRect(s.bx-0.5,s.by+k*n+n*0.55,s.cW+1,n*0.45);}}
}
/* [giro 2479 · PO-2706 — rosso __CPM_NO_G2479] LA COLLINA DIETRO LA TRIBUNA. Era un piano verde menta col bordo dritto e settanta coni color pastello.
   Ora il crinale e' ondulato, il prato ha macchie, siepi e un sentiero, e il bosco mescola abeti a tre palchi e latifoglie, nei loro verdi veri
   (i colori erano scritti come sRGB e letti come lineari). Quattro disegni, contro i tre di prima. */
function collina2479({scene,hz,hw,hd,y0,hh,seme}){
  const lin=h=>new THREE.Color(h).convertSRGBToLinear();
  let r=hashStr(seme+"|collina")>>>0;const R=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296);
  const p1=R()*6.28,p2=R()*6.28,cresta=x=>0.80+0.17*Math.sin(x*0.052+p1)+0.09*Math.sin(x*0.121+p2);
  const quota=(x,f)=>y0+(hh-y0)*cresta(x)*Math.pow(f,0.85);
  const NX=30,NZ=5,pos=[],uv=[],idx=[];
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const f=j/NZ,x=(i/NX-0.5)*hw;pos.push(x,quota(x,f),hz+f*hd);uv.push(i/NX,f);
    if(i<NX&&j<NZ){const a=j*(NX+1)+i,b=a+NX+1;idx.push(a,b,a+1,a+1,b,b+1);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const c=document.createElement('canvas');c.width=512;c.height=128;const k=c.getContext('2d');k.fillStyle='#5b7f3b';k.fillRect(0,0,512,128);
  const V=['#6b8f45','#4f7234','#7c9a4e','#577a3a','#8a9c55'];
  for(let i=0;i<46;i++){k.globalAlpha=0.35+R()*0.35;k.fillStyle=V[(R()*V.length)|0];k.beginPath();k.ellipse(R()*512,R()*128,18+R()*52,5+R()*13,(R()-0.5)*0.3,0,6.3);k.fill();}
  k.globalAlpha=1;for(let i=0;i<5;i++){let x=R()*512,y=20+R()*95;const dx=4+R()*3,dy=(R()-0.5)*1.2;k.fillStyle='#36552a';for(let n=0;n<14+R()*12;n++){k.beginPath();k.arc(x,y,1.6+R()*1.3,0,6.3);k.fill();x+=dx;y+=dy;}}
  k.strokeStyle='#b09a72';k.lineWidth=2.4;k.beginPath();const sx=130+R()*250;k.moveTo(sx,128);k.bezierCurveTo(sx+80,96,sx-70,62,sx+36,0);k.stroke();
  k.globalAlpha=0.5;for(let i=0;i<900;i++){k.fillStyle=R()<0.5?'#83a457':'#46692f';k.fillRect(R()*512,R()*128,1.5,1);}k.globalAlpha=1;
  const t=new THREE.CanvasTexture(c);if(THREE.sRGBEncoding!=null)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;t.flipY=false;
  const hl=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0xffffff,map:t,side:THREE.DoubleSide}));hl.name='collina2479';hl.userData.s1239='collina';scene.add(hl);
  /* abete: tre palchi aperti sotto; latifoglia: chioma a palla schiacciata e irregolare */
  const unisci=L=>{const P=[],N=[];for(const q0 of L){const q=q0.index?q0.toNonIndexed():q0;const p=q.attributes.position.array,n=q.attributes.normal.array;for(let i=0;i<p.length;i+=9){/* il cono di three ha meta' triangoli schiacciati sulla punta: via */if(Math.hypot(p[i]-p[i+3],p[i+1]-p[i+4],p[i+2]-p[i+5])<1e-6||Math.hypot(p[i]-p[i+6],p[i+1]-p[i+7],p[i+2]-p[i+8])<1e-6||Math.hypot(p[i+3]-p[i+6],p[i+4]-p[i+7],p[i+5]-p[i+8])<1e-6)continue;for(let h=0;h<9;h++){P.push(p[i+h]);N.push(n[i+h]);}}}const u=new THREE.BufferGeometry();u.setAttribute('position',new THREE.Float32BufferAttribute(P,3));u.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return u;};
  const abete=unisci([[2.5,3.6,2.6],[1.95,3.3,4.7],[1.25,3.0,6.7]].map(([a,h,y])=>new THREE.ConeGeometry(a,h,8,1,true).translate(0,y,0)));
  const palla=new THREE.IcosahedronGeometry(2.7,1);{const q=palla.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),m=1+0.13*Math.sin(x*2.1+z*1.3)+0.10*Math.sin(y*2.7+x);q.setXYZ(i,x*m,y*m*0.86+4.1,z*m);}palla.computeVertexNormals();}
  const NA=54,NL=30,tot=NA+NL,ab=new THREE.InstancedMesh(abete,new THREE.MeshLambertMaterial({color:lin(0x2f5630)}),NA),la=new THREE.InstancedMesh(palla,new THREE.MeshLambertMaterial({color:lin(0x55793a)}),NL),
    tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.24,0.36,2.4,5,1,true),new THREE.MeshLambertMaterial({color:lin(0x5a4330)}),tot);
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),v=new THREE.Vector3(),sc=new THREE.Vector3();
  const boschi=[0,1,2,3,4].map(()=>[(R()-0.5)*hw*0.9,0.55+R()*0.4]);
  for(let i=0;i<tot;i++){const b=boschi[(R()*boschi.length)|0],solo=R()<0.28,f=Math.max(0.18,Math.min(0.99,solo?0.2+R()*0.75:b[1]+(R()-0.5)*0.34)),x=Math.max(-hw*0.48,Math.min(hw*0.48,solo?(R()-0.5)*hw*0.95:b[0]+(R()+R()-1)*17));
    const s=i<NA?0.62+R()*0.5:0.60+R()*0.42;q.setFromAxisAngle(Y,R()*6.28);v.set(x,quota(x,f)-0.15,hz+f*hd);m.compose(v,q,sc.set(s,s*(0.9+R()*0.35),s));
    if(i<NA)ab.setMatrixAt(i,m);else la.setMatrixAt(i-NA,m);
    v.y+=1.2*s;m.compose(v,q,sc.set(s,s,s));tr.setMatrixAt(i,m);}
  ab.userData.s1239=la.userData.s1239='alberi';ab.name='abeti2479';la.name='latifoglie2479';scene.add(ab);scene.add(la);scene.add(tr);return tot;
}
function makeCrowdTex(spec){
  const q=CROWD_CFG.quality,S=spec.sector||{};
  const W=spec.isMobile?q.texWMobile:q.texW,H=q.texH;
  /* [giro 129 PO-330 «A sagome». Rosso __CPM_NO_FOLLA129 = la folla dipinta di prima] F129: la tela diventa una GRADINATA DI SOLI
     SEDILI, statica e disegnata una volta; le persone sono impostori 3D istanziati da buildFolla129 sugli stessi posti che
     questa funzione decide (riempimento per anello/fila, gruppi e vuoti 7.187, corridoi, spicchio ospiti, VIP, famiglie).
     Densita' «vera» = un posto ogni ~0,62u (x2,9 colonne, x1,35 file basse); «oggi» = la griglia di prima. */
  const F129=spec.f129||null,_dK129=F129?(F129.dens==="oggi"?1:2.9):1,_rK129=F129?(F129.dens==="oggi"?1:1.35):1;
  const c=document.createElement("canvas");c.width=W;c.height=H;
  const ctx=c.getContext("2d");
  const homeHex=spec.homeHex||"#2563eb",awayHex=spec.awayHex||"#dc2626",_tf2704=spec.tifi2704||{casa:[homeHex,null],osp:[awayHex,null]};
  const fill=Math.max(spec.grass&&F129&&_g2478()?0.15:0,Math.min(1,spec.fill==null?0.9:spec.fill));/* [giro 2478] sul terrapieno del paese qualcuno c'e' sempre: il 15% e' quanto si vedeva gia' per errore al provino (riempimento chiesto 1,6%) */
  const inten=Math.max(0,Math.min(1,spec.intensity==null?0.6:spec.intensity));
  const SKINS=["#f5c5a3","#e8a870","#d9a06a","#c8956a","#a06a42","#8B5030","#7c4a1e","#5f3818"];
  const HAIRS=["#1a0800","#3d2000","#0f0f12","#c0c0c0","#d4a820","#8B4513","#5a3820","#986a38"];
  const CLOTHES=["#2b3a55","#7a2b2b","#2f5d3a","#4a3b6b","#8a6a2a","#28506b","#6b6f78","#a03a5a","#3a3f4a","#5a4030","#265f5a","#804a20","#b04828","#324b2e","#8a8f98","#c8c2b2"];
  const _vst2704=[false,true].map(o=>CLOTHES.map(c=>abito2704(c,_tf2704[o?'osp':'casa'][0],_tf2704[o?'casa':'osp'][0])));/* [giro 2704] nessuno in borghese coi colori dell'altra squadra */
  const _shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);const r=Math.min(255,((n>>16)&255)*k)|0,g=Math.min(255,((n>>8)&255)*k)|0,b=Math.min(255,(n&255)*k)|0;return"#"+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);};
  const _mix=(h1,h2,t)=>{const a=parseInt(h1.slice(1),16),b=parseInt(h2.slice(1),16);const r=(((a>>16)&255)+((((b>>16)&255)-((a>>16)&255))*t))|0,g=(((a>>8)&255)+((((b>>8)&255)-((a>>8)&255))*t))|0,bl=((a&255)+(((b&255)-(a&255))*t))|0;return"#"+((1<<24)|(r<<16)|(g<<8)|bl).toString(16).slice(1);};
  // PRNG seedato per settore (chiave diversa per settore → MAI due settori fotocopia, §1)
  let _s=Math.abs(hashStr("crowd2_"+(spec.seedKey||spec.key||"x")))>>>0;
  const rnd=()=>{_s=(_s*1664525+1013904223)>>>0;return _s/4294967296;};
  // Geometria bande: alta = file 0..rowsUp-1 (fondo, piccole e fitte) · bassa = file grandi verso il campo
  const splitY=Math.round(H*(1-q.tierSplit));
  const colsLow=Math.max(26,Math.round((spec.width||100)*q.colsPerUnit*_dK129));
  const colsUp=F129?colsLow:Math.round(colsLow*1.3);/* [giro 129] in 3D la prospettiva la fa la camera: stesse colonne nei due anelli */
  const _rm92=Math.max(0.5,spec.rowsMul||1);// [5.92→6.2 CROWD-SCALE] file ∝ altezza reale del settore (anche <1 sugli impianti piccoli: tifoso-target costante)
  const _a3528=spec.anelli3528,rowsUp=Math.round(q.rowsUp*_rm92*(_a3528?_a3528.ru:1)),rowsLow=Math.max(2,Math.round(q.rowsLow*_rm92*_rK129*(_a3528?_a3528.rl:1)));
  const uH=splitY/rowsUp,cWU=W/colsUp,cWL=W/colsLow;
  /* [6.2.0 CROWD-SCALE] scala prospettica PARAMETRICA su rowsLow: l array fisso da 6 file rendeva
     lw[r]=undefined per r>=6 → rH=NaN → le file extra del fix 5.92 erano INVISIBILI (anello basso
     inchiodato a 6 file giganti qualunque fosse rowsMul) */
  const lw=Array.from({length:rowsLow},(_,r)=>F129?1:1+(rowsLow<=1?0:r/(rowsLow-1))*0.66),lwSum=lw.reduce((a,b)=>a+b,0);
  // sedile vuoto: plastica nei colori del CLUB DI CASA (lo stadio è suo), desaturata
  const seatBase=F129?_shade(_mix(homeHex,"#3c424e",0.70),0.82):_mix(homeHex,"#5a6272",0.45);/* [giro 129] sedili meno rosati: col club rosso il 45% di tinta dava una gradinata rosa fra le sagome */
  /* [giro 1239 parte 3 — coordinatore 22/12 «stesso grigio delle tribune»: i colori dei seggiolini del club. Rosso __CPM_NO_G1239C]
     schema per stadio (stadiumConfigFor, dall'hash del club): 0 grigio di prima · 1 tutto nel colore del club · 2 fasce di tre file
     alternate nei due colori · 3 curve nel primo colore e tribune nel secondo. */
  const _sch1239=(spec.seatScheme|0),_sc1=spec.seatCol||homeHex,_sc2=spec.seatCol2||"#3a3a44";
  /* [giro 1677 PO-1904] SEGGIOLINI NEL COLORE VERO. La tela era letta come colore lineare e per giunta schiarita: il granata diventava rosa, il blu
     lilla. Ora la tela dichiara di essere sRGB, il colore del club resta il suo (solo i neri salgono quel tanto che li stacca dal cemento) e ogni
     seggiolino ha lo schienale con la luce sul bordo e la seduta in ombra. Rosso __CPM_NO_G1677. */
  const _g77=F129&&_g1677(),_chi77=c=>{const n=parseInt(c.slice(1),16),m=Math.max((n>>16)&255,(n>>8)&255,n&255);return m<70?_mix(c,"#8a90a0",0.30):c;};
  const _sv1239=c=>_g77?_shade(_chi77(c),1.45):_shade(_mix(c,"#ffffff",0.10),1.25);
  const _seatFor=(ri,cl)=>_sch1239===1?_sv1239(_sc1):_sch1239===2?_sv1239(((ri/3)|0)%2?_sc2:_sc1):_sch1239===3?_sv1239(/curva/i.test(spec.key||"")?_sc1:_sc2):seatBase;
  const _grass46=!!spec.grass;/* [giro 46 PO-071] BORGO: il settore e' un terrapieno d'erba con la gente in piedi, non una gradinata a sedili */
  // VIP box (Tribuna Ovest): campata centrale della fila alta dell'anello inferiore
  const vipC0=S.vip?Math.floor(colsLow*0.40):-1,vipC1=S.vip?Math.ceil(colsLow*0.60):-1;
  const seats=[];
  /* [7.187.0 direttiva PO «compattezza realistica»] GRANA SPAZIALE: l'occupazione era un tiro di dado
     INDIPENDENTE per ogni posto → a metà riempimento tutto il settore diventava un "sale e pepe" uniforme,
     che è esattamente ciò che uno stadio vero NON è (la gente siede in GRUPPI, interi blocchi restano vuoti,
     alcuni settori sono chiusi). Qui un rumore a BASSA FREQUENZA per colonna (interpolato, seedato col settore)
     modula la probabilità mantenendo la MEDIA invariata: stessa affluenza, aspetto realistico. L'ampiezza è
     massima a stadio mezzo pieno e si annulla a stadio pieno (dove non c'è nulla da raggruppare). */
  const _clBW=6+((_s>>>5)%4);// larghezza del blocco (6-9 colonne), seedata per settore
  const _clN=Math.ceil(Math.max(colsUp,colsLow)/_clBW)+2;
  const _clA=new Array(_clN);for(let i=0;i<_clN;i++)_clA[i]=rnd();
  /* [giro 2478] sul terrapieno mezzo vuoto la gente scende verso il campo: rampa piu' ripida (a media nulla, stessa affluenza) e meno blocchi */
  const _basso2478=_grass46&&fill<0.6&&!!F129&&_g2478(),_rampa=_basso2478?1.2:0.85,_dove2478=b=>_basso2478?Math.min(1,b*2):1;/* i gruppi si formano solo dove c'e' gia' gente: prima il rumore riempiva le file alte a riempimento zero */
  const _clAmp=1.10*Math.max(0,Math.min(1,(1-fill)))*Math.max(0,Math.min(1,(0.98-fill)/0.18));
  /* il rumore va indicizzato sulla POSIZIONE RELATIVA (u=cl/colonne), non sulla colonna grezza: i due anelli hanno
     un numero di colonne diverso (colsUp=1.3*colsLow) e con l'indice grezzo i blocchi risultavano SFALSATI tra
     anello alto e basso (vuoti a scaletta, mai visti in uno stadio). */
  const _clSpan=Math.max(colsUp,colsLow);
  const _clAt=(u)=>{const t=u*_clSpan/_clBW,i=t|0,f=t-i,a=_clA[i]||0.5,b=_clA[i+1]!=null?_clA[i+1]:a;return a+(b-a)*(f*f*(3-2*f));};
  /* [7.187.0] SCALINATE/VOMITORI: in ogni settore reale ci sono corridoi di servizio SEMPRE liberi che tagliano la
     gradinata dall'alto in basso. Indicizzati anch'essi su u → allineati tra i due anelli. La probabilità degli altri
     posti è compensata (÷(1-1/aisleN)) così il numero di spettatori non cambia. */
  const _aisleN=11+((_s>>>9)%5),_aisleOff=(_s>>>13)%_aisleN,_aisleComp=1/(1-1/_aisleN);
  const _isAisle=(u)=>((Math.round(u*_clSpan)|0)%_aisleN)===_aisleOff;
  /* [7.187.0 P1] la rampa di profondità (le prime file si riempiono per prime) era `fill*1.30-(1-depth)*0.42`:
     una rampa NON centrata, che in media toglieva spettatori (a fill 0.55 se ne vedevano ~0.47) → lo stadio 3D
     mostrava meno gente di quella ANNUNCIATA dalla MatchdayCard, e nemmeno un sold-out risultava pieno. Ora la
     rampa è a MEDIA NULLA attorno al fill: stessa pendenza (davanti pieno, fondo vuoto), conteggio onesto. */
  const _nUp=rowsUp*colsUp,_nLo=rowsLow*colsLow;
  const _dMean=(_nUp*0.225+_nLo*0.75)/Math.max(1,(_nUp+_nLo));
  /* CALORE per settore: in curva si sta IN PIEDI e si canta anche a stadio semivuoto; in tribuna ci si alza
     solo quando la partita scotta → la quota di seduti scende con l'intensità (la curva parte già bassa). */
  /* [giro 129] CONTEGGIO ONESTO (misurato: con la logica di prima un settore al fill 0,80 ne mostrava 0,65-0,71 dei posti
     non-corridoio). Due perdite: la catena dei gruppi ripartiva VUOTA a ogni fila e dopo ogni corridoio (deficit ~p·cK/(1-cK)
     posti per tratto), e la rampa di profondita' saturava a 1 sulle prime file buttando via massa. Solo a sagome: la catena
     parte dal suo stato stazionario e la rampa si sposta di un offset tarato (bisezione deterministica, nessun dado) perche'
     la media attesa sui posti veri (non corridoio, non VIP) sia il riempimento del settore. La folla di prima resta com'era. */
  const _inW73=(cl,rc)=>!!S.wedge&&(S.wedgeDx?cl>=rc-Math.round(rc*S.wedge):cl<Math.round(rc*S.wedge));/* [giro 2473] da quale capo del settore stanno gli ospiti */
  const _calib129=(target,wedgeSide)=>{if(!F129)return 0;let lo=-1,hi=1;
    const _ev=(c)=>{let sum=0,cnt=0;
      const rowsDef=[];for(let r=0;r<rowsUp;r++)rowsDef.push(["up",r,colsUp]);for(let r=0;r<rowsLow;r++)rowsDef.push(["low",r,colsLow]);
      for(const [band,r,rc] of rowsDef){const depth=band==="up"?(r/Math.max(1,rowsUp-1))*0.45:0.5+(r/Math.max(1,rowsLow-1))*0.5;
        for(let cl=0;cl<rc;cl++){const _u=cl/Math.max(1,rc);if(_isAisle(_u))continue;
          if(band==="low"&&r===0&&cl>=vipC0&&cl<vipC1)continue;
          const inW=_inW73(cl,rc);if(inW!==wedgeSide)continue;
          const b=Math.max(0,Math.min(1,target+(depth-_dMean)*_rampa+c));
          sum+=Math.max(0,Math.min(1,b+(_clAt(_u)-0.5)*_clAmp*_dove2478(b)));cnt++;}}
      return cnt?sum/cnt:target;};
    if(target<=0)return -1;if(target>=1)return 1;
    for(let i=0;i<22;i++){const mid=(lo+hi)/2;if(_ev(mid)<target)lo=mid;else hi=mid;}return (lo+hi)/2;};
  const _c129=_calib129(fill,false),_c129w=S.wedge?_calib129(Math.max(0,Math.min(1,spec.wedgeFill!=null?spec.wedgeFill:fill)),true):0;
  const _seatedBase=(S.seated!=null?S.seated:0.4);
  const _seatedP=Math.max(0.02,_seatedBase*(1-(spec.ultras?0.55:0.42)*inten));
  const pushRow=(band,r,rowCols,cW,rH,by)=>{
    const _ri129=band==="up"?r:rowsUp+r;
    let _prevOcc=false;/* [7.187.0 P3] stato della catena: azzerato a ogni FILA (i gruppi non scavalcano le file) */
    // riempimento per fila: l'anello BASSO si riempie per primo (le file davanti prima) → a bassa
    // affluenza restano gruppetti sparsi in basso e anello alto vuoto, come negli stadi veri (§6)
    const depth=band==="up"?(r/(rowsUp-1))*0.45:0.5+(r/(rowsLow-1))*0.5;
    const rowFill=Math.max(0,Math.min(1,fill+(depth-_dMean)*_rampa+_c129));/* [7.187.0 P1] rampa centrata sul fill medio · [giro 129] +offset tarato (0 nella folla di prima) */
    let _fresh129=!!F129;
    const dk=0.55+0.50*depth;// profondità: fondo più scuro, fronte in piena luce
    for(let cl=0;cl<rowCols;cl++){
      const bx=cl*cW;
      const vip=band==="low"&&r===0&&cl>=vipC0&&cl<vipC1;
      // spicchio ospiti in Tribuna Est (§5): colonne adiacenti alla Curva Nord
      const inWedge=_inW73(cl,rowCols);
      const _u=cl/Math.max(1,rowCols);
      const _wf=(spec.wedgeFill!=null?spec.wedgeFill:fill);
      const _base=inWedge?Math.max(0,Math.min(1,_wf+(depth-_dMean)*_rampa+_c129w)):rowFill;
      let _p=Math.max(0,Math.min(1,(_base+(_clAt(_u)-0.5)*_clAmp*_dove2478(_base))*(F129?1:_aisleComp)));/* blocchi pieni/vuoti + compensazione corridoi · [giro 129] a sagome i corridoi non sono posti: niente compensazione */
      if(_fresh129&&!vip&&!_isAisle(_u)){_prevOcc=rnd()<_p;_fresh129=false;}/* [giro 129] la catena parte dal suo stato stazionario */
      /* [7.187.0 P3] GRUPPI CONTIGUI: il dado indipendente per posto dava «sale e pepe» anche dentro i blocchi.
         Catena a 2 stati lungo la fila (si compra/abbona in gruppo, i vicini sono sempre gli stessi): la
         probabilità stazionaria resta ESATTAMENTE _p (nessun spettatore in più o in meno), cambia solo la
         DISPOSIZIONE — sequenze piene alternate a vuoti veri, come in una gradinata reale. */
      const _cK=(S.ultras?0.62:0.50);
      const _pc=_prevOcc?(_p+_cK*(1-_p)):(_p*(1-_cK));
      const occ=vip?true:(_isAisle(_u)?false:rnd()<_pc);
      _prevOcc=occ;if(F129&&_isAisle(_u))_fresh129=true;
      if(!occ){seats.push({empty:true,aisle:!vip&&_isAisle(_u),bx,by,cW,rH,col:cl,ri:_ri129,band,seatCol:_shade(_seatFor(_ri129,cl),(0.72+rnd()*0.2)*dk)});continue;}
      const isAwayFan=!spec.soloCasa314&&(spec.isAway||inWedge);/* [giro 314] nella serata nessun tifoso e' ospite */
      const teamCol=_tf2704[isAwayFan?'osp':'casa'][0];
      const team=rnd()<(spec.soloCasa314&&_g3907()?Math.max(0.88,S.team||0):S.team!=null?S.team:0.6);/* [giro 3907] all'arrivo e alla presentazione si viene in maglia, come in curva: la tribuna davanti alla camera ne aveva il 58% */
      const clBase=vip?"#23262e":(team?teamCol:_vst2704[isAwayFan?1:0][(rnd()*CLOTHES.length)|0]);
      const fam=!vip&&!!S.families&&rnd()<S.families;
      seats.push({empty:false,bx,by,cW,rH,col:cl,ri:_ri129,band,vip,fam,depth,dk,team:team&&!vip,nudo2704:clBase,/* [giro 1670] chi veste il club */
        x:bx+cW/2+(rnd()-.5)*cW*0.22,
        isH:!isAwayFan,base:teamCol,
        cloth:_shade(clBase,(0.80+rnd()*0.44)*dk),
        skin:_shade(SKINS[(rnd()*SKINS.length)|0],dk),
        hair:rnd()<0.08?null:_shade(HAIRS[(rnd()*HAIRS.length)|0],dk),// 8% calvi
        beard:band==="low"&&rnd()<0.22,
        cap:!vip&&rnd()<0.15,capCol:_shade(_vst2704[isAwayFan?1:0][(rnd()*CLOTHES.length)|0],dk),
        seated:vip?true:rnd()<_seatedP,/* [7.187.0] calore: più la gara scotta, più gente in piedi (la curva quasi sempre) */
        clapP:rnd(),// propensione all'applauso (desincronizzata, §3)
        flag:!vip&&band==="low"&&team&&rnd()<((S.flags||0)*(0.5+inten*1.2)),
        scarf:!vip&&((team&&rnd()<((S.scarves||0)*(0.6+inten*0.8)))||(/snow|neve|cold|fredd/.test(spec.meteo23||"")&&rnd()<0.35)),
        /* [23/09 POC — domanda PO «il pubblico nello stadio e' migliorabile?»] IL PUBBLICO VIVE IL METEO: con la pioggia
           un terzo dei tifosi seduti e fuori dalle curve apre l'ombrello (colori veri, non del club). Rosso __CPM_NO_OMBRELLI23. */
        umb:!vip&&!(typeof window!=='undefined'&&window.__CPM_NO_OMBRELLI23)&&/rain|pioggia|storm|temporal|drizzle|thunder/.test(spec.meteo23||"")&&rnd()<(S.ultras?0.12:0.34),umbCol:["#1f2937","#0f3a6e","#7a1526","#1e5a3a","#3b3b3b","#6b4e16"][(rnd()*6)|0],
        ph:rnd()*6.28,sp:0.8+rnd()*0.6});
    }
  };
  for(let r=0;r<rowsUp;r++)pushRow("up",r,colsUp,cWU,uH,r*uH);
  {let by=splitY;for(let r=0;r<rowsLow;r++){const rH=(H-splitY)*lw[r]/lwSum;pushRow("low",r,colsLow,cWL,rH,by);by+=rH;}}
  // tre viste della stessa canvas: anello basso / anello alto / intera (per gli angoli)
  // mipmap ON (canvas POT): senza, la texture inclinata degenera in shimmering beige a distanza (alias sui texel pelle)
  if(F129){/* [giro 129] UNA texture per la tela (prima tre: texLow/texUp/texFull, tre caricamenti dello stesso disegno); le bande
       si scelgono con le UV del piano (mkTier), non con offset/repeat. Disegno UNA volta: sedili, ballatoio, box VIP, striscioni. */
    const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,_grass46?"#2a4423":"#0c0c18");gr.addColorStop(1,_grass46?"#3a5e2f":"#191926");
    if(_g77&&!_grass46){ctx.fillStyle="#4a4845";ctx.fillRect(0,0,W,H);}else{ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);}
    if(_grass46&&_g2478())gradoni2478(ctx,W,H,seats,_s);
    if(!_grass46){ctx.fillStyle="rgba(120,125,150,0.35)";ctx.fillRect(0,splitY-2,W,3);
      const _c72=_g1672();/* [giro 1672] i corridoi erano file di seggiolini vuoti: sono scale di cemento, due gradini per fila col bordo chiaro */
      for(const s of seats){const{cW,rH}=s;if(_c72&&s.aisle){const y=s.by,h=rH/2;for(let k=0;k<2;k++){ctx.fillStyle="#4c4a45";ctx.fillRect(s.bx-0.5,y+k*h,cW+1,h+0.5);ctx.fillStyle="#302e2c";ctx.fillRect(s.bx-0.5,y+k*h+h*0.55,cW+1,h*0.45);ctx.fillStyle="#7a7468";ctx.fillRect(s.bx-0.5,y+k*h+h*0.40,cW+1,Math.max(0.8,h*0.16));}continue;}
        ctx.fillStyle=_g77?"#5d5b57":_c72?"#24242a":"#1d1d27";ctx.fillRect(s.bx+(_g77?0:0.5),s.by+rH*0.70,cW-1,rH*0.30);
        ctx.fillStyle=s.empty?s.seatCol:_shade(_seatFor(s.ri|0,s.col|0),0.72*(0.55+0.5*(s.depth||0.5)));ctx.fillRect(s.bx+cW*0.16,s.by+rH*0.40,cW*0.68,rH*0.34);
        if(_g77){ctx.fillStyle="rgba(255,255,255,0.26)";ctx.fillRect(s.bx+cW*0.16,s.by+rH*0.40,cW*0.68,Math.max(0.7,rH*0.07));ctx.fillStyle="rgba(0,0,0,0.42)";ctx.fillRect(s.bx+cW*0.16,s.by+rH*0.60,cW*0.68,rH*0.05);}}}
    if(S.vip){ctx.fillStyle="rgba(14,18,30,0.42)";ctx.fillRect(vipC0*cWL,splitY,(vipC1-vipC0)*cWL,(H-splitY)*lw[0]/lwSum);
      ctx.strokeStyle="rgba(212,175,55,0.55)";ctx.lineWidth=2;ctx.strokeRect(vipC0*cWL+1,splitY+1,(vipC1-vipC0)*cWL-2,(H-splitY)*lw[0]/lwSum-2);}
    if(S.banner&&fill>0.45){const bh=13,by=H-bh;const segW=W/7;
      for(let i=0;i<7;i++){ctx.fillStyle=i%2?_shade(spec.isAway?awayHex:homeHex,0.55):(spec.isAway?awayHex:homeHex);ctx.fillRect(i*segW+3,by,segW-6,bh-2);}
      ctx.fillStyle="rgba(255,255,255,0.85)";for(let i=0;i<7;i++)ctx.fillRect(i*segW+segW*0.22,by+bh*0.38,segW*0.56,2);}
    const t1=new THREE.CanvasTexture(c);if(_g77&&THREE.sRGBEncoding!=null)t1.encoding=THREE.sRGBEncoding;t1.wrapS=t1.wrapT=THREE.ClampToEdgeWrapping;t1.anisotropy=4;
    const _pssF=(spec.passion!=null?spec.passion:0.6);
    const _olaF=fill>=(CROWD_CFG.anim.olaMinFill-_pssF*0.14)&&inten>=(CROWD_CFG.anim.olaMinIntensity-_pssF*0.10);
    return {f129:true,tex:t1,texLow:t1,texUp:t1,texFull:t1,redraw:null,seats,W,H,splitY,tierSplit:q.tierSplit,colsLow,rowsUp,rowsLow,
      allowOla:_olaF,inten,isAway:!!spec.isAway,key:spec.key||"x",seedKey:spec.seedKey||spec.key||"x",fill,homeHex,awayHex};
  }
  const mkTex=(offY,repY)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.offset.y=offY;t.repeat.y=repY;t.anisotropy=4;return t;};
  const texLow=mkTex(0,q.tierSplit),texUp=mkTex(q.tierSplit,1-q.tierSplit),texFull=mkTex(0,1);
  const lighten=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=r+(255-r)*k|0;g=g+(255-g)*k|0;b=b+(255-b)*k|0;return"rgb("+r+","+g+","+b+")";};
  const _pssT=(spec.passion!=null?spec.passion:0.6);
  const allowOla=fill>=(CROWD_CFG.anim.olaMinFill-_pssT*0.14)&&inten>=(CROWD_CFG.anim.olaMinIntensity-_pssT*0.10);// §7: ola solo a stadio caldo · [7.187.0] una piazza calda la lancia anche con meno gente
  const redraw=(now,goalSide,excite)=>{
    const t=(now||0)*0.001,ex=Math.max(0,Math.min(1,excite||0)),gs=goalSide||0;
    const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,_grass46?"#2a4423":"#0c0c18");gr.addColorStop(1,_grass46?"#3a5e2f":"#191926");
    ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
    if(!_grass46){ctx.fillStyle="rgba(120,125,150,0.35)";ctx.fillRect(0,splitY-2,W,3);}// ballatoio tra gli anelli
    const wf=((t*5)%(colsLow+10))-5;// fronte dell'OLA
    for(const s of seats){
      const{cW,rH}=s;
      // gradino/sedile: sempre disegnato; il posto vuoto mostra il SEDILE del club (affluenza leggibile)
      if(s.empty){if(_grass46)continue;ctx.fillStyle="#23232f";ctx.fillRect(s.bx+0.5,s.by+rH*0.70,cW-1,rH*0.30);
        ctx.fillStyle=s.seatCol;ctx.fillRect(s.bx+cW*0.18,s.by+rH*0.40,cW*0.64,rH*0.34);continue;}
      if(!_grass46){ctx.fillStyle="#2c2c3a";ctx.fillRect(s.bx+0.5,s.by+rH*0.70,cW-1,rH*0.30);}
      const cheer=ex>0&&gs!==0&&(s.isH===(gs>0)),desp=ex>0&&gs!==0&&(s.isH!==(gs>0));
      const ola=(cheer||desp||!allowOla||s.band==="up")?0:Math.max(0,1-Math.abs(s.col-wf)/2.4)*(1-ex);
      // applauso individuale desincronizzato (§3): occasioni/parate (eccitazione media), non tutti insieme
      const clap=!s.vip&&s.band==="low"&&ex>0.06&&ex<0.75&&gs===0&&s.clapP<0.55&&Math.sin(t*9+s.ph)>0.15;
      // micro-vita a riposo: ogni tanto QUALCUNO si alza/si risiede (mai in sincrono)
      const standUp=!s.vip&&s.seated&&(cheer||ola>0.4||(inten>0.3&&Math.sin(t*0.09*s.sp+s.ph*3.1)>0.965));
      const sit=s.seated&&!standUp;
      let dy,lift,armsUp,scarfUp,flagWave;
      if(s.vip){dy=0;lift=0;armsUp=false;scarfUp=false;flagWave=false;}
      else if(cheer){dy=-(0.5+0.5*Math.abs(Math.sin(t*8+s.ph)))*rH*0.75*ex;lift=0.55*ex;armsUp=ex>0.2;scarfUp=true;flagWave=true;}
      else if(desp){dy=rH*0.24*ex;lift=-0.5*ex;armsUp=false;scarfUp=false;flagWave=false;}
      else{dy=Math.sin(t*s.sp+s.ph)*rH*0.05-ola*rH*0.55;lift=ola*0.55;armsUp=ola>0.5||clap;scarfUp=ola>0.4||(inten>0.88&&Math.sin(t*0.6+s.ph)>0.55);flagWave=true;}
      if(sit)dy+=rH*0.16;// seduto: figura più bassa
      const y=s.by+rH*0.7+dy;
      const bodyCol=lift>0.01?lighten(s.cloth,Math.min(0.85,lift)):(lift<-0.01?"#202028":s.cloth);
      if(s.band==="up"){
        // ── LOD3/4 (anello alto): figure minime ma vive — corpo, testa, capelli nelle file più vicine
        ctx.fillStyle=bodyCol;ctx.fillRect(s.x-cW*0.30,y-rH*0.10,cW*0.60,rH*(sit?0.36:0.46));
        ctx.fillStyle=s.skin;ctx.fillRect(s.x-cW*0.16,y-rH*0.34,cW*0.32,rH*0.26);
        if(s.depth>0.18&&s.hair){ctx.fillStyle=s.hair;ctx.fillRect(s.x-cW*0.16,y-rH*0.38,cW*0.32,rH*0.12);}
        if(s.scarf&&scarfUp){ctx.fillStyle=s.base;ctx.fillRect(s.x-cW*0.34,y-rH*0.46,cW*0.68,rH*0.10);}
        continue;
      }
      // ── LOD2 (anello basso): tifoso dettagliato — corpo+spalle, testa, capelli/cappellino/barba, braccia, bandiera/sciarpa
      const bs=sit?0.80:1;// seduto: busto compresso
      ctx.fillStyle=bodyCol;
      ctx.fillRect(s.x-cW*0.32,y-rH*0.08*bs,cW*0.64,rH*0.44*bs);
      ctx.fillRect(s.x-cW*0.26,y-rH*0.14*bs,cW*0.52,rH*0.10);
      if(s.fam){// famiglia (§5 tribune): bimbo accanto, mezza figura con colori vivaci
        ctx.fillStyle=lighten(s.base,0.35);ctx.fillRect(s.x+cW*0.30,y+rH*0.06,cW*0.26,rH*0.22);
        ctx.fillStyle=s.skin;ctx.beginPath();ctx.arc(s.x+cW*0.43,y+rH*0.00,cW*0.11,0,Math.PI*2);ctx.fill();}
      ctx.fillStyle=s.skin;ctx.beginPath();ctx.arc(s.x,y-rH*0.22*bs,cW*0.22,0,Math.PI*2);ctx.fill();
      if(s.beard){ctx.fillStyle=_shade(s.hair||"#3d2000",0.8);ctx.fillRect(s.x-cW*0.13,y-rH*0.18*bs,cW*0.26,rH*0.09);}
      if(s.vip){ctx.fillStyle="#e8e8ee";ctx.fillRect(s.x-cW*0.07,y-rH*0.06,cW*0.14,rH*0.14);}// camicia VIP
      if(s.hair){ctx.fillStyle=s.hair;ctx.beginPath();ctx.arc(s.x,y-rH*0.30*bs,cW*0.22,Math.PI,Math.PI*2);ctx.fill();}
      if(s.cap){ctx.fillStyle=s.capCol;ctx.beginPath();ctx.arc(s.x,y-rH*0.31*bs,cW*0.23,Math.PI*1.02,Math.PI*1.98);ctx.fill();ctx.fillRect(s.x-cW*0.02,y-rH*0.33*bs,cW*0.28,rH*0.04);}
      if(s.umb){ctx.fillStyle=s.umbCol;ctx.beginPath();ctx.arc(s.x,y-rH*0.40*bs,cW*0.62,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(s.x-cW*0.62,y-rH*0.40*bs-1,cW*1.24,1.2);}
      if(armsUp){ctx.strokeStyle=s.skin;ctx.lineWidth=Math.max(1.4,cW*0.13);ctx.beginPath();
        if(clap&&!(ola>0.5)){ctx.moveTo(s.x-cW*0.20,y-rH*0.02);ctx.lineTo(s.x-cW*0.10,y-rH*0.34);ctx.moveTo(s.x+cW*0.20,y-rH*0.02);ctx.lineTo(s.x+cW*0.10,y-rH*0.34);}// mani che si uniscono (applauso)
        else{ctx.moveTo(s.x-cW*0.20,y-rH*0.02);ctx.lineTo(s.x-cW*0.32,y-rH*0.56);ctx.moveTo(s.x+cW*0.20,y-rH*0.02);ctx.lineTo(s.x+cW*0.32,y-rH*0.56);}
        ctx.stroke();}
      if(s.flag){const fw=flagWave?Math.sin(t*2.6+s.ph)*cW*0.18:0;ctx.fillStyle="#cfcfe0";ctx.fillRect(s.x+cW*0.1,y-rH*(desp?0.6:0.95),1.8,rH*(desp?0.5:0.72));if(!desp){ctx.fillStyle=s.base;ctx.fillRect(s.x+cW*0.1+fw,y-rH*0.95,cW*0.5,rH*0.24);}}
      if(s.scarf){const sy=scarfUp?y-rH*0.5*Math.max(ex,ola,inten>0.88?0.5:0):y+rH*0.05;ctx.fillStyle=s.base;ctx.fillRect(s.x-cW*0.32,sy,cW*0.64,rH*0.11);}
    }
    // VIP box (Tribuna Ovest): vetrata scura con cornice — sopra i posti, prima dello striscione
    if(S.vip){ctx.fillStyle="rgba(14,18,30,0.42)";ctx.fillRect(vipC0*cWL,splitY,(vipC1-vipC0)*cWL,(H-splitY)*lw[0]/lwSum);
      ctx.strokeStyle="rgba(212,175,55,0.55)";ctx.lineWidth=2;ctx.strokeRect(vipC0*cWL+1,splitY+1,(vipC1-vipC0)*cWL-2,(H-splitY)*lw[0]/lwSum-2);}
    // STRISCIONI ultras (§5/§9): fascia sulla balaustra davanti alla prima fila, solo curva calda
    if(S.banner&&fill>0.45){const bh=13,by=H-bh;const segW=W/7;
      for(let i=0;i<7;i++){ctx.fillStyle=i%2?_shade(spec.isAway?awayHex:homeHex,0.55):(spec.isAway?awayHex:homeHex);
        ctx.fillRect(i*segW+3,by,segW-6,bh-2);}
      ctx.fillStyle="rgba(255,255,255,0.85)";for(let i=0;i<7;i++)ctx.fillRect(i*segW+segW*0.22,by+bh*0.38,segW*0.56,2);}
    texLow.needsUpdate=true;texUp.needsUpdate=true;texFull.needsUpdate=true;
  };
  redraw(0,0,0);// primo frame statico
  try{if(spec.cnt192)spec.cnt192.n+=seats.filter(x=>!x.empty).length;}catch(_e){}/* [giro 192] testimone: tifosi DIPINTI nella tela (la presentazione li vuole qui) */
  return {texLow,texUp,texFull,redraw};
}
if(typeof window!=='undefined')window.__CPM_makeCrowdTex=makeCrowdTex;// esposto per collaudo drawing-logic

/* ══════════ [giro 129 PO-330 «A sagome»] FOLLA A IMPOSTORI ══════════
   Un quadrato per tifoso, preso da un ATLANTE di persone disegnato qui dal codice (nessuna risorsa esterna): 32 varianti
   (adulti, sciarpa, bandiera, ombrello, bambini, VIP) x 4 pose (braccia giu' · braccia su · applauso · mani in testa).
   Due tele: COLORE (ombreggiatura in grigio dove si tinge, colori veri altrove) e MASCHERA (r maglia · g pelle · r+g capelli
   · b accessorio): maglia/pelle/capelli/accessorio si tingono PER ISTANZA, l'ombreggiatura resta. Il tifo (gol nostro/loro,
   applauso, ola, chi si alza) e' nel vertex shader, guidato da tre uniform: zero ridisegni, zero caricamenti in partita.
   I posti e chi ci siede vengono da makeCrowdTex (F129): questa funzione li porta soltanto nel mondo. */
/* [giro 499 PO-716] LA FORMA DELLA FOLLA: corpi 3D o sagome (giro 129). Una scelta leggibile, in quest'ordine:
   1. rosso del guardiano __CPM_NO_G499 -> sagome (la folla di prima);
   2. banco: window.__CPM_FOLLA499 = '3d'|'sagome';
   3. indirizzo ?folla=3d|sagome|auto (per il PO sul telefono: si ricorda in localStorage 'cpm-folla-forma'; 'auto' la cancella e
      dimentica anche il declassamento) — e ?fps=1 / ?fps=0 accende/spegne il contatore fps di collaudo (localStorage 'cpm-fps-collaudo',
      visibile negli highlight solo con gli strumenti del PO sbloccati: 7 tocchi su «Versione» in Opzioni, giro 471);
   4. localStorage 'cpm-folla-forma' = '3d' (FORZATA: niente declassamento) | 'sagome';
   5. automatico: corpi 3D, salvo che una partita li abbia gia' declassati (localStorage 'cpm-folla-decl'='1').
   `auto` dice se il declassamento in partita e' armato (src/12). */
/* [giro 3907 · PO-4134, Antonio 30/12 «I tifosi devono essere uguali a quelli della partita»] il posto 0 della scheda grafica va ai vertici e non a un dato per
   tifoso: alcune schede dei telefoni, col posto 0 occupato da un dato d'istanza, non disegnano nulla, e a chi tocca lo decide la scheda programma per programma. */
const _g3907=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3907);
const FPS_DECL499=22;/* [giro 499] soglia del declassamento automatico (fps dei fotogrammi 3D disegnati, due finestre di 5 s di fila) */
function formaFolla499(){
  const W=typeof window!=='undefined'?window:null;
  try{if(W&&W.__CPM_NO_G499)return {forma:"sagome",auto:false,da:"rosso"};}catch(_e){}
  try{if(W&&(W.__CPM_FOLLA499==="3d"||W.__CPM_FOLLA499==="sagome"))return {forma:W.__CPM_FOLLA499,auto:!!W.__CPM_FOLLA499_AUTO,da:"banco"};}catch(_e){}
  let p=null;try{p=localStorage.getItem('cpm-folla-forma');}catch(_e){}
  if(p==="3d"||p==="sagome")return {forma:p,auto:false,da:"scelta"};
  let d=null;try{d=localStorage.getItem('cpm-folla-decl');}catch(_e){}
  if(d==="1")return {forma:"sagome",auto:false,da:"declassata"};
  return {forma:"3d",auto:true,da:"automatica"};
}
(function(){try{if(typeof window==='undefined'||!window.location)return;const q=new URLSearchParams(window.location.search||"");
  const f=q.get('folla');if(f==="3d"||f==="sagome")localStorage.setItem('cpm-folla-forma',f);else if(f==="auto"){localStorage.removeItem('cpm-folla-forma');localStorage.removeItem('cpm-folla-decl');}
  const k=q.get('fps');if(k==="1")localStorage.setItem('cpm-fps-collaudo','1');else if(k==="0")localStorage.removeItem('cpm-fps-collaudo');
  /* il contatore e' uno strumento di collaudo: in pubblico si vede solo con gli strumenti del PO sbloccati (gesto del giro 471) */
  if(localStorage.getItem('cpm-fps-collaudo')==='1'&&((typeof _CPM_TEST!=='undefined'&&_CPM_TEST)||(typeof strumentiPO471==='function'&&strumentiPO471())))window.__CPM_SHOW_FPS=1;}catch(_e){}})();
/* [giro 1632 · coordinatore 24/12 notte, dopo Antonio 23/12 «Migliora la grafica degli stadi» e «la grafica degli highlights eroe deve essere
   bella spinta, devono dire WOW»] UNA QUALITA' SOLA CHE SI ADATTA AL TELEFONO. Prima c'erano tre adattamenti separati e nessun punto per
   gli effetti nuovi: risoluzione che scende sui fotogrammi lenti (giro 547), folla 3D che diventa sagome sotto 22 fps (giro 499), corpo
   piu' leggero sui dispositivi piccoli (giro 233). Qui il quarto, per tutti gli effetti CARI che i thread grafici aggiungono:
     effetto1632('caro')  -> true = disegnalo, false = lascialo spento (il resto della scena resta uguale).
   Due livelli: 'piena' (tutti gli effetti) e 'ridotta' (spenti gli effetti cari). Si parte da 'piena'. Si misurano gli fps dei soli
   fotogrammi DISEGNATI negli highlight, finestre di 5 s di scena (la prima di ogni partita si butta: compilazione); due finestre di fila
   sotto 24 fps -> 'ridotta'; in 'ridotta' tre finestre di fila sopra 45 fps -> torna 'piena'. MAI a meta' azione: il livello nuovo resta
   in attesa e si applica quando cambia l'azione (inizio del prossimo highlight o ritorno al gioco fluido) o alla partita dopo; la scelta si ricorda fra le partite
   (localStorage 'cpm-qualita-auto'). Forzatura a mano: ?qualita=piena|ridotta (si ricorda in 'cpm-qualita-forma'; niente automatico),
   ?qualita=auto la cancella. Banco: window.__CPM_QUAL1632='piena'|'ridotta'; sotto ?cpmtest=1 l'automatico e' spento salvo
   __CPM_Q1632_ON, e __CPM_Q1632_FPS dichiara gli fps (il banco headless non ha un telefono). Rosso __CPM_NO_G1632 = sempre 'piena', mai
   un cambio. Testimone window.__CPM_Q1632. Zero allocazioni a fotogramma. Guardiano npm run qualita-1632. */
const Q1632={liv:null,scena:null,chiave:null,da:'',on:false,fr:0,t:0,last:0,fin:0,bassi:0,alti:0,fps:0,fase:'',cambi:[],su:0,blocco:0};
/* [giro 1955 · PO-2182] NIENTE ALTALENA. Se la qualita' e' risalita a 'piena' e poi e' dovuta riscendere, per il resto della sessione resta
   'ridotta' (Q1632.blocco): su un telefono dove 'ridotta' supera 45 fps e 'piena' sta sotto 24 la regola del giro 1632 cambiava ogni 4-6
   highlight (misura sulla regola: 22/48 fps, 30 highlight da 8 s -> 12 cambi). Oggi gli effetti cari pesano ~15-20% del fotogramma sul banco
   (CPU x4, highlight forzato: 60,5 -> 50,9 ms JS), quindi l'altalena non e' ancora possibile; lo diventa se gli effetti cari crescono.
   Rosso __CPM_NO_G1955 (regola del 1632). Guardiano npm run qualita-1955 (regola in node, senza browser). */
function _g1955(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G1955);}catch(_e){return true;}}
function _g1632(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G1632);}catch(_e){return true;}}
function _parte1632(){const W=typeof window!=='undefined'?window:null;
  try{if(W&&(W.__CPM_QUAL1632==='piena'||W.__CPM_QUAL1632==='ridotta'))return {liv:W.__CPM_QUAL1632,auto:!!W.__CPM_Q1632_ON,da:'banco'};}catch(_e){}
  let f=null;try{f=localStorage.getItem('cpm-qualita-forma');}catch(_e){}if(f==='piena'||f==='ridotta')return {liv:f,auto:false,da:'scelta'};
  let a=null;try{a=localStorage.getItem('cpm-qualita-auto');}catch(_e){}
  const auto=!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST)||!!(W&&W.__CPM_Q1632_ON);
  return {liv:a==='ridotta'?'ridotta':'piena',auto,da:a==='ridotta'?'ricordata':'automatica'};}
function qualita1632(){if(!_g1632())return 'piena';if(Q1632.scena==null){const p=_parte1632();Q1632.liv=Q1632.scena=p.liv;Q1632.on=p.auto;Q1632.da=p.da;}return Q1632.scena;}
function effetto1632(costo){return costo==='caro'?qualita1632()==='piena':true;}
/* [giro 3043 · PO-3270 «spingi sulle ottimizzazioni», Antonio 26/12 — rosso window.__CPM_NO_G3043, guardiano npm run qualita-3043] LA QUALITA' TORNA SU.
   Un telefono che per una partita sola va piano (batteria bassa, un aggiornamento in corso, caldo) perdeva il pubblico 3D PER SEMPRE (giro 499: nessuna
   strada di ritorno) e gli effetti finche' non superava 45 fps (giro 1632), che un telefono normale da 30-40 non raggiunge mai. Ora si conta la partita
   giocata TUTTA in ridotto con almeno 3 finestre di 5 s e nessuna sotto 30 fps: la partita DOPO riparte piena, pubblico compreso. Se ricade, per
   riprovare ne servono 2, poi 4, 8, 16 (niente altalena); una partita piena di almeno 6 finestre senza cadute azzera l'attesa. Un telefono davvero
   lento sta sotto 30 anche in ridotto: non riprova mai. Solo fra una partita e l'altra. Memoria: localStorage 'cpm-qualita-risale' {a:attesa,b:partite buone}. */
function _g3043(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G3043)&&!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST);}catch(_e){return false;}}
function _leggi3043(){try{const m=JSON.parse(localStorage.getItem('cpm-qualita-risale')||'null');if(m&&m.a>=1&&m.b>=0)return m;}catch(_e){}return {a:1,b:0};}
function _scrivi3043(m){try{localStorage.setItem('cpm-qualita-risale',JSON.stringify(m));}catch(_e){}}
function _rid3043(){try{return (localStorage.getItem('cpm-qualita-auto')==='ridotta'&&!localStorage.getItem('cpm-qualita-forma'))||(localStorage.getItem('cpm-folla-decl')==='1'&&!localStorage.getItem('cpm-folla-forma'));}catch(_e){return false;}}
function _inizio3043(){if(!_g3043())return;const Q=Q1632;let rid=_rid3043();
  if(rid){const m=_leggi3043();if(m.b>=m.a){try{localStorage.removeItem('cpm-qualita-auto');localStorage.removeItem('cpm-folla-decl');}catch(_e){}_scrivi3043({a:Math.min(16,m.a*2),b:0});Q.su=0;Q.blocco=0;rid=false;}}
  Q.p43={rid,n:0,min:999,conta:false};}
function _finestra3043(fps){const p=Q1632.p43;if(!p||!_g3043())return;p.n++;p.min=Math.min(p.min,fps);
  if(p.rid){const ok=p.n>=3&&p.min>=30;if(ok!==p.conta){p.conta=ok;const m=_leggi3043();m.b=Math.max(0,m.b+(ok?1:-1));_scrivi3043(m);}}
  else if(p.n===6&&p.min>=24&&!_rid3043()){try{localStorage.removeItem('cpm-qualita-risale');}catch(_e){}}}
/* all'apertura di ogni scena 3D di partita: il livello in attesa diventa quello della partita, si riparte a contare */
function inizio1632(){_inizio3043();Q1632.scena=null;qualita1632();if(Q1632.liv!==Q1632.scena)Q1632.scena=Q1632.liv;Q1632.fr=0;Q1632.t=0;Q1632.last=0;Q1632.fin=0;Q1632.bassi=0;Q1632.alti=0;Q1632.fase='';
  try{if(typeof window!=='undefined')window.__CPM_Q1632=Q1632;}catch(_e){}}
/* una chiamata a fotogramma disegnato dal giro della partita (src/12) */
function passo1632(now,fase,chiave){if(!_g1632())return;const Q=Q1632;if(Q.scena==null)inizio1632();
  const nuova=chiave!==Q.chiave;Q.chiave=chiave;/* chiave = l'highlight in corso (hlSitKey di LiveMatch, -1 in gioco fluido): cambia solo fra un'azione e l'altra */
  if(nuova&&Q.liv!==Q.scena){Q.cambi.length<40&&Q.cambi.push({da:Q.scena,a:Q.liv,t:Math.round(now),k:chiave});Q.scena=Q.liv;}/* il cambio entra solo quando cambia l'azione */
  Q.fase=fase;const hl=fase==='hl_intro'||fase==='hl_move'||fase==='hl_choose'||fase==='hl_result';
  if(!Q.on||!hl){Q.last=0;return;}
  const g=Q.last?(now-Q.last)/1000:0;Q.last=now;if(!(g>0&&g<0.6))return;Q.fr++;Q.t+=g;if(Q.t<5)return;
  let fps=Q.fr/Q.t;try{if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&typeof window!=='undefined'&&+window.__CPM_Q1632_FPS>0)fps=+window.__CPM_Q1632_FPS;}catch(_e){}
  Q.fr=0;Q.t=0;Q.fin++;Q.fps=+fps.toFixed(1);if(Q.fin<2)return;_finestra3043(fps);
  if(Q.liv==='piena'){Q.bassi=fps<24?Q.bassi+1:0;if(Q.bassi>=2){Q.liv='ridotta';Q.bassi=0;Q.alti=0;if(Q.su>0&&_g1955())Q.blocco=1;try{if(!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST))localStorage.setItem('cpm-qualita-auto','ridotta');}catch(_e){}}}
  else{Q.alti=fps>45&&!Q.blocco?Q.alti+1:0;if(Q.alti>=3){Q.liv='piena';Q.alti=0;Q.bassi=0;Q.su++;try{if(!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST))localStorage.removeItem('cpm-qualita-auto');}catch(_e){}}}}
/* [giro 4058 · PO-4285] un ingresso in campo sotto i 3,5 fotogrammi al secondo (quattro-sei volte piu' pesante di un'azione) dice gia' che le azioni staranno sotto i 24: la qualita'
   ridotta vale dalla PRIMA azione, non dalla seconda o terza, e si ricorda con le regole del 1632/3043 (torna piena da sola se il telefono regge). Rosso __CPM_NO_G4058Q. */
function lento4058(){try{if(!_g1632()||(typeof window!=='undefined'&&window.__CPM_NO_G4058Q))return;const Q=Q1632;if(Q.scena==null)inizio1632();if(!Q.on||Q.liv==='ridotta')return;Q.liv='ridotta';Q.bassi=0;Q.alti=0;Q.da='ingresso';if(!(typeof _CPM_TEST!=='undefined'&&_CPM_TEST))localStorage.setItem('cpm-qualita-auto','ridotta');}catch(_e){}}
(function(){try{if(typeof window==='undefined'||!window.location)return;const q=new URLSearchParams(window.location.search||"").get('qualita');
  if(q==='piena'||q==='ridotta')localStorage.setItem('cpm-qualita-forma',q);else if(q==='auto'){localStorage.removeItem('cpm-qualita-forma');localStorage.removeItem('cpm-qualita-auto');localStorage.removeItem('cpm-qualita-risale');}}catch(_e){}})();
let _F129_ATLAS=null;
/* [giro 1082 · PO-1312] «Mancano i tifosi!» (Antonio 17/12, foto: sedili e sciarpe sui muretti, nessun tifoso; gia' il 13/12 a Istanbul).
   L'atlante delle sagome e' UNA tela 2D tenuta per tutta la sessione. Sul telefono Chrome puo' perdere il contenuto delle tele 2D
   (app in sottofondo, memoria della scheda grafica: evento «contextlost», la tela torna vuota e trasparente) e da li' ogni partita
   successiva carica sulla scheda un atlante vuoto: con la folla a sagome (quella che il telefono usa dopo il declassamento del giro 499)
   gli spalti restano vuoti. Sul banco non succede mai (nessun sottofondo). Ora prima di riusarlo si controllano due pixel noti
   (uno pieno della prima figura, uno della maschera); se la tela e' persa o vuota l'atlante si ridisegna. Rosso __CPM_NO_G1312. */
const _g1312=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1312);
function _vivo1312(A){try{const x=A.cv.getContext('2d'),m=A.mk.getContext('2d');if((x.isContextLost&&x.isContextLost())||(m.isContextLost&&m.isContextLost()))return false;
  if(!A.p1312)return true;return x.getImageData(A.p1312[0],A.p1312[1],1,1).data[3]>200&&m.getImageData(0,0,1,1).data[3]>200;}catch(_e){return true;}}
/* [giro 4143] una figura dell'atlante (cella 64x128): spalle tonde, arti che si assottigliano, mani, viso con mascella, sei pettinature. Le misure sono
   quelle del corpo 3D (collo a 30, spalle a 35, vita a 74): vestiti e ombra di fila si calcolano nel frammento come la'. */
function _tifoso4143(x,m,o){
  const {cx,oy,v,p,kind,broad,female,beard,glasses,capV,hoodie,paint,ell,rect,SH,SK,HA,AU,BA}=o;
  const sw=13*broad*(female?0.88:1),hw=10.2*broad*(female?0.95:1),hy=oy+21,flagV=kind==="flag",umbV=kind==="umb",su=p===1;
  const limb=(reg,f,x0,y0,r0,x1,y1,r1)=>{const d=Math.hypot(x1-x0,y1-y0)||1,a=-(y1-y0)/d,b=(x1-x0)/d;
    paint(reg,f,c=>{c.moveTo(x0+a*r0,y0+b*r0);c.lineTo(x1+a*r1,y1+b*r1);c.lineTo(x1-a*r1,y1-b*r1);c.lineTo(x0-a*r0,y0-b*r0);c.closePath();});paint(reg,f,ell(x0,y0,r0,r0));paint(reg,f,ell(x1,y1,r1,r1));};
  /* gambe */
  const pc=["#3d4760","#34353d","#5a5446","#454a55","#2f3a52"][v%5],gp=x.createLinearGradient(0,oy+70,0,oy+126);gp.addColorStop(0,pc);gp.addColorStop(0.6,"#23252e");gp.addColorStop(1,"#15161c");
  for(const d of [-1,1]){paint(BA,gp,c=>{c.moveTo(cx+d*0.6,oy+70);c.lineTo(cx+d*hw,oy+70);c.lineTo(cx+d*(hw-1.5),oy+122);c.lineTo(cx+d*2.4,oy+122);c.closePath();});paint(BA,"#14151a",ell(cx+d*(hw*0.58),oy+124,4.6,3));}
  /* capelli lunghi dietro il collo */
  const lungo=female&&!capV;if(lungo)paint(HA,"#9c9c9c",c=>{c.moveTo(cx-8.4,hy-2);c.quadraticCurveTo(cx-10.5,hy+10,cx-8,hy+17);c.lineTo(cx+8,hy+17);c.quadraticCurveTo(cx+10.5,hy+10,cx+8.4,hy-2);c.closePath();});
  paint(SK,"#8e8e8e",c=>{c.moveTo(cx-3.8,hy+5);c.lineTo(cx+3.8,hy+5);c.lineTo(cx+5.2,oy+34);c.lineTo(cx-5.2,oy+34);c.closePath();});
  /* busto: trapezio, spalle tonde, petto, fianchi */
  const tg=x.createLinearGradient(cx-sw,0,cx+sw,0);tg.addColorStop(0,"#9c9c9c");tg.addColorStop(0.22,"#d2d2d2");tg.addColorStop(0.45,"#e2e2e2");tg.addColorStop(0.75,"#bcbcbc");tg.addColorStop(1,"#7c7c7c");
  paint(SH,tg,c=>{c.moveTo(cx-4.6,oy+30.5);c.quadraticCurveTo(cx,oy+33.6,cx+4.6,oy+30.5);c.quadraticCurveTo(cx+sw-3,oy+32.5,cx+sw,oy+37.5);c.quadraticCurveTo(cx+sw+0.6,oy+50,cx+hw+0.4,oy+60);c.lineTo(cx+hw,oy+74);c.lineTo(cx-hw,oy+74);c.lineTo(cx-hw-0.4,oy+60);c.quadraticCurveTo(cx-sw-0.6,oy+50,cx-sw,oy+37.5);c.quadraticCurveTo(cx-sw+3,oy+32.5,cx-4.6,oy+30.5);c.closePath();});
  /* pieghe della stoffa: solo sulla tela del colore, la regione resta maglia */
  x.strokeStyle="rgba(0,0,0,0.16)";x.lineWidth=1.3;x.beginPath();x.moveTo(cx-hw+2,oy+66);x.quadraticCurveTo(cx-2,oy+63,cx+2,oy+58);x.moveTo(cx+hw-1,oy+70);x.quadraticCurveTo(cx+4,oy+69,cx+1,oy+66);x.moveTo(cx+sw-4,oy+46);x.quadraticCurveTo(cx+4,oy+49,cx+3,oy+53);x.stroke();
  if(kind==="vip"){paint(BA,"#d9d9de",c=>{c.moveTo(cx-5,oy+31);c.lineTo(cx+5,oy+31);c.lineTo(cx,oy+50);c.closePath();});paint(BA,"#7a1f2b",c=>{c.moveTo(cx-1.4,oy+33);c.lineTo(cx+1.4,oy+33);c.lineTo(cx+1.9,oy+46);c.lineTo(cx,oy+49);c.lineTo(cx-1.9,oy+46);c.closePath();});}
  if(hoodie)paint(SH,"#8a8a8a",c=>{c.moveTo(cx-9,oy+33);c.quadraticCurveTo(cx-8,oy+27,cx-4,oy+28);c.quadraticCurveTo(cx,oy+37,cx+4,oy+28);c.quadraticCurveTo(cx+8,oy+27,cx+9,oy+33);c.quadraticCurveTo(cx,oy+43,cx-9,oy+33);c.closePath();});
  if(kind==="scarf"&&!su){paint(AU,"#c4c4c4",c=>{c.moveTo(cx-8,oy+29);c.quadraticCurveTo(cx,oy+35,cx+8,oy+29);c.lineTo(cx+9,oy+34);c.quadraticCurveTo(cx,oy+42,cx-9,oy+34);c.closePath();});paint(AU,"#dadada",c=>{c.moveTo(cx-7,oy+36);c.lineTo(cx-1.5,oy+38);c.lineTo(cx-2,oy+60);c.lineTo(cx-7.6,oy+60);c.closePath();});paint(AU,"#b2b2b2",c=>{c.moveTo(cx+1.5,oy+38);c.lineTo(cx+6.5,oy+36);c.lineTo(cx+7,oy+55);c.lineTo(cx+1.6,oy+55);c.closePath();});}
  /* testa: cranio, mascella, orecchie */
  for(const d of [-1,1])paint(SK,"#a6a6a6",ell(cx+d*7,hy+0.8,1.7,2.6));
  const hg=x.createLinearGradient(cx-7,0,cx+7,0);hg.addColorStop(0,"#bebebe");hg.addColorStop(0.35,"#e6e6e6");hg.addColorStop(0.7,"#d0d0d0");hg.addColorStop(1,"#989898");
  const jw=female?4.2:5;paint(SK,hg,c=>{c.moveTo(cx-6.9,hy-3);c.bezierCurveTo(cx-6.9,hy-11.5,cx+6.9,hy-11.5,cx+6.9,hy-3);c.quadraticCurveTo(cx+7,hy+3.5,cx+jw,hy+6.4);c.quadraticCurveTo(cx,hy+10.6,cx-jw,hy+6.4);c.quadraticCurveTo(cx-7,hy+3.5,cx-6.9,hy-3);c.closePath();});
  if(beard)paint(HA,"#8c8c8c",c=>{c.moveTo(cx-6.9,hy);c.quadraticCurveTo(cx-5,hy+3.6,cx-2.6,hy+2.8);c.quadraticCurveTo(cx,hy+2,cx+2.6,hy+2.8);c.quadraticCurveTo(cx+5,hy+3.6,cx+6.9,hy);c.quadraticCurveTo(cx+7,hy+4,cx+jw+0.3,hy+6.8);c.quadraticCurveTo(cx,hy+11.4,cx-jw-0.3,hy+6.8);c.quadraticCurveTo(cx-7,hy+4,cx-6.9,hy);c.closePath();});
  /* occhi, sopracciglia, naso, bocca: l'ombra del volto e' pelle scurita, non nero */
  x.fillStyle="rgba(0,0,0,0.20)";x.beginPath();x.ellipse(cx-2.9,hy-0.9,2,1.7,0,0,7);x.ellipse(cx+2.9,hy-0.9,2,1.7,0,0,7);x.fill();x.beginPath();x.moveTo(cx+0.2,hy-1);x.lineTo(cx+1.5,hy+2.6);x.lineTo(cx-0.8,hy+2.8);x.closePath();x.fill();
  for(const d of [-1,1]){x.fillStyle="#0e0e0e";x.beginPath();x.ellipse(cx+d*2.9,hy-0.6,1.15,1,0,0,7);x.fill();/* solo sulla tela del colore: con la maschera gli occhi si accendevano sulla pelle scura */paint(HA,"#777777",c=>{c.moveTo(cx+d*1.5,hy-2.9);c.lineTo(cx+d*4.6,hy-3.3);c.lineTo(cx+d*4.7,hy-2.3);c.lineTo(cx+d*1.5,hy-2);c.closePath();});}
  if(su||p===3)paint(SK,"#1c1c1c",ell(cx,hy+5,su?2.3:1.8,su?2:1.6));else paint(SK,"#6a6a6a",ell(cx,hy+4.9,2.2,0.7));
  if(glasses){x.strokeStyle="#141414";x.lineWidth=0.9;x.strokeRect(cx-5.3,hy-2.3,4.2,3);x.strokeRect(cx+1.1,hy-2.3,4.2,3);}
  /* pettinature */
  const hh=x.createLinearGradient(cx-8,hy-11,cx+8,hy);hh.addColorStop(0,lungo?"#b4b4b4":"#d4d4d4");hh.addColorStop(0.5,"#a2a2a2");hh.addColorStop(1,lungo?"#989898":"#6a6a6a");
  if(capV){paint(AU,hh,c=>{c.moveTo(cx-7.6,hy-3.4);c.bezierCurveTo(cx-7.6,hy-13,cx+7.6,hy-13,cx+7.6,hy-3.4);c.quadraticCurveTo(cx,hy-5.6,cx-7.6,hy-3.4);c.closePath();});paint(AU,"#6c6c6c",c=>{c.moveTo(cx-7.2,hy-3.9);c.quadraticCurveTo(cx,hy-6.4,cx+7.2,hy-3.9);c.quadraticCurveTo(cx+6,hy-1.9,cx,hy-2.4);c.quadraticCurveTo(cx-6,hy-1.9,cx-7.2,hy-3.9);c.closePath();});}
  else{const t=lungo?4:v%4;
    if(t===0)paint(HA,hh,c=>{c.moveTo(cx-7.6,hy+1);c.bezierCurveTo(cx-9,hy-13.5,cx+9,hy-13.5,cx+7.6,hy+1);c.lineTo(cx+6.3,hy-3.4);c.quadraticCurveTo(cx+1,hy-4.2,cx-3.4,hy-6.8);c.quadraticCurveTo(cx-5.4,hy-5.4,cx-6.3,hy-3);c.closePath();});
    else if(t===1)paint(HA,hh,c=>{c.moveTo(cx-7.4,hy);c.bezierCurveTo(cx-8.4,hy-12.4,cx+8.4,hy-12.4,cx+7.4,hy);c.lineTo(cx+6.4,hy-4.6);c.quadraticCurveTo(cx,hy-7.4,cx-6.4,hy-4.6);c.closePath();});
    else if(t===2){for(const q of [[-6.4,-3.4,2.6],[-5.2,-7,3],[-1.8,-9.2,3.2],[2.2,-9.2,3.2],[5.4,-6.8,3],[6.5,-3.2,2.5],[0,-7,3.4]])paint(HA,hh,ell(cx+q[0],hy+q[1],q[2],q[2]));}
    else if(t===3)paint(HA,hh,c=>{c.moveTo(cx-7.4,hy+0.6);c.bezierCurveTo(cx-8,hy-11.8,cx+8,hy-11.8,cx+7.4,hy+0.6);c.lineTo(cx+6.3,hy-4);c.quadraticCurveTo(cx+4.6,hy-8.2,cx,hy-7.4);c.quadraticCurveTo(cx-4.6,hy-8.2,cx-6.3,hy-4);c.closePath();});
    else{paint(HA,hh,c=>{c.moveTo(cx-8.6,hy+13);c.bezierCurveTo(cx-10,hy-15,cx+10,hy-15,cx+8.6,hy+13);c.quadraticCurveTo(cx+5.2,hy+9,cx+6.2,hy-1);c.quadraticCurveTo(cx+3,hy-7.4,cx-1.6,hy-7.4);c.quadraticCurveTo(cx-5.8,hy-5,cx-6.2,hy-1);c.quadraticCurveTo(cx-5.2,hy+9,cx-8.6,hy+13);c.closePath();});}}
  /* braccia: il bordo scuro sotto le stacca dal busto */
  const corta=kind!=="vip"&&v%3===0;
  for(const d of [-1,1]){const sx=cx+d*(sw-2.2),sy=oy+37.5;let ex,ey,hx,hz;
    if(umbV&&d>0){ex=sx+2.4;ey=oy+54;hx=cx+4;hz=oy+45;}
    else if(flagV&&d>0){ex=sx+5;ey=su?oy+24:oy+46;hx=cx+20;hz=su?oy+12:oy+32;}
    else if(su){ex=sx+d*(5+v%3);ey=oy+22;hx=sx+d*(3+(v%4)*1.3);hz=oy+5.5;}
    else if(p===2){ex=sx+d*3.6;ey=oy+54;hx=cx+d*2.2;hz=oy+43;}
    else if(p===3){ex=sx+d*6.5;ey=oy+24;hx=cx+d*6.4;hz=hy-7;}
    else if(v%4===3){ex=sx+d*3;ey=oy+54;hx=cx-d*3.5;hz=oy+52+d*1.4;}/* conserte */
    else{ex=sx+d*2.4;ey=oy+55;hx=sx+d*1.2;hz=oy+70;}
    const mx=ex+(hx-ex)*0.78,mz=ey+(hz-ey)*0.78,f1=d<0?"#cecece":"#a8a8a8",f2=d<0?"#c2c2c2":"#9c9c9c";
    limb(SH,"#6a6a6a",sx,sy,4.9,ex,ey,4.1);limb(corta?SK:SH,"#6a6a6a",ex,ey,3.9,mx,mz,3);
    limb(corta?SK:SH,f2,ex,ey,3.1,mx,mz,2.3);limb(SH,f1,sx,sy,4.1,ex,ey,3.2);
    if(corta)limb(SH,f1,sx,sy,4.1,sx+(ex-sx)*0.8,sy+(ey-sy)*0.8,3.7);
    paint(SK,"#7c7c7c",ell(hx,hz,3.1,3.4));paint(SK,d<0?"#dedede":"#c4c4c4",ell(hx,hz,2.5,2.9));}
  if(kind==="scarf"&&su)paint(AU,"#dcdcdc",c=>c.rect(cx-sw-7,oy+3,(sw+7)*2,7));
  if(flagV){const px=cx+20,y0=su?oy+1:oy+11;paint(BA,"#d6d6de",rect(px-0.9,y0-1,1.8,su?40:50));paint(AU,"#d8d8d8",rect(px-24,y0,24,13));
    const fg=x.createLinearGradient(px-24,0,px,0);[0.05,0.22,0,0.2,0.04].forEach((a,i)=>fg.addColorStop(i/4,"rgba(0,0,0,"+a+")"));x.fillStyle=fg;x.fillRect(px-24,y0,24,13);}
  if(umbV){paint(BA,"#5a5a60",rect(cx+1,oy+8,1.6,38));
    paint(AU,"#cccccc",c=>{c.moveTo(cx-27,oy+17);c.bezierCurveTo(cx-22,oy-4,cx+24,oy-4,cx+29,oy+17);c.quadraticCurveTo(cx+22,oy+12.5,cx+15,oy+16);c.quadraticCurveTo(cx+8,oy+12,cx+1,oy+16);c.quadraticCurveTo(cx-6,oy+12,cx-13,oy+16);c.quadraticCurveTo(cx-20,oy+12.5,cx-27,oy+17);c.closePath();});
    x.fillStyle="rgba(0,0,0,0.20)";x.beginPath();x.moveTo(cx+1,oy+2);x.quadraticCurveTo(cx+12,oy+5,cx+15,oy+16);x.quadraticCurveTo(cx+8,oy+12,cx+1,oy+16);x.closePath();x.fill();x.fillStyle="rgba(0,0,0,0.32)";x.beginPath();x.moveTo(cx+1,oy+2);x.quadraticCurveTo(cx+24,oy+2,cx+29,oy+17);x.quadraticCurveTo(cx+22,oy+12.5,cx+15,oy+16);x.quadraticCurveTo(cx+12,oy+5,cx+1,oy+2);x.fill();}
}
function _folla129Atlas(){
  if(_F129_ATLAS&&(!_g1312()||_vivo1312(_F129_ATLAS)))return _F129_ATLAS;
  if(_F129_ATLAS)try{if(typeof window!=='undefined')window.__CPM_RIDISEGNI1312=(window.__CPM_RIDISEGNI1312|0)+1;}catch(_e){}
  const CW=64,CH=128,NV=32,NP=4,W=CW*NV,H=CH*NP;
  const _cpu=_g3907()?{willReadFrequently:true}:undefined;/* [giro 3907] tela tenuta in memoria e non sulla scheda grafica: il telefono non puo' piu' svuotarla (giro 1082) */
  const cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d",_cpu);
  const mk=document.createElement("canvas");mk.width=W;mk.height=H;const m=mk.getContext("2d",_cpu);
  m.fillStyle="#000";m.fillRect(0,0,W,H);
  const SH="#ff0000",SK="#00ff00",HA="#ffff00",AU="#0000ff",BA="#000000";
  /* paint: stessa forma sulle due tele; sulla maschera il colore della regione (nero = colore vero, non si tinge) */
  const paint=(reg,fill,fn)=>{x.fillStyle=fill;x.beginPath();fn(x);x.fill();m.fillStyle=reg;m.beginPath();fn(m);m.fill();};
  const line=(reg,stroke,w,fn)=>{x.strokeStyle=stroke;x.lineWidth=w;x.lineCap="round";x.beginPath();fn(x);x.stroke();m.strokeStyle=reg;m.lineWidth=w;m.lineCap="round";m.beginPath();fn(m);m.stroke();};
  const ell=(cx,cy,rx,ry,a0,a1)=>c=>c.ellipse(cx,cy,rx,ry,0,a0==null?0:a0,a1==null?Math.PI*2:a1);
  const rect=(x0,y0,w,h)=>c=>c.rect(x0,y0,w,h);
  for(let v=0;v<NV;v++)for(let p=0;p<NP;p++){
    const ox=v*CW,oy=p*CH,cx=ox+CW/2;
    const kind=v>=30?"vip":v>=27?"child":v>=24?"umb":v>=22?"flag":v>=18?"scarf":"base";
    const capV=kind==="base"&&v>=14;
    const broad=0.86+((v*7)%5)*0.055,female=(v%4===1)&&kind!=="vip",beard=(v%5===3)&&kind!=="child",glasses=(v%6===4),hoodie=(v%7===5)&&kind==="base";
    x.save();m.save();x.beginPath();x.rect(ox,oy,CW,CH);x.clip();m.beginPath();m.rect(ox,oy,CW,CH);m.clip();
    if(kind==="child"){const k=0.66;x.translate(cx,oy+CH);x.scale(k,k);x.translate(-cx,-(oy+CH));m.translate(cx,oy+CH);m.scale(k,k);m.translate(-cx,-(oy+CH));}
    if(_g4143()){_tifoso4143(x,m,{cx,oy,v,p,kind,broad,female,beard,glasses,capV,hoodie,paint,ell,rect,SH,SK,HA,AU,BA});x.restore();m.restore();continue;}
    const shW=13.6*broad*(female?0.9:1),hipW=10.6*broad,headY=oy+22,hr=7.6,shY=oy+34;/* [giro 129, foto col CH38 accanto] proporzioni vere: spalle all'82% dell'altezza, anca al 52%, testa ~13% (prima busto lungo, gambe corte, testa al 17%) */
    /* gambe e scarpe: colore vero, tono medio (le scure si vedevano troppo dietro i sedili vuoti) */
    const _pc=["#3d4760","#34353d","#5a5446","#454a55","#2f3a52"][v%5];/* [giro 129] pantaloni vari e che SFUMANO nel colore del gradino: chiari e pieni si leggevano come barre */
    const gp=x.createLinearGradient(0,oy+72,0,oy+126);gp.addColorStop(0,_pc);gp.addColorStop(0.55,"#2a2b34");gp.addColorStop(1,"#1d1d27");
    paint(BA,gp,c=>{c.rect(cx-hipW+1,oy+70,hipW-2,52);c.rect(cx+1,oy+70,hipW-2,52);});
    paint(BA,"#1d1d27",c=>{c.rect(cx-hipW,oy+121,hipW,7);c.rect(cx+1,oy+121,hipW,7);});
    /* busto: trapezio spalle→fianchi, grigio ombreggiato (luce da sinistra) che si tinge col colore della maglia */
    const tg=x.createLinearGradient(cx-shW,0,cx+shW,0);tg.addColorStop(0,"#ececec");tg.addColorStop(0.55,"#cdcdcd");tg.addColorStop(1,"#959595");
    const torso=c=>{c.moveTo(cx-shW,shY+5);c.quadraticCurveTo(cx-shW,shY-1,cx-shW+6,shY-2);c.lineTo(cx+shW-6,shY-2);c.quadraticCurveTo(cx+shW,shY-1,cx+shW,shY+5);c.lineTo(cx+hipW,oy+72);c.lineTo(cx-hipW,oy+72);c.closePath();};
    paint(SH,tg,torso);
    x.fillStyle="rgba(0,0,0,0.16)";x.fillRect(cx-1,shY+3,2,30);
    if(kind==="vip"){paint(BA,"#e9e9ee",c=>{c.moveTo(cx-6,shY-2);c.lineTo(cx+6,shY-2);c.lineTo(cx,shY+16);c.closePath();});paint(BA,"#7a1f2b",c=>c.rect(cx-1.5,shY+1,3,14));}
    if(hoodie)paint(SH,"#bdbdbd",ell(cx,shY-1,11,5,Math.PI,Math.PI*2));
    /* braccia per posa: 0 giu' · 1 su · 2 applauso · 3 mani in testa */
    const flagV=kind==="flag",umbV=kind==="umb";
    const arm=(sd)=>{const sx=cx+sd*(shW-3),sy=shY+3;let ex,ey,hx,hy;
      if(umbV&&sd>0){ex=sx+sd*2;ey=shY+20;hx=cx+3;hy=shY+6;}
      else if(flagV&&sd>0){ex=sx+sd*6;ey=p===1?shY-14:shY+8;hx=cx+20;hy=p===1?oy+12:shY-4;}
      else if(p===1){ex=sx+sd*6;ey=shY-16;hx=sx+sd*5;hy=oy+6;}
      else if(p===2){ex=sx+sd*4;ey=shY+18;hx=cx+sd*2.5;hy=shY+2;}
      else if(p===3){ex=sx+sd*9;ey=headY-4;hx=cx+sd*6;hy=headY-9;}
      else{ex=sx+sd*3;ey=shY+18;hx=sx+sd*3;hy=oy+70;}
      line(SH,"#c4c4c4",7.5,c=>{c.moveTo(sx,sy);c.lineTo(ex,ey);});
      line(SK,"#c8c8c8",5.5,c=>{c.moveTo(ex,ey);c.lineTo(hx,hy);});
      paint(SK,"#d0d0d0",ell(hx,hy,3.4,3.4));};
    /* sciarpa al collo (prima delle braccia) */
    if(kind==="scarf"&&p!==1){paint(AU,"#dcdcdc",c=>c.rect(cx-shW+4,shY-4,(shW-4)*2,6));paint(AU,"#c8c8c8",c=>{c.rect(cx-7,shY+2,5,22);c.rect(cx+2,shY+2,5,18);});}
    /* collo e testa (ovale, orecchie), ombreggiati */
    paint(SK,"#bcbcbc",rect(cx-3.5,headY+6,7,shY-headY-5));
    const hg=x.createRadialGradient(cx-3,headY-3,2,cx,headY,hr+3);hg.addColorStop(0,"#ececec");hg.addColorStop(1,"#a8a8a8");
    paint(SK,hg,ell(cx,headY,hr*0.84,hr));
    paint(SK,"#b4b4b4",c=>{c.ellipse(cx-hr*0.84,headY+1,2.2,3,0,0,Math.PI*2);c.ellipse(cx+hr*0.84,headY+1,2.2,3,0,0,Math.PI*2);});
    /* tratti del volto, appena accennati */
    paint(BA,"rgba(28,20,16,0.85)",c=>{c.rect(cx-4.4,headY-0.5,2.4,1.8);c.rect(cx+2,headY-0.5,2.4,1.8);});
    if(p===1||p===3)paint(BA,"#4a1c1c",ell(cx,headY+5,2.6,2.2));else paint(BA,"#6a3a30",rect(cx-2.6,headY+5,5.2,1.2));
    if(glasses){x.strokeStyle="#111";x.lineWidth=1.1;x.strokeRect(cx-5.6,headY-2.2,4.4,3.4);x.strokeRect(cx+1.2,headY-2.2,4.4,3.4);}
    /* capelli (si tingono; con calvo il gioco li tinge col colore della pelle) / barba / cappellino */
    if(beard)paint(HA,"#9a9a9a",ell(cx,headY+4.5,hr*0.66,4.6,0,Math.PI));
    if(capV){paint(AU,"#cfcfcf",ell(cx,headY-3.2,hr*0.92,hr*0.72,Math.PI,Math.PI*2));paint(AU,"#a6a6a6",rect(cx-2,headY-4.6,hr+3,2.8));}
    else{paint(HA,"#b9b9b9",ell(cx,headY-2.4,hr*0.9,hr*0.82,Math.PI*1.02,Math.PI*1.98));
      if(female)paint(HA,"#adadad",c=>{c.rect(cx-hr*0.92,headY-3,3.6,16);c.rect(cx+hr*0.92-3.6,headY-3,3.6,16);});}
    arm(-1);arm(1);
    if(kind==="scarf"&&p===1){paint(AU,"#dcdcdc",c=>c.rect(cx-shW-6,oy+3,(shW+6)*2,6));}
    if(flagV){const px=cx+20;paint(BA,"#d6d6de",rect(px-0.9,p===1?oy+0:oy+10,1.8,p===1?40:50));
      paint(AU,"#d8d8d8",rect(px-24,p===1?oy+1:oy+11,24,13));x.fillStyle="rgba(0,0,0,0.18)";x.fillRect(px-24,(p===1?oy+1:oy+11)+9,24,4);}
    if(umbV){paint(BA,"#5a5a60",rect(cx+1,headY-14,1.6,32));
      const ug=x.createLinearGradient(cx-27,0,cx+27,0);ug.addColorStop(0,"#e0e0e0");ug.addColorStop(1,"#a0a0a0");
      paint(AU,ug,c=>{c.ellipse(cx+1,headY-6,27,15,0,Math.PI,Math.PI*2);c.closePath();});
      x.fillStyle="rgba(255,255,255,0.22)";x.fillRect(cx-26,headY-7,54,1.2);}
    x.restore();m.restore();
  }
  let p1312=null;try{const D=x.getImageData(0,0,CW,CH).data;for(let yy=CH>>1;yy<CH&&!p1312;yy++)for(let xx=0;xx<CW;xx++)if(D[4*(yy*CW+xx)+3]>250){p1312=[xx,yy];break;}}catch(_e){}/* [giro 1082] pixel testimone */
  _F129_ATLAS={cv,mk,NV,NP,CW,CH,p1312};return _F129_ATLAS;
}
/* [giro 499 PO-716] IL CORPO DEL TIFOSO 3D, condiviso da tutte le istanze. Stessa impronta della sagoma (piedi a y -0,06, spalle a
   1,41, testa a 1,60, larghezza 0,42: 1 u = 64 px dell'atlante), di fronte verso +z (il campo). Attributi: aReg regione del colore
   (0 pantaloni · 1 maglia · 2 pelle · 3 capelli/cappello · 4 accessorio), aArm (lato, segmento 0 corpo/1 braccio/2 avambraccio,
   tipo 0 corpo/1 sciarpa/2 bandiera/3 ombrello). Normali morbide (radiali per parte): il corpo «gira» sotto la luce. ~78 triangoli. */
const _g1670=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1670);
/* [giro 1670 · PO-1897 — Antonio 23/12 «Migliora la grafica degli stadi». Rosso __CPM_NO_G1670] LA FOLLA NON E' UN TAPPETO.
   Visto nelle foto dalla camera degli highlight: tutti con la stessa maglia dello stesso tono, busti a scatola illuminati da capo a piedi
   (nessuna ombra fra una fila e l'altra), tutti nella stessa posa, bandierine a rombo. Ora, a parita' di disegni e di triangoli: spalle vere, ombra della fila davanti su gambe e fianchi e ombra sotto la copertura (nel vertex shader, nessuna luce in piu'),
   otto modi di vestire (maglia, maglia con fascia, a righe, bianca col colore al centro, giacca aperta sulla maglia, felpa scura, piumino,
   camicia), braccia conserte / in tasca / pugno alzato, larghezze diverse. Il vestito viaggia in iB.w: 0,5 × specchio + 0,02 + 0,05 × tipo. */
/* [giro 2258 · PO-2485, rosso __CPM_NO_G2258] MENO TRIANGOLI, STESSA IMMAGINE. Misurato su budget-1631 (giorno, gi50): tetto 54.503 e scena fra 51.700 e
   56.300 secondo l'inquadratura; fuori dai corpi pesavano folla (~10.400), gente a bordo campo (5.132) e pallone (2.160). Tre tagli che l'occhio non
   vede, tutti scelti un attimo prima del disegno con drawRange (nessuna chiamata, nessun materiale e nessuna geometria in piu'):
   · tifosi: schiena e nuca si saltano quando la telecamera li ha tutti di fronte (entro 50 gradi);
   · fotografi e steward: solo quelli nel quadro, e oltre 24 u (a parita' di ottica) nella versione con meno lati;
   · pallone: sotto i 24 punti di raggio bastano 20 spicchi invece di 40.
   window.__CPM_PIENO2258 (solo banco) rimette tutto pieno nello stesso fotogramma: e' cosi' che il guardiano confronta i punti. */
const LONTANO4143=18;/* [giro 4143] come sopra, per i tifosi: 18 = figura alta ~45 punti su 915 */
const LONTANO2258=10;/* distanza x tan(mezza ottica): 24 u con l'ottica da 45 gradi */
/* [giro 2536 · PO-2763 — Antonio 23/12 «migliora bandiere, sciarpe, tifosi e coreografie!». Rosso __CPM_NO_G2536] I TIFOSI HANNO UN VISO. Da vicino le
   teste erano lisce, coi capelli ridotti a un cappuccetto a punta, e di giorno la luce sbiancava tutto: maglie granata rosa e pelle di gesso.
   Attaccatura, basette, capelli lunghi, sopracciglia, occhi, naso, bocca (aperta quando canta o esulta) e barba si calcolano punto per punto nel
   colore: nessun triangolo e nessun disegno in piu'; da lontano svaniscono da soli. Di giorno (U.uLu36, lo scrive src/12: 1 giorno, 0,5
   tramonto, 0 notte e cerimonie) la luce di troppo si comprime: il chiaroscuro resta, il colore del club anche. */
const _g2536=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2536);
const VISO2536=[
  "if(vP1670.w>1.5&&vP1670.w<3.5&&vP1670.y>1.46&&abs(vP1670.x)<0.135){float x=vP1670.x,ax=abs(x),y=vP1670.y,z=vP1670.z,s=vHa36.w;vec3 ha=mix(vec3(dot(vHa36.rgb,vec3(0.3,0.59,0.11))),vHa36.rgb,0.72);",
  " float px=max(fwidth(y),fwidth(x)),vic=1.0-smoothstep(0.010,0.026,px),e=max(px*0.7,0.002),lato=1.0-smoothstep(0.045,0.078,z);",
  " if(vP1670.w<2.5){",
  "  float fr=step(0.03,z);",
  "  c16*=1.0-0.20*fr*(1.0-smoothstep(0.040,0.058,ax))*(1.0-smoothstep(0.010,0.024,abs(y-1.611)));",/* orbite: restano anche da lontano */
  "  if(s>0.70){float ba=max(1.0-smoothstep(1.550-e,1.550+e,y),lato*(1.0-smoothstep(1.60-e,1.60+e,y)));c16=mix(c16,ha*0.85,ba*(s>0.86?0.80:0.38));}",/* barba piena o appena fatta */
  "  float na=fr*(1.0-smoothstep(0.012-e,0.012+e,ax))*(1.0-smoothstep(0.004,0.004+e,abs(y-1.566)));c16*=1.0-0.32*vic*na-0.10*vic*fr*step(0.0,x)*(1.0-smoothstep(0.014,0.018,ax))*step(1.566,y)*(1.0-smoothstep(1.60,1.61,y));",
  "  float oc=length(vec2((ax-0.030)/0.0125,(y-1.608)/0.0085)),so=(1.0-smoothstep(0.018,0.018+e,abs(ax-0.031)))*(1.0-smoothstep(0.0045,0.0045+e,abs(y-1.630-0.10*(ax-0.028))));",
  "  c16=mix(c16,vec3(0.07,0.05,0.05),0.88*vic*fr*(1.0-smoothstep(0.8,1.0+e*60.0,oc)));c16=mix(c16,ha*0.7,0.75*vic*fr*so);",
  "  float bo=length(vec2(x/mix(0.024,0.021,vBo36),(y-1.532)/mix(0.0045,0.019,vBo36)));c16=mix(c16,mix(c16*vec3(0.62,0.40,0.38),vec3(0.20,0.05,0.05),vBo36),fr*mix(vic,1.0,0.6*vBo36)*(1.0-smoothstep(0.85,1.0+e*30.0,bo)));",/* la bocca aperta si legge da piu' lontano */
  "  float hl=mix(1.672+0.016*sin(s*40.0)-0.6*max(0.0,ax-0.035),s<0.22?1.475:(s<0.45?1.545:1.585),lato);c16=mix(c16,ha,smoothstep(hl-e,hl+e,y));",
  " }else c16*=0.92+0.08*sin((x+z*0.6)*150.0)*vic;}"/* ciocche */].join("\n");
/* [giro 2537 · PO-2764 — rosso __CPM_NO_G2537] LE BRACCIA FINIVANO IN UN MONCONE NUDO, uguale per tutti, anche sotto la giacca e il piumino. Giacche, felpe,
   piumini, camicie (e una parte di chi veste la maglia) hanno la manica lunga col polsino; in fondo c'e' la mano con le dita; qualcuno porta il
   braccialetto del club. Il busto ha le pieghe della stoffa e l'ombra sotto il braccio. Sempre nel colore: nessun triangolo in piu'.
   Sull'avambraccio vAu1670 porta il colore della manica; il braccio ha regione 1,3: la fascia bianca
   del petto non gli lascia piu' una toppa sopra il gomito. */
/* [giro 2672 PO-2899 — rosso __CPM_NO_G2672] DOPO UN GOL OGNUNO FA LA SUA. Ogni tifoso teneva una posa sola per tutta la festa, scattava da una
   all'altra e guardava dritto davanti a se'. Ora ha una fila di gesti sua (cambia ogni 1,3-2,7 s, con passaggio morbido), si gira verso il
   vicino, si piega, dondola; chi ha subito si china, si copre il viso, mette le mani sui fianchi. Solo conti nel vertice: niente in piu' da disegnare. */
const _g2672=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2672);
const GESTI2672=`
vec4 fe72(float q,float sd,float L,float t){
 if(q<0.20)return vec4(2.62+0.20*sin(t*6.0),0.25,0.20,0.0);
 if(q<0.36)return sd*L>0.0?vec4(2.35+0.45*sin(t*8.0),0.50,0.10,0.55):vec4(0.30,0.20,-0.30,1.30);
 if(q<0.50){float k=0.5+0.5*sin(t*11.0);return vec4(mix(2.35,2.92,k),0.22,mix(0.10,0.45,k),0.0);}
 if(q<0.64)return sd*L>0.0?vec4(1.50,0.35,0.05,0.35):vec4(-0.05,0.55,-0.75,0.95);
 if(q<0.76){float k=abs(sin(t*4.5));return vec4(0.40,0.35-0.45*k,-0.35,1.55);}
 if(q<0.85)return vec4(2.30,0.10,1.75,0.20);
 if(q<0.93)return sd*L>0.0?vec4(1.75,0.75+0.12*sin(t*7.0),0.0,0.0):vec4(2.55,0.30,0.20,0.0);
 return vec4(2.55+sd*0.42*sin(t*3.6),0.25,sd*0.25*sin(t*3.6-0.5),0.0);}
vec4 de72(float q,float sd,float L,float t){
 if(q<0.22)return vec4(2.30,0.05,1.75,0.18);
 if(q<0.40)return vec4(-0.05,0.62,-0.42,1.95);
 if(q<0.58)return vec4(0.72,-0.30,-1.35,0.45);
 if(q<0.70)return vec4(0.85,0.15+0.15*sin(t*3.0),0.45,0.40);
 if(q<0.82)return vec4(0.10,0.32,-1.05,1.30);
 return vec4(0.05,0.12,0.0,0.18);}
vec3 co72(float q,float L,float t){
 if(q<0.20)return vec3(-0.12,0.05*sin(t*3.0),0.0);
 if(q<0.36)return vec3(0.12*sin(t*8.0),0.0,L*0.35);
 if(q<0.50)return vec3(0.0,0.10*sin(t*5.5),0.0);
 if(q<0.64)return vec3(0.05,-L*(0.14+0.06*sin(t*4.0)),-L*0.95);
 if(q<0.76)return vec3(0.22*abs(sin(t*4.5))-0.05,0.0,L*0.2);
 if(q<0.85)return vec3(-0.16,0.04*sin(t*2.0),L*0.3);
 if(q<0.93)return vec3(0.12,0.0,-L*0.45);
 return vec3(0.0,0.20*sin(t*3.6),0.0);}
vec3 cd72(float q,float L,float t){
 if(q<0.22)return vec3(-0.10+0.10*sin(t*0.9),0.0,L*0.25);
 if(q<0.40)return vec3(0.18,0.0,L*0.15);
 if(q<0.58)return vec3(0.12,L*0.06,L*0.55);
 if(q<0.70)return vec3(0.0,0.0,L*0.75);
 if(q<0.82)return vec3(-0.06,0.0,-L*0.30);
 return vec3(0.22,L*0.05,L*0.20);}
`;
const _g2537=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2537);
/* [giro 4143] il viso gira (lati in ombra, fronte e naso in luce), guance calde, bianco degli occhi, riflesso sui capelli: conti nel colore, nessun triangolo */
const VISO4143=["if(vP1670.y>1.44&&vP1670.w>1.5&&vP1670.w<3.5){float ax=abs(vP1670.x),y=vP1670.y,z=vP1670.z,px=fwidth(y),vic=1.0-smoothstep(0.008,0.020,px);",
  " if(vP1670.w<2.5&&z>0.03){c16*=1.07-0.34*smoothstep(0.035,0.110,ax)-0.12*(1.0-smoothstep(1.49,1.53,y));c16*=mix(vec3(1.0),vec3(1.08,0.90,0.86),(1.0-smoothstep(0.012,0.034,length(vec2(ax-0.055,y-1.568)))));",
  "  float w41=length(vec2((ax-0.030)/0.0175,(y-1.608)/0.0085)),i41=length(vec2((ax-0.030)/0.0085,(y-1.608)/0.0085));c16=mix(c16,vec3(0.62,0.60,0.57),0.75*vic*(1.0-smoothstep(0.85,1.05,w41))*smoothstep(0.9,1.1,i41));",
  "  c16*=1.0+0.16*(1.0-smoothstep(0.004,0.012,ax))*smoothstep(1.565,1.585,y)*(1.0-smoothstep(1.62,1.65,y));}",
  " else if(vP1670.w>2.5)c16*=0.80+0.42*smoothstep(1.64,1.75,y)*(0.7+0.3*smoothstep(-0.02,0.08,z));}"].join("\n");
const MANI2537=[
  "{float ax=abs(vP1670.x),y=vP1670.y,z=vP1670.z,s=vHa36.w,ty=vTy1670,px=max(fwidth(y),fwidth(vP1670.x)),vic=1.0-smoothstep(0.010,0.026,px),e=max(px*0.7,0.002);",
  " if(vP1670.w>1.5&&vP1670.w<2.5&&ax>0.14&&y<1.12){",
  "  float lunga=ty>3.5?1.0:step(0.52,fract(s*7.3)),k=smoothstep(0.892-e,0.892+e,y)*lunga,u=ax*41.0+z*23.0;",
  "  vec3 pe=c16*(1.0-0.42*vic*(1.0-smoothstep(0.862-e,0.866+e,y))*smoothstep(0.72,0.98,abs(sin(u*3.14159))));",/* le dita: solchi scuri dalla nocca in giu' */
  "  pe*=1.0-0.16*(1.0-smoothstep(0.0,0.012+e,abs(y-0.872)));",/* nocche */
  "  if(lunga<0.5&&fract(s*13.7)<0.34)pe=mix(pe,vAu1670*0.9,smoothstep(0.900-e,0.900+e,y)*(1.0-smoothstep(0.918-e,0.918+e,y)));",/* braccialetto */
  "  vec3 ma=ty>8.5?vAu1670:vAu1670*(1.0-0.13*vic*(0.5+0.5*sin(y*74.0+u*0.9)));",
  "  ma=mix(ma,ty>8.5?vec3(0.62):ma*0.68,1.0-smoothstep(0.912-e,0.912+e,y));c16=mix(pe,ma,k);",/* polsino: bianco sotto l'abito, a costine sugli altri */
  " }else if(vP1670.w>0.5&&vP1670.w<1.5&&ax<0.23&&y<1.44&&ty<8.5){",
  "  float pi=sin((vP1670.x+0.35*(y-1.1)*sign(vP1670.x))*46.0+sin(y*17.0+s*40.0)*1.7);",
  "  c16*=1.0-0.10*vic*(0.5+0.5*pi)*(1.0-smoothstep(1.24,1.40,y))-0.22*smoothstep(0.125,0.20,ax)*(1.0-smoothstep(1.22,1.36,y));}}"/* pieghe e ombra sotto il braccio */].join("\n");
const LUCE2536="{vec3 d36=max(diffuseColor.rgb,vec3(0.004)),q36=outgoingLight/d36;float l36=max(q36.r,max(q36.g,q36.b));if(uLu36>0.0&&l36>0.72)outgoingLight*=mix(1.0,(0.72+0.34*(1.0-exp(-(l36-0.72)/0.34)))/l36,uLu36);}\n#include <envmap_fragment>";
const _g2258=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2258);
const _pieno2258=()=>typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&typeof window!=='undefined'&&!!window.__CPM_PIENO2258;
/* il pallone: gli stessi vertici presi uno si' e uno no, in coda allo stesso indice (la geometria resta la SphereGeometry di sempre) */
function pallone2258(g){const W=g.parameters.widthSegments,H=g.parameters.heightSegments;if(!_g2258()||W%2||H%2)return null;
  const I=Array.from(g.index.array),n=I.length,k=(x,y)=>y*(W+1)+x;
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const a=k(x+2,y),b=k(x,y),c=k(x,y+2),d=k(x+2,y+2);if(y>0)I.push(a,b,d);if(y+2<H)I.push(b,c,d);}
  g.setIndex(I);g.setDrawRange(0,n);const w=new THREE.Vector3(),z=new THREE.Vector2();
  return (re,cam,m)=>{let rado=false;if(!_pieno2258()&&cam.isPerspectiveCamera){re.getDrawingBufferSize(z);w.setFromMatrixPosition(cam.matrixWorld);
      const e=m.matrixWorld.elements,dist=Math.hypot(w.x-e[12],w.y-e[13],w.z-e[14]);rado=0.20*m.scale.y*z.y/(2*Math.max(0.1,dist)*Math.tan(cam.fov*Math.PI/360))<24;}
    if(rado)g.setDrawRange(n,I.length-n);else g.setDrawRange(0,n);};}
/* [giro 4143 — Antonio 1/1 «migliora la qualità grafica dei tifosi sugli spalti». Rosso __CPM_NO_G4143] Visto nelle foto: busti a scatola col bavero bianco,
   pelle di gesso e maglie rosate (i colori a schermo entravano nel conto della luce come se fossero lineari), e sui telefoni lenti omini piatti con un
   alone chiaro attorno, senza ombra fra una fila e l'altra. 3D: busto e spalle tondi, collo, mascella. Figure piatte: disegno nuovo, niente alone
   (la maschera si divide per la trasparenza del bordo), la stessa ombra di fila e gli stessi otto vestiti dei corpi 3D. Nessun disegno in piu'. */
const _g4143=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G4143);
const _g3286=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3286);
function _folla499Geo(acc,lontano){
  const G16=_g1670(),G41=G16&&_g4143();
  const P=[],N=[],R=[],A=[],I=[],Tg=[];let tg=3;/* [giro 4143] tg: 1 solo da vicino, 2 solo da lontano, 4 solo da lontano e di spalle, 3 sempre */
  const v=(x,y,z,nx,ny,nz,reg,sd,sg,kd)=>{P.push(x,y,z);const l=Math.hypot(nx,ny,nz)||1;N.push(nx/l,ny/l,nz/l);R.push(reg);A.push(sd,sg,kd);return P.length/3-1;};
  const tri=(a,b,c,cx,cy,cz)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2];const ux=P[b*3]-ax,uy=P[b*3+1]-ay,uz=P[b*3+2]-az,wx=P[c*3]-ax,wy=P[c*3+1]-ay,wz=P[c*3+2]-az;
    const nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const ox=(ax+P[b*3]+P[c*3])/3-cx,oy=(ay+P[b*3+1]+P[c*3+1])/3-cy,oz=(az+P[b*3+2]+P[c*3+2])/3-cz;
    if(nx*ox+ny*oy+nz*oz<0)I.push(a,c,b);else I.push(a,b,c);Tg.push(tg);};
  /* anello di k vertici (rettangolo se k=4) */
  const ring=(cx,y,cz,wx,wz,k,rot,reg,sd,sg,kd,ny)=>{const o=[];for(let i=0;i<k;i++){const a=rot+i*Math.PI*2/k;const c=Math.cos(a),s=Math.sin(a);
    const x=k===4?Math.sign(c)*wx:c*wx,z=k===4?Math.sign(s)*wz:s*wz;o.push(v(cx+x,y,cz+z,x/Math.max(wx,1e-3),ny||0,z/Math.max(wz,1e-3),reg,sd,sg,kd));}return o;};
  const side=(r0,r1,cx,cy,cz)=>{const k=r0.length;for(let i=0;i<k;i++){const j=(i+1)%k;tri(r0[i],r0[j],r1[j],cx,cy,cz);tri(r0[i],r1[j],r1[i],cx,cy,cz);}};
  const cap=(r,cx,cy,cz,refY)=>{for(let i=1;i<r.length-1;i++)tri(r[0],r[i],r[i+1],cx,refY,cz);};
  const R4=Math.PI/4;
  if(lontano){/* [giro 2559 · PO-2786] il tifoso delle file alte, visto da 40 metri e piu': stesse regioni, stesse braccia che si alzano, 24 triangoli invece di 74
     (facce a V verso il campo, il retro non c'e'). Lo chiede solo la presentazione della squadra (stadCfg.lontani2559) */
    const D=(X,y0,y1,w0,w1,z0,z1,reg,sd,sg)=>{for(const l of [-1,1]){const q=[v(X,y0,z0,l*.35,0,.9,reg,sd,sg,0),v(X+l*w0,y0,0,l*.8,0,.6,reg,sd,sg,0),v(X,y1,z1,l*.35,.2,.9,reg,sd,sg,0),v(X+l*w1,y1,0,l*.8,.2,.6,reg,sd,sg,0)];tri(q[0],q[1],q[3],X,(y0+y1)/2,-1);if(w1>.001)tri(q[0],q[3],q[2],X,(y0+y1)/2,-1);}};
    const F=(x,y0,y1,w,reg,sd,sg)=>{const q=[v(x-w,y0,.02,-.3,0,.9,reg,sd,sg,0),v(x+w,y0,.02,.3,0,.9,reg,sd,sg,0),v(x-w,y1,.02,-.3,0,.9,reg,sd,sg,0),v(x+w,y1,.02,.3,0,.9,reg,sd,sg,0)];tri(q[0],q[1],q[3],x,(y0+y1)/2,-1);tri(q[0],q[3],q[2],x,(y0+y1)/2,-1);};
    F(0,-.06,.84,.16,0,0,0);D(0,.78,1.36,.165,.215,.1,.115,1,0,0);{const q=[v(-.215,1.36,0,-.3,1,.5,1,0,0,0),v(.215,1.36,0,.3,1,.5,1,0,0,0),v(0,1.36,.115,0,1,.8,1,0,0,0),v(0,1.50,0,0,1,.5,1,0,0,0)];tri(q[0],q[2],q[3],0,1.2,-1);tri(q[2],q[1],q[3],0,1.2,-1);}
    D(0,1.46,1.69,.09,.115,.075,.11,2,0,0);D(0,1.69,1.77,.115,.0005,.11,0,3,0,0);
    for(const sd of [-1,1]){F(sd*.205,1.08,1.42,.055,1,sd,1);F(sd*.205,.78,1.09,.05,2,sd,2);}
  }else if(!acc){
  /* gambe (una sagoma sola: da seduti affondano dietro il gradino come la sagoma) */
  if(G16){/* due falde a V verso il campo: si leggono due gambe, il retro sta sempre dietro la fila */
    for(const sd of [-1,1]){const q=[v(0,-0.06,0.05,-sd*0.5,0,0.9,0,0,0,0),v(sd*0.165,-0.06,0.0,sd*0.7,0,0.7,0,0,0,0),v(0,0.84,0.08,-sd*0.3,0,0.9,0,0,0,0),v(sd*0.17,0.84,0.0,sd*0.7,0,0.7,0,0,0,0)];
      tri(q[0],q[1],q[3],0,0.38,-1);tri(q[0],q[3],q[2],0,0.38,-1);}
  }else{const a=ring(0,-0.06,0.02,0.155,0.10,4,R4,0,0,0,0,-0.3),b=ring(0,0.82,0.0,0.16,0.10,4,R4,0,0,0,0,0);side(a,b,0,0.38,0.01);}
  /* busto: fianchi -> spalle, coperchio sulle spalle */
  if(G41){const K=6,T=[[0.78,0.158,0.098,-0.1],[1.20,0.196,0.128,0.05],[1.385,0.208,0.098,0.55]].map(q=>ring(0,q[0],0,q[1],q[2],K,0,1,0,0,0,q[3])),t=v(0,1.478,0,0,1,0.3,1,0,0,0);
    for(let i=0;i<K;i++){const j=(i+1)%K,dt=i>2;tg=1;tri(T[0][i],T[0][j],T[1][j],0,1,0);tri(T[0][i],T[1][j],T[1][i],0,1,0);tri(T[1][i],T[1][j],T[2][j],0,1.1,0);tri(T[1][i],T[2][j],T[2][i],0,1.1,0);tri(T[2][i],T[2][j],t,0,1.1,0);
      tg=dt?4:2;tri(T[0][i],T[0][j],T[2][j],0,1.1,0);tri(T[0][i],T[2][j],T[2][i],0,1.1,0);tri(T[2][i],T[2][j],t,0,1.1,0);}tg=3;}
  else if(G16){const a=ring(0,0.78,0,0.165,0.10,4,R4,1,0,0,0,-0.2),b=ring(0,1.35,0,0.215,0.115,4,R4,1,0,0,0,0.15),c=ring(0,1.475,0,0.085,0.07,4,R4,1,0,0,0,1.6);side(a,b,0,1.1,0);side(b,c,0,1.1,0);}/* spalle spioventi al posto del coperchio piatto */
  else{const a=ring(0,0.80,0,0.165,0.10,4,R4,1,0,0,0,-0.2),b=ring(0,1.42,0,0.215,0.11,4,R4,1,0,0,0,0.5);side(a,b,0,1.1,0);cap(b,0,1.1,0,0.0);}
  /* testa (rifatta dopo la prima foto: la bipiramide si leggeva come una punta scura): tre anelli esagonali, volto e lati in pelle,
     calotta e nuca in capelli (le facce della fascia alta dietro sono capelli), una faccia piatta verso il campo */
  {const K=6,ro=Math.PI/2+Math.PI/6,H0=[0,1.60,0];
   const A=ring(0,1.47,0.005,0.07,0.068,K,ro,2,0,0,0,-0.5),B=ring(0,1.60,0.005,0.118,0.115,K,ro,2,0,0,0,0);
   const Bh=ring(0,1.60,0.005,0.118,0.115,K,ro,3,0,0,0,0),_y36=G41?1.720:_g2536()?1.715:1.70,_r36=G41?0.100:0.108,Cs=ring(0,_y36,0.0,_r36,_r36-0.002,K,ro,2,0,0,0,0.4),Ch=ring(0,_y36,0.0,_r36,_r36-0.002,K,ro,3,0,0,0,0.4);
   const T=v(0,1.765,-0.015,0,1,0,3,0,0,0);
   if(G41){const c=ring(0,1.40,0.0,0.056,0.054,K,ro,2,0,0,0,0),m=ring(0,1.515,0.012,0.086,0.092,K,ro,2,0,0,0,-0.35);for(let i=0;i<K;i++){const j=(i+1)%K,z=P[c[i]*3+2]+P[c[j]*3+2];if(z>-0.05){tg=1;tri(c[i],c[j],m[j],0,1.46,0);tri(c[i],m[j],m[i],0,1.46,0);}tg=z<-0.08?4:2;tri(c[i],c[j],B[j],0,1.5,0);tri(c[i],B[j],B[i],0,1.5,0);}tg=1;side(m,B,0,1.55,0);tg=3;}else side(A,B,0,1.55,0);
   for(let i=0;i<K;i++){const j=(i+1)%K;const zc=(P[B[i]*3+2]+P[B[j]*3+2])/2;const hair=zc<0.03;const b=hair?Bh:B,c=hair?Ch:Cs;
     tri(b[i],b[j],c[j],0,1.62,0);tri(b[i],c[j],c[i],0,1.62,0);tri(Ch[i],Ch[j],T,0,1.6,0);}}
  /* braccia: braccio (maglia) e avambraccio (pelle) a sezione triangolare, a riposo lungo il fianco */
  for(const sd of [-1,1]){const x=sd*0.205;
    if(G41){const a=ring(x,1.36,0,0.064,0.064,3,Math.PI/2,1,sd,1,0,0.35),b=ring(x,1.07,0,0.048,0.05,3,Math.PI/2,1,sd,1,0,0);side(a,b,x,1.24,0);const t=v(sd*0.165,1.435,0,sd*0.3,1,0.2,1,sd,1,0);tg=1;for(let i=0;i<3;i++)tri(a[i],a[(i+1)%3],t,x,1.2,0);tg=3;}
    else{const a=ring(x,1.40,0,0.058,0.058,3,0,1,sd,1,0,0.2),b=ring(x,1.08,0,0.05,0.05,3,0,1,sd,1,0,0);side(a,b,x,1.24,0);}
    {const r41=G41?Math.PI/2:0,a=ring(x,1.09,0,0.048,0.048,3,r41,2,sd,2,0,0),b=ring(x,0.80,0,G41?0.044:0.052,0.052,3,r41,2,sd,2,0,-0.4);side(a,b,x,0.95,0);if(!G16)cap(b,x,0.95,0,0.0);}
  }
  }else{/* [giro 499] gli accessori sono una geometria a parte: li disegna solo chi li porta (sciarpa, bandiera, ombrello) */
  /* sciarpa al collo (solo varianti sciarpa) */
  {const a=ring(0,1.37,0.0,0.13,0.085,4,R4,4,0,0,1,0),b=ring(0,1.47,0.0,0.12,0.08,4,R4,4,0,0,1,0);side(a,b,0,1.42,0);}
  /* bandiera nella mano destra (segue l'avambraccio): asta + telo, due facce */
  {const sd=1,x=0.205;const y0=G16?0.60:0.80,y1=G16?0.28:0.20,y2=G16?0.57:0.50,y3=G16?0.25:0.22,xf=G16?0.52:0.42;/* [giro 1670] un telo rettangolare, non un rombo */
   const p=[v(x,y0,0.0,0,0,1,4,sd,2,2),v(x,y1,0.0,0,0,1,4,sd,2,2),v(x+xf,y2,0.0,0,0,1,4,sd,2,2),v(x+xf,y3,0.0,0,0,1,4,sd,2,2)];
   const q=[v(x,y0,0.0,0,0,-1,4,sd,2,2),v(x,y1,0.0,0,0,-1,4,sd,2,2),v(x+xf,y2,0.0,0,0,-1,4,sd,2,2),v(x+xf,y3,0.0,0,0,-1,4,sd,2,2)];
   tri(p[0],p[1],p[2],x+0.2,0.5,-1);tri(p[1],p[3],p[2],x+0.2,0.5,-1);tri(q[0],q[1],q[2],x+0.2,0.5,1);tri(q[1],q[3],q[2],x+0.2,0.5,1);}
  /* ombrello sopra la testa: piramide quadrata, due facce */
  {const up=ring(0,1.90,0.08,0.44,0.44,4,0,4,0,0,3,1),ap=v(0,2.06,0.08,0,1,0,4,0,0,3);for(let i=0;i<4;i++)tri(up[i],up[(i+1)%4],ap,0,1.7,0.08);
   const dn=ring(0,1.90,0.08,0.44,0.44,4,0,4,0,0,3,-1),ap2=v(0,2.06,0.08,0,-1,0,4,0,0,3);for(let i=0;i<4;i++)tri(dn[i],dn[(i+1)%4],ap2,0,2.4,0.08);}
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(N,3));
  g.setAttribute("aReg",new THREE.Float32BufferAttribute(R,1));g.setAttribute("aArm",new THREE.Float32BufferAttribute(A,3));
  if(!acc&&!lontano&&G41&&_g2258()){/* [giro 4143] quattro tratti dello stesso indice: vicino di fronte · vicino dietro · lontano di fronte · lontano dietro. Nessun disegno in piu': si sceglie il tratto */
    const q=[[],[],[],[]];for(let t=0;t<Tg.length;t++){const i=t*3,a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],wx=P[c]-P[a],wy=P[c+1]-P[a+1],wz=P[c+2]-P[a+2],nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;
      const die=A[I[i]*3+1]===0&&nz<-0.92*Math.hypot(nx,ny,nz);if(Tg[t]&1)q[die?1:0].push(I[i],I[i+1],I[i+2]);if(Tg[t]!==1)q[die||Tg[t]===4?3:2].push(I[i],I[i+1],I[i+2]);}
    g.setIndex(q[0].concat(q[1],q[2],q[3]));g.userData.davanti2258=q[0].length;g.userData.pieno41=q[0].length+q[1].length;g.userData.lod41=[q[2].length,q[2].length+q[3].length];return g;}
  if(!acc&&_g2258()){const da=[],di=[];for(let i=0;i<I.length;i+=3){const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],wx=P[c]-P[a],wy=P[c+1]-P[a+1],wz=P[c+2]-P[a+2];
      const nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const dietro=A[I[i]*3+1]===0&&nz<-0.92*Math.hypot(nx,ny,nz);(dietro?di:da).push(I[i],I[i+1],I[i+2]);}
    g.setIndex(da.concat(di));g.userData.davanti2258=da.length;return g;}
  g.setIndex(I);
  return g;
}
/* [giro 1679 · PO-1906 — rosso __CPM_NO_G1679] DIETRO LA PORTA C'E' GENTE, E LA RETE SI VEDE. Visto dagli highlight a 412 px (non dall'alto): la rete
   era una lastra grigia col bordo netto (fili tinti scuri + ombra della cavita' rettangolare) e fra la linea di fondo e i cartelloni non c'era nessuno.
   Le figure: fotografi seduti con teleobiettivo, monopiede e pettorina, steward in giallo voltati verso la curva. Una mesh sola per lato del campo,
   colori in una tavolozza da un texel l'uno (materiale Lambert con texture: nessun programma grafico in piu'). */
function _g1679(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1679);}
function bordo1679(scene,seed){
  const TAV=[0x14161b,0x2b2f38,0xe8e9ea,0xf0762b,0xd8ea22,0xc9ced6,0xf0c8a4,0xd29a68,0x8a5733,0x4a2d1b,0x17120f,0x5a3a20,0xb98a4a,0x26334f,0x4a4f58,0x9c1f2a];
  const px=new Uint8Array(16*4);TAV.forEach((c,i)=>{px[i*4]=c>>16;px[i*4+1]=(c>>8)&255;px[i*4+2]=c&255;px[i*4+3]=255;});
  const tx=new THREE.DataTexture(px,16,1,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.NearestFilter;tx.encoding=THREE.sRGBEncoding;tx.needsUpdate=true;
  const mat=new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide});/* stessa forma del materiale dell'usura del prato: e' lo stesso programma grafico, zero in piu' */
  let h=Math.abs(hashStr("bordo1679_"+(seed||'')))>>>0;const R=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};
  const Y=new THREE.Vector3(0,1,0),a=new THREE.Vector3(),b=new THREE.Vector3(),d=new THREE.Vector3(),q=new THREE.Quaternion(),M=new THREE.Matrix4(),S=new THREE.Vector3(),v=new THREE.Vector3(),N3=new THREE.Matrix3();
  const SF=new THREE.SphereGeometry(1,6,4),SP=new THREE.SphereGeometry(1,4,2),SM=new THREE.SphereGeometry(1,5,3),BX=new THREE.BoxGeometry(1,1,1);
  const _g2342=!(typeof window!=='undefined'&&window.__CPM_NO_G2342);
  const lato=(sx,gente)=>{let I=[];let rado=false;
    const P=[],N=[],U=[];const F=new THREE.Matrix4(),T=new THREE.Matrix4();
    const put=(g,m,c)=>{T.multiplyMatrices(F,m);N3.getNormalMatrix(T);const b0=P.length/3,p=g.attributes.position,n=g.attributes.normal,ix=g.index.array;
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(T);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N3).normalize();N.push(v.x,v.y,v.z);U.push((c+0.5)/16,0.5);}
      for(let i=0;i<ix.length;i++)I.push(ix[i]+b0);};
    const palla=(x,y,z,rx,ry,rz,c)=>put(rado?(Math.max(rx,ry)<0.13?SP:SM):Math.max(rx,ry)<0.07?SP:SF,M.compose(a.set(x,y,z),q.identity(),S.set(rx,ry,rz)),c);
    const cassa=(x,y,z,w,al,p,c,rx)=>put(BX,M.compose(a.set(x,y,z),q.setFromAxisAngle(b.set(1,0,0),rx||0),S.set(w,al,p)),c);
    const osso=(p0,p1,r0,r1,c,sz)=>{a.fromArray(p0);b.fromArray(p1);d.subVectors(b,a);const l=d.length();q.setFromUnitVectors(Y,d.normalize());const g=new THREE.CylinderGeometry(r1,r0,l,rado?(r0>0.12?5:3):r0>0.12?7:r0>0.03?4:3,1,r0!==0.0661);put(g,M.compose(a.add(b).multiplyScalar(0.5),q,S.set(1,1,sz||1)),c);g.dispose();};
    const testa=(y,z,pe,ca,cap)=>{osso([0,y-0.17,z-0.03],[0,y-0.05,z-0.01],0.05,0.048,pe);palla(0,y,z,0.083,0.113,0.098,pe);
      if(_g2342)palla(0,y+0.043,z-0.034,0.088,0.090,0.092,cap?cap:ca);else palla(0,y+0.028,z-0.02,0.090,0.105,0.098,cap?cap:ca);/* [giro 2342] i capelli scendevano fin sugli occhi */if(cap)cassa(0,y+0.058,z+0.105,0.13,0.014,0.10,cap,0.12);
      for(const s2 of [-1,1])palla(s2*0.084,y-0.012,z-0.004,0.016,0.028,0.018,pe);};
    let nf=0;const Zp=[];const fai=()=>{nf=0;for(const e of gente){Zp.push([e.z,I.length]);
      const al=0.96+R()*0.08,pe=6+((R()*4)|0),ca=10+((R()*3)|0);
      F.compose(new THREE.Vector3(sx*e.x,0,e.z),new THREE.Quaternion().setFromAxisAngle(Y,e.yaw),new THREE.Vector3(al,al,al));
      if(e.t==='foto'&&_g2342){
        /* [giro 2342 · PO-2569 — rosso __CPM_NO_G2342] nei primi piani del gol i fotografi erano cloni nella stessa posa, col teleobiettivo nero al posto della faccia.
           Tre pose (scatta · guarda sopra la macchina · piegato in avanti), obiettivo piu' stretto e di lato all'occhio col vetro chiaro, maniche diverse, busto girato ognuno a modo suo */
        const n=nf++,po=(n+(sx>0?0:1))%3,br=[0,1,13,14][(R()*4)|0],mn=[14,13,1,5,15][(n*2+((R()*2)|0))%5],le=R()<0.4?2:1,cap=R()<0.35?[0,13,15][(R()*3)|0]:0;
        const ln=po===2?0.13:po===1?-0.02:0.03,gi=(R()-0.5)*0.5,yS=0.90-ln*0.35,zS=0.04+ln,mano=po===1?1:-1;
        F.multiply(new THREE.Matrix4().makeRotationY(gi));
        cassa(0,0.36,-0.06,0.36,0.04,0.30,0);for(const s1 of [-1,1])osso([s1*0.15,0,-0.18],[s1*0.13,0.35,0.05],0.014,0.014,5);
        palla(0,0.47,-0.05,0.17,0.12,0.16,br);
        osso([0,0.45,-0.05],[0,yS,zS],0.150,0.185,3,0.70);palla(0,yS,zS,0.20,0.075,0.125,3);
        cassa(0,yS-0.20,zS+0.095-ln*0.4,0.17,0.10,0.012,2,-0.19-ln);cassa(0,yS-0.18,zS-0.185-ln*0.4,0.20,0.13,0.012,2,-0.19-ln);
        const yT=yS+0.23,zT=zS+0.08;testa(yT,zT,pe,pe>7&&ca===12?10:ca,cap);
        /* macchina: all'occhio (di lato, mezza faccia si vede) oppure abbassata al petto */
        const xm=po===1?0.02:0.072*mano,ym=po===1?yS-0.03:yT-0.015,zm=po===1?zS+0.27:zT+0.135,za=zm+0.30,ya=ym-(po===1?0.05:0.012);
        for(const s2 of [-1,1]){const sp=0.15+R()*0.07,av=0.36+R()*0.10;
          osso([s2*0.09,0.46,0],[s2*sp,0.47,0.40],0.085,0.062,br);palla(s2*sp,0.47,0.40,0.064,0.064,0.064,br);osso([s2*sp,0.47,0.40],[s2*(sp+0.02),0.08,av],0.060,0.045,br);
          palla(s2*(sp+0.02),0.045,av+0.06,0.048,0.045,0.13,0);
          const sa=[s2*0.20,yS-0.01,zS+0.01],ma=s2>0?[xm+0.075,ym-0.02,zm]:[xm-0.02,ym-0.065,zm+0.19],go=s2>0?[0.27,yS-0.20,zS+0.17]:[-0.23,yS-0.19,zS+0.25];
          palla(sa[0],sa[1],sa[2],0.066,0.066,0.066,mn);osso(sa,go,0.058,0.046,mn);palla(go[0],go[1],go[2],0.047,0.047,0.047,mn);osso(go,ma,0.045,0.032,mn);palla(ma[0],ma[1],ma[2],0.040,0.040,0.044,pe);}
        cassa(xm,ym,zm,0.105,0.080,0.07,0);cassa(xm,ym+0.052,zm,0.05,0.03,0.055,0);
        osso([xm,ym-0.005,zm+0.03],[xm,ya,za-0.08],0.034,0.040,le);osso([xm,ya,za-0.08],[xm,ya,za],0.0661*0.72,0.050,0);osso([xm,ya,za-0.004],[xm,ya,za+0.003],0.036,0.036,13);
        osso([xm,0,za-0.08],[xm,ya-0.04,za-0.14],0.008,0.010,14);
        if(R()<0.5){const cb=R()<0.5?1:14;cassa(e.b*0.42,0.10,0.02,0.20,0.19,0.32,cb);cassa(e.b*0.42,0.205,0.02,0.13,0.03,0.22,0);}
      }else if(e.t==='foto'){
        const br=[0,1,13,14][(R()*4)|0],le=R()<0.45?2:0,g=(R()-0.5)*0.05,cap=R()<0.3?[0,13,15][(R()*3)|0]:0;
        cassa(0,0.36,-0.06,0.36,0.04,0.30,0);for(const s1 of [-1,1])osso([s1*0.15,0,-0.18],[s1*0.13,0.35,0.05],0.014,0.014,5);
        palla(0,0.47,-0.05,0.17,0.12,0.16,br);
        osso([0,0.45,-0.05],[0,0.90,0.04],0.150,0.185,3,0.70);palla(0,0.90,0.04,0.20,0.075,0.125,3);
        cassa(0,0.70,0.135,0.17,0.10,0.012,2,-0.19);cassa(0,0.72,-0.145,0.20,0.13,0.012,2,-0.19);
        testa(1.13,0.12,pe,ca,cap);
        for(const s2 of [-1,1]){const sp=0.15+(s2>0?g:-g);
          osso([s2*0.09,0.46,0],[s2*sp,0.47,0.40],0.085,0.062,br);palla(s2*sp,0.47,0.40,0.064,0.064,0.064,br);osso([s2*sp,0.47,0.40],[s2*(sp+0.02),0.08,0.36+s2*g],0.060,0.045,br);
          palla(s2*(sp+0.02),0.045,0.42+s2*g,0.048,0.045,0.13,0);
          palla(s2*0.20,0.89,0.05,0.066,0.066,0.066,14);const go=s2>0?[0.25,0.70,0.24]:[-0.22,0.72,0.32],ma=s2>0?[0.09,1.05,0.29]:[-0.04,1.02,0.50];
          osso([s2*0.20,0.89,0.05],go,0.058,0.046,14);palla(go[0],go[1],go[2],0.047,0.047,0.047,14);osso(go,ma,0.045,0.034,14);palla(ma[0],ma[1],ma[2],0.042,0.040,0.046,pe);}
        cassa(0,1.12,0.27,0.15,0.11,0.08,0);cassa(0,1.185,0.27,0.07,0.04,0.07,0);
        osso([0,1.11,0.31],[0,1.10,0.56],0.045,0.055,le);osso([0,1.10,0.56],[0,1.098,0.68],0.0661,0.070,0);osso([0,0,0.52],[0,1.06,0.50],0.013,0.016,1);
        if(R()<0.5)cassa(e.b*0.42,0.13,0.02,0.24,0.26,0.36,R()<0.5?0:1);
      }else{
        const cap=R()<0.5?1:0,av=R()<0.5;
        for(const s2 of [-1,1]){osso([s2*0.09,0.90,0],[s2*0.115,0.48,0.015],0.090,0.064,1);osso([s2*0.115,0.49,0.015],[s2*0.13,0.08,-0.01],0.063,0.048,1);palla(s2*0.13,0.045,0.05,0.050,0.045,0.13,0);}
        palla(0,0.93,0,0.165,0.11,0.12,1);osso([0,0.92,0],[0,1.40,0],0.160,0.205,4,0.66);palla(0,1.40,0,0.215,0.080,0.125,4);
        osso([0,1.06,0],[0,1.11,0],0.178,0.182,5,0.67);osso([0,1.22,0],[0,1.27,0],0.193,0.197,5,0.67);
        testa(1.63,0.02,pe,ca,cap);
        for(const s2 of [-1,1]){const sp=[s2*0.225,1.39,0],go=av?[s2*0.30,1.12,-0.09]:[s2*0.265,1.10,-0.02],ma=av?[s2*0.05,0.98,-0.20]:[s2*0.27,0.84,0.07];
          palla(sp[0],sp[1],sp[2],0.072,0.072,0.072,4);osso(sp,go,0.064,0.050,4);palla(go[0],go[1],go[2],0.050,0.050,0.050,4);osso(go,ma,0.048,0.036,4);palla(ma[0],ma[1],ma[2],0.040,0.048,0.040,pe);}
      }
    }};
    const h0=h;fai();const pieno=I.length;let giri=null;
    if(_g2258()){h=h0;rado=true;fai();rado=false;/* [giro 2258] la versione con meno lati sta in coda allo stesso indice: stesse persone, stessi colori. Le persone si mettono in fila lungo la linea di fondo: si disegna solo il tratto che la telecamera inquadra */
      const n=gente.length,J=[];giri=[0,1].map(k=>Zp.slice(k*n,k*n+n).map((e,i)=>({z:e[0],da:e[1],a:(Zp[k*n+i+1]||[0,I.length])[1]})).sort((u,w)=>u.z-w.z).map(e=>{const q0=J.length;for(let i=e.da;i<e.a;i++)J.push(I[i]);return {z:e.z,da:q0,a:J.length};}));I=J;}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.name='bordo1679';m.castShadow=true;m.raycast=()=>{};scene.add(m);
    if(giri){g.setDrawRange(0,pieno);const w=new THREE.Vector3(),fr=new THREE.Frustum(),mp=new THREE.Matrix4(),sf=new THREE.Sphere(new THREE.Vector3(sx*49.9,0.95,0),1.7);
      m.onBeforeRender=(re,sc,cam)=>{if(_pieno2258()||!cam.isPerspectiveCamera){g.setDrawRange(0,pieno);return;}w.setFromMatrixPosition(cam.matrixWorld);
        const lon=Math.hypot(w.x-sx*49.9,w.y-1,Math.max(0,Math.abs(w.z)-25))*Math.tan(cam.fov*Math.PI/360)>LONTANO2258,L=giri[lon?1:0];
        fr.setFromProjectionMatrix(mp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));let p0=-1,p1=-1;for(let i=0;i<L.length;i++){sf.center.z=L[i].z;if(fr.intersectsSphere(sf)){if(p0<0)p0=i;p1=i;}}
        if(p0<0)g.setDrawRange(0,0);else g.setDrawRange(L[p0].da,L[p1].a-L[p0].da);};
      m.onAfterRender=()=>g.setDrawRange(0,pieno);/* la mappa delle ombre non passa di qui: vuole tutti */}
    return pieno/3;};
  let tri=0;const tutti=[];
  for(const sx of [-1,1]){const G=[],verso=sx>0?-Math.PI/2:Math.PI/2;
    for(const sz of [-1,1]){const n=3+((R()*2)|0);let z=6.6+R()*1.2;
      for(let i=0;i<n;i++){G.push({t:'foto',x:49.80+R()*0.10,z:sz*z,yaw:verso+sz*sx*0.30+(R()-0.5)*0.2,b:R()<0.5?-1:1});z+=0.95+R()*1.0;}
      for(const k of [z+1.8+R(),z+9+R()*2])if(k<25)G.push({t:'steward',x:49.92,z:sz*k,yaw:-verso+(R()-0.5)*0.5});}
    tri+=lato(sx,G);for(const e of G)tutti.push([e.t,+(sx*e.x).toFixed(2),+e.z.toFixed(2)]);}
  SF.dispose();SP.dispose();SM.dispose();BX.dispose();
  try{if(typeof window!=='undefined'&&typeof _CPM_TEST!=='undefined'&&_CPM_TEST)window.__CPM_X1679={tri,tutti};}catch(_e){}
}
/* [giro 2107 · PO-2334 e giro 2108 · PO-2335 — rossi __CPM_NO_G2107 e __CPM_NO_G2108] LE PANCHINE. Da vicino erano quattro scatole lisce: un pavimento
   viola, una striscia azzurra sospesa (la seduta), una parete e un tetto piatto; e il primo panchinaro sedeva fuori dalla panca (posti da bx-7,5 a
   bx+6,5, panca larga 11,5). Ora: 22 sedili sagomati nel colore della squadra, uno ogni 0,7 u (i panchinari cadono sul centro di un sedile), pensilina
   curva su costole, base e bordo nel colore della squadra. Il 2108 aggiunge il contorno: area tecnica tratteggiata, frigo, borracce, borse, palloni.
   Due mesh per lato (corpo + vetri) al posto di quattro; tinte in una tavolozza come `bordo1679` e vetri col materiale della vecchia pensilina:
   nessun programma grafico in piu'. Le quote che contano per i corpi restano: seduta a y 0,77 e z -38. */
function _g2107(){return !(typeof window!=='undefined'&&window.__CPM_NO_G2107);}
/* [giro 2288 · PO-2515] I SEDILI ALLA QUOTA DI CHI CI SIEDE. Il giro 2148 abbassa la panca a 0,40 per i corpi veri (0,77 e' la quota delle figure semplici); i sedili del 2107 non lo sapevano e le riserve ci stavano
   dentro fino alla vita. Qui i soli vertici dei sedili (non il telaio) scendono della stessa misura; la gamba del sedile resta a terra e si accorcia. Rosso __CPM_NO_G2288. */
function abbassaSedili2288(o,giu){const S=o.userData.sed2288;if(!S||o.userData.giu2288||(typeof window!=='undefined'&&window.__CPM_NO_G2288))return;o.userData.giu2288=giu;const p=o.geometry.attributes.position;
  for(let i=S[0];i<S[1];i++){const y=p.getY(i);if(y+o.position.y>0.55)p.setY(i,y-giu);}p.needsUpdate=true;o.geometry.computeBoundingSphere();}
function panchina2107(scene,bx,kit){
  const lato=bx<0?'casa':'ospiti',W=8.3,YO=0.68,ZO=-38;/* origine della mesh = centro della seduta, dove i guardiani la cercano */
  const K=new THREE.Color(kit),sc=K.clone().multiplyScalar(0.62),lum=0.3*K.r+0.59*K.g+0.11*K.b;
  const TAV=[0x23272f,0x3a3f49,K.getHex(),sc.getHex(),0xf2f3f4,0xf0762b,0x2f7fd0,lum>0.6?0x20242c:0xf2f3f4];
  const px=new Uint8Array(8*4);TAV.forEach((c,i)=>{px[i*4]=c>>16;px[i*4+1]=(c>>8)&255;px[i*4+2]=c&255;px[i*4+3]=255;});
  const tx=new THREE.DataTexture(px,8,1,THREE.RGBAFormat);tx.magFilter=tx.minFilter=THREE.NearestFilter;tx.encoding=THREE.sRGBEncoding;tx.needsUpdate=true;
  const mk=()=>({P:[],N:[],U:[],I:[]}),A=mk(),V=mk();
  const e1=new THREE.Vector3(),e2=new THREE.Vector3(),n=new THREE.Vector3(),m=new THREE.Vector3();
  /* faccia convessa: p = punti, dentro = un punto interno al solido (la normale guarda dall'altra parte) */
  const faccia=(B,p,dentro,c)=>{e1.fromArray(p[1]).sub(m.fromArray(p[0]));e2.fromArray(p[2]).sub(m);n.crossVectors(e1,e2).normalize();
    const g=(p[0][0]-dentro[0])*n.x+(p[0][1]-dentro[1])*n.y+(p[0][2]-dentro[2])*n.z,inv=g<0;if(inv)n.negate();const b=B.P.length/3;
    for(const q of p){B.P.push(q[0],q[1]-YO,q[2]-ZO);B.N.push(n.x,n.y,n.z);B.U.push((c+0.5)/8,0.5);}
    for(let i=1;i<p.length-1;i++)inv?B.I.push(b,b+i+1,b+i):B.I.push(b,b+i,b+i+1);};
  /* profilo (z,y) convesso tirato lungo x; `via` = lati che nessuno puo' vedere ('T' = le due teste): non si disegnano */
  const tira=(pr,x0,x1,c,cT,via)=>{const L=pr.length;let cz=0,cy=0;pr.forEach(q=>{cz+=q[0]/L;cy+=q[1]/L;});const d=[(x0+x1)/2,cy,cz];
    for(let i=0;i<L;i++){if(via&&via.includes(i))continue;const a=pr[i],b=pr[(i+1)%L];faccia(A,[[x0,a[1],a[0]],[x1,a[1],a[0]],[x1,b[1],b[0]],[x0,b[1],b[0]]],d,c);}
    if(!(via&&via.includes('T')))for(const x of [x0,x1])faccia(A,pr.map(q=>[x,q[1],q[0]]),d,cT==null?c:cT);};
  const cassa=(x,y,z,w,h,p,c,via)=>tira([[z-p/2,y-h/2],[z+p/2,y-h/2],[z+p/2,y+h/2],[z-p/2,y+h/2]],x-w/2,x+w/2,c,null,via);/* lati: 0 sotto, 1 davanti, 2 sopra, 3 dietro */
  const tondo=(x,y0,y1,z,r0,r1,c,k,tappo)=>{for(let i=0;i<k;i++){const a=i/k*6.2832,b=(i+1)/k*6.2832,q=(t,r,y)=>[x+Math.cos(t)*r,y,z+Math.sin(t)*r];
    faccia(A,[q(a,r0,y0),q(b,r0,y0),q(b,r1,y1),q(a,r1,y1)],[x,(y0+y1)/2,z],c);if(tappo)faccia(A,[q(a,r1,y1),q(b,r1,y1),[x,y1,z]],[x,y0,z],c);}};
  /* pedana e base */
  cassa(bx,0.02,-37.87,2*W,0.06,1.95,1);cassa(bx,0.045,-36.93,2*W,0.09,0.08,4);
  cassa(bx,0.42,-38.80,2*W,0.84,0.07,3);cassa(bx,0.87,-38.79,2*W,0.06,0.10,0);
  /* sedili: scocca con lo schienale reclinato, cuscino, poggiatesta col filo chiaro */
  const sed0=A.P.length/3;
  for(let k=0;k<22;k++){const x=bx-7.5+k*0.7,a=x-0.29,b=x+0.29;
    tira([[-38.34,0.60],[-37.82,0.63],[-37.76,0.71],[-37.80,0.77],[-38.30,0.75]],a,b,2,3,[0,4]);
    tira([[-38.42,0.62],[-38.31,0.64],[-38.38,1.25],[-38.46,1.30],[-38.53,1.22]],a,b,2,3,[0]);
    tira([[-38.47,1.32],[-38.38,1.29],[-38.42,1.56],[-38.47,1.60],[-38.54,1.55]],a+0.07,b-0.07,2,3,[0]);
    cassa(x,1.275,-38.405,0.40,0.035,0.05,7,[0,2,3,'T']);if(k%2===0)cassa(x+0.35*(k<21),0.34,-38.16,0.07,0.54,0.24,0,[0,2,3]);}
  cassa(bx,0.60,-38.10,2*W-0.6,0.06,0.10,0);
  const sed1=A.P.length/3;
  /* pensilina curva: costole, correnti, bordo anteriore nel colore della squadra */
  const C=[[-38.80,0.86],[-38.80,1.70],[-38.66,2.20],[-38.34,2.56],[-37.86,2.76],[-37.05,2.86]],NC=8;
  const cost=(x,w)=>{for(let i=0;i<C.length-1;i++){const [z0,y0]=C[i],[z1,y1]=C[i+1],l=Math.hypot(z1-z0,y1-y0),nz=-(y1-y0)/l*0.05,ny=(z1-z0)/l*0.05;
    tira([[z0-nz,y0-ny],[z1-nz,y1-ny],[z1+nz,y1+ny],[z0+nz,y0+ny]],x-w/2,x+w/2,0,null,[1,3]);}};
  for(let k=0;k<=NC;k++)cost(bx-W+0.04+k*(2*W-0.08)/NC,k%NC?0.06:0.11);
  cassa(bx,2.56,-38.32,2*W,0.05,0.05,0);cassa(bx,2.87,-37.03,2*W+0.1,0.17,0.10,2);cassa(bx,2.77,-37.02,2*W+0.1,0.035,0.11,7);
  for(const s of [-1,1]){const x=bx+s*(W-0.04);tira([[-37.42,0.05],[-37.34,0.05],[-37.05,2.80],[-37.13,2.80]],x-0.05,x+0.05,0);cassa(x,0.45,-38.08,0.05,0.80,1.40,3);}
  /* vetri: un nastro lungo la curva e le due fiancate, visti da entrambe le parti */
  const vetro=(p)=>{const c=p.reduce((t,q)=>[t[0]+q[0]/p.length,t[1]+q[1]/p.length,t[2]+q[2]/p.length],[0,0,0]);faccia(V,p,[bx,1.4,-37.6],0);faccia(V,p.slice().reverse(),[2*c[0]-bx,2*c[1]-1.4,2*c[2]+37.6],0);};
  for(let i=0;i<C.length-1;i++)vetro([[bx-W,C[i][1],C[i][0]],[bx+W,C[i][1],C[i][0]],[bx+W,C[i+1][1],C[i+1][0]],[bx-W,C[i+1][1],C[i+1][0]]]);
  for(const s of [-1,1])vetro([[-37.40,0.86],...[...C]].map(q=>[bx+s*(W-0.04),q[1],q[0]]).concat([[bx+s*(W-0.04),2.80,-37.13]]));
  /* [giro 2108] contorno */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2108)){
    const LX=8.9,ZF=-34.45;for(let x=-LX+0.2;x<LX;x+=0.62)cassa(bx+x+0.05,0.012,ZF,0.34,0.024,0.09,4,[0,1,3,'T']);
    for(const s of [-1,1])for(let z=ZF-0.35;z>-36.9;z-=0.62)cassa(bx+s*LX,0.012,z,0.09,0.024,0.34,4,[0,1,3,'T']);
    const v=bx<0?1:-1,fx=bx+v*7.55;/* verso il tunnel */
    cassa(fx,0.27,-37.35,0.62,0.44,0.42,6);cassa(fx,0.52,-37.35,0.66,0.08,0.46,4);cassa(fx,0.33,-37.13,0.30,0.12,0.02,4);
    for(const o of [-5.4,1.6]){const x=bx+o;cassa(x,0.12,-37.05,0.52,0.05,0.30,0);for(let i=0;i<2;i++)for(let j=0;j<4;j++){const X=x-0.19+j*0.127,Z=-37.12+i*0.14;tondo(X,0.10,0.30,Z,0.042,0.040,4,5);tondo(X,0.30,0.36,Z,0.034,0.016,5,4,1);}
      cassa(x-0.27,0.20,-37.05,0.02,0.20,0.30,0);cassa(x+0.27,0.20,-37.05,0.02,0.20,0.30,0);}
    for(const o of [-3.2,4.9]){const x=bx+o;tira([[-37.38,0.05],[-37.02,0.05],[-36.99,0.22],[-37.10,0.36],[-37.30,0.36],[-37.41,0.22]],x-0.36,x+0.36,3,0);cassa(x,0.375,-37.20,0.24,0.03,0.05,4);cassa(x-0.18,0.21,-36.99,0.04,0.30,0.03,4);cassa(x+0.18,0.21,-36.99,0.04,0.30,0.03,4);}
  }
  const chiudi=(B,mat,nome,ost)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(B.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(B.N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(B.U,2));g.setIndex(B.I);g.computeBoundingSphere();
    const o=new THREE.Mesh(g,mat);o.name=nome;o.position.set(bx,YO,ZO);o.userData.ost245=ost+':'+lato;scene.add(o);return o;};
  /* i vertici sono in x assoluta: si riportano all'origine della mesh */
  for(const B of [A,V])for(let i=0;i<B.P.length;i+=3)B.P[i]-=bx;
  const corpo=chiudi(A,new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}),'panchina2107','panchina-seduta');corpo.userData.sed2288=[sed0,sed1];/* niente ombra propria: la mappa delle ombre qui e' rada e la disegnava a scacchi */
  chiudi(V,new THREE.MeshLambertMaterial({color:0x667788,transparent:true,opacity:0.30}),'panchina2107-vetri','panchina-pensilina');
  try{if(typeof window!=='undefined'&&typeof _CPM_TEST!=='undefined'&&_CPM_TEST)(window.__CPM_X2107=window.__CPM_X2107||{})[lato]={tri:(A.I.length+V.I.length)/3,sedili:22,contorno:!window.__CPM_NO_G2108};}catch(_e){}
  return corpo;
}
/* la rete: un filo per maglia con i livelli piccoli disegnati a mano, cosi' da lontano il filo resta un filo invece di sciogliersi in una velatura */
function rete1679(){
  const liv=[[64,6,1],[32,3,1],[16,2,0.92],[8,1,0.92],[4,1,0.50],[2,2,0.24],[1,1,0.24]].map(([n,f,o])=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.fillStyle='rgba(255,255,255,'+o+')';if(f>=n)g.fillRect(0,0,n,n);else{g.fillRect(0,0,f,n);g.fillRect(f,0,n-f,f);}return c;});
  const t=new THREE.CanvasTexture(liv[0]);t.mipmaps=liv;t.generateMipmaps=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
function ombra1679(){/* l'ombra della cavita' sfuma ai bordi: niente lastra col contorno netto */
  const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d'),im=g.createImageData(128,64);
  for(let y=0;y<64;y++)for(let x=0;x<128;x++){const u=Math.min(x,127-x)/16,w=y/14,s=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k);};const i=(y*128+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=255*s(u)*s(w);}
  g.putImageData(im,0,0);return new THREE.CanvasTexture(c);
}
function buildFolla129(scene,planes,o){
  const _t0=(typeof performance!=='undefined'?performance.now():0);const G16=_g1670();
  let AT=null;const oggi=o.dens==="oggi";/* [giro 499] l'atlante si disegna solo se servono le sagome */const dK=oggi?1:2.9;
  const COLW=0.56,ROWL=0.80;/* passo minimo: un piano stretto (angoli, fascia sommitale) prende un posto ogni k */
  const hx=h=>{const n=parseInt(String(h||"#808080").slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255];};
  const G41=G16&&_g4143(),li41=(v,g)=>G41?v.map(t=>255*Math.pow(Math.max(0,Math.min(255,t))/255,g)):v;/* [giro 4143] colore a schermo -> luce */
  const un=(rgb,dk)=>rgb.map(t=>Math.max(0,Math.min(255,Math.round(t/Math.max(0.4,dk||1)*0.94))));
  const per={};const L=[];const vuoti2402={};const corr1735=[];
  const _up=new THREE.Vector3(),_v=new THREE.Vector3();
  const _E860=(o&&o.escludi860&&o.escludi860.g)?o.escludi860:null,_e860=new THREE.Vector3();let _n860=0;if(_E860)_E860.g.updateMatrixWorld(true);/* [giro 860 · PO-1087] posti liberi attorno al padre del figlio d'arte (palco VIP) */
  for(const P of planes){
    const ob=P.obj,mesh=P.mesh;mesh.updateWorldMatrix(true,false);const wm=mesh.matrixWorld;
    const ts=ob.tierSplit,v0=P.band==="low"?0:P.band==="up"?ts:0,v1=P.band==="low"?ts:1;
    const rowsIn=P.band==="low"?ob.rowsLow:P.band==="up"?ob.rowsUp:ob.rowsUp+ob.rowsLow,r0=P.band==="low"?ob.rowsUp:0;
    const kR=Math.max(1,Math.ceil(ROWL/(P.L/Math.max(1,rowsIn)))),kC=Math.max(1,Math.ceil(COLW/(P.W/Math.max(1,ob.colsLow))));
    _up.set(0,1,0).transformDirection(wm);const yaw=Math.atan2(-_up.x,-_up.z);
    const sec=per[ob.key]||(per[ob.key]={slots:0,occ:0,fill:+(+ob.fill).toFixed(3),planes:0});sec.planes++;
    let h=Math.abs(hashStr("f129_"+ob.seedKey+"_"+P.band+"_"+sec.planes))>>>0;const rr=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296;};
    for(const st of ob.seats){
      if(st.ri<r0||st.ri>=r0+rowsIn||((st.ri-r0)%kR)||(st.col%kC))continue;
      if(st.aisle&&ob.key==='curvaNord'&&!oggi){const cy=st.by+st.rH*0.80,tt=((1-cy/ob.H)-v0)/(v1-v0);if(tt>=0&&tt<=1){_v.set(((st.bx+st.cW/2)/ob.W-0.5)*P.W,(tt-0.5)*P.L,0).applyMatrix4(wm);corr1735.push({x:_v.x,y:_v.y,z:_v.z,yaw,ri:st.ri,col:st.col});}}/* [giro 1735] le scale della curva ospite: ci stanno gli steward */
      if(st.aisle)continue;/* i corridoi non sono posti: non entrano nel conteggio */
      sec.slots++;if(st.empty){if(_g1732()&&o.sciarpate&&/^curva/.test(ob.key||'')&&!(typeof window!=='undefined'&&window.__CPM_NO_G2402)){const cy=st.by+st.rH*0.80,tt=((1-cy/ob.H)-v0)/(v1-v0);if(tt>=0&&tt<=1){_v.set(((st.bx+st.cW/2)/ob.W-0.5)*P.W,(tt-0.5)*P.L,0).applyMatrix4(wm);(vuoti2402[ob.key]=vuoti2402[ob.key]||[]).push(_v.x,_v.y,_v.z,yaw);}}continue;}/* [giro 2402] i posti liberi delle curve: il cartoncino c'e' anche li' */
      const cy=st.by+st.rH*0.80,tt=((1-cy/ob.H)-v0)/(v1-v0);if(tt<0||tt>1)continue;
      sec.occ++;
      _v.set((st.x/ob.W-0.5)*P.W,(tt-0.5)*P.L,0).applyMatrix4(wm);
      if(_E860){_e860.copy(_v);_E860.g.worldToLocal(_e860);if(Math.abs(_e860.x-_E860.x)<1.5&&_e860.z>_E860.z-2.9&&_e860.z<_E860.z+0.7){_n860++;continue;}}/* [giro 860] il posto del padre e le tre file davanti: liberi (il tifoso in piedi davanti gli copriva il viso) */
      if(o.raccolta2560>0&&(Math.abs(_v.x)>o.raccolta2560||(o.raccolta2560<20&&_v.y>8.5)))continue;/* [giro 2560] poca gente, ma insieme */
      L.push({x:_v.x,y:_v.y,z:_v.z,yaw,st,ob,kC,r1:rr(),r2:rr(),r3:rr()});
    }
  }
  try{if(_E860&&typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&typeof window!=='undefined')window.__CPM_G860=Object.assign(window.__CPM_G860||{},{liberi:_n860});}catch(_e){}
  if(o.prato3773&&L.length){/* [giro 3773 · PO-4000] i tifosi in piedi alle transenne, accanto al palco della presentazione: le stesse persone degli spalti, stessi disegni */const Q=L.filter(e=>!e.st.vip&&!e.st.umb&&!e.st.fam);let h=3773;const rr=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};if(Q.length)for(const [x,z,yaw] of o.prato3773){const s=Q[(rr()*Q.length)|0];L.push({p73:x<0?1:2,x,y:0.04,z,yaw,st:Object.assign({},s.st,{seated:false,flag:false,depth:1}),ob:s.ob,kC:1,r1:rr(),r2:rr(),r3:rr()});}}
  /* [giro 1735 · PO-1962 — rosso __CPM_NO_G1735] IL SETTORE OSPITI SI RICONOSCE. In tribuna lo spicchio ospite toccava i tifosi di casa, posto
     accanto a posto. Ora fra i due c'e' una striscia di seggiolini vuoti con gli steward (uno ogni tre file, giubbotto giallo, voltati verso gli ospiti)
     e una rete sulla pendenza; altri steward in prima fila davanti alla curva ospite; chi viaggia veste quasi sempre i colori della squadra.
     Gli steward prendono il posto di tifosi che c'erano: nessuna istanza in piu', una mesh sola per la rete. */
  const rete1735=[];let nSt1735=0,nVuoti1735=0,nScale1735=0;
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1735)&&o.sciarpate&&!oggi){try{
    const lat=e=>e.x*Math.cos(e.yaw)-e.z*Math.sin(e.yaw),stw=(e,yw)=>{e.st=Object.assign({},e.st,{vip:true,steward:true,seated:false,umb:false,flag:false,scarf:false,fam:false});e.yaw=yw;nSt1735++;},via=new Set();
    for(const e of L)if(!e.st.isH&&!e.st.vip&&!e.st.team&&e.r3<0.72)e.st=Object.assign({},e.st,{team:true});
    const G={};for(const e of L)if(!/^curva/.test(e.ob.key||'')&&!e.st.vip){const k=e.ob.key+'|'+e.yaw.toFixed(2);(G[k]=G[k]||[]).push(e);}
    for(const k in G){const F={};for(const e of G[k]){const y=e.y.toFixed(1);(F[y]=F[y]||[]).push(e);}const righe=Object.keys(F).map(Number).sort((a,b)=>a-b);let i=0;const punti=[];
      const O=G[k].filter(e=>!e.st.isH);if(O.length<60||G[k].length-O.length<60)continue;
      const sg=O.reduce((a,e)=>a+lat(e),0)/O.length<G[k].reduce((a,e)=>a+lat(e),0)/G[k].length?1:-1;
      for(const y of righe){const R=F[y.toFixed(1)],ao=R.filter(e=>!e.st.isH).map(e=>lat(e)*sg),ac=R.filter(e=>e.st.isH).map(e=>lat(e)*sg);if(!ao.length||!ac.length){i++;continue;}
        const m=(Math.max(...ao)+Math.min(...ac))/2*sg;let best=null;for(const e of R){const d=Math.abs(lat(e)-m);if(d<1.5){if(i%3===0&&(!best||d<best.d))best={e,d};via.add(e);}}
        const e0=(best&&best.e)||R[0],u=m-lat(e0),yw=e0.yaw,px=e0.x+Math.cos(yw)*u,pz=e0.z-Math.sin(yw)*u;punti.push([px,y,pz]);
        if(best){const q=best.e;via.delete(q);q.x=px+Math.cos(yw)*0.55*sg;q.z=pz-Math.sin(yw)*0.55*sg;stw(q,yw+(sg>0?-1:1)*Math.PI/2);}i++;}
      if(punti.length>4)rete1735.push(punti);}
    /* sulle scale della curva ospite, alternati, uno ogni quattro file: il posto e' il corridoio vero, la persona e' il tifoso piu' vicino della stessa fila */
    {const N=L.filter(e=>e.ob.key==='curvaNord'&&!e.st.isH&&!e.st.vip),F={};for(const e of N){const y=e.y.toFixed(1);(F[y]=F[y]||[]).push(e);}
      if(N.length>150){const Rg={};for(const c of corr1735){const y=c.y.toFixed(1);(Rg[y]=Rg[y]||[]).push(c);}
        Object.keys(Rg).map(Number).sort((a,b)=>a-b).forEach((y,i)=>{const R=Rg[y.toFixed(1)].sort((a,b)=>lat(a)-lat(b)),gr=[];for(const c of R){const u=gr[gr.length-1];if(u&&lat(c)-lat(u[u.length-1])<1.2)u.push(c);else gr.push([c]);}
          nScale1735=Math.max(nScale1735,gr.length);gr.forEach((u,g)=>{if((i+g*2)%4!==1||!F[y.toFixed(1)])return;const a=u[0],b=u[u.length-1],x=(a.x+b.x)/2,z=(a.z+b.z)/2;let q=null,dq=2.5;
            for(const e of F[y.toFixed(1)]){const d=Math.hypot(e.x-x,e.z-z);if(d<dq&&!e.st.steward){dq=d;q=e;}}if(!q)return;q.x=x;q.z=z;stw(q,q.yaw+(g%2?2.5:-2.5));});});}}
    nVuoti1735=via.size;if(via.size){const K=L.filter(e=>!via.has(e));L.length=0;for(const e of K)L.push(e);}
  }catch(_e){try{window.__CPM_G1735ERR=String(_e&&_e.message||_e);}catch(_x){}}}
  /* [giro 1731 · PO-1958 — rosso __CPM_NO_G1731] LA SCIARPATA LA FANNO I TIFOSI. Gruppi veri di gente in piedi nelle curve: chi ne fa parte
     alza le braccia (iC.w + 2) e la sua sciarpa, tesa fra i pugni, la disegna stoffe1730 sul SUO posto. Il seme e' quello del settore. */
  /* [giro 2673 · PO-2900 — rosso __CPM_NO_G2673] NESSUNA TESTA NEL TETTO. La falda della copertura scende verso il fondo e tagliava la testa a chi sta
     nell'ultima fila (inglese, moderno). Quei posti restano vuoti: chi sta in piedi ha bisogno di 1,80 u sotto la faccia di sotto della falda. */
  let tolti2673=0;if(o.sciarpate&&!(typeof window!=='undefined'&&window.__CPM_NO_G2673)){const F=[];scene.traverse(m=>{if(m.name==='falda2293'&&m.geometry.parameters){m.updateWorldMatrix(true,false);F.push({i:m.matrixWorld.clone().invert(),p:m.geometry.parameters});}});
    if(F.length){const q=new THREE.Vector3(),sopra=e=>F.some(f=>{q.set(e.x,e.y+1.80,e.z).applyMatrix4(f.i);return Math.abs(q.x)<f.p.width/2&&Math.abs(q.z)<f.p.depth/2+0.3&&q.y>-f.p.height/2;});
      for(let k=L.length-1;k>=0;k--)if(sopra(L[k])){const s=per[L[k].ob.key];if(s)s.occ--;L.splice(k,1);tolti2673++;}}}
  /* [giro 2675 · PO-2902 — Antonio 25/12 «tifosi con i tamburi». Rosso __CPM_NO_G2675] I TAMBURINI SONO TIFOSI DELLA CURVA. Stanno in prima fila accanto alla
     porta, su un gradino, col tamburo a tracolla; il capo coro e' su un trespolo contro la ringhiera, voltato verso la sua gente. Sono persone gia'
     sedute li' (nessun corpo in piu'); chi avrebbe il tamburo addosso lascia il posto. iB.z = 2 chi suona, 3 il capo coro. */
  const tamburini=[];if(o.tamburi&&_g2675())try{for(const casa of [true,false]){const quanti=casa?o.tamburi.casa:o.tamburi.ospiti;if(!(quanti>0))continue;
    const A=L.filter(e=>e.ob.key===(casa?'curvaSud':'curvaNord')&&!e.st.vip&&!!e.st.isH===casa);if(A.length<40)continue;let y0=1e9;for(const e of A)if(Math.abs(e.z)<22&&e.y<y0)y0=e.y;
    const F=A.filter(e=>e.y<y0+0.15&&Math.abs(e.z)<22),via=new Set(),presi=new Set(),meta=quanti>3?Math.ceil(quanti/2):quanti;
    const metti=(z,av,su,giro)=>{let q=null,d=1.6;for(const e of F){const k=Math.abs(e.z-z);if(k<d&&!presi.has(e)){d=k;q=e;}}if(!q)return null;presi.add(q);const w=q.yaw;q.x+=Math.sin(w)*av;q.z=z+Math.cos(w)*av;q.y+=su;q.yaw=w+giro;
      q.st=Object.assign({},q.st,{seated:false,umb:false,flag:false,scarf:false,fam:false,team:true});return q;};
    for(const g of [0,1]){const m=g?quanti-meta:meta;if(!m)continue;const c=(g?-1:1)*TAMBURI2675_Z;
      if(!g){const q=metti(c,0.62,1.45,Math.PI);if(q){q.tam=3;tamburini.push({x:q.x,y:q.y,z:q.z,yaw:q.yaw,sc:0.93+q.r2*0.12,casa,capo:1});}}
      for(let i=0;i<m;i++){const z=c+(i%2?-1:1)*(g?0:1.25)+(g?(i-(m-1)/2)*1.35:(i>1?(i%2?-1.35:1.35):0)),q=metti(z,0.42,0.85,0);if(!q)continue;q.tam=2;tamburini.push({x:q.x,y:q.y,z:q.z,yaw:q.yaw,sc:0.93+q.r2*0.12,casa,capo:0,scambio:i%2===0});q.pari75=i%2;
        for(const e of F)if(!presi.has(e)&&Math.abs(e.z-z)<0.62)via.add(e);}}
    if(via.size){const K=L.filter(e=>!via.has(e));L.length=0;for(const e of K)L.push(e);}}}catch(_e){try{window.__CPM_G2675ERR=String(_e&&_e.message||_e);}catch(_x){}}
  const G75=tamburini.length>0;
  const sciarpate=[];
  if(_g1731()&&o.sciarpate){const G={};L.forEach(e=>{if(/^curva/.test(e.ob.key||'')&&!e.st.vip&&!e.st.umb&&!e.st.fam&&!e.tam)(G[e.ob.key]=G[e.ob.key]||[]).push(e);});
    for(const k in G){const A=G[k];let h=Math.abs(hashStr("sc1731_"+k+"_"+(A[0].ob.seedKey||'')))>>>0;const R=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;};
      const ng=Math.round((A[0].ob.inten||0.5)*o.sciarpate*Math.min(1,A.length/900));
      const lat=e=>e.x*Math.cos(e.yaw)-e.z*Math.sin(e.yaw);
      for(let g=0;g<ng;g++){const B=g%2?A:(A.filter(e=>e.st.band==='low').length?A.filter(e=>e.st.band==='low'):A),c=B[(R()*B.length)|0],k38=_g2538()?1.32:1,mz=(2.6+R()*2.8)*k38,my=(0.9+R()*0.9)*k38,cl=lat(c);
        const M=A.filter(e=>!e.sc31&&Math.abs(e.y-c.y)<my&&Math.abs(lat(e)-cl)<mz&&Math.hypot(e.x-c.x,e.z-c.z)<mz+4&&(k38===1||(e===c||(((e.r1*61.7)%1)>0.16&&Math.hypot((lat(e)-cl)/mz,(e.y-c.y)/my)<0.72+0.40*((e.r2*37.3)%1))))).sort((a,b)=>Math.abs(a.y-b.y)>0.12?a.y-b.y:lat(a)-lat(b));
        let ul=-1e9,uy=-1e9;for(const e of M){const l=lat(e);if(Math.abs(e.y-uy)<=0.12&&Math.abs(l-ul)<1.08)continue;ul=l;uy=e.y;e.sc31=1;e.via72=_g2672()&&(e.r1*43.3)%1<0.65;sciarpate.push({via:e.via72,x:e.x,y:e.y,z:e.z,yaw:e.yaw,sc:0.93+e.r2*0.12,casa:!!e.st.isH,g,ph:e.st.ph||0});}}}}
  const n=L.length;
  const iA=new Float32Array(n*4),iB=new Float32Array(n*4),iC=new Float32Array(n*4);
  /* [giro 2704] il secondo colore di casa e ospiti (null: il bianco di prima); no = si confonde col primo dell'altra tifoseria */
  let _biU2704=null;const _se2704=(t=>t?['casa','osp'].map((q,i)=>{const h=t[q][1],l=h&&_lab2704(h);if(!l)return null;const g=parseInt(h.slice(1),16),v=[(g>>16)&255,(g>>8)&255,g&255].map(x=>Math.max(16,Math.round(x*0.86)));
    const al=t[i?'casa':'osp'][0];return{v,no:al!==t[q][0]&&distTifo2704(h,al)<30};}):[null,null])(o.tifi2704);
  const cSh=new Uint8Array(n*3),cSk=new Uint8Array(n*3),cHa=new Uint8Array(n*3),cAu=new Uint8Array(n*3);
  /* [giro 1734 PO-1961] LE REAZIONI. uR = (occasione mancata: curva di casa · curva ospite · attesa del rigore · finale in piedi), 0..1; lo scrive
     src/12, a zero la folla e' quella di prima. Pose nuove oltre alle quattro dell'atlante: 4 a braccetto col vicino, 5 mani giunte davanti alla
     bocca, 6 pugno che batte, 7 braccia aperte di protesta; le sagome prendono la piu' vicina fra le loro quattro. */
  const _R1734=!(typeof window!=='undefined'&&window.__CPM_NO_G1734);
  const R34a=_R1734?"float rr=fract(ph*3.71+iA.x*0.137),ooh=(1.0-hot)*(1.0-vip)*mix(uR.y,uR.x,isH),att=(1.0-hot)*(1.0-vip)*uR.z;standUp=max(standUp,(1.0-vip)*step(0.5,iB.y)*max(step(rr*0.8+0.1,ooh),max(step(rr*0.9+0.05,att),step(rr*1.15+0.05,uR.w))));if(desp>0.5&&rr>0.55&&rr<0.8)standUp=0.0;":"";
  const R34b=_R1734?"if(vip<0.5){if(cheer>0.5&&pose>0.5){pose=rr<0.20?4.0:(rr<0.42?6.0:1.0);}else if(desp>0.5){pose=rr<0.42?3.0:(rr<0.55?7.0:(rr<0.8?0.0:5.0));}else if(ooh>0.12+0.25*rr){pose=rr<0.62?3.0:(rr<0.8?7.0:5.0);dy=-0.05*ooh;}else if(att>0.1+0.4*rr){dy=0.0;pose=rr<0.34?5.0:(rr<0.46?3.0:(rr<0.80?4.0:0.0));}else if(uR.w>0.3&&ola<=0.5&&rr<0.45){float bt=step(0.0,sin(uT*7.0));pose=bt>0.5?2.0:0.0;}}":"";
  /* [giri 2398-2400 PO-2625/2627 — rosso __CPM_NO_G2398] LA CURVA VIVE IL GOL FINO IN FONDO. Prima tutto finiva 1,8 s dopo il gol: nel primo piano
     dell'esultanza dietro all'eroe la gente era gia' tornata a sedere. uG = (secondi dal gol o -1 · chi tira il rigore: 1 casa, -1 ospiti).
     Chi ha segnato: il boato sale dalle prime file (ognuno col suo ritardo), 4 s di salti sparsi, poi si salta tutti insieme a tempo; si
     smette uno alla volta fra 8 e 10,6 s. Chi ha subito: mani in testa, poi le braccia cadono e meta' di chi e' in piedi si siede.
     Occasione sbagliata: esulta e applaude la tifoseria di chi si e' salvato. Rigore: chi sta contro il tiratore agita le braccia. */
  const _R2398=_R1734&&!(typeof window!=='undefined'&&window.__CPM_NO_G2398);
  const R98a=_R2398?"float gT=-1.0;if(uG.x>=0.0&&abs(gs)>0.5){gT=uG.x-0.05-0.45*fract(ph*2.71+iA.x*0.31)-0.022*max(0.0,instanceMatrix[3].y-2.0);float fi=step(0.0,gT)*step(gT,8.0+2.6*fract(ph*5.13+iA.x*0.17));hot=fi;ex=fi>0.5?1.0:0.0;}":"";
  const R98b=_R2398?"if(vip<0.5){float bt98=sin(uT*5.4+ph*0.10);if(cheer>0.5&&gT>4.0+0.8*rr){dy=(0.10+0.90*abs(bt98))*0.27*uRH;pose=rr<0.24?4.0:(rr<0.34?6.0:(rr<0.72?(cos(uT*5.4+ph*0.10)>0.0?1.0:2.0):1.0));}else if(desp>0.5&&gT>1.8+1.6*rr){pose=rr<0.24?3.0:(rr<0.42?5.0:0.0);dy=-0.06-(rr>0.46?0.46*smoothstep(1.8+1.6*rr,2.5+1.6*rr,gT)*(1.0-step(0.5,iB.y)):0.0);}else if(hot<0.5){float sal=mix(uR.x,uR.y,isH);if(sal>0.1+0.4*rr){pose=rr<0.30?1.0:(rr<0.50?6.0:(rr<0.86?(sin(uT*11.0+ph*3.0)>-0.1?2.0:0.0):0.0));if(rr<0.50)dy=0.24*uRH*sal*abs(sin(uT*7.5+ph));}else if(att>0.1+0.4*rr&&abs(uG.y)>0.5&&(uG.y>0.0?isH<0.5:isH>0.5)){float on98=step(0.0,sin(uT*6.5+ph*2.0));pose=rr<0.62?(on98>0.5?1.0:7.0):(rr<0.8?6.0:0.0);dy=rr<0.62?0.10*uRH*on98:0.0;}}}":"";
  const R98s=_R2398?"standUp=max(standUp,(1.0-vip)*step(0.5,iB.y)*(1.0-hot)*step(rr*1.6+0.1,mix(uR.x,uR.y,isH)));":"";
  /* [giro 2471 PO-2698 — rosso __CPM_NO_G2471] LE SQUADRE ESCONO E LA TRIBUNA SI ALZA. All'ingresso la gente delle tribune lunghe restava seduta con le
     mani in grembo, proprio dietro al tunnel. uG.z = secondi dall'inizio dell'ingresso (-1 fuori, 100+s dopo la fine: ci si risiede uno alla volta).
     Ci si alza a onda dal tunnel (meta' campo) verso le curve; pose 8 applauso davanti al petto, 9 applauso sopra la testa, 1 braccia al cielo, 6 pugno.
     Le curve non si toccano: li' la gente e' gia' in piedi e regge i cartoncini. */
  const _R2471=_R2398&&!(typeof window!=='undefined'&&window.__CPM_NO_G2471);
  const R71s=_R2471?"float in71=0.0,t71=0.0;if(uG.z>=0.0&&vip<0.5&&hot<0.5){float x71=abs(instanceMatrix[3].x),q71=fract(ph*4.37+iA.x*0.23);t71=uG.z<100.0?uG.z-0.2-0.035*x71-1.2*q71:1.0;in71=(uG.z<100.0?smoothstep(0.0,0.45,t71):1.0-smoothstep(0.0,0.6,uG.z-100.0-2.2*q71))*step(x71,54.0)*step(x71*0.55,abs(instanceMatrix[3].z))*step(fract(ph*6.91+iA.x*0.19),mix(0.72,0.90,isH));standUp=max(standUp,step(0.5,iB.y)*in71);}":"";
  const R71b=_R2471?"if(in71>0.5&&ola<=0.5){dy=0.0;pose=rr<0.22?9.0:(rr<0.34?(t71<3.0?1.0:9.0):(rr<0.44?6.0:(rr<0.90?8.0:0.0)));if(rr>0.22&&rr<0.44&&t71<4.0)dy=0.16*uRH*abs(sin(uT*7.0+ph));}":"";
  /* [giro 2583 PO-2810 — rosso __CPM_NO_G2583] LA SQUADRA CHIEDE SCUSA SOTTO LA CURVA. uQ = (tifoseria: 1 casa, -1 ospiti, per l'intensita' 0..1 · 0
     applausi, 1 fischi). A zero la folla e' quella di prima. Applausi: in piedi, chi batte le mani al petto, chi sopra la testa, qualcuno fermo.
     Fischi: braccia aperte di protesta, pugni che battono, mani in testa, qualcuno resta fermo a braccia basse. Lo scrive src/12. */
  const _R2583=_R2471&&!(typeof window!=='undefined'&&window.__CPM_NO_G2583);
  const R83s=_R2583?"float q83=(1.0-vip)*(1.0-hot)*(uQ.x>0.0?isH:1.0-isH)*step(rr*0.8+0.1,abs(uQ.x));standUp=max(standUp,step(0.5,iB.y)*q83*step(rr,0.86));":"";
  const R83b=_R2583?"if(q83>0.5&&ola<=0.5){dy=0.0;if(uQ.y<0.5)pose=rr<0.24?9.0:(rr<0.80?8.0:(rr<0.88?5.0:0.0));else{float b83=step(0.0,sin(uT*(4.0+2.0*rr)+ph*3.0));pose=rr<0.34?(b83>0.5?7.0:0.0):(rr<0.56?6.0:(rr<0.70?3.0:(rr<0.80?(b83>0.5?1.0:7.0):0.0)));}}":"";
  /* [giro 2705 PO-2932 — rosso __CPM_NO_G2705] SI ABBRACCIA CHI C'E'. Chi sta sulla scala o accanto a un posto vuoto stendeva il braccio dritto nel
     nulla. iC.z porta i vicini di fila (+2 alla destra del corpo, +4 alla sinistra): il braccio va dietro la schiena del vicino, con la mano sulla
     spalla lontana; dove il vicino non c'e' quel braccio va su col pugno. Nessun triangolo in piu'. */
  const _g2705=!(typeof window!=='undefined'&&window.__CPM_NO_G2705)&&_R1734;
  let nVicini2705=0;if(_g2705){const G=new Map(),K=(x,y,z)=>Math.round(x)+'|'+Math.round(y*2)+'|'+Math.round(z);L.forEach(e=>{const k=K(e.x,e.y,e.z);if(!G.has(k))G.set(k,[]);G.get(k).push(e);});
    L.forEach(e=>{e.v2705=0;if(e.tam)return;const cx=Math.cos(e.yaw),cz=-Math.sin(e.yaw);
      for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let h=-1;h<2;h++)for(const v of G.get(Math.round(e.x+i)+'|'+(Math.round(e.y*2)+h)+'|'+Math.round(e.z+j))||[]){if(v===e||v.tam||v.st.vip||v.st.steward||Math.abs(v.y-e.y)>0.2)continue;
        const dx=v.x-e.x,dz=v.z-e.z,l=dx*cx+dz*cz,a=Math.abs(dx*cz-dz*cx);if(a<0.3&&Math.abs(l)<0.95&&Math.abs(v.st.col-e.st.col)<=e.kC)e.v2705|=l>0?1:2;}
      if(e.v2705)nVicini2705++;});}
  const U={uT:{value:0},uEx:{value:0},uGs:{value:0},uQ:{value:new THREE.Vector2(0,0)},uG:{value:new THREE.Vector3(-1,0,-1)},uRH:{value:0.9},uR:{value:new THREE.Vector4(0,0,0,0)},uCo:{value:new THREE.Vector4(999,999,0,0)},uTe:{value:new THREE.Vector4(1,0,1,0)},uTs:{value:new THREE.Vector3(0,0,1)},uLu36:{value:0},uB75:{value:new THREE.Vector4(0,0,0,0)},uK75:{value:new THREE.Vector4(0.3,0.3,1,0)}};
  /* [giro 1736] sotto il bandierone copre-settore il tifoso sta basso: niente teste, sciarpe o bandierine che bucano la tela */
  const R36="{vec3 c36=vec3(instanceMatrix[3]);vec2 k36=uCo.z<0.0?c36.zx:c36.xz;float yF=k36.x>0.0?(uCo.z<0.0?999.0:uCo.x):uCo.y;dy-=1.1*step(abs(k36.y-(uCo.z<0.0?uCo.x:0.0)),abs(uCo.z))*step(c36.y,uCo.w)*smoothstep(yF,yF+0.6,c36.y);}";/* uCo.z negativo = bandierone sulla tribuna lunga z<0: assi scambiati, uCo.x = il suo centro */
  /* [giro 2472 PO-2699 — rosso __CPM_NO_G2472] COI CARTONCINI ALZATI NIENTE SPUNTA DAVANTI. Bandierine e braccia dei tifosi bucavano il disegno: la scritta
     era piena di schegge. Chi regge un cartoncino sta dietro al suo: uTe = (quota bassa e alta dei cartoncini della curva x>0 · della curva x<0),
     uTs = (alzata x>0 · alzata x<0 · mezza larghezza). Scende col ritardo del cartoncino (vedi tessere1732): non sparisce prima di averlo davanti. */
  const _R2472=!(typeof window!=='undefined'&&window.__CPM_NO_G2472);
  const R72=_R2472?"{vec3 c72=vec3(instanceMatrix[3]);vec2 y72=c72.x>0.0?uTe.xy:uTe.zw;float s72=c72.x>0.0?uTs.x:uTs.y,w72=abs(c72.z)/uTs.z;dy-=1.45*step(y72.x,c72.y)*step(c72.y,y72.y)*step(w72,1.0)*step(vip,0.5)*step(38.0,abs(c72.x))*clamp(s72*1.7-0.45*w72-0.25,0.0,1.0);}":"";
  const SKF=[[245,197,163],[232,168,112],[217,160,106],[200,149,106],[160,106,66],[139,80,48],[124,74,30],[95,56,24]];
  for(let k=0;k<n;k++){const e=L[k],st=e.st,ob=e.ob;
    const vh=(e.r1*1e6)|0;
    let va;
    if(st.vip)va=30+(vh&1);else if(st.umb)va=24+vh%3;else if(st.flag)va=22+(vh&1);else if(st.scarf)va=18+vh%4;
    else if(st.fam&&e.r2<0.6)va=27+vh%3;else if(st.cap)va=14+vh%4;else va=vh%14;if(e.tam)va=2*(vh%7)+(e.pari75||0);/* [giro 2675] pari = la destra sui quarti */
    iA[k*4]=va;iA[k*4+1]=st.ph||0;iA[k*4+2]=st.sp||1;iA[k*4+3]=st.clapP==null?1:st.clapP;
    iB[k*4]=st.isH?1:0;iB[k*4+1]=st.seated?1:0;iB[k*4+2]=e.tam||((ob.allowOla&&st.band==="low"&&!st.vip)?1:0);iB[k*4+3]=e.r3<0.5?1:0;
    iC[k*4]=st.col/dK;iC[k*4+1]=ob.colsLow/dK;iC[k*4+2]=(st.band==="low"?1:0)+2*(e.v2705||0);iC[k*4+3]=ob.inten;if(e.sc31){iC[k*4+3]+=2;iA[k*4]=(vh%14);iB[k*4+1]=_g2672()?(e.via72?0.3:0.2):0;/* [giro 2672] 0,3 = al gol lascia la sciarpa · 0,2 = la tiene */}/* [giro 1731] in piedi, braccia alte */
    const dk=st.dk||1,sk=un(hx(st.skin),dk);
    cSh.set(st.steward?[214,232,40]:st.vip?[35,38,46]:un(hx(st.cloth),dk),k*3);cSk.set(sk,k*3);
    let ha41=st.hair?un(hx(st.hair),dk):sk;if(G41&&st.hair){const l=q=>q[0]*.3+q[1]*.59+q[2]*.11;if(l(sk)<150*dk&&l(ha41)>70*dk&&ha41[0]-ha41[2]>24)ha41=[30*dk,22*dk,18*dk];}/* [giro 4143] niente biondo o rosso sulla pelle scura (i grigi restano) */
    cHa.set(ha41,k*3);
    cAu.set(st.umb?hx(st.umbCol):(va>=14&&va<18)?hx(st.capCol):hx(st.base),k*3);
    if(G16&&!st.vip){/* [giro 1670] il vestito (nessun dado nuovo: e.r1/e.r2/ph sono gia' sorteggiati) e l'ombra del fondo */
      const q=(e.r1*977.13)%1,base=hx(st.base),curva=/^curva/.test(ob.key||'');let ty=0,c=null;
      const mx=(a,b,t)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*t);
      if(st.team){const Q=curva?[0.52,0.66,0.73,0.78,0.89,0.95]:[0.36,0.48,0.55,0.62,0.78,0.88];
        const bk=mx(base,[12,14,20],0.10+e.r2*0.34);/* stessa maglia, lavata piu' o meno */
        if(q<Q[0]){ty=0;c=bk;}else if(q<Q[1]){ty=1;c=bk;}else if(q<Q[2]){ty=2;c=bk;}
        else if(q<Q[3]){const w=_se2704[st.isH?0:1];if(w&&w.no){ty=0;c=bk;}else{ty=3;c=w?w.v:[190,190,186];}}/* [giro 2704] il secondo colore vero; se e' quello dell'altra curva, la maglia di sempre */else if(q<Q[4]){ty=4;c=[[34,37,46],[52,56,66],[40,46,38],[72,62,50]][(e.r2*4)|0];}
        else if(q<Q[5]){ty=5;c=mx(base,[10,12,18],0.62);}else{ty=6;c=mx(base,[24,26,32],0.35);}}
      else{ty=q<0.3?4:q<0.55?5:q<0.8?6:7;c=mx(un(hx(st.cloth),dk),[70,72,80],0.28);}
      const om=0.66+0.34*Math.min(1,(st.depth==null?1:st.depth)*1.5)-(e.r2-0.5)*0.10;/* le file in fondo stanno sotto la copertura */
      const put=(A,v)=>{for(let i=0;i<3;i++)A[k*3+i]=Math.max(0,Math.min(255,Math.round(v[i]*om)));};
      put(cSh,li41(G41?c.map(t=>t*(0.84+0.34*((e.r1*313.7)%1))):c,1.28));put(cSk,li41(sk,1.55));put(cHa,li41([cHa[k*3],cHa[k*3+1],cHa[k*3+2]],st.hair?1.5:1.55));put(cAu,li41([cAu[k*3],cAu[k*3+1],cAu[k*3+2]],1.2));
      iB[k*4+3]=(e.r3<0.5?0.5:0)+0.02+0.05*ty;}}
  /* [giro 499 PO-716] le matrici d'istanza si calcolano UNA volta: le usano sia le sagome sia i corpi 3D (e il declassamento) */
  const MAT=new Float32Array(Math.max(1,n)*16);
  {const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),E=new THREE.Euler(),Pv=new THREE.Vector3();
  for(let k=0;k<n;k++){const e=L[k];E.set(0,e.yaw,0);Q.setFromEuler(E);const sc=0.93+e.r2*0.12;S.set(sc,sc,sc);Pv.set(e.x,e.y-0.04,e.z);M.compose(Pv,Q,S);M.toArray(MAT,k*16);}}
  const _attrs=g=>{g.setAttribute("iA",new THREE.InstancedBufferAttribute(iA,4));g.setAttribute("iB",new THREE.InstancedBufferAttribute(iB,4));g.setAttribute("iC",new THREE.InstancedBufferAttribute(iC,4));
    g.setAttribute("cSh",new THREE.InstancedBufferAttribute(cSh,3,true));g.setAttribute("cSk",new THREE.InstancedBufferAttribute(cSk,3,true));
    g.setAttribute("cHa",new THREE.InstancedBufferAttribute(cHa,3,true));g.setAttribute("cAu",new THREE.InstancedBufferAttribute(cAu,3,true));};
  const _mesh=(geo,mat,forma)=>{const im=new THREE.InstancedMesh(geo,mat,Math.max(1,n));im.count=n;im.frustumCulled=false;im.name="folla129";im.userData.forma499=forma;/* il nome resta «folla129» per entrambe le forme: i guardiani della folla la trovano cosi' */im.instanceMatrix.array.set(MAT);im.instanceMatrix.needsUpdate=true;return im;};
  const pezzi2538=[];/* [giro 2538] spicchio -> tifosi, per alzare il braccio di chi regge una bandiera */
  /* LE SAGOME (giro 129): un quadrato per tifoso dall'atlante */
  const _g2706=!(typeof window!=="undefined"&&(window.__CPM_NO_G2706||window.__CPM_NO_G2704));
  const _bi2704=()=>[0,1].map(i=>{const w=_se2704[i];return{value:w?new THREE.Vector3(w.v[0]/255,w.v[1]/255,w.v[2]/255):new THREE.Vector3(0.80,0.80,0.80)};});
  const mkSagome=()=>{_biU2704=_biU2704||_bi2704();AT=AT||_folla129Atlas();
  const geo=new THREE.PlaneGeometry(1.0,2.0);geo.translate(0,0.94,0);
  const tc=new THREE.CanvasTexture(AT.cv),tm=new THREE.CanvasTexture(AT.mk);tc.anisotropy=4;
  const mat=new THREE.MeshLambertMaterial({map:tc,alphaTest:0.3,side:THREE.DoubleSide});if(_g3907())mat.index0AttributeName="position";mat.trame3081=[tc,tm];/* la maschera sta solo in un uniform: chi carica le trame prima del disegno la trova qui */
  mat.onBeforeCompile=sh=>{
    sh.uniforms.uT=U.uT;sh.uniforms.uEx=U.uEx;sh.uniforms.uGs=U.uGs;sh.uniforms.uRH=U.uRH;sh.uniforms.uR=U.uR;sh.uniforms.uG=U.uG;sh.uniforms.uQ=U.uQ;sh.uniforms.uCo=U.uCo;sh.uniforms.uTe=U.uTe;sh.uniforms.uTs=U.uTs;sh.uniforms.uMask={value:tm};
    sh.vertexShader="attribute vec4 iA;attribute vec4 iB;attribute vec4 iC;attribute vec3 cSh;attribute vec3 cSk;attribute vec3 cHa;attribute vec3 cAu;\nuniform float uT;uniform float uEx;uniform float uGs;uniform float uRH;uniform vec4 uR;uniform vec3 uG;uniform vec2 uQ;uniform vec4 uCo;uniform vec4 uTe;uniform vec3 uTs;\nvarying vec2 vAtl;varying vec3 vSh;varying vec3 vSk;varying vec3 vHa;varying vec3 vAu;\n"+sh.vertexShader.replace("#include <begin_vertex>",[
      "vec3 transformed=vec3(position);",
      "float ex=uEx,gs=uGs,ph=iA.y,vip=step(29.5,iA.x);float sc31=step(1.5,iC.w),inT=iC.w-2.0*sc31;",
      "float isH=step(0.5,iB.x);",
      "float hot=step(0.001,ex)*step(0.5,abs(gs));",R98a,
      "float mine=(gs>0.0)?isH:(1.0-isH);",
      "float cheer=hot*mine,desp=hot*(1.0-mine);",
      "float wf=mod(uT*5.0,iC.y+10.0)-5.0;",
      "float ola=(1.0-cheer)*(1.0-desp)*step(0.5,iB.z)*max(0.0,1.0-abs(iC.x-wf)/2.4)*(1.0-ex);",
      "float clap=(1.0-vip)*step(0.5,mod(iC.z,2.0))*step(0.06,ex)*step(ex,0.75)*(1.0-step(0.5,abs(gs)))*step(iA.w,0.55)*step(0.15,sin(uT*9.0+ph));",
      "float idleUp=step(0.3,inT)*step(0.965,sin(uT*0.09*iA.z+ph*3.1));",
      "float standUp=(1.0-vip)*step(0.5,iB.y)*max(cheer,max(step(0.4,ola),idleUp));",
      R34a,R98s,R71s,R83s,"float sit=step(0.5,iB.y)*(1.0-standUp);",
      "float dy=0.0,pose=0.0;",
      "if(vip<0.5){",
      " if(cheer>0.5){dy=(0.5+0.5*abs(sin(uT*8.0+ph)))*0.42*uRH*ex;pose=step(0.2,ex);}",
      " else if(desp>0.5){dy=-0.10*uRH*ex;pose=3.0;}",
      " else{dy=sin(uT*iA.z+ph)*uRH*0.04+ola*uRH*0.55;pose=(clap>0.5&&ola<=0.5)?2.0:step(0.5,ola);}",
      "}",
      R34b,R98b,R71b,R83b,R36,R72,"dy-=sit*0.52;if(sc31>0.5&&(pose<2.5||(desp<0.5&&pose>2.5))){pose=1.0;}"+(_R2398?"if(sc31>0.5&&desp>0.5)pose=3.0;":""),_R2471?"if(pose>7.5)pose=pose>8.5?1.0:(sin(uT*10.0+ph*3.0)>0.0?2.0:0.0);":"","if(pose>3.5)pose=pose<4.5?1.0:(pose<5.5?3.0:(pose<6.5?1.0:0.0));",
      "transformed.y+=dy;",
      "float u=uv.x*0.94+0.03;if(iB.w>0.5)u=1.0-u;",
      "vAtl=vec2((iA.x+u)/32.0,(3.0-pose+uv.y*0.985+0.005)/4.0);",
      "vSh=cSh;vSk=cSk;vHa=cHa;vAu=cAu;"+(G41?"vTy41=vec2(vip>0.5?9.0:floor((mod(iB.w,0.5)-0.02)/0.05+0.5),sit);if(abs(vTy41.x-1.0)<0.5&&mod(iA.x,4.0)>2.5)vTy41.x=0.0;"/* chi sta a braccia conserte non ha la fascia: finiva sulle maniche */:"")+(_g2706?"vBi6=iB.x>0.5?uBiH:uBiO;vFa6=iA.x>17.5&&iA.x<23.5?(iA.x>21.5?2.0:1.0):0.0;":"")].join("\n"));
    if(_g2706){sh.uniforms.uBiH=_biU2704[0];sh.uniforms.uBiO=_biU2704[1];sh.vertexShader="uniform vec3 uBiH;uniform vec3 uBiO;varying vec3 vBi6;varying float vFa6;\n"+sh.vertexShader;}
    if(_g2706&&_g2536()){sh.uniforms.uLu36=U.uLu36;sh.fragmentShader="uniform float uLu36;\n"+sh.fragmentShader.replace("#include <envmap_fragment>",LUCE2536);}
    if(G41)sh.vertexShader="varying vec2 vTy41;\n"+sh.vertexShader;
    sh.fragmentShader=(G41?"varying vec2 vTy41;\n":"")+(_g2706?"varying vec3 vBi6;varying float vFa6;\n":"")+"uniform sampler2D uMask;\nvarying vec2 vAtl;varying vec3 vSh;varying vec3 vSk;varying vec3 vHa;varying vec3 vAu;\n"+sh.fragmentShader.replace("#include <map_fragment>",[
      "vec4 tcol=texture2D(map,vAtl);vec3 mk=texture2D(uMask,vAtl).rgb;",G41?"mk=clamp(mk/max(tcol.a,0.05),0.0,1.0);":"",/* [giro 4143] al bordo la maschera vale quanto la figura: via l'alone chiaro */
      "float wH=mk.r*mk.g;float wS=max(mk.r-wH,0.0);float wK=max(mk.g-wH,0.0);float wA=mk.b;",
      "float wB=clamp(1.0-wH-wS-wK-wA,0.0,1.0);float lum=tcol.g*1.18;",G41?"wB*=wB;":"",
      /* [giro 2706 PO-2933 — rosso __CPM_NO_G2706] anche le sagome dei telefoni lenti portano il secondo colore vero: fascia in mezzo alla bandierina, righe sulla sciarpa tesa */
      "vec3 au6=vAu;",_g2706?"if(vFa6>0.5&&wA>0.5){float r6=floor(vAtl.y*4.0),py=(1.0-fract(vAtl.y*4.0))*128.0,px6=fract(vAtl.x*32.0)*64.0;bool su6=abs(r6-2.0)<0.5;float a6=su6?1.0:11.0;if(vFa6>1.5){if(py>a6+4.4&&py<a6+8.8)au6=vBi6;}else if(su6&&py<10.5&&mod(px6,9.0)<4.0)au6=vBi6;}":"",
      G41?["float y41=(1.0-fract(vAtl.y*4.0))*128.0,x41=abs(fract(vAtl.x*32.0)*64.0-32.0),ty=vTy41.x,ty41=1.94-y41/64.0;vec3 sh41=vSh,bi=BI41;float k41=max(vSh.r,max(vSh.g,vSh.b));vec3 te=vAu*(0.35+0.65*k41);",
        "if(x41<14.0&&y41>29.5){if(ty<0.5)sh41=(y41<33.2&&x41<5.5)?bi*0.9:sh41;else if(ty<1.5)sh41=(y41>46.0&&y41<53.5&&x41<11.5)?bi*0.9:sh41;else if(ty<2.5)sh41=mod(x41+2.0,7.0)<2.9?bi*0.9:sh41;else if(ty<3.5)sh41=x41<3.5?te:sh41;",
        "else if(ty<4.5)sh41=x41<5.8-0.085*(y41-33.0)?te:sh41*(x41<7.6?1.3:1.0);else if(ty<5.5)sh41*=(x41<6.4&&y41>60.0&&y41<69.0)?0.72:1.0;else if(ty<6.5)sh41*=0.62+0.46*sin(3.14159*fract(y41/8.0));else if(ty<7.5)sh41*=x41<0.8?0.55:(mod(x41+0.7,4.0)<1.4?0.70:1.0)*(mod(y41,4.0)<1.4?0.74:1.0);",
        "float s41=fract(vAtl.x*32.0)*64.0-32.0;if(ty<2.5&&length(vec2(s41-5.0,(y41-41.0)*0.85))<1.5)sh41=ty>1.5?te*0.7:bi*0.9;if(ty<0.5&&x41<5.5&&abs(y41-48.0)<1.25&&fract(s41*0.43)>0.3)sh41=mix(sh41,bi*0.9,0.8);}",
        "float ao41=mix(0.30,1.0,smoothstep(0.50+vTy41.y*0.35,1.30,ty41));","vec3 cc=(pow(tcol.rgb,vec3(1.5))*wB*1.5+lum*(sh41*wS+vSk*wK+vHa*wH+au6*wA))*ao41;"].join("\n").replace("BI41",_g2706?"vBi6":"vec3(0.8)"):"vec3 cc=tcol.rgb*wB+lum*(vSh*wS+vSk*wK+vHa*wH+au6*wA);",
      G41&&_g2706&&_g2536()?"cc=pow(max(cc,vec3(0.0)),vec3(mix(0.76,1.0,uLu36)));":"",/* di notte la pelle scura e le maglie scure non diventano nere */
      "diffuseColor*=vec4(cc,tcol.a);"].join("\n"));
  };
  mat.customProgramCacheKey=()=>"folla129"+(G41?"q":"")+(_g2706?"6":"")+(_R2471?"i":"")+(_R2472?"t":"");
  geo.setAttribute("iA",new THREE.InstancedBufferAttribute(iA,4));geo.setAttribute("iB",new THREE.InstancedBufferAttribute(iB,4));geo.setAttribute("iC",new THREE.InstancedBufferAttribute(iC,4));
  geo.setAttribute("cSh",new THREE.InstancedBufferAttribute(cSh,3,true));geo.setAttribute("cSk",new THREE.InstancedBufferAttribute(cSk,3,true));
  geo.setAttribute("cHa",new THREE.InstancedBufferAttribute(cHa,3,true));geo.setAttribute("cAu",new THREE.InstancedBufferAttribute(cAu,3,true));
  return {im:_mesh(geo,mat,"sagome"),tri:2,tex:[tc,tm]};};
  /* [giro 499 PO-716 «le sagome dei tifosi e' possibile averle piu' in 3D?»] I CORPI 3D: un corpo low-poly condiviso (_folla499Geo:
     gambe, busto, testa, due braccia a due segmenti, sciarpa/bandiera/ombrello che si chiudono a zero se la variante non li porta),
     STESSI attributi d'istanza e STESSE tre uniform delle sagome: il tifo (gol nostro/loro, ola, applauso, chi si alza, chi si siede)
     e' la stessa logica, solo che le quattro pose dell'atlante qui sono angoli delle braccia. Nessuna texture: i colori sono per
     vertice (regione) x per istanza. Una draw call. */
  const mk3d=()=>{const G36=G16&&_g2536(),G37=G36&&_g2537(),G72=G37&&_R2471&&_g2672(),base=_folla499Geo(false),baseA=_folla499Geo(true);
    const mat=new THREE.MeshLambertMaterial({side:THREE.FrontSide});if(_g3907())mat.index0AttributeName="position";if(G36)mat.extensions={derivatives:true};
    mat.onBeforeCompile=sh=>{
      sh.uniforms.uT=U.uT;sh.uniforms.uEx=U.uEx;sh.uniforms.uGs=U.uGs;sh.uniforms.uRH=U.uRH;sh.uniforms.uR=U.uR;sh.uniforms.uG=U.uG;sh.uniforms.uQ=U.uQ;sh.uniforms.uCo=U.uCo;sh.uniforms.uTe=U.uTe;sh.uniforms.uTs=U.uTs;if(G75){sh.uniforms.uB75=U.uB75;sh.uniforms.uK75=U.uK75;}
      sh.vertexShader="attribute vec4 iA;attribute vec4 iB;attribute vec4 iC;attribute vec3 cSh;attribute vec3 cSk;attribute vec3 cHa;attribute vec3 cAu;attribute float aReg;attribute vec3 aArm;\nuniform float uT;uniform float uEx;uniform float uGs;uniform float uRH;uniform vec4 uR;uniform vec3 uG;uniform vec2 uQ;uniform vec4 uCo;uniform vec4 uTe;uniform vec3 uTs;\nvarying vec3 vCol499;\n"+(G16?"varying vec4 vP1670;varying vec3 vAu1670;varying float vTy1670;\n":"")+(G36?"varying vec4 vHa36;varying float vBo36;\n":"")+
        (G72?GESTI2672:"")+(G75?"uniform vec4 uB75;uniform vec4 uK75;\n"+BRACCIA2675:"")+"vec3 rA499(vec3 v,float sd,float a,float f){float c=cos(-f),s=sin(-f);v=vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);float t=sd*a;c=cos(t);s=sin(t);return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}\n"+
        sh.vertexShader.replace("#include <beginnormal_vertex>",[
        "float ex=uEx,gs=uGs,ph=iA.y,va=iA.x,vip=step(29.5,va);float sc31=step(1.5,iC.w),inT=iC.w-2.0*sc31;",
        "float isH=step(0.5,iB.x);",
        "float hot=step(0.001,ex)*step(0.5,abs(gs));",R98a,
        "float mine=(gs>0.0)?isH:(1.0-isH);",
        "float cheer=hot*mine,desp=hot*(1.0-mine);",
        "float wf=mod(uT*5.0,iC.y+10.0)-5.0;",
        "float ola=(1.0-cheer)*(1.0-desp)*step(0.5,iB.z)*max(0.0,1.0-abs(iC.x-wf)/2.4)*(1.0-ex);",
        "float clap=(1.0-vip)*step(0.5,mod(iC.z,2.0))*step(0.06,ex)*step(ex,0.75)*(1.0-step(0.5,abs(gs)))*step(iA.w,0.55)*step(0.15,sin(uT*9.0+ph));",
        "float idleUp=step(0.3,inT)*step(0.965,sin(uT*0.09*iA.z+ph*3.1));",
        "float standUp=(1.0-vip)*step(0.5,iB.y)*max(cheer,max(step(0.4,ola),idleUp));",
        R34a,R98s,R71s,R83s,"float sit=step(0.5,iB.y)*(1.0-standUp);",
        "float dy=0.0,pose=0.0;",
        "if(vip<0.5){",
        " if(cheer>0.5){dy=(0.5+0.5*abs(sin(uT*8.0+ph)))*0.42*uRH*ex;pose=step(0.2,ex);}",
        " else if(desp>0.5){dy=-0.10*uRH*ex;pose=3.0;}",
        " else{dy=sin(uT*iA.z+ph)*uRH*0.04+ola*uRH*0.55;pose=(clap>0.5&&ola<=0.5)?2.0:step(0.5,ola);}",
        "}",
        R34b,R98b,R71b,R83b,
        /* [giro 2675] attorno ai tamburi si batte e si salta sul colpo: vicino quasi tutti, lontano uno su tre. k75 = quanto ci sta dentro, ognuno col suo ritardo */
        G75?"float suona=step(1.5,iB.z),k75=0.0,q75=fract(ph*8.77+va*0.29);if(suona<0.5&&vip<0.5&&hot<0.5&&ola<=0.5&&sc31<0.5&&pose<0.5&&abs(instanceMatrix[3].x)>38.0){float d75=length(vec2(abs(instanceMatrix[3].z)-"+TAMBURI2675_Z.toFixed(1)+",(instanceMatrix[3].y-3.0)*0.8));k75=smoothstep(0.0,0.14,mix(uB75.y,uB75.x,isH)*mix(1.05,0.36,smoothstep(3.0,17.0,d75))-q75);dy=mix(dy,(1.0-sit)*step(fract(q75*7.0),0.72)*0.21*uK75.w,k75);}if(suona>0.5){pose=0.0;}":"",
        R36,R72,G75?"if(suona>0.5)dy=0.07*uK75.w*mix(uB75.y,uB75.x,isH);":"","dy-=sit*0.52;if(sc31>0.5&&(pose<2.5||(desp<0.5&&pose>2.5))){pose=1.0;}"+(_R2398?"if(sc31>0.5&&desp>0.5)pose=3.0;":""),
        /* [giro 2672] gesti: w72 quanto pesa il gesto, qa/qb quello di prima e quello di adesso, m72 il passaggio, L72 il lato di ognuno */
        G72?"float lib72=max(1.0-sc31,step(0.25,iB.y)+step(0.1,iB.y)*step(0.5,desp));float t72=uT+ph*3.0,T72=1.3+1.4*fract(ph*9.7+iA.x*0.21),L72=fract(ph*6.31+va*0.11)<0.5?-1.0:1.0,s72=uT/T72+ph*7.0,w72=0.0;if(desp>0.5)s72*=0.45;float i72=floor(s72),qa72=fract(sin((i72-1.0)*12.99+ph*78.23)*437.58),qb72=fract(sin(i72*12.99+ph*78.23)*437.58),m72=smoothstep(0.0,0.30,(s72-i72)*T72);if(lib72>0.5&&vip<0.5&&hot>0.5&&gT>=0.0)w72=smoothstep(0.0,0.30,gT);"+
          "if(gT>=0.0&&mine>0.5&&vip<0.5&&iB.y>0.5){float f72=8.0+2.6*fract(ph*5.13+iA.x*0.17),z72=1.0-smoothstep(0.0,0.35,gT)*(1.0-smoothstep(f72,f72+0.6,gT));dy+=(sit-z72)*0.52;}":"",
        "float isFlag=step(21.5,va)*step(va,23.5),isUmb=step(23.5,va)*step(va,26.5),isScarf=step(17.5,va)*step(va,21.5),isCap=step(13.5,va)*step(va,17.5),isChild=step(26.5,va)*step(va,29.5);",
        "float kd=aArm.z;float keep=kd<0.5?1.0:(kd<1.5?isScarf:(kd<2.5?isFlag:isUmb));",
        "vec3 p499=vec3(position);vec3 nn499=vec3(normal);",G41?"if(aArm.y<0.5&&aArm.z<0.5&&position.y>1.70&&isCap<0.5){float h41=fract(ph*8.31+iA.x*0.373);p499.xz*=0.94+0.12*h41;p499.y+=0.030*fract(h41*7.0);}":"",
        "if(aArm.y>0.5){float sd=aArm.x;",
        " vec4 ang=pose<0.5?vec4(0.12,0.10,0.0,0.30):(pose<1.5?vec4(2.75,0.20,0.15,0.0):(pose<2.5?vec4(-0.10,0.55,-0.45,1.15):vec4(2.2,0.30,2.15,0.0)));",
        _R1734?" if(pose>2.5&&pose<3.5)ang=vec4(2.32,0.04,1.74,0.18);if(pose>3.5)ang=pose<4.5?vec4(1.42,0.12,0.18,0.15):(pose<5.5?vec4(-0.02,0.72,-0.52,1.62):(pose<6.5?(sd>0.0?vec4(2.55+0.35*sin(uT*8.0+ph),0.45,0.0,0.35):vec4(0.25,0.30,0.0,0.9)):vec4(0.62,0.55,0.35,0.55)));":"",
        _R2471?" if(pose>7.5){float k71=0.5+0.5*sin(uT*10.0+ph*3.0);ang=pose<8.5?vec4(mix(0.34,-0.10,k71),0.62,mix(-0.05,-0.50,k71),1.25):vec4(mix(2.40,2.92,k71),0.22,mix(0.10,0.48,k71),0.0);}":"",/* [giro 1734] braccetto · mani giunte · pugno · braccia aperte */
        G16?" float hp=fract(ph*5.37+va*0.291);if(pose<0.5){if(hp<0.24)ang=vec4(0.10,0.32,-1.05,1.30);else if(hp<0.40)ang=vec4(0.30,-0.12,-0.42,0.30);else if(hp<0.40+0.13*inT&&sd>0.0&&sit<0.5)ang=vec4(2.60+0.25*sin(uT*2.2+ph),0.35,0.25,0.0);else ang=vec4(0.07+0.16*hp,0.05+0.25*hp,0.0,0.25+0.5*hp);}":"",/* [giro 1670] a riposo: conserte · in tasca · pugno alzato (piu' spesso dove si canta) · lungo i fianchi */
        _g1730()?" if(isFlag>0.5&&sd>0.0)ang=vec4(2.45+0.42*sin(uT*3.4+ph*9.0),0.20,-0.35+0.25*sin(uT*3.4+ph*9.0-0.7),0.0);":" if(isFlag>0.5&&sd>0.0)ang=vec4(2.45,0.20,-0.35,0.0);",/* [giro 1730] ognuno sventola la sua, non tutte alla stessa inclinazione */
        _R2398?" if(isFlag>0.5&&sd>0.0&&desp>0.5)ang=vec4(1.05,0.25,0.10,0.10);":"",/* [giro 2398] gol subito: la bandierina si abbassa */
        G72?" if(w72>0.001){vec4 g72=cheer>0.5?mix(fe72(qa72,sd,L72,t72),fe72(qb72,sd,L72,t72),m72):mix(de72(qa72,sd,L72,t72),de72(qb72,sd,L72,t72),m72);if(isFlag<0.5||sd<0.0)ang=mix(ang,g72,w72);}":"",
        _g2705&&G72?" {float n5=floor(iC.z*0.5+0.01),vi5=sd>0.0?mod(n5,2.0):step(1.5,n5),bra5=pose>3.5&&pose<4.5?1.0-w72:0.0;"+
          "if(w72>0.001&&cheer>0.5&&sd*L72>0.0)bra5+=w72*mix(step(0.50,qa72)*step(qa72,0.64),step(0.50,qb72)*step(qb72,0.64),m72);"+
          "if(isFlag>0.5&&sd>0.0)bra5=0.0;if(bra5>0.001)ang=mix(ang,vi5>0.5?vec4(1.50,-0.42,0.06,0.62):vec4(2.50+0.22*sin(uT*7.0+ph*5.0),0.35,0.12,0.25),bra5);}":"",
        G75?" if(k75>0.001&&isFlag<0.5&&isUmb<0.5){float t75=fract(q75*13.0);ang=mix(ang,t75<0.62?vec4(mix(2.92,2.40,uK75.z),0.22,mix(0.48,0.10,uK75.z),0.0):(t75<0.80?vec4(2.75,0.20,0.15,0.0):(sd>0.0?vec4(2.50+0.35*uK75.w,0.45,0.0,0.35):ang)),k75);}if(suona>0.5)ang=iB.z<2.5?bT75(sd,fract(va*0.5)<0.25?uK75.xy:uK75.yx,mix(uB75.y,uB75.x,isH)):bC75(sd,uK75.x,mix(uB75.y,uB75.x,isH));":"",
        " if(isUmb>0.5&&sd>0.0)ang=vec4(0.25,0.85,0.20,1.10);",
        " vec3 S=vec3(sd*0.205,1.38,0.0);",
        " if(aArm.y<1.5){p499=S+rA499(p499-S,sd,ang.x,ang.y);nn499=rA499(nn499,sd,ang.x,ang.y);}",
        " else{vec3 E0=S+vec3(0.0,-0.30,0.0);vec3 E=S+rA499(vec3(0.0,-0.30,0.0),sd,ang.x,ang.y);p499=E+rA499(p499-E0,sd,ang.x+ang.z,ang.y+ang.w);nn499=rA499(nn499,sd,ang.x+ang.z,ang.y+ang.w);}",
        "}",
        G16?(G75?"if(suona<0.5)":"")+"p499.xz*=0.92+0.26*fract(ph*2.13+va*0.41);p499.z+="+(G75?"(1.0-suona)*":"")+"0.10*(fract(ph*3.3)-0.4)*smoothstep(0.7,1.5,p499.y);":"",
        "p499*=keep*(1.0-0.34*isChild);",
        /* il corpo segue il gesto: (avanti, di lato, girato); a riposo in curva dondola chi canta e qualcuno si volta verso il vicino */
        G72?"vec3 b72=w72>0.001?w72*(cheer>0.5?mix(co72(qa72,L72,t72),co72(qb72,L72,t72),m72):mix(cd72(qa72,L72,t72),cd72(qb72,L72,t72),m72)):vec3(0.0);if(hot<0.5&&vip<0.5&&sc31<0.5)b72=vec3(0.0,0.09*step(0.45,inT)*(1.0-sit)*sin(uT*2.1+ph*0.6),L72*0.8*smoothstep(0.80,0.88,rr)*smoothstep(-0.3,0.3,sin(uT*0.35+ph*5.0)));"+(G75?"if(suona>0.5)b72=vec3(0.0);":"")+
          "{float h72=max(0.0,p499.y-0.85),a72=b72.x,l72=b72.y;p499.z+=h72*sin(a72);p499.x+=h72*sin(l72);p499.y-=h72*(2.0-cos(a72)-cos(l72));if(aReg>1.5&&aArm.y<0.5&&p499.y>1.3&&a72>0.0)p499.z+=(p499.y-1.35)*a72*0.8;}":"",
        "float jy=(fract(ph*7.13+va*0.173)-0.5)*0.5;"+(G72?"jy+=b72.z;":"")+(G75?"if(suona>0.5)jy=iB.z>2.5?gC75(uB75.z)*mix(uB75.y,uB75.x,isH):0.0;":"")+"float cj=cos(jy),sj=sin(jy);",
        "p499=vec3(p499.x*cj+p499.z*sj,p499.y+dy,-p499.x*sj+p499.z*cj);nn499=vec3(nn499.x*cj+nn499.z*sj,nn499.y,-nn499.x*sj+nn499.z*cj);",
        "vec3 pc=mix(vec3(0.24,0.28,0.38),vec3(0.20,0.20,0.25),fract(va*0.37));",
        "float rg=aReg;vCol499=rg<0.5?pc:(rg<1.5?cSh:(rg<2.5?cSk:(rg<3.5?mix(cHa,cAu,isCap):cAu)));",
        G16?"vP1670=vec4(position,aReg);vAu1670=cAu;vTy1670=floor((mod(iB.w,0.5)-0.02)/0.05+0.5);float ao1670=mix(0.30,1.0,smoothstep(0.50+sit*0.35,1.30,p499.y));if(kd<0.5)vCol499*=aReg>1.5&&aArm.y<0.5?mix(0.72,1.0,smoothstep(1.46,1.58,position.y)):ao1670;if(vip>0.5)vTy1670=9.0;":"",/* ombra della fila davanti e del mento */
        G36?"vHa36=vec4(mix(cHa,cAu,isCap),isChild>0.5?0.5:0.05+0.9*fract(ph*8.31+va*0.373));vBo36=pose>7.5?0.35:(pose>2.5&&pose<3.5?0.55:(pose>0.5&&pose<1.5||pose>3.5&&pose<4.5||pose>5.5?0.55+0.45*sin(uT*6.0+ph*9.0):step(0.45,inT)*max(0.0,0.6*sin(uT*3.1+ph*7.0))));":"",/* [giro 2536] chi canta o esulta ha la bocca aperta */
        G37?"if(aArm.y>1.5&&aReg>1.5&&aReg<2.5)vAu1670=cSh*ao1670;if(aArm.y>0.5&&aArm.y<1.5)vP1670.w=1.3;":"",
        "vBi4=iB.x>0.5?uBiH:uBiO;vec3 objectNormal=nn499;"].join("\n")).replace("#include <begin_vertex>","vec3 transformed=p499;");
      sh.uniforms.uBiH=_biU2704[0];sh.uniforms.uBiO=_biU2704[1];sh.vertexShader="uniform vec3 uBiH;uniform vec3 uBiO;varying vec3 vBi4;\n"+sh.vertexShader;/* [giro 2704] */
      /* [giro 3286 · PO-3513 — rosso __CPM_NO_G3286] L'ASTA DELLA BANDIERINA. Il telo comincia 20 cm oltre il pugno e senza asta stava per aria, staccato dalla mano (si vedeva
         all'arrivo del pullman). Nessun triangolo in piu': a chi porta la bandierina l'anello della sciarpa, che lui non ha, diventa l'asta nel pugno (aA86, P86, aR86 = aArm, position, aReg). */
      if(_g3286()&&G16){const X=sh.vertexShader.split("void main() {"),c=t=>t.replace(/\baArm\b(?!;)/g,"aA86").replace(/\baReg\b(?!;)/g,"aR86").replace(/vec3\(position\)/g,"P86").replace("vec4(position,","vec4(P86,");
        sh.vertexShader=X[0]+"vec3 aA86,P86;float aR86;\nvoid main() {\naA86=aArm;P86=position;aR86=aReg;if(aArm.z>0.5&&aArm.z<1.5&&iA.x>21.5&&iA.x<23.5){aA86=vec3(1.0,2.0,2.0);P86=vec3(0.205+0.016*sign(position.x),position.y>1.42?0.86:0.26,0.016*sign(position.z));aR86=4.5;}\n"+c(X[1]);}
      sh.fragmentShader="#define K499 1.0\nvarying vec3 vBi4;varying vec3 vCol499;\n"+(G16?"varying vec4 vP1670;varying vec3 vAu1670;varying float vTy1670;\n":"")+(G36?"varying vec4 vHa36;varying float vBo36;\n":"")+sh.fragmentShader.replace("#include <map_fragment>",G16?[
        "vec3 c16=vCol499;if(vP1670.w>0.5&&vP1670.w<"+(G37?"1.1":"1.5")+"&&abs(vP1670.x)<0.2){float ty=vTy1670,ax=abs(vP1670.x),y=vP1670.y;float k16=max(vCol499.r,max(vCol499.g,vCol499.b));",
        " vec3 bi=vBi4*clamp((y-0.55)*1.5,0.3,1.0);vec3 te=vAu1670*clamp((y-0.55)*1.5,0.3,1.0);",
        G41?" if(ty<0.5)c16=(y>1.438)?bi:c16;":" if(ty<0.5)c16=y>1.41?bi:c16;",/* colletto */
        " else if(ty<1.5)c16=(y>1.10&&y<1.22)?bi:c16;",/* fascia sul petto */
        " else if(ty<2.5)c16=mod(ax+0.03,0.12)<0.05?bi:c16;",/* righe */
        " else if(ty<3.5)c16=(ax<0.055)?te:c16;",/* bianca col colore al centro */
        " else if(ty<4.5)c16=(ax<0.035+0.07*smoothstep(0.85,1.42,y))?te:c16*(ax<0.125?1.25:1.0);",/* giacca aperta sulla maglia */
        " else if(ty<5.5)c16=(ax<0.10&&y>0.86&&y<1.0)?c16*0.7:c16;",/* felpa: tasca */
        G41?" else if(ty<6.5)c16*=0.60+0.48*sin(3.14159*fract(y/0.13));":" else if(ty<6.5)c16*=mod(y,0.13)<0.03?0.62:1.0;",/* piumino: trapunte */
        " else if(ty<7.5)c16*=ax<0.012?0.55:1.0;"+(G41?"if(vP1670.z>0.0){float x=vP1670.x,f41=1.0-smoothstep(0.011,0.024,fwidth(y));if(ty<2.5){c16=mix(c16,ty>1.5?te*0.7:bi,0.9*f41*(1.0-step(0.019,length(vec2(x-0.075,(y-1.315)*0.85)))));if(ty<0.5)c16=mix(c16,bi,0.85*f41*step(ax,0.088)*step(abs(y-1.20),0.020)*step(0.30,fract(x*43.0))*step(0.16,abs(fract(x*21.5+floor((y-1.18)*75.0)*0.37)-0.5)));}"/* stemma e sponsor */
        +"else if(ty>3.5&&ty<4.5){float b41=abs(ax-(0.035+0.07*smoothstep(0.85,1.42,y)));c16*=1.0-0.45*(1.0-smoothstep(0.004,0.012,b41));}else if(ty>4.5&&ty<5.5){c16*=1.0-0.30*smoothstep(1.385,1.41,y);c16=mix(c16,vec3(0.75),0.7*f41*step(abs(ax-0.030),0.005)*step(1.22,y)*step(y,1.39));}else if(ty>6.5&&ty<7.5)c16*=(mod(x+0.01,0.062)<0.022?0.70:1.0)*(mod(y,0.062)<0.022?0.74:1.0);}"/* risvolti, lacci del cappuccio, quadri */
        +"c16*=1.0-0.28*smoothstep(1.405,1.455,y);"/* ombra del mento */
        +"c16*=(1.06-0.42*smoothstep(0.06,0.20,ax))*(0.90+0.10*smoothstep(1.10,1.34,y));":"")+"}",/* camicia: abbottonatura */
        (_g3286()?"if(vP1670.w>4.2)c16=vec3(0.86,0.83,0.78);else ":"")+"if(vP1670.w>3.5){float y=vP1670.y,x=vP1670.x;if(y<0.7)c16=((y>0.385&&y<0.475)?vBi4*0.975:c16)*(0.80+0.20*sin(x*17.0+vP1670.y*3.0));else if(y<1.6)c16=mod(x+0.03,0.09)<0.035?vBi4*0.90:c16;else c16*=0.72+0.28*step(0.0,sin(atan(x,vP1670.z-0.08)*4.0));}",/* bandierina a bande con la piega, sciarpa a righe, spicchi dell'ombrello */
        G36?VISO2536+(G41?VISO4143:""):"",G37?MANI2537:"",G41&&G36?"c16=pow(max(c16,vec3(0.0)),vec3(mix(0.76,1.0,uLu36)));":"","diffuseColor.rgb*=c16*K499;"].join("\n"):"diffuseColor.rgb*=vCol499*K499;");
      if(G36){sh.uniforms.uLu36=U.uLu36;sh.fragmentShader="uniform float uLu36;\n"+sh.fragmentShader.replace("#include <envmap_fragment>",LUCE2536);}
    };
    mat.customProgramCacheKey=()=>"n"+(G16?"folla1670":"folla499")+(_g1730()?"b":"")+(_R2471?"i":"")+(_R2472?"t":"")+(G36?"v":"")+(G37?"m":"")+(G72?"p":"")+(G75?"r":"")+(G41?"q":"");
    _biU2704=_bi2704();
    const triB=(base.userData.pieno41||base.index.count)/3,triA=baseA.index.count/3,nv=base.attributes.position.count;
    /* A SPICCHI, in partita e nella serata: misurato (out/g499/vista.mjs) che in un highlight il quadro contiene il 3-8% dei tifosi
       sul telefono e il 13-27% sul PC, quindi la folla si divide in 24 spicchi d'angolo attorno al centro del campo, ognuno con la sua
       sfera: three scarta quelli fuori dal quadro e i vertici dei tifosi che non si vedono non si calcolano. Accanto a ogni spicchio,
       se qualcuno li porta, gli accessori (mesh «folla499-acc», solo quei tifosi). Le mesh dei corpi si chiamano «folla129» (una
       istanza per tifoso: i guardiani contano la folla sommandole). */
    /* [giro 1193 · PO-1419] una folla stesa lungo una VIA (parata) non sta attorno a un centro: gli spicchi d'angolo diventavano fette lunghe
       fino all'orizzonte e il quadro ne disegnava 3 da 350-540 tifosi (120 mila triangoli). Con o.binZ la folla si divide a tratti di via per
       lato (x<0 / x>=0): three scarta i tratti fuori dal quadro. Senza o.binZ: i 24 spicchi d'angolo di prima. */
    const _bz=o.binZ>0?+o.binZ:0;let _z0=0,_nz=0;if(_bz){let a=1e9,b=-1e9;for(let k=0;k<n;k++){const z=L[k].z;if(z<a)a=z;if(z>b)b=z;}_z0=a;_nz=Math.max(1,Math.ceil((b-a+1e-6)/_bz));}
    const NB=_bz?2*_nz:o.spicchi3925>0?o.spicchi3925|0:24/* [giro 3925] nella presentazione spicchi piu' stretti: di piu' escono dal quadro o stanno dietro la parete */,bins=[];for(let b=0;b<NB+(o.prato3773?2:0);b++)bins.push([]);/* [giro 3773] chi sta alle transenne ha i suoi due gruppi: negli spicchi degli spalti li allargava fino al centro del campo e nessuno spicchio usciva piu' dal quadro */
    for(let k=0;k<n;k++){const e=L[k];if(e.p73){bins[NB+e.p73-1].push(k);continue;}if(_bz){bins[(e.x<0?0:_nz)+Math.min(_nz-1,Math.max(0,((e.z-_z0)/_bz)|0))].push(k);continue;}const a=Math.atan2(e.z,e.x)/(Math.PI*2)+0.5;bins[Math.min(NB-1,Math.max(0,(a*NB)|0))].push(k);}
    pezzi2538.length=0;const G=new THREE.Group();G.name="folla499";G.userData.forma499="3d";
    const sub=(arr,st,ids,T)=>{const o2=new T(ids.length*st);for(let i=0;i<ids.length;i++)for(let c=0;c<st;c++)o2[i*st+c]=arr[ids[i]*st+c];return o2;};
    const mkSub=(bg,ids,nome)=>{const m=ids.length,geo=bg.clone();
      geo.setAttribute("iA",new THREE.InstancedBufferAttribute(sub(iA,4,ids,Float32Array),4));geo.setAttribute("iB",new THREE.InstancedBufferAttribute(sub(iB,4,ids,Float32Array),4));geo.setAttribute("iC",new THREE.InstancedBufferAttribute(sub(iC,4,ids,Float32Array),4));
      geo.setAttribute("cSh",new THREE.InstancedBufferAttribute(sub(cSh,3,ids,Uint8Array),3,true));geo.setAttribute("cSk",new THREE.InstancedBufferAttribute(sub(cSk,3,ids,Uint8Array),3,true));
      geo.setAttribute("cHa",new THREE.InstancedBufferAttribute(sub(cHa,3,ids,Uint8Array),3,true));geo.setAttribute("cAu",new THREE.InstancedBufferAttribute(sub(cAu,3,ids,Uint8Array),3,true));
      let cx=0,cy=0,cz=0;for(const k of ids){cx+=L[k].x;cy+=L[k].y;cz+=L[k].z;}cx/=m;cy/=m;cz/=m;let r=0;for(const k of ids){const e=L[k];r=Math.max(r,Math.hypot(e.x-cx,e.y-cy,e.z-cz));}
      geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,cy+1,cz),r+3);
      const im=new THREE.InstancedMesh(geo,mat,m);im.count=m;im.name=nome;im.userData.forma499="3d";im.frustumCulled=true;
      im.instanceMatrix.array.set(sub(MAT,16,ids,Float32Array));im.instanceMatrix.needsUpdate=true;G.add(im);if(nome==="folla129")pezzi2538.push([geo,ids]);
      const dv=bg.userData.davanti2258;if(dv){/* [giro 2258] */const Q=new Float32Array(m*4),E=im.instanceMatrix.array,tot=bg.userData.pieno41||geo.index.count,lod=bg.userData.lod41,w=new THREE.Vector3(),iv=new THREE.Matrix4();
        for(let i=0;i<m;i++){const o=i*16,fx=E[o+8],fz=E[o+10],l=Math.hypot(fx,fz)||1;Q[i*4]=E[o+12];Q[i*4+1]=E[o+14];Q[i*4+2]=fx/l;Q[i*4+3]=fz/l;}
        im.onBeforeRender=(re,sc,cam)=>{let ok=!_pieno2258()&&!!cam.isPerspectiveCamera;if(ok){w.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(iv.copy(im.matrixWorld).invert());
            for(let i=0;i<m;i++){const o=i*4,dx=w.x-Q[o],dz=w.z-Q[o+1],d=dx*Q[o+2]+dz*Q[o+3];if(d<1||d*d<0.41*(dx*dx+dz*dz)||w.y-E[i*16+13]>1.4*d){ok=false;break;}}}
          if(lod&&!_pieno2258()&&cam.isPerspectiveCamera){/* [giro 4143] sotto ~45 punti d'altezza il corpo leggero non si distingue */if(!ok)w.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(iv.copy(im.matrixWorld).invert());let mi=1e9;for(let i=0;i<m;i++){const o=i*4,dx=w.x-Q[o],dz=w.z-Q[o+1],dy=w.y-E[i*16+13],d=dx*dx+dz*dz+dy*dy;if(d<mi)mi=d;}
            const lim=LONTANO4143/Math.tan((cam.getEffectiveFOV?cam.getEffectiveFOV():cam.fov)*Math.PI/360);if(mi>lim*lim){geo.setDrawRange(tot,ok?lod[0]:lod[1]);return;}}
          geo.setDrawRange(0,ok?dv:tot);};}};
    let nAcc=0,nSp=0,nL=0;const baseL=o.lontani2559>0&&n>6000?_folla499Geo(false,true):null,_yL=baseL?L.slice(0,n).map(e=>e.y).sort((a,b)=>a-b)[Math.floor(n*(1-o.lontani2559))]:0;/* [giro 2559] le file alte coi tifosi leggeri */
    for(const ids of bins){if(!ids.length)continue;if(baseL){const a=ids.filter(k=>L[k].y<=_yL),z=ids.filter(k=>L[k].y>_yL);if(a.length)mkSub(base,a,"folla129");if(z.length){mkSub(baseL,z,"folla129");nL+=z.length;}}else mkSub(base,ids,"folla129");nSp++;
      const ia=[];for(const k of ids){const va=iA[k*4];if(va>17.5&&va<26.5)ia.push(k);}if(ia.length){mkSub(baseA,ia,"folla499-acc");nAcc+=ia.length;}}
    base.dispose();baseA.dispose();if(baseL)baseL.dispose();
    return {im:G,tri:+((n*triB+nAcc*triA)/Math.max(1,n)).toFixed(1),triTot:n*triB+nAcc*triA-nL*(triB-24),nv,sp:nSp,mat,tex:[]};};
  const forma=o.forma==="3d"?"3d":"sagome";
  let cur=null;try{cur=forma==="3d"?mk3d():mkSagome();}catch(e){try{if(typeof window!=='undefined')window.__CPM_FOLLA499_ERR=String(e&&e.message||e);}catch(_e){}cur=mkSagome();}
  const im=cur.im;scene.add(im);
  let slots=0,occ=0;for(const k in per){slots+=per[k].slots;occ+=per[k].occ;}
  let sig=0;for(let k=0;k<n;k++){const e=L[k];sig=(sig*31+((e.x*100)|0)+((e.z*100)|0)*7+iA[k*4]*13+((iA[k*4+1]*1000)|0))|0;}/* firma del determinismo (guardiano folla) */
  /* [giro 3398 · PO-3625] LA FOLLA NON TIENE IN MEMORIA LA SCENA CHIUSA. Il testimone window.__CPM_FOLLA129 portava due funzioni (giri 2704 e 2705) che si
     tirano dietro la scena intera: chiusa la serata, o un'altra scena con lo stadio, restava viva fino allo stadio dopo. Servono solo a due controlli, che le
     chiedono con __CPM_FOLLA_FN3398. Rosso __CPM_NO_G3398, guardiano memoria-2560. */
  const _fn3398=typeof window!=='undefined'&&!!(window.__CPM_NO_G3398||(_CPM_TEST&&window.__CPM_FOLLA_FN3398));
  const info={sig,n,slots,occ,ratio:slots?+(occ/slots).toFixed(4):0,dens:o.dens,per,capacity:o.capacity,fill:o.fill,awayFill:o.awayFill,planes:planes.length,
    g1670:G16?1:0,g2705:_g2705?{vicini:nVicini2705,gente:n}:null,corpi2705:_fn3398?()=>({m:Array.from(MAT.subarray(0,n*16)),c:Array.from(iC.subarray(0,n*4)),su:L.map(e=>e.tam||e.st.vip||e.st.steward?1:0)}):null,vestiti:(()=>{const c=[0,0,0,0,0,0,0,0];if(G16)for(let k=0;k<n;k++)if(iA[k*4]<29.5)c[Math.max(0,Math.min(7,Math.round(((iB[k*4+3]%0.5)-0.02)/0.05)))]++;return c;})(),
    forma:im.userData.forma499,triIst:cur.tri,tri:cur.triTot||n*cur.tri,atlas:cur.tex.length?AT.cv.width+"x"+AT.cv.height:null,spicchi:cur.sp||1,gpuMB:+(((cur.tex.length?AT.cv.width*AT.cv.height*4*1.333*2:0)+n*(64+48+36)+(cur.nv?cur.nv*32*(cur.sp||1)*2:0))/1048576).toFixed(1),buildMs:+(((typeof performance!=='undefined'?performance.now():0)-_t0)).toFixed(1)};
  if(_CPM_TEST&&typeof window!=='undefined')info.tifi2704=o.tifi2704||null;info.secondi2704=_biU2704?_biU2704.map(u=>u.value.toArray().map(v=>+v.toFixed(2))):null;if(_fn3398)info.abiti2704=(casa,osp)=>{const O={};for(const e of L){if(!e.st||e.st.vip||e.st.steward||!e.st.cloth)continue;const k=e.ob.key,q=(O[k]=O[k]||{casa:0,osp:0,sbagliati:0,z:[0,0]}),isH=!!e.st.isH;q[isH?'casa':'osp']++;if(!e.st.team&&e.st.nudo2704&&distTifo2704(e.st.nudo2704,isH?osp:casa)<30&&distTifo2704(e.st.nudo2704,isH?casa:osp)>=30)q.sbagliati++;}return O;};/* [giro 2704] solo banco: chi siede dove e coi colori di chi */
  try{if(typeof window!=='undefined')window.__CPM_FOLLA129=info;}catch(_e){}
  info.sciarpate1731=sciarpate.length;info.tolti2673=tolti2673;
  if(rete1735.length){/* la rete: una striscia sulla pendenza, alta 2,1, trama disegnata */
    const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');x.strokeStyle='rgba(235,240,246,0.85)';x.lineWidth=2;for(let i=0;i<=64;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.moveTo(0,i);x.lineTo(64,i);x.stroke();}x.fillStyle='rgba(240,244,248,0.95)';x.fillRect(0,0,64,5);
    const tx=new THREE.CanvasTexture(cv);tx.wrapS=THREE.RepeatWrapping;const pos=[],uv=[],ix=[];
    for(const P of rete1735){const b0=pos.length/3;let s=0;P.forEach((p,i)=>{if(i)s+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2]);pos.push(p[0],p[1]-0.1,p[2],p[0],p[1]+2.0,p[2]);uv.push(s/2,0,s/2,1);if(i&&Math.abs(p[1]-P[i-1][1])<2.2){const a=b0+i*2;ix.push(a-2,a-1,a,a-1,a+1,a);}});}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
    const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0.75,side:THREE.DoubleSide,depthWrite:false}));m.name='rete1735';m.raycast=()=>{};scene.add(m);}
  info.ospiti1735={steward:nSt1735,vuoti:nVuoti1735,scale:nScale1735,reti:rete1735.length};
  /* [giro 1732] i posti occupati delle curve [x,y,z,yaw]: li usano i cartoncini della coreografia */
  const posti={};if((_g1732()||_g1733())&&o.sciarpate)for(const k of ['curvaSud','curvaNord','lati']){const A=L.filter(e=>(k==='lati'?!/^curva/.test(e.ob.key):e.ob.key===k)&&!e.st.vip&&!e.tam);const F=new Float32Array(A.length*4);A.forEach((e,i)=>F.set([e.x,e.y,e.z,e.yaw],i*4));posti[k]=F;}for(const k in vuoti2402)posti[k+'V']=new Float32Array(vuoti2402[k]);
  /* [giro 2538] CHI REGGE LA BANDIERA: il tifoso libero piu' vicino a (x,y,z), entro `max`, si alza a braccia alte; torna il punto del suo pugno
     [x, y, z] (s = -1 sinistro, 1 destro), o null. Le teste, i vestiti e il numero dei tifosi non cambiano. */
  const presi2538=new Set(),impugna2538=(x,y,z,max,s)=>{let q=-1,dq=max*max;for(let k=0;k<n;k++){const e=L[k],dx=e.x-x,dy=(e.y-y)*1.6,dz=e.z-z,d=dx*dx+dy*dy+dz*dz;if(d<dq&&!e.sc31&&!e.tam&&!e.st.vip&&!e.st.steward&&iA[k*4]<17.5&&!presi2538.has(k)){dq=d;q=k;}}
    if(q<0)return null;presi2538.add(q);iB[q*4+1]=0;iC[q*4+3]+=2;
    for(const [g,ids] of pezzi2538){const i=ids.indexOf(q);if(i<0)continue;for(const [nm,A,c] of [["iB",iB,1],["iC",iC,3]]){const a=g.getAttribute(nm);a.array[i*4+c]=A[q*4+c];a.needsUpdate=true;}break;}
    if(!pezzi2538.length&&im.geometry)for(const nm of ["iB","iC"]){const a=im.geometry.getAttribute(nm);if(a)a.needsUpdate=true;}
    const e=L[q],sc=0.93+e.r2*0.12,ph=iA[q*4+1],jy=(((ph*7.13+iA[q*4]*0.173)%1+1)%1-0.5)*0.5,w=e.yaw+jy,gr=0.92+0.26*(((ph*2.13+iA[q*4]*0.41)%1+1)%1),hx=s*0.40*gr*sc,hz=(0.16*gr+0.10*(((ph*3.3)%1+1)%1-0.4))*sc;/* la posa «braccia al cielo» del vertex shader, al centro del palmo */
    return [e.x+hx*Math.cos(w)+hz*Math.sin(w),e.y-0.04+1.97*sc,e.z-hx*Math.sin(w)+hz*Math.cos(w),e.x,e.y,e.z,e.yaw];};
  info.tamburini2675=tamburini.length;const res={mesh:im,U,info,sciarpate,tamburini,posti,impugna2538,mat:cur.im.material||cur.mat};/* mat: il materiale da tingere (la serata lo scurisce, K_FOLLA225) */
  /* [giro 499] DECLASSAMENTO: i corpi 3D lasciano il posto alle sagome sugli STESSI posti, con le STESSE uniform (chi tiene U non se ne
     accorge) e lo stesso fattore di colore; la mesh 3D si smonta subito (geometria e materiale). Una volta sola. */
  res.aSagome=(nuove)=>{if(res.mesh.userData.forma499!=="3d"&&!nuove)return false;if(nuove){_F129_ATLAS=null;AT=null;}/* [giro 3907] atlante ridisegnato da capo */const old=res.mesh;const nu=mkSagome();
    try{nu.im.material.color.copy(cur.mat.color);}catch(_e){}/* sagome nate dal declassamento: stessa tinta dei corpi */
    if(old.parent)old.parent.add(nu.im);else scene.add(nu.im);if(old.parent)old.parent.remove(old);
    try{old.traverse(x=>{if(x.geometry)x.geometry.dispose();});cur.mat.dispose();}catch(_e){}
    res.mesh=nu.im;res.mat=nu.im.material;info.forma="sagome";info.declassata=true;info.triIst=2;info.tri=n*2;info.atlas=AT.cv.width+"x"+AT.cv.height;
    try{if(typeof window!=='undefined')window.__CPM_FOLLA129=info;}catch(_e){}return true;};
  /* [giro 3907 · PO-4134] LA STESSA FOLLA SENZA ISTANZE: per il telefono che, fuori dalla partita, non disegna gli strati a istanze (serata, src/16). Stessi posti,
     stesse persone, stesso atlante, stesse uniform: ogni tifoso porta nei suoi quattro vertici i dati che prima stavano nell'istanza. Un disegno, ~8 MB su 19 mila. */
  res.aIntera=()=>{if(res.mesh.userData.intera3907||!n)return false;const old=res.mesh,s=mkSagome(),g0=s.im.geometry,m0=s.im.material,g=new THREE.BufferGeometry();
    const pos=g0.attributes.position.array,nor=g0.attributes.normal.array,uv=g0.attributes.uv.array,ix=g0.index.array;
    const rip=(st,T,f)=>{const o=new T(n*4*st);for(let k=0;k<n;k++)for(let v=0;v<4;v++)f(o,(k*4+v)*st,k,v);return o;},cop=(A,st)=>rip(st,A.constructor,(o,i,k)=>{for(let c=0;c<st;c++)o[i+c]=A[k*st+c];}),dav=(A,st)=>rip(st,Float32Array,(o,i,k,v)=>{for(let c=0;c<st;c++)o[i+c]=A[v*st+c];});
    g.setAttribute("position",new THREE.BufferAttribute(dav(pos,3),3));g.setAttribute("normal",new THREE.BufferAttribute(dav(nor,3),3));g.setAttribute("uv",new THREE.BufferAttribute(dav(uv,2),2));
    for(const [q,a] of [["iA",iA],["iB",iB],["iC",iC]])g.setAttribute(q,new THREE.BufferAttribute(cop(a,4),4));for(const [q,a] of [["cSh",cSh],["cSk",cSk],["cHa",cHa],["cAu",cAu]])g.setAttribute(q,new THREE.BufferAttribute(cop(a,3),3,true));
    g.setAttribute("mIa",new THREE.BufferAttribute(rip(4,Float32Array,(o,i,k)=>{o[i]=MAT[k*16+12];o[i+1]=MAT[k*16+13];o[i+2]=MAT[k*16+14];o[i+3]=MAT[k*16+5];}),4));g.setAttribute("mIb",new THREE.BufferAttribute(rip(2,Float32Array,(o,i,k)=>{o[i]=MAT[k*16];o[i+1]=MAT[k*16+8];}),2));
    const I=new Uint32Array(n*ix.length);for(let k=0;k<n;k++)for(let j=0;j<ix.length;j++)I[k*ix.length+j]=k*4+ix[j];g.setIndex(new THREE.BufferAttribute(I,1));
    const f0=m0.onBeforeCompile,k0=m0.customProgramCacheKey();m0.onBeforeCompile=sh=>{f0(sh);sh.vertexShader="#define USE_INSTANCING\nattribute vec4 mIa;attribute vec2 mIb;\n#define instanceMatrix mat4(vec4(mIb.x,0.0,-mIb.y,0.0),vec4(0.0,mIa.w,0.0,0.0),vec4(mIb.y,0.0,mIb.x,0.0),vec4(mIa.xyz,1.0))\n"+sh.vertexShader;};m0.customProgramCacheKey=()=>k0+"x";
    try{m0.color.copy(res.mat.color);}catch(_e){}const m=new THREE.Mesh(g,m0);m.frustumCulled=false;m.name="folla129";m.userData.forma499="sagome";m.userData.intera3907=true;g0.dispose();
    const pa=old.parent||scene;pa.add(m);pa.remove(old);try{old.traverse(x=>{if(x.geometry)x.geometry.dispose();});res.mat.dispose();}catch(_e){}
    res.mesh=m;res.mat=m0;info.forma="sagome";info.intera3907=true;info.triIst=2;info.tri=n*2;return true;};
  try{if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&typeof window!=='undefined')window.__CPM_FOLLA499_RES=res;}catch(_e){}/* solo banco: la sonda accende/spegne la folla */
  return res;
}

/* [giro 1730 · PO-1957 — Antonio 23/12 «migliora bandiere, sciarpe, tifosi e coreografie!». Rosso __CPM_NO_G1730] BANDIERE DI STOFFA.
   Prima ogni bandiera era un rettangolo rigido che girava attorno a un'asta ferma, tutte della stessa taglia, in file regolari, e costava
   due disegni (asta + telo): 100-200 disegni a partita per il tifo. Ora una sola geometria (telo a maglia fitta + asta) e' ripetuta per
   istanza: l'asta oscilla dal piede (le mani del tifoso), il telo la segue, si gonfia, si piega e cambia lato quando la mano torna
   indietro; l'ombra delle pieghe viene dalla pendenza dell'onda. Tutto nel vertex shader: zero lavoro per bandiera a ogni fotogramma.
   La tela dei disegni e' UNA (bandiere di casa, ospiti e sciarpe). La scritta si legge sempre dritta (il rovescio si specchia).
   lista: {x,y,z,yaw,w,h,asta,cella:[u,v,du,dv],amp,vel,fase,casa,tono}. Le stoffe si dividono per `gruppo` (una mesh ciascuno, con
   sfera e scatola VERE, cosi' three scarta le curve fuori quadro e i controlli del tunnel misurano il posto giusto). */
const _g1730=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1730);
const _g1732=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1732);
const _g1731=()=>_g1730()&&!(typeof window!=='undefined'&&window.__CPM_NO_G1731);
/* [giro 1737 · PO-1964 — rosso __CPM_NO_G1737] IL TIFO FUORI DALLA PARTITA. Serata di presentazione e parata avevano la folla della partita ma nessuna
   stoffa: qui le stesse bandiere e le stesse sciarpe (stoffe1730) sui posti veri di quella folla, nei colori del club.
   P = posti [x,y,z,yaw]; o = {club, bandiere, sciarpe, seme, luce, periodo (via che si ripete), vicino:[a,b] (chi e' attaccato all'obiettivo sparisce)} */
function _g1737(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1737);}
/* [giro 2757 · PO-2984 — rosso __CPM_NO_G2757] o.vivi = la scena sviluppa il colore (ACES + uscita sRGB) ma le stoffe restavano fuori dalla conversione: la tela, gia'
   in sRGB, veniva schiarita un'altra volta e il bianco finiva grigio, il celeste quasi bianco. Qui i colori escono come sono dipinti. */
function _g2757(){return !(typeof window!=='undefined'&&window.__CPM_NO_G2757);}
function _vivi2757(m,luce){const o=m.onBeforeCompile,k=m.customProgramCacheKey;m.toneMapped=false;m.onBeforeCompile=(sh,r)=>{o(sh,r);sh.fragmentShader=sh.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=pow(clamp(diffuseColor.rgb*"+luce.toFixed(3)+",0.0,1.0),vec3(2.2));\n#include <color_fragment>");};
  m.customProgramCacheKey=()=>k()+"-2757";m.needsUpdate=true;}
function tifo1737(parent,P,o){
  const N=(P&&P.length||0)>>2;if(N<12)return null;const cl=o.club||{},nm=(typeof nomeCorto296==='function'&&nomeCorto296({n:String(cl.n||'')}))||String(cl.n||'');
  const q={c1:cl.c||'#6c1f2e',c2:cl.c2||'#f5f5f5',sigla:String(cl.a||'').toUpperCase(),nome:nm.length<=12?nm:String(cl.a||'').toUpperCase()},AT=atlante1730(q,q);
  let h=((o.seme|0)^0x1737)>>>0;const R=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296;},LB=[],LS=[],per=o.periodo||0;
  let z0=1e9,yT=-1e9;for(let i=0;i<N;i++){z0=Math.min(z0,P[i*4+2]);yT=Math.max(yT,P[i*4+1]);}yT=yT>4?yT-4.2:1e9;/* sotto la copertura solo aste corte */
  const dentro=i=>!per||(P[i*4+2]-z0>=8&&P[i*4+2]-z0<8+per);
  /* [giro 2674 · PO-2901 — rosso __CPM_NO_G2674] ANCHE FUORI DALLA PARTITA LA STOFFA STA IN MANO A QUALCUNO. In parata, nella serata e all'arrivo del
     pullman aste e sciarpe stavano sospese fra gente con le braccia basse. o.impugna = impugna2538 della folla: il tifoso piu' vicino alza le
     braccia (se non c'e' nessuno la stoffa non si mette), l'asta gli esce dal pugno e la sciarpa resta fra le sue mani. Nessun disegno in piu'. */
  const I74=o.impugna&&_g2538()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2674)?o.impugna:null;let pugni=0;
  const mano=b=>{if(!I74)return b;if(b.tg==null){const e=I74(b.x,b.y,b.z,1.6,1);if(!e||LS.some(q=>Math.abs(q.y-e[4]+0.04)<0.15&&Math.hypot(q.x-e[3],q.z-e[5])<0.98))return null;pugni++;b.x=e[3];b.y=e[4]-0.04;b.z=e[5];b.yaw=e[6];return b;}
    const pu=I74(b.x,b.y-0.5,b.z,2.6,(pugni&1)?1:-1);if(!pu)return null;pugni++;const q=[0.14,0.32,0.50][b.tg],cima=b.y+b.asta;b.x=pu[0];b.y=pu[1]-q;b.z=pu[2];b.asta=Math.max(b.h+q+0.22,cima-b.y);return b;};
  const agg=(L,b)=>{if(!per){const m=mano(b);if(m)L.push(m);return;}for(const k of [-1,0,1]){const z=b.z+k*per;const m=mano(Object.assign({},b,{z,gruppo:b.gruppo+'|'+Math.floor(z/64)}));if(m)L.push(m);}};
  const T=[[1.05,0.70,1.9,0.42,6.2],[2.1,1.36,3.5,0.40,4.0],[4.0,2.55,6.0,0.34,2.4]],presi=new Set();let fatte=0;
  for(let t=0;t<o.bandiere*14&&fatte<o.bandiere;t++){const i=(R()*N)|0;if(presi.has(i)||!dentro(i)||P[i*4+1]>yT+2.2)continue;const tg=P[i*4+1]>yT?0:fatte%9===0?2:fatte%3===0?1:0,x=P[i*4],y=P[i*4+1],z=P[i*4+2],D=[2.2,4.5,9][tg];
    if(LB.some(b=>b.tg>=tg&&Math.hypot(b.x-x,b.z-z)<D))continue;presi.add(i);fatte++;const k=0.86+R()*0.28,C=AT.celle.casa,c=T[tg];
    agg(LB,{x,y:y+0.5,z,yaw:P[i*4+3]+(R()-0.5)*0.5,w:c[0]*k,h:c[1]*k,asta:c[2]*k,amp:c[3]*(0.8+R()*0.4),vel:c[4]*(0.85+R()*0.3),fase:R()*6.283,casa:true,cella:C[tg===2?[3,7,1,2,6][(R()*5)|0]%C.length:(R()*C.length)|0],tono:(0.92+R()*0.12)*(o.luce||1),tg,gruppo:'t'+Math.round(P[i*4+3]*2)});}
  /* le bandiere sui pali fissi [x,z,yaw,altezza]: la stessa stoffa, quasi ferme sull'asta */
  for(const p of (o.pali||[])){const C=AT.celle.casa;LB.push({x:p[0],y:0,z:p[1],yaw:p[2],w:2.1,h:1.3,asta:p[3],amp:0.03,vel:1.2,fase:R()*6.283,casa:true,cella:C[(R()*C.length)|0],tono:o.luce||1,tg:0,gruppo:'p|'+Math.floor(p[1]/64)});}
  /* le sciarpe a gruppi: un tifoso ne trascina altri vicino a lui; mai due che si toccano sulla stessa fila */
  const G=[];for(let g=0;g<Math.ceil(o.sciarpe/9);g++){const i=(R()*N)|0;G.push([P[i*4],P[i*4+2],1.8+R()*2.4]);}
  let ns=0;for(let i=0;i<N&&ns<o.sciarpe;i++){if(presi.has(i)||!dentro(i)||P[i*4+1]>yT+2.2)continue;const x=P[i*4],y=P[i*4+1],z=P[i*4+2];if(!G.some(g=>Math.hypot(g[0]-x,g[1]-z)<g[2])||R()>0.75)continue;
    if(LS.some(b=>Math.abs(b.y-y)<0.15&&Math.hypot(b.x-x,b.z-z)<1.05))continue;ns++;const C=AT.celle.sciarpeCasa;
    agg(LS,{x,y:y-0.04,z,yaw:P[i*4+3],w:1.42,h:0.25,asta:2.02,amp:0.5,vel:2.1,fase:R()*3,casa:true,cella:C[(R()*C.length)|0],tono:(0.9+R()*0.14)*(o.luce||1),raggio:0.9,prof:0.4,sotto:1.2,gruppo:'t'+Math.round(P[i*4+3]*2)});}
  /* [giro 2674] lungo la via la gente non si ripete uguale ogni 96 u: le copie senza un tifoso sotto si perdono, si recuperano sui posti veri */
  if(I74)for(let t=0;t<o.sciarpe*6&&LS.length<o.sciarpe*(per?1.4:1);t++){const i=(R()*N)|0,z=P[i*4+2],C=AT.celle.sciarpeCasa,m=mano({x:P[i*4],y:P[i*4+1]-0.04,z,yaw:P[i*4+3],w:1.42,h:0.25,asta:2.02,amp:0.5,vel:2.1,fase:R()*3,casa:true,cella:C[(R()*C.length)|0],tono:(0.9+R()*0.14)*(o.luce||1),raggio:0.9,prof:0.4,sotto:1.2,gruppo:'t'+Math.round(P[i*4+3]*2)+(per?'|'+Math.floor(z/64):'')});if(m)LS.push(m);}
  const S=[];if(LB.length)S.push(stoffe1730(parent,AT.tex,LB,_geoBandiera1730,'bandiere1737'));if(LS.length)S.push(stoffe1730(parent,AT.tex,LS,_geoSciarpa1730,'sciarpe1737'));
  if(o.vivi&&_g2757())for(const s of S)_vivi2757(s.mat,o.vivi);
  for(const s of S)if(o.vicino)s.U.uVi.value.set(o.vicino[0],o.vicino[1]);let ora=null;
  return{S,pugni,liste:[LB,LS],bandiere:LB.length,sciarpe:LS.length,mesh:S.reduce((a,s)=>a+s.mesh.length,0),passo:(t,ex)=>{const d=ora==null?0:Math.max(0,Math.min(0.1,t-ora));ora=t;for(const s of S){s.U.uE.value.x=ex;s.U.uF.value.x+=d*(1+1.1*ex);}}};
}
/* [giro 2538 · PO-2765 — rosso __CPM_NO_G2538] LE BANDIERE DA VICINO. Erano cartoni: tinta piatta, asta grossa piantata fra i sedili senza nessuno
   che la reggesse, solo due disegni su otto con uno stemma; e le sciarpe alzate stavano in rettangoli precisi, come una griglia. Ora il telo ha
   pieghe calcolate pixel per pixel (la stessa onda del vertice piu' le grinze fini, che svaniscono da lontano), l'orlo con la cucitura, la guaina
   sull'asta e la trama; lo stemma sta anche sulla banda e sulla croce; l'asta e' piu' sottile e tonda ed esce dal pugno di un tifoso vero, in
   piedi col braccio alzato (`impugna2538` di buildFolla129); i gruppi di sciarpe hanno il bordo irregolare. Nessun triangolo, texture o disegno in piu'. */
function _g2538(){return !(typeof window!=='undefined'&&window.__CPM_NO_G2538);}
const STOFFA2538=[
  "if(vAsta<0.5&&vF38.z>0.0){vec2 uu=vUv,fw=fwidth(uu);float px=max(fw.x*vF38.z,fw.y*vF38.w),lon=1.0-smoothstep(0.010,0.045,px);",/* px = metri di stoffa per pixel */
  " float o1=7.0*uu.x-vF38.x+uu.y*0.9,o2=12.0*uu.x-vF38.y-uu.y*2.2;",
  " float pe=(cos(o1)*7.0+4.56*cos(o2))*0.1785*vF38.w*uu.x/vF38.z;",
  " float gr=sin(uu.x*23.0-vF38.x*2.0+uu.y*5.0+1.4*sin(uu.y*6.0+vF38.y))*uu.x;",/* grinze che corrono verso il bordo libero */
  " float an=atan(1.02-uu.y,uu.x+0.05),ti=sin(an*17.0)*exp(-3.2*length(vec2(uu.x,1.0-uu.y)));",/* la stoffa tira dall'angolo cucito in alto */
  " float om=0.93+0.64*pe+lon*(0.15*gr+0.30*ti)+0.05*uu.y;om=om>1.0?1.0+(om-1.0)*0.75:om;",
  " vec2 st=lon*vec2(0.006*sin(uu.y*11.0+vF38.x)+0.004*gr,0.012*sin(uu.x*9.0-vF38.y)+0.010*ti)*smoothstep(0.0,0.12,b38(uu));if(!gl_FrontFacing)st.x=-st.x;c38=texture2D(map,vR.xy+clamp(u17+st,0.0,1.0)*vR.zw).rgb;",/* le righe del disegno seguono le grinze */
  " vec2 bo=min(uu,1.0-uu)*vF38.zw;float b=min(bo.x,bo.y),L=0.045+0.012*vF38.w;",/* orlo ripiegato e cucitura */
  " float orl=(1.0-smoothstep(L-px,L+px,b))*lon,cuc=(1.0-smoothstep(0.006,0.006+px,abs(b-L)))*lon;",
  " float lung=bo.x<bo.y?uu.y*vF38.w:uu.x*vF38.z;cuc*=step(0.35,fract(lung*14.0));",
  " om*=1.0-0.13*orl-0.30*cuc;om*=1.0-0.10*lon*(1.0-smoothstep(0.0,0.10,uu.x*vF38.z));",
  " float tr=(sin(uu.x*vF38.z*420.0)*sin(uu.y*vF38.w*420.0))*(1.0-smoothstep(0.002,0.006,px));om+=0.035*tr;",
  " c38*=clamp(om,0.56,1.20)*vG38;if(!gl_FrontFacing)c38=mix(c38,vec3(dot(c38,vec3(0.3,0.59,0.11))),0.10)*0.94;}"].join("\n");
function atlante1730(casa,ospiti){
  const c=document.createElement("canvas");c.width=1024;c.height=512;const x=c.getContext("2d"),CW=204,CH=128,celle={casa:[],ospiti:[],sciarpeCasa:[],sciarpeOspiti:[]};
  const disegna=(ox,oy,sq,d)=>{const a=sq.c1,b=sq.c2,W=CW,H=CH;x.save();x.beginPath();x.rect(ox,oy,W,H);x.clip();x.translate(ox,oy);x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;
    const sigla=(px,cx,cy,mw,col)=>{const s=String(sq.sigla||"");if(!s)return;let f=px;x.font="900 "+f+"px Arial, sans-serif";const w=x.measureText(s).width;if(w>mw){f=Math.floor(f*mw/w);x.font="900 "+f+"px Arial, sans-serif";}
      x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.lineWidth=f*0.14;x.strokeStyle="rgba(0,0,0,0.45)";x.strokeText(s,cx,cy);x.fillStyle=scritta2947(col===a?b:a,col);x.fillText(s,cx,cy);};
    const scudo=(cx,cy,h)=>{const w=h*0.84;x.beginPath();x.moveTo(cx-w/2,cy-h/2);x.quadraticCurveTo(cx,cy-h*0.40,cx+w/2,cy-h/2);x.lineTo(cx+w/2,cy+h*0.05);x.quadraticCurveTo(cx+w*0.46,cy+h*0.36,cx,cy+h/2);x.quadraticCurveTo(cx-w*0.46,cy+h*0.36,cx-w/2,cy+h*0.05);x.closePath();
      x.fillStyle=a;x.fill();x.lineWidth=5;x.strokeStyle=b;x.stroke();x.lineWidth=2;x.strokeStyle="rgba(0,0,0,0.45)";x.stroke();sigla(h*0.34,cx,cy-h*0.03,w*0.76,b);};
    if(d===0)x.fillRect(0,H/2,W,H/2);
    else if(d===1){x.fillRect(W/3,0,W/3,H);if(_g2538())scudo(W/2,H/2,H*0.62);}
    else if(d===2){x.beginPath();x.moveTo(0,H);x.lineTo(W,0);x.lineTo(W,H);x.fill();}
    else if(d===3){x.fillRect(0,0,W,14);x.fillRect(0,H-14,W,14);sigla(84,W/2,H/2+4,W-26,b);}
    else if(d===4){x.fillRect(W/2,0,W/2,H/2);x.fillRect(0,H/2,W/2,H/2);}
    else if(d===5)for(let i=1;i<7;i+=2)x.fillRect(0,i*H/7,W,H/7);
    else if(d===6){x.fillRect(W*0.32,0,W*0.13,H);x.fillRect(0,H/2-H*0.1,W,H*0.2);if(_g2538())scudo(W*0.385,H/2,H*0.66);}
    else{x.beginPath();x.arc(W/2,H/2,H*0.40,0,Math.PI*2);x.fill();x.lineWidth=5;x.strokeStyle=a;x.beginPath();x.arc(W/2,H/2,H*0.34,0,Math.PI*2);x.stroke();sigla(48,W/2,H/2+3,H*0.6,a);}
    x.fillStyle="rgba(0,0,0,0.16)";x.fillRect(0,0,7,H);/* l'orlo cucito sull'asta */x.strokeStyle="rgba(0,0,0,0.14)";x.lineWidth=2;x.strokeRect(1,1,W-2,H-2);x.restore();};
  const uv=(ox,oy,w,h)=>[(ox+2)/1024,1-(oy+h-2)/512,(w-4)/1024,(h-4)/512];
  for(let i=0;i<15;i++){const ox=(i%5)*CW,oy=((i/5)|0)*CH,h=i<8;disegna(ox,oy,h?casa:ospiti,h?i:i-8);(h?celle.casa:celle.ospiti).push(uv(ox,oy,CW,CH));}
  /* sciarpe (in basso): 4 disegni per squadra, 512x32 */
  for(let i=0;i<8;i++){const ox=(i%2)*512,oy=384+((i/2)|0)*32,q=i<4?casa:ospiti,d=i%4,a=d===2?q.c2:q.c1,b=d===2?q.c1:q.c2;
    x.save();x.beginPath();x.rect(ox,oy,512,32);x.clip();x.translate(ox,oy);x.fillStyle=a;x.fillRect(0,0,512,32);x.fillStyle=b;
    if(d===0){x.fillRect(0,0,512,7);x.fillRect(0,25,512,7);}else if(d===1)for(let k=0;k<512;k+=64)x.fillRect(k,0,32,32);else if(d===2)x.fillRect(0,12,512,8);else for(let k=0;k<4;k++)x.fillRect(k<2?26+k*30:512-42-(k-2)*30,0,16,32);
    if(d!==1&&q.nome){let f=24;const s=String(q.nome).toUpperCase();x.font="900 "+f+"px Arial, sans-serif";const w=x.measureText(s).width;if(w>300){f=Math.max(12,Math.floor(f*300/w));x.font="900 "+f+"px Arial, sans-serif";}
      x.textAlign="center";x.textBaseline="middle";const lw=x.measureText(s).width;x.fillStyle=a;x.fillRect(256-lw/2-8,1,lw+16,30);x.lineWidth=3;x.lineJoin="round";x.strokeStyle="rgba(0,0,0,0.35)";x.strokeText(s,256,17);x.fillStyle=scritta2947(a,b);x.fillText(s,256,17);}
    x.fillStyle="rgba(0,0,0,0.28)";for(let k=2;k<14;k+=4){x.fillRect(k,0,2,32);x.fillRect(512-k,0,2,32);}/* frange */
    x.restore();(i<4?celle.sciarpeCasa:celle.sciarpeOspiti).push(uv(ox,oy,512,32));}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return{tex:t,celle,cv:c};
}
/* geometria: telo NX x NY attaccato all'asta (x 0..1, y 0..1 dall'alto), asta a quattro lati. aP = 0 telo, 1 asta. */
function _geoBandiera1730(){const NX=9,NY=3,P=[],UV=[],A=[],I=[];
  for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){P.push(i/NX,1-j/NY,0);UV.push(i/NX,1-j/NY);A.push(0);}
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;I.push(a,c,b,b,c,d);}
  const b0=P.length/3;for(let j=0;j<2;j++)for(let i=0;i<4;i++){const t=i*Math.PI/2+Math.PI/4;P.push(Math.cos(t),j,Math.sin(t));UV.push(0,0);A.push(1);}
  for(let i=0;i<4;i++){const j=(i+1)%4;I.push(b0+i,b0+4+i,b0+j,b0+j,b0+4+i,b0+4+j);}
  return{P,UV,A,I};}
/* la sciarpa tesa fra due mani: tratto teso con la freccia della stoffa, capi che pendono oltre i pugni. aP = 2. */
function _geoSciarpa1730(){const NX=12,P=[],UV=[],A=[],I=[];
  for(let j=0;j<=1;j++)for(let i=0;i<=NX;i++){P.push(i/NX,1-j,0);UV.push(i/NX,1-j);A.push(2);}
  for(let i=0;i<NX;i++){const a=i,b=i+1,c=a+NX+1,d=c+1;I.push(a,c,b,b,c,d);}return{P,UV,A,I};}
function stoffe1730(parent,tex,lista,geoFn,nome){
  const U={uF:{value:new THREE.Vector2(0,0)},uE:{value:new THREE.Vector2(0,0)},uG:{value:new THREE.Vector2(0,0)},uO:{value:-999},uSu:{value:new THREE.Vector2(1,1)},uCo:{value:new THREE.Vector4(999,999,0,0)},uVi:{value:new THREE.Vector2(0,0)},uF72:{value:new THREE.Vector2(-1,0)}};
  const mat=new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide});
  const G38=_g2538();if(G38)mat.extensions={derivatives:true};
  mat.onBeforeCompile=sh=>{for(const k in U)sh.uniforms[k]=U[k];
    sh.vertexShader=(G38?"varying vec4 vF38;varying float vG38;\n":"")+"attribute float aP;attribute vec4 iP;attribute vec4 iS;attribute vec4 iQ;attribute vec4 iU;\nuniform vec2 uF;uniform vec2 uE;uniform vec2 uG;uniform float uO;uniform vec2 uSu;uniform vec4 uCo;uniform vec2 uVi;uniform vec2 uF72;varying float vOmb;varying float vAsta;varying vec4 vR;\n"+
    sh.vertexShader.replace("#include <uv_vertex>","vUv=vec2(uv.x,uv.y);vR=iU;").replace("#include <begin_vertex>",[
    /* iP piede xyz + yaw · iS larghezza, altezza, asta, ampiezza · iQ fase, velocita', casa(1)/ospiti(0), tono · iU riquadro della tela */
    "float casa=iQ.z,ph=iQ.x,ex=casa>0.5?uE.x:uE.y,giu=casa>0.5?uG.x:uG.y,T=(casa>0.5?uF.x:uF.y);",
    "float dO=iP.z-uO,ola=uO<-900.0?0.0:exp(-dO*dO/22.0);",
    "vec2 kC=uCo.z<0.0?iP.zx:iP.xz;float yF=kC.x>0.0?(uCo.z<0.0?999.0:uCo.x):uCo.y,cop=step(abs(kC.y-(uCo.z<0.0?uCo.x:0.0)),abs(uCo.z)+0.8)*step(iP.y,uCo.w)*smoothstep(yF,yF+0.6,iP.y)*step(iS.z,4.6);",/* [giro 1736] chi sta sotto il bandierone abbassa sciarpa e bandiera (uCo: quota del bordo che scende, casa e ospiti; mezza larghezza; quota alta) */
    (G38?"vF38=vec4(0.0);vG38=1.0;":"")+"vec3 q=vec3(position);vOmb=1.0;vAsta=step(0.5,aP)*step(aP,1.5);vec3 transformed;",
    "if(aP<1.5){",
    " float w=iQ.y*T+ph,s=sin(w),c1=cos(w-0.45);",
    " float roll=iS.w*(0.75+0.55*ex)*(1.0-0.75*giu)*s;",/* l'asta oscilla dal piede */
    " float pit=0.10+0.16*iS.w*sin(w*2.0)*(1.0-giu)+0.55*giu;",/* a otto; gol subito: aste basse in avanti */
    " float v=0.0;vec3 loc;",
    G38?" if(aP>0.5){float ra=(0.013+0.0055*iS.z)*(1.0-0.35*q.y);loc=vec3(q.x*ra,q.y*iS.z,q.z*ra);vOmb=0.86+0.42*q.x+0.30*q.z;}"
      :" if(aP>0.5){loc=vec3(q.x*0.045,q.y*iS.z,q.z*0.045);vOmb=0.62+0.38*step(0.0,q.z);}",
    " else{float u=q.x,vy=q.y;",
    "  float sc=clamp(1.7*c1,-1.0,1.0);float fi=1.5708+1.5708*sc*(0.94);",/* il telo resta indietro rispetto alla mano e passa davanti quando si inverte */
    "  float k=7.0,wt=T*5.2+ph*3.0;float A=0.21*iS.y*(0.8+0.5*ex);",
    "  float o1=k*u-wt+vy*0.9,o2=12.0*u-1.7*wt-vy*2.2;",
    "  float d=A*u*(sin(o1)+0.38*sin(o2));",
    "  float pen=(cos(o1)*k+0.38*12.0*cos(o2))*A*u/max(iS.x,0.1);",
    "  float cad=iS.y*(0.10+0.16*(1.0-abs(sc))+0.55*giu)*u*u;",
    "  float X=u*iS.x*(0.95-0.16*(1.0-abs(sc))-0.35*giu);",
    "  vec3 dir=vec3(cos(fi),0.0,sin(fi)),nor=vec3(-sin(fi),0.0,cos(fi));",
    "  loc=dir*X+nor*d;loc.y=iS.z-iS.y*(1.0-vy)-cad-0.05;",
    "  vOmb=clamp(0.90+0.52*pen+0.05*vy,0.44,1.24)*iQ.w;"+(G38?"vF38=vec4(mod(wt,6.2831853),mod(1.7*wt,6.2831853),iS.x,iS.y);vG38=iQ.w;":"")+"}",
    " float cr=cos(roll),sr=sin(roll),cp=cos(pit),sp=sin(pit);",
    " loc=vec3(loc.x*cr+loc.y*sr,-loc.x*sr+loc.y*cr,loc.z);",
    " loc=vec3(loc.x,loc.y*cp-loc.z*sp,loc.y*sp+loc.z*cp);",
    " float sg=(casa>0.5?uSu.x:uSu.y)*(1.0-cop);loc.y+=ola*0.5+ex*0.35*abs(sin(T*6.0+ph))-(1.0-sg)*(iS.z+0.6);loc*=step(0.02,sg);",/* [giro 1732] durante la coreografia le bandiere si abbassano */
    " transformed=loc;",
    "}else{",/* la sciarpa: u lungo la stoffa; pugni a 0.16 e 0.84 */
    " float u=q.x,vy=q.y,m=0.16,a=clamp((u-m)/(1.0-2.0*m),0.0,1.0);float fuori=max(m-u,u-1.0+m)/m;fuori=max(fuori,0.0);",
    " float su=(casa>0.5?uSu.x:uSu.y)*(1.0-cop);float teso=iS.x*0.66;",
    " float X=(a-0.5)*teso+sign(u-0.5)*fuori*0.05;",
    " float sag=-0.10*iS.x*(4.0*a*(1.0-a))*(1.0-0.5*ex);",
    " float osc=sin(iQ.y*T+ph*0.25+iP.z*0.12);",
    " float Y=sag-(1.0-vy-0.5)*iS.y*(1.0-0.35*fuori)-fuori*0.17*iS.x;",
    " float z=0.05*sin(u*13.0-T*3.0+ph)*(1.0-0.4*ex)+fuori*0.05;",
    " float roll=0.10*osc*(1.0+ex);",
    " vec3 loc=vec3(X*cos(roll)-Y*sin(roll)+0.16*osc*iS.w,X*sin(roll)+Y*cos(roll),z);",
    " loc.y+=iS.z+(su-1.0)*0.9-0.75*giu+ola*0.35+ex*0.32*abs(sin(T*4.0+ph));",
    " vOmb=clamp(0.95+0.16*cos(u*13.0-T*3.0+ph)-0.12*(1.0-vy)-0.18*fuori,0.55,1.15)*iQ.w;",
    /* [giro 2672] dopo un gol due sciarpe su tre si abbassano e liberano le braccia; chi ha subito le abbassa tutte (uF72 = secondi dal gol, chi ha segnato) */
    " float via=step(0.0,uF72.x)*step(0.5,abs(uF72.y))*max(step(iS.w,0.45),step(uF72.y*(casa-0.5),0.0))*smoothstep(0.05,0.45,uF72.x-0.3*fract(ph*3.7))*(1.0-smoothstep(9.6,10.6,uF72.x));loc.y-=0.55*via;loc*=vec3(1.0-via);",
    " transformed=loc*step(0.02,su);",
    "}",
    "float cy=cos(iP.w),sy=sin(iP.w);transformed=vec3(transformed.x*cy+transformed.z*sy,transformed.y,-transformed.x*sy+transformed.z*cy);",
    "if(uVi.y>0.0){vec4 mv17=viewMatrix*modelMatrix*vec4(iP.xyz,1.0);transformed*=smoothstep(uVi.x,uVi.y,length(mv17.xyz));}transformed+=iP.xyz;"].join("\n"));
    sh.fragmentShader=(G38?"varying vec4 vF38;varying float vG38;\nfloat b38(vec2 u){vec2 q=min(u,1.0-u);return min(q.x,q.y);}\n":"")+"varying float vOmb;varying float vAsta;varying vec4 vR;\n"+sh.fragmentShader.replace("#include <map_fragment>",
      "vec2 u17=vUv;if(!gl_FrontFacing)u17.x=1.0-u17.x;vec4 t17=texture2D(map,vR.xy+u17*vR.zw);"+(G38?"vec3 c38=t17.rgb;\n"+STOFFA2538+"\ndiffuseColor.rgb*=vAsta>0.5?vec3(0.40,0.41,0.43)*vOmb:(vF38.z>0.0?c38:c38*vOmb);":"diffuseColor.rgb*=(vAsta>0.5?vec3(0.52,0.54,0.58):t17.rgb)*vOmb;"));};
  mat.customProgramCacheKey=()=>G38?"stoffe2538":"stoffe1730";
  const g0=geoFn(),gr={};lista.forEach(b=>{(gr[b.gruppo||"t"]=gr[b.gruppo||"t"]||[]).push(b);});const mesh=[];
  for(const k in gr){const L=gr[k],n=L.length,g=new THREE.InstancedBufferGeometry();g.instanceCount=n;
    g.setAttribute("position",new THREE.Float32BufferAttribute(g0.P,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(g0.UV,2));g.setAttribute("aP",new THREE.Float32BufferAttribute(g0.A,1));g.setIndex(g0.I);
    const P=new Float32Array(n*4),S=new Float32Array(n*4),Q=new Float32Array(n*4),V=new Float32Array(n*4),bb=new THREE.Box3();
    L.forEach((b,i)=>{P.set([b.x,b.y,b.z,b.yaw||0],i*4);S.set([b.w,b.h,b.asta,b.amp],i*4);Q.set([b.fase,b.vel,b.casa?1:0,b.tono||1],i*4);V.set(b.cella,i*4);
      const sw=Math.max(b.w*0.6,(b.asta*Math.sin(Math.min(1.3,b.amp*1.3))+b.w)*1.0),r=b.raggio||sw,cx=Math.abs(Math.cos(b.yaw||0)),sx=Math.abs(Math.sin(b.yaw||0)),rx=r*cx+(b.prof||b.w)*sx,rz=r*sx+(b.prof||b.w)*cx;
      bb.expandByPoint(new THREE.Vector3(b.x-rx,b.y+(b.sotto||0),b.z-rz));bb.expandByPoint(new THREE.Vector3(b.x+rx,b.y+b.asta+b.h*0.5+0.6,b.z+rz));});
    [["iP",P],["iS",S],["iQ",Q],["iU",V]].forEach(([nm,a])=>g.setAttribute(nm,new THREE.InstancedBufferAttribute(a,4)));
    g.boundingBox=bb;g.boundingSphere=bb.getBoundingSphere(new THREE.Sphere());
    const m=new THREE.Mesh(g,mat);m.name=nome+"-"+k;m.raycast=()=>{};/* la geometria base sta all'origine: un raggio non la deve trovare a centrocampo */m._home=!!L[0].casa;parent.add(m);mesh.push(m);}
  return{U,mesh,mat,n:lista.length,tri:g0.I.length/3};
}
/* [giro 1732 · PO-1959 — rosso __CPM_NO_G1732] I CARTONCINI LI ALZANO I TIFOSI. La coreografia era una superficie semitrasparente stesa sopra la
   curva: un adesivo. Ora ogni posto occupato della curva ha il suo cartoncino (un quadrato, InstancedMesh: un disegno per curva) che prende il
   colore del disegno nel SUO punto: si alzano dal centro verso i lati, ognuno col suo ritardo, tremano appena, e si riabbassano. I posti vuoti e
   le scale restano vuoti, come nella realta'. modo: 'piatta' (una tinta per cartoncino) · 'netta' (scritte e stemmi: il cartoncino porta il suo
   pezzo di disegno, cosi' si legge) · 'gira' (due facce: meta' sinistra e destra della tela; tx.offset.x = tempo in giri) · 'scorre'
   (tx.offset.x sposta il disegno). L'apertura la detta material.opacity, che la regia dell'ingresso scrive gia' (0..0,94). */
/* [giro 1733 PO-1960 — rosso __CPM_NO_G1733] IL FUMO COLORATO E LE TORCE DEI TELEFONI. Il fumo era una manciata di macchie tonde quasi bianche,
   un disegno l'una; ora e' una colonna per fumogeno: sbuffi con la grana, che si allargano e virano col vento, piu' la fiammella alla base.
   Un disegno solo per tutto lo stadio, tempo e intensita' in un uniform. Le torce: un punto luce nella mano di un tifoso su otto (i posti veri
   della folla), che ondeggia piano; un disegno solo, acceso di notte dall'80'. effetto1632('caro') = false dimezza gli sbuffi. */
const _g1733=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1733);
let _TXF1733=null;
function _texFumo1733(){
  if(_TXF1733)return _TXF1733;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let h=7;const r=()=>{h=(Math.imul(h,1103515245)+12345)>>>0;return (h>>>8)%10000/10000;};
  for(let i=0;i<46;i++){const a=r()*6.283,d=Math.sqrt(r())*34,R=12+r()*17,px=64+Math.cos(a)*d,py=64+Math.sin(a)*d,l=175+Math.round(r()*80),g=x.createRadialGradient(px,py,0,px,py,R);
    g.addColorStop(0,'rgba('+l+','+l+','+l+',0.30)');g.addColorStop(1,'rgba('+l+','+l+','+l+',0)');x.fillStyle=g;x.fillRect(0,0,128,128);}
  _TXF1733=new THREE.CanvasTexture(c);return _TXF1733;}
/* fonti: [{x,y,z,col,casa,dx}] — dx = verso il campo; uA = intensita' (casa, ospiti) */
function fumo1733(parent,fonti,sbuffi){
  const n=fonti.length*(sbuffi+1),g=new THREE.InstancedBufferGeometry(),b=new THREE.PlaneGeometry(1,1);g.index=b.index;g.setAttribute('position',b.attributes.position);g.setAttribute('uv',b.attributes.uv);
  const P=new Float32Array(n*4),K=new Float32Array(n*4),D=new Float32Array(n*2);let k=0;
  fonti.forEach((f,i)=>{const c=new THREE.Color(f.col);for(let j=0;j<=sbuffi;j++){const fi=j===sbuffi;P.set([f.x,f.y,f.z,fi?-1:(j+((i*7+j*3)%5)*0.12)/sbuffi],k*4);K.set([Math.pow(c.r,1.45),Math.pow(c.g,1.45),Math.pow(c.b,1.45),((i*37+j*61)%97)/97],k*4);D.set([f.dx,f.casa?0:1],k*2);k++;}});
  g.setAttribute('iP',new THREE.InstancedBufferAttribute(P,4));g.setAttribute('iK',new THREE.InstancedBufferAttribute(K,4));g.setAttribute('iD',new THREE.InstancedBufferAttribute(D,2));g.instanceCount=n;
  const U={uT:{value:0},uA:{value:new THREE.Vector2(0,0)},uM:{value:_texFumo1733()},uLu:{value:1}};
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
    vertexShader:"attribute vec4 iP;attribute vec4 iK;attribute vec2 iD;uniform float uT;uniform vec2 uA;varying vec2 vU;varying vec4 vC;varying float vF;\n"+
      "void main(){float A=mix(uA.x,uA.y,iD.y);vF=step(iP.w,-0.5);float s=iK.w,l=fract(uT*0.085+iP.w+s*0.03),sz=vF>0.5?0.9+0.25*sin(uT*23.0+s*50.0):1.5+7.0*pow(l,0.75);\n"+
      "vec3 c=iP.xyz;if(vF<0.5){c.y+=0.6+11.5*pow(l,0.8);c.x+=iD.x*4.5*l*l;c.z+=3.8*l*l+0.9*l*sin(uT*0.6+s*20.0)+(s-0.5)*2.2*l;}\n"+
      "float a=s*6.283+uT*(s-0.5)*0.5,ca=cos(a),sa=sin(a);vec2 q=vec2(position.x*ca-position.y*sa,position.x*sa+position.y*ca)*sz*step(0.01,A);\n"+
      "vec4 mv=modelViewMatrix*vec4(c,1.0);mv.xy+=q;gl_Position=projectionMatrix*mv;vU=uv;float o=smoothstep(0.0,0.05,l)*(1.0-smoothstep(0.40,1.0,l));\n"+
      "vC=vec4(mix(iK.rgb,vec3(1.0),0.06+0.22*l),vF>0.5?A:0.80*o*A);}",
    fragmentShader:"uniform sampler2D uM;uniform float uLu;varying vec2 vU;varying vec4 vC;varying float vF;\n"+
      "void main(){if(vF>0.5){float d=length(vU-0.5)*2.0;float g=pow(max(0.0,1.0-d),2.2);gl_FragColor=vec4(mix(vC.rgb,vec3(1.0,0.96,0.85),smoothstep(0.2,0.75,g))*1.2,g*vC.a);}\n"+
      "else{vec4 t=texture2D(uM,vU);if(t.a*vC.a<0.004)discard;gl_FragColor=vec4(vC.rgb*uLu*(0.58+0.50*smoothstep(0.68,0.97,t.r)),t.a*vC.a);}\n#include <encodings_fragment>\n}"}));
  m.frustumCulled=false;m.raycast=()=>{};m.visible=false;m.renderOrder=7;m.name='fumo1733';m.userData={fumo206:true,n1733:fonti.length};parent.add(m);return {m,U,n:fonti.length};}
function torce1733(parent,liste,alto){
  const P=[],S=[];liste.forEach(Q=>{if(!Q)return;for(let i=0;i<Q.length;i+=4){const h=(Math.imul((i>>2)+11,2654435761)>>>0)/4294967296;if(h>0.16)continue;P.push(Q[i]+Math.sin(Q[i+3])*0.3,Q[i+1]+1.95+h*2.2,Q[i+2]+Math.cos(Q[i+3])*0.3);S.push(h/0.16);}});
  if(P.length<30)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(S,1));
  const U={uT:{value:0},uA:{value:0},uH:{value:alto||900}};
  const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:"attribute float aS;uniform float uT;uniform float uA;uniform float uH;varying float vA;\nvoid main(){vec3 p=position;float w=uT*1.7+position.x*0.05+position.z*0.09;p.z+=0.26*sin(w+aS*0.9);p.y+=0.10*cos(w*2.0);\n"+
      "vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;float on=smoothstep(aS*0.75,aS*0.75+0.2,uA);vA=on*(0.72+0.28*sin(uT*(0.7+aS)+aS*40.0));\n"+
      "gl_PointSize=clamp(uH*1.05*projectionMatrix[1][1]*0.5/-mv.z,5.0,30.0)*step(0.01,on);}",
    fragmentShader:"varying float vA;\nvoid main(){float d=length(gl_PointCoord-0.5)*2.0;if(d>1.0)discard;float c=smoothstep(0.34,0.10,d),h=pow(1.0-d,2.6)*0.55;gl_FragColor=vec4(vec3(0.93,0.97,1.0)*(c+h)*vA,1.0);}"}));
  m.frustumCulled=false;m.raycast=()=>{};m.visible=false;m.renderOrder=6;m.name='torce1733';parent.add(m);return {m,U,n:S.length};}
/* [giro 4125 · coreografie nuove — rosso __CPM_NO_G4125] LE STELLE. Di notte ogni tifoso della curva alza il telefono acceso: chi sta dentro il disegno
   (maschera(u,v) = 1) ha la luce bianca, gli altri la coprono col cartoncino colorato del club. Prima si accendono dal basso verso l'alto, poi il disegno
   respira e ogni tanto un'onda di luce corre da un capo all'altro. Un punto per tifoso vero (niente luci sui posti vuoti), una sola geometria. */
function stelle4125(posti,uvDi,maschera,c1){
  const P=[],A=[],col=new THREE.Color(c1);for(let i=0;i<posti.length;i+=4){const uv=uvDi(posti[i],posti[i+1],posti[i+2]);if(!uv)continue;const h=(Math.imul((i>>2)+7,2654435761)>>>0)/4294967296;
    P.push(posti[i]+Math.sin(posti[i+3])*0.3,posti[i+1]+1.85+h*0.35,posti[i+2]+Math.cos(posti[i+3])*0.3);A.push(uv[0],uv[1],maschera(uv[0],uv[1])?1:0,h);}
  if(P.length<90)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aS',new THREE.Float32BufferAttribute(A,4));
  const U={uT:{value:0},uA:{value:0},uH:{value:900},uC:{value:new THREE.Vector3(col.r,col.g,col.b)}};
  const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:"attribute vec4 aS;uniform float uT;uniform float uA;uniform float uH;uniform vec3 uC;varying vec3 vC;\nvoid main(){vec3 p=position;float w=uT*1.3+aS.w*6.28;p.z+=0.05*sin(w);p.y+=0.04*cos(w*1.7);\n"+
      "vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;float on=smoothstep(aS.y*0.55+aS.w*0.12,aS.y*0.55+aS.w*0.12+0.18,uA*1.4-0.15);"+
      "float on2=smoothstep(0.0,0.6,uT-3.4-aS.y*1.2);float cy=mod(uT-6.0,6.5),dq=(cy*0.55-aS.x)*9.0,ond=step(6.0,uT)*exp(-dq*dq);"+
      "float lit=aS.z*on2;vec3 bi=vec3(1.0,0.97,0.90),cl=uC*1.35+vec3(0.06);vC=mix(bi*0.55,mix(cl,bi*1.15,lit),on2)*on*(0.82+0.18*sin(uT*2.1+aS.w*40.0))*(1.0+1.1*ond);\n"+
      "gl_PointSize=clamp(uH*(0.95+0.45*lit)*projectionMatrix[1][1]*0.5/-mv.z,4.0,26.0)*step(0.01,on);}",
    fragmentShader:"varying vec3 vC;\nvoid main(){float d=length(gl_PointCoord-0.5)*2.0;if(d>1.0)discard;float c=smoothstep(0.55,0.15,d),h=pow(1.0-d,2.2)*0.5;gl_FragColor=vec4(vC*(c+h),1.0);}"}));
  m.frustumCulled=false;m.raycast=()=>{};m.visible=false;m.renderOrder=7;m.name='stelle4125';return {m,U,n:A.length/4,accese:A.filter((v,i)=>i%4===2&&v>0).length};}
/* [giro 1736 · PO-1963 — rosso __CPM_NO_G1736] LE GARE CHE CONTANO. Il bandierone copre-settore: una tela sola stesa sulle teste dell'anello basso, che si
   srotola dall'alto e ondeggia sotto le mani di chi la regge. a/b = [x,y] del bordo alto e basso (l'anello e' un piano inclinato), semi = mezza larghezza. */
function _g1736(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1736);}
/* [giro 2947 · PO-3174 — rosso __CPM_NO_G2947] IL MOTTO SI LEGGE. Col blu e rosso, il rosso e verde o l'oro su bianco la scritta nel secondo colore del club spariva
   nella tela: sotto 3,3 a 1 di contrasto (formula WCAG) sigla e motto sono bianchi o quasi neri, quello che stacca di piu'. Tela e scudo restano nei colori del club */
const contrasto2947=(a,b)=>{const L=h=>{const c=new THREE.Color(h),f=v=>v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);},x=L(a),y=L(b);return(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
const scritta2947=(fondo,col)=>{try{if((typeof window!=='undefined'&&window.__CPM_NO_G2947)||contrasto2947(fondo,col)>=3.3)return col;return contrasto2947(fondo,'#ffffff')>=contrasto2947(fondo,'#14161c')?'#ffffff':'#14161c';}catch(_e){return col;}};
function _telaCopri1736(c1,c2,sigla,motto){
  const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');
  for(let i=0;i<11;i++){x.fillStyle=i%2?c2:c1;x.fillRect(i*1024/11,0,1024/11+1,512);}
  const scudo=(k,col)=>{const w=172*k,h=196*k,cy=204;x.beginPath();x.moveTo(512-w,cy-h*0.86);x.quadraticCurveTo(512,cy-h*1.04,512+w,cy-h*0.86);x.lineTo(512+w,cy+h*0.12);x.quadraticCurveTo(512+w*0.92,cy+h*0.72,512,cy+h);x.quadraticCurveTo(512-w*0.92,cy+h*0.72,512-w,cy+h*0.12);x.closePath();x.fillStyle=col;x.fill();};
  scudo(1.08,'rgba(0,0,0,0.28)');scudo(1.04,c2);scudo(0.95,c1);scudo(0.88,c2);scudo(0.84,c1);
  const testo=(t,cy,px,mw,col,bordo)=>{let f=px;const s=String(t||'').toUpperCase();if(!s)return;x.font="900 "+f+"px Arial, sans-serif";const w=x.measureText(s).width;if(w>mw){f=Math.floor(f*mw/w);x.font="900 "+f+"px Arial, sans-serif";}
    x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';if(bordo){x.lineWidth=f*0.12;x.strokeStyle=bordo;x.strokeText(s,512,cy);}x.fillStyle=col;x.fillText(s,512,cy);};
  const _s47=scritta2947(c1,c2);testo(sigla,196,150,240,_s47,'rgba(0,0,0,0.35)');
  x.fillStyle=c2;x.fillRect(0,408,1024,92);x.fillStyle=c1;x.fillRect(0,416,1024,76);testo(motto,456,64,960,_s47,_s47==='#14161c'?'rgba(255,255,255,0.4)':'rgba(0,0,0,0.35)');
  x.strokeStyle=c2;x.lineWidth=14;x.strokeRect(7,7,1010,498);
  const t=new THREE.CanvasTexture(c);if(THREE.sRGBEncoding!=null)t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;}
function copri1736(parent,o){
  const NU=36,NV=14,P=[],UV=[],I=[];for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){P.push(0,0,(i/NU*2-1)*o.semi);UV.push(i/NU,j/NV);}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=j*(NU+1)+i,b=a+1,c=a+NU+1,d=c+1;I.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);
  const U={uT:{value:0},uA:{value:0},uM:{value:o.tela?o.tela():_telaCopri1736(o.c1,o.c2,o.sigla,o.motto)},uS:{value:new THREE.Vector4(o.a[0],o.a[1],o.b[0],o.b[1])},uR:{value:o.casa?1:0},uW:{value:Math.max(0.35,Math.min(1,(o.a[1]-o.b[1])/7))},uLu:{value:1}};
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,
    vertexShader:"uniform float uT;uniform float uA;uniform vec4 uS;uniform float uR;uniform float uW;varying vec2 vU;varying float vL;\n"+
      "float onda(vec2 q){return uW*(0.26*sin(q.x*21.0-uT*2.4+q.y*3.0)+0.17*sin(q.x*39.0+q.y*9.0+uT*3.3)+0.20*sin(q.y*13.0-uT*2.1+q.x*7.0));}\n"+
      "void main(){float v=min(uv.y,uA);vec2 q=vec2(uv.x,v);float h=onda(q),dx=(onda(q+vec2(0.012,0.0))-h),dy=(onda(q+vec2(0.0,0.03))-h);\n"+
      "float orlo=smoothstep(0.0,0.05,uv.x)*smoothstep(1.0,0.95,uv.x);vec2 xy=mix(uS.xy,uS.zw,v);float rot=step(0.02,uA)*step(uA,0.985)*smoothstep(uA-0.10,uA,uv.y)*0.55;\n"+
      "vec3 p=vec3(xy.x,xy.y+h*mix(0.5,1.0,orlo)-0.35*(1.0-orlo)+rot,position.z);vL=1.0-1.5*dx-1.0*dy-0.35*rot;vU=vec2(uR>0.5?uv.x:1.0-uv.x,1.0-v);\n"+
      "gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",
    fragmentShader:"uniform sampler2D uM;uniform float uLu;varying vec2 vU;varying float vL;\nvoid main(){vec4 t=texture2D(uM,vU);gl_FragColor=vec4(pow(t.rgb,vec3(1.95))*clamp(vL,0.45,1.2)*uLu,1.0);\n#include <encodings_fragment>\n}"}));
  m.frustumCulled=false;m.raycast=()=>{};m.visible=false;m.name='copri1736';m.userData.ost245=false;parent.add(m);return{m,U};}
/* [giro 2675 · PO-2902 — rosso __CPM_NO_G2675] IL RITMO E' UNO SOLO. I colpi li decide l'audio (`ritmoTifo2693`, `tamburi2693` del giro 2693): mani dei tamburini,
   capo coro e gente attorno leggono quei numeri, cosi' la mazza tocca la pelle quando si sente il colpo. Senza quelle funzioni c'e' un ritmo di riserva
   della stessa forma. sx/dx = quota della mazza (0 sulla pelle) · mani 0 = si toccano · salto 0 = piedi a terra · barra 0..1 sulle quattro battute. */
const _g2675=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2675),TAMBURI2675_Z=8.6;
function quanti2675(c){try{if(typeof tamburi2693==='function')return tamburi2693(c);}catch(_e){}
  if(!c||c.tier==='trial'||c.tier==='friendly'||c.tier==='u18')return{casa:0,ospiti:0};const k=c.capacity||20000,gr=c.derby||c.isFinal||c.tier==='derby'||c.tier==='final';
  return{casa:k<16000?1:k<38000?3:gr?6:4,ospiti:(c.awayFill||0)<0.2?0:gr?2:1};}
const _R2675={casa:{on:false,lv:0},ospiti:{on:false,lv:0},bpm:104,sx:0.3,dx:0.3,mani:1,salto:0,barra:0,acc:0};
function ritmo2675(sec){try{if(typeof ritmoTifo2693==='function'){const r=ritmoTifo2693();if(r)return r;}}catch(_e){}
  const R=_R2675,c=sec%46;R.casa.on=c<30;R.ospiti.on=c>34&&c<42;R.casa.lv=c<14?1:2;const b=sec*R.bpm/60,f=b%1,q=Math.floor(b)%4,g=(b*2)%2/2;/* mano destra sui quarti, sinistra in levare e sul terzo colpo doppia */
  const su=x=>Math.pow(Math.sin(Math.PI*x),0.8);R.dx=su(f);R.sx=q===2?su(g*2%1):su((b+0.5)%1);R.mani=Math.sin(Math.PI*f);R.salto=Math.sin(Math.PI*f);R.barra=(b%4)/4;R.acc=q===0?1-f:0;return R;}
/* le braccia di chi suona (bT75) e del capo coro (bC75): angoli (spalla di lato, spalla avanti, gomito di lato, gomito avanti). Gli stessi conti muovono le mazze */
const BRACCIA2675="vec4 bT75(float sd,vec2 h,float on){float k=mix(0.42,sd>0.0?h.x:h.y,on);return mix(vec4(0.64,0.45,-0.09,0.70),vec4(1.25,0.35,1.25,0.10),k);}\nvec4 bC75(float sd,float h,float on){return sd<0.0?vec4(0.45,1.10,-2.98,-1.00):vec4(0.35,mix(0.5,mix(1.45,2.75,h),on),0.0,0.25);}\nfloat gC75(float b){return 0.38*sin(b*6.2832);}\n";
/* i tamburi, le mazze, le tracolle, i gradini, il trespolo e il megafono: una mesh per curva (fuori quadro non costa), i corpi li disegna la folla */
function tamburini2675(parent,lista){
  const P=[],Q=[],C=[],I=[],S=[],N=12,R=0.31,W=0.20,CY=0.99,CZ=0.47;/* Q: tipo 0 tamburino 1 capo coro · pezzo 0 fermo 1 col corpo 2 mazza destra 3 mazza sinistra. C: 0 fusto 1 cerchio 2 pelle 3 legno 4 feltro 5 cinghia 6 ferro 7 tela del club 8 megafono */
  const v=(x,y,z,t,p,c,s,a,b)=>{P.push(x,y,z);Q.push(t,p);C.push(c);S.push(s,a||0,b||0);return P.length/3-1;};
  const nastro=(A,B,t,p,c,sh)=>{const b=P.length/3;for(let i=0;i<A.length;i++){const s=sh?sh(i):1;v(...A[i],t,p,c,s);v(...B[i],t,p,c,s);}for(let i=0;i<A.length-1;i++){const a=b+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}};
  const cer=(x,r)=>Array.from({length:N+1},(_,i)=>{const a=i/N*Math.PI*2;return[x,CY+Math.sin(a)*r,CZ+Math.cos(a)*r];}),lum=i=>0.72+0.34*Math.max(0,Math.sin(i/N*Math.PI*2)*0.8+0.2);
  nastro(cer(-W,R),cer(W,R),0,1,0,lum);
  for(const s of [-1,1]){nastro(cer(s*(W-0.045),R*1.07),cer(s*(W+0.012),R*1.07),0,1,1,lum);nastro(cer(s*(W+0.012),R*1.07),cer(s*W,R*0.95),0,1,1);
    const c=v(s*W,CY,CZ,0,1,2,1,0,0),b=P.length/3;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;v(s*W,CY+Math.sin(a)*R*0.95,CZ+Math.cos(a)*R*0.95,0,1,2,1,Math.cos(a)*s,Math.sin(a));if(i)I.push(c,b+i-1,b+i);}
    /* la tracolla: dal tamburo sopra la spalla fino alla schiena */
    const T=[[s*0.19,CY+R*0.92,CZ-0.08],[s*0.15,1.40,0.17],[s*0.13,1.49,0.03],[s*0.10,1.38,-0.16],[-s*0.02,1.10,-0.18]];nastro(T.map(q=>[q[0]-0.03,q[1],q[2]]),T.map(q=>[q[0]+0.03,q[1],q[2]]),0,1,5);
    /* mazza: y = distanza dalla mano, x e z = spessore */
    const pz=s>0?2:3,an=(y,r,n)=>Array.from({length:n+1},(_,i)=>{const a=i/n*Math.PI*2;return[Math.cos(a)*r,y,Math.sin(a)*r];});nastro(an(-0.06,0.014,4),an(0.20,0.014,4),0,pz,3);nastro(an(0.17,0.030,6),an(0.21,0.062,6),0,pz,4);nastro(an(0.21,0.062,6),an(0.27,0.050,6),0,pz,4);nastro(an(0.27,0.050,6),an(0.275,0,6),0,pz,4,()=>0.85);}
  const cassa=(x0,x1,y0,y1,z0,z1,t,c,cf)=>{for(const [q,cc,s] of [[[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],cf==null?c:cf,1],[[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],c,1.1],[[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],c,0.7],[[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],c,0.7]]){const b=q.map((p,i)=>v(...p,t,0,cc,s,i===0||i===3?-1:1,i<2?0:1));I.push(b[0],b[1],b[2],b[0],b[2],b[3]);}};
  cassa(-0.44,0.44,-0.90,0.0,-0.25,0.42,0,6);
  /* capo coro (guarda la curva: il campo e' verso -z): pedana, telo del club verso il campo, corrimano, megafono */
  cassa(-0.52,0.52,-0.10,0.0,-0.36,0.36,1,6);for(const x of [-0.50,0.50])for(const z of [-0.34,0.34])nastro([[x-0.025,-1.5,z],[x-0.025,z<0?1.02:0,z]],[[x+0.025,-1.5,z],[x+0.025,z<0?1.02:0,z]],1,0,6);
  nastro([[-0.52,1.00,-0.345],[-0.52,1.05,-0.345]],[[0.52,1.00,-0.345],[0.52,1.05,-0.345]],1,0,6);
  {const b=[[-0.49,0.02],[0.49,0.02],[0.49,0.80],[-0.49,0.80]].map((q,i)=>v(q[0],q[1],-0.36,1,0,7,1,q[0]/0.49,i<2?0:1));I.push(b[0],b[1],b[2],b[0],b[2],b[3]);}
  {const an=(z,r)=>Array.from({length:9},(_,i)=>{const a=i/8*Math.PI*2;return[-0.03+Math.cos(a)*r,1.55+Math.sin(a)*r,z];});nastro(an(0.20,0.035),an(0.42,0.060),1,1,8);nastro(an(0.42,0.060),an(0.60,0.145),1,1,8,i=>0.75+0.25*Math.sin(i/8*Math.PI*2));}
  const out=[],U={uB75:{value:new THREE.Vector4(0,0,0,0)},uK75:{value:new THREE.Vector4(0.3,0.3,1,0)},uLu:{value:1}};
  const mat=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:"attribute vec2 aQ;attribute float aC;attribute vec3 aS;attribute vec4 iP;attribute vec4 iD;attribute vec3 iK;attribute vec3 iC;uniform vec4 uB75;uniform vec4 uK75;varying vec3 vC;varying vec3 vK;varying vec3 vQ;\n"+BRACCIA2675+
      "vec3 rA(vec3 v,float sd,float a,float f){float c=cos(-f),s=sin(-f);v=vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);float t=sd*a;c=cos(t);s=sin(t);return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}\n"+
      "void main(){float on=iD.z>0.5?uB75.x:uB75.y;vec3 p=position;\n"+
      "if(aQ.y>1.5){float sd=aQ.y<2.5?1.0:-1.0;vec2 hh=iD.w>0.5?uK75.xy:uK75.yx;vec4 g=bT75(sd,hh,on);float k=mix(0.42,sd>0.0?hh.x:hh.y,on);vec3 E=vec3(sd*0.205,1.38,0.0)+rA(vec3(0.0,-0.30,0.0),sd,g.x,g.y),H=E+rA(vec3(0.0,-0.33,0.0),sd,g.x+g.z,g.y+g.w);\n"+
      " vec3 d=normalize(mix(vec3(-sd*0.93,-0.08,0.30),vec3(-sd*0.30,0.90,0.25),k)),a=normalize(cross(d,vec3(0.0,0.31,1.0))),b=cross(d,a);p=H+d*position.y+a*position.x+b*position.z;}\n"+
      "if(abs(aQ.x-iD.y)>0.5)p=vec3(0.0,1.0,0.0);\n"+
      "if(aQ.y>0.5){p.y+=0.07*uK75.w*on;if(iD.y>0.5){float j=gC75(uB75.z)*on,cj=cos(j),sj=sin(j);p=vec3(p.x*cj+p.z*sj,p.y,-p.x*sj+p.z*cj);}}\n"+
      "p*=iD.x;float c=cos(iP.w),s=sin(iP.w);p=vec3(p.x*c+p.z*s,p.y-0.04,-p.x*s+p.z*c)+iP.xyz;\n"+
      "vK=iK;vQ=vec3(aS.yz,aC);vC=(aC<0.5?iK:aC<1.5?iC:aC<2.5?vec3(0.93,0.90,0.82):aC<3.5?vec3(0.46,0.30,0.17):aC<4.5?vec3(0.90,0.87,0.78):aC<5.5?iC*0.75:aC<6.5?vec3(0.30,0.32,0.36):aC<7.5?iC:vec3(0.93,0.93,0.95))*aS.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",
    fragmentShader:"uniform float uLu;varying vec3 vC;varying vec3 vK;varying vec3 vQ;\nvoid main(){vec3 c=vC;if(vQ.z>1.5&&vQ.z<2.5){float r=length(vQ.xy);c*=0.86+0.14*smoothstep(1.0,0.75,r);if(r<0.62&&r>0.50)c=vK;else if(r<=0.50&&vQ.x<0.0)c=mix(c,vK,0.9);}else if(vQ.z>6.5&&vQ.z<7.5){if(abs(vQ.y-0.5)<0.30)c=vK;if(abs(vQ.x)>0.93)c*=0.8;}gl_FragColor=vec4(pow(max(c,0.0),vec3(2.2))*uLu,1.0);\n#include <encodings_fragment>\n}"});
  for(const casa of [true,false]){const A=lista.filter(e=>!!e.casa===casa),n=A.length;if(!n)continue;const g=new THREE.InstancedBufferGeometry(),iP=new Float32Array(n*4),iD=new Float32Array(n*4),iK=new Float32Array(n*3),iC=new Float32Array(n*3),z=new THREE.Color();
    g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aQ',new THREE.Float32BufferAttribute(Q,2));g.setAttribute('aC',new THREE.Float32BufferAttribute(C,1));g.setAttribute('aS',new THREE.Float32BufferAttribute(S,3));g.setIndex(I);
    A.forEach((e,i)=>{iP.set([e.x,e.y,e.z,e.yaw],i*4);iD.set([e.sc,e.capo?1:0,casa?1:0,e.scambio?1:0],i*4);z.set(e.c1);iK.set([z.r,z.g,z.b],i*3);z.set(e.c2);iC.set([z.r,z.g,z.b],i*3);});
    g.setAttribute('iP',new THREE.InstancedBufferAttribute(iP,4));g.setAttribute('iD',new THREE.InstancedBufferAttribute(iD,4));g.setAttribute('iK',new THREE.InstancedBufferAttribute(iK,3));g.setAttribute('iC',new THREE.InstancedBufferAttribute(iC,3));g.instanceCount=n;
    const b=new THREE.Box3();A.forEach(e=>b.expandByPoint(new THREE.Vector3(e.x,e.y+1,e.z)));g.boundingSphere=b.getBoundingSphere(new THREE.Sphere());g.boundingSphere.radius+=1.6;
    const m=new THREE.Mesh(g,mat);m.raycast=()=>{};m.name='tamburini2675';parent.add(m);out.push(m);}
  return{m:out,U,n:lista.length,tri:I.length/3};}
/* i tamburi in prima fila: fusto nei colori della squadra, due pelli chiare, la mazza che batte a tempo. Una mesh a istanze per tutto lo stadio. */
function tamburi1736(parent,lista){
  const P=[],K=[],A=[],I=[],B=[],N=12,R=0.46,L=0.30,uomo=!(typeof window!=='undefined'&&window.__CPM_NO_G2475);/* K: 0 fusto, 1 cerchio, 2 pelle, 3 mazza · A: 1 = si muove */
  const anello=(x0,x1,r0,r1,k)=>{const b=P.length/3;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2,c=Math.cos(t),s=Math.sin(t);P.push(x0,c*r0,s*r0,x1,c*r1,s*r1);K.push(k,k);A.push(0,0);}for(let i=0;i<N;i++){const a=b+i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}};
  anello(-L,L,R,R,0);for(const s of [-1,1]){anello(s*L,s*(L-0.07),R*1.12,R*1.12,1);anello(s*L,s*L,R*1.12,R*0.92,1);anello(s*L,s*L,R*0.92,0,2);}
  const asta=(r,x0,y0,x1,y1)=>{const b=P.length/3;for(const [x,y] of [[x0,y0],[x1,y1]])for(let i=0;i<4;i++){const t=i*Math.PI/2;P.push(x+Math.cos(t)*r,y,Math.sin(t)*r);K.push(3);A.push(1);}for(let i=0;i<4;i++){const j=(i+1)%4;I.push(b+i,b+4+i,b+j,b+j,b+4+i,b+4+j);}};
  if(!uomo){asta(0.035,-L-0.10,0.95,-L-0.10,0.12);asta(0.11,-L-0.10,0.24,-L-0.10,0.02);for(let i=0;i<K.length;i++)B.push(1);}
  else{/* [giro 2475 — rosso __CPM_NO_G2475] IL TAMBURO HA CHI LO SUONA. Erano due dischi chiari sospesi sulla ringhiera, con una mazza che batteva da sola.
       Il fusto si mette di sbieco e dietro c'e' un tifoso (busto, testa col berretto, sciarpa, due braccia con la mazza) che batte una pelle per mano.
       Il campo e' verso -x. K: 4 maglia, 5 pelle, 6 berretto e sciarpa · A: quanto il punto segue la mano, col segno del lato · B: ombra cotta. */
    const cu=-0.5,su=0.866;for(let i=0;i<K.length;i++){const x=P[i*3],z=P[i*3+2];B.push(K[i]===0?0.72+0.28*Math.max(0,(P[i*3+1]*0.8-z*0)/R+0.2):1);P[i*3]=(x*cu-z*su)*0.86;P[i*3+1]*=0.86;P[i*3+2]=(x*su+z*cu)*0.86;}
    const giro=(C,n,k)=>{/* anelli [x,y,z,rx,rz] uno sull'altro */const b=P.length/3;for(const [x,y,z,rx,rz] of C)for(let i=0;i<=n;i++){const t=i/n*Math.PI*2,c=Math.cos(t),w=Math.sin(t);P.push(x+c*rx,y,z+w*rz);K.push(k);A.push(0);B.push(0.78-0.24*c);}
      for(let j=0;j<C.length-1;j++)for(let i=0;i<n;i++){const a=b+j*(n+1)+i;I.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1);}};
    const X=0.50;giro([[X,-1.42,0,0.12,0.16],[X,-0.30,0,0.16,0.20]],8,7);giro([[X,-0.32,0,0.17,0.22],[X,0.38,0,0.16,0.26],[X,0.55,0,0.12,0.23],[X,0.61,0,0.05,0.07]],8,4);giro([[X-0.02,0.54,0,0.13,0.14],[X-0.02,0.65,0,0.10,0.11]],8,6);
    giro([[X,0.63,0,0.05,0.06],[X,0.70,0,0.10,0.09],[X,0.81,0,0.12,0.10],[X,0.86,0,0.12,0.10]],8,5);giro([[X-0.02,0.85,0,0.15,0.12],[X,0.92,0,0.12,0.11],[X,0.97,0,0.02,0.02]],8,6);
    const tubo=(p,q,r0,r1,w0,w1,k)=>{const b=P.length/3,d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(d[0],d[1],d[2])||1,h=Math.hypot(d[0],d[2])||1e-4,a=[d[2]/h,0,-d[0]/h],e=[-d[1]*a[2]/l,(d[0]*-a[2]+d[2]*a[0])/l,d[1]*a[0]/l];
      for(const [o,r,w] of [[p,r0,w0],[q,r1,w1]])for(let i=0;i<5;i++){const t=i/5*Math.PI*2,c=Math.cos(t)*r,v=Math.sin(t)*r;P.push(o[0]+a[0]*c+e[0]*v,o[1]+a[1]*c+e[1]*v,o[2]+a[2]*c+e[2]*v);K.push(k);A.push(w);B.push(0.80+0.18*Math.sin(t));}
      for(let i=0;i<5;i++){const j=(i+1)%5;I.push(b+i,b+j,b+5+i,b+j,b+5+j,b+5+i);}};
    for(const [g,S,E,H,T] of [[1,[X,0.51,0.24],[0.44,0.22,0.46],[0.14,0.08,0.54],[-0.17,0,0.30]],[-1,[X,0.51,-0.24],[0.56,0.22,-0.48],[0.42,0.08,-0.55],[0.17,0,-0.30]]]){
      tubo(S,E,0.075,0.06,0,0.5*g,4);tubo(E,H,0.055,0.04,0.5*g,g,5);const m=[H[0]+(T[0]-H[0])*0.7,H[1],H[2]+(T[2]-H[2])*0.7];tubo(H,m,0.022,0.022,g,1.2*g,3);tubo(m,T,0.09,0.09,1.2*g,1.3*g,2);tubo(T,[T[0]*0.97,T[1],T[2]*0.97],0.09,0.005,1.3*g,1.3*g,2);}
  }
  const g=new THREE.InstancedBufferGeometry(),n=lista.length,iP=new Float32Array(n*4),iK=new Float32Array(n*3),iC=new Float32Array(n*3),z=new THREE.Color();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(K,1));g.setAttribute('aM',new THREE.Float32BufferAttribute(A,1));g.setAttribute('aB',new THREE.Float32BufferAttribute(B,1));g.setIndex(I);
  lista.forEach((e,i)=>{iP.set([e.x,e.y,e.z,e.casa?0:Math.PI],i*4);z.set(e.c1);iK.set([z.r,z.g,z.b],i*3);z.set(e.c2);iC.set([z.r,z.g,z.b],i*3);});
  g.setAttribute('iP',new THREE.InstancedBufferAttribute(iP,4));g.setAttribute('iK',new THREE.InstancedBufferAttribute(iK,3));g.setAttribute('iC',new THREE.InstancedBufferAttribute(iC,3));g.instanceCount=n;
  const U={uT:{value:0},uLu:{value:1}};
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,
    vertexShader:"attribute float aK;attribute float aM;attribute float aB;attribute vec4 iP;attribute vec3 iK;attribute vec3 iC;uniform float uT;varying vec3 vC;\n"+
      "void main(){float b=pow(abs(sin(uT*3.4+iP.w)),3.0);vec3 p=position;"+(uomo?"float bb=pow(abs(aM>0.0?sin(uT*3.4+iP.z):cos(uT*3.4+iP.z)),3.0);p+=abs(aM)*(1.0-bb)*vec3(sign(aM)*-0.12,0.26,sign(aM)*0.21);if(aK>3.5)p.y+=0.03*b;":"if(aM>0.5){float d=p.y-0.95,a=-0.75*b;p.x=-0.40+(p.x+0.40)*cos(a)+d*sin(a);p.y=0.95+d*cos(a);}")+"\n"+
      "float c=cos(iP.w),s=sin(iP.w);p=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c)+iP.xyz;p.y+=0.02*(1.0-b);\n"+
      "float rr=length(position.yz);vC=(aK<0.5?iK*(0.80+0.25*position.y/0.46):aK<1.5?iC*0.9:aK<2.5?mix(vec3(0.93,0.90,0.82),vec3(0.70,0.66,0.58),step(0.4,rr)):aK<3.5?vec3(0.36,0.22,0.12):aK<4.5?iK*0.85+0.03:aK<5.5?mix(vec3(0.86,0.64,0.50),vec3(0.42,0.27,0.19),step(0.5,fract(iP.z*0.37))):aK<6.5?iC*0.9:vec3(0.20,0.26,0.40))*aB;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",
    fragmentShader:"uniform float uLu;varying vec3 vC;\nvoid main(){gl_FragColor=vec4(pow(max(vC,0.0),vec3(2.2))*uLu,1.0);\n#include <encodings_fragment>\n}"}));
  m.frustumCulled=false;m.raycast=()=>{};m.name='tamburi1736';parent.add(m);return{m,U,n};}
/* [giro 2472] il cartoncino copre tutto il posto: a 0,62 restavano fessure scure fra vicini */
const largo2472=()=>(typeof window!=='undefined'&&window.__CPM_NO_G2472)?0.62:0.76;
function tessere1732(posti,tx,modo,uvDi,cella){
  const Q=[];for(let i=0;i<posti.length;i+=4){const uv=uvDi(posti[i],posti[i+1],posti[i+2]);if(uv)Q.push([i,uv[0],uv[1]]);}
  if(Q.length<120)return null;
  const sci=modo==='sciarpe',alto=sci?0.42:largo2472()>0.7?1.20:0.96,g=new THREE.PlaneGeometry(sci?0.80:largo2472(),alto,sci?2:1,1);g.translate(0,sci?0.98:0.96-alto/2,0);/* [giro 2703] la sciarpa: stretta, sopra la testa *//* [giro 2472] piu' alto verso il basso: meno riga scura fra le file */const n=Q.length,iT=new Float32Array(n*4);
  const mat=new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide,opacity:0});
  const m=new THREE.InstancedMesh(g,mat,n),M=new THREE.Matrix4(),q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3(1,1,1);
  Q.forEach((c,k)=>{const i=c[0],yw=posti[i+3],h=(Math.imul(k+1,2654435761)>>>0)/4294967296;E.set(0,yw,0);q.setFromEuler(E);P.set(posti[i]+Math.sin(yw)*0.26,posti[i+1]+1.08,posti[i+2]+Math.cos(yw)*0.26);M.compose(P,q,S);m.setMatrixAt(k,M);iT.set([c[1],c[2],h,Math.abs(c[1]-0.5)*2],k*4);});
  g.setAttribute("iT",new THREE.InstancedBufferAttribute(iT,4));
  const gira=(modo==='gira'||modo==='svela')?1:0,svela=modo==='svela'?1:0,netta=modo==='netta'?1:0,film=modo==='film'?1:0,f4=v=>(+v).toFixed(5),uA={get value(){return Math.min(1,mat.opacity/0.94);}},uT={get value(){return (typeof performance!=='undefined'?performance.now():0)*0.001;}};
  mat.onBeforeCompile=sh=>{sh.uniforms.uA=uA;sh.uniforms.uTm=uT;sh.uniforms.uOf={value:tx.offset};
    sh.vertexShader="attribute vec4 iT;uniform float uA;uniform float uTm;uniform vec2 uOf;varying vec2 vC;varying float vO;\n"+sh.vertexShader.replace("#include <begin_vertex>",[
      "float ap=clamp(uA*1.7-0.45*iT.w-0.25*iT.z,0.0,1.0);ap=ap*ap*(3.0-2.0*ap);",
      "vec3 p=vec3(position);float a=mix(1.75,-0.10+0.22*(iT.z-0.5)+0.05*sin(uTm*2.3+iT.z*40.0),ap);",
      "float lato=0.0,gy=0.10*(fract(iT.z*7.3)-0.5);",
      /* [giro 4125 · coreografie nuove — rosso __CPM_NO_G4125] IL CARTONE: la tela e' un foglio di NC x NR fotogrammi e uOf.x conta i fotogrammi passati.
         Ogni colonna cambia fotogramma con un fronte che corre lungo la curva (SP = quanti fotogrammi di ritardo fra un capo e l'altro); il cartoncino si chiude
         di taglio prima del cambio e si riapre dopo, come le mani che lo girano. Dopo l'ultimo fotogramma se ne tengono HO fermi, poi si ricomincia. */
      film?("float lf=max(0.0,uOf.x-"+f4(cella[4])+"*iT.x-0.05*iT.z);float L=float("+(cella[2]*cella[3])+"+"+cella[5]+"),fs=mod(floor(lf),L),fr=min(fs,float("+(cella[2]*cella[3]-1)+")),ff=fract(lf);"+
        "float ch0=step(fs,float("+(cella[2]*cella[3]-1)+"))*step(0.5,lf),ch1=(fs+1.0>float("+(cella[2]*cella[3]-1)+")&&fs+1.0<L)?0.0:1.0;float sp=min(mix(1.0,smoothstep(0.0,0.12,ff),ch0),mix(1.0,1.0-smoothstep(0.88,1.0,ff),ch1));"+
        "gy+=acos(clamp(0.04+0.96*sp,0.0,1.0));"):"",
      gira?"float kk=floor(uOf.x),f=(uOf.x-kk)*1.15,st=1.0-smoothstep(f-0.07,f+0.001,"+(svela?"iT.w*0.93+0.04*iT.z":"iT.x+0.04*(iT.z-0.5)")+");if(mod(kk,2.0)>0.5)st=1.0-st;gy+=st*3.14159;lato=step(0.5,st);":"",
      sci?"float ond=sin(6.2832*(uOf.x+iT.x*1.6)+iT.z*0.7);a*=1.0-ap;p.y-=0.05*(1.0-abs(position.x)*2.5);p.x+=0.16*ond*ap;p.y+=0.10*ap*abs(ond)+position.x*0.30*ond*ap;gy*=0.4;":"",
      "p.x=p.x*cos(gy);p.z+=position.x*sin(gy);",
      "p=vec3(p.x,p.y*cos(a),p.z+p.y*sin(a));p*=step(0.01,ap);p.y-=(1.0-ap)*0.35;",
      film?("float fc=mod(fr,"+cella[2]+".0),fw=float("+(cella[3]-1)+")-floor(fr/"+cella[2]+".0);vC=vec2((clamp(iT.x+(uv.x-0.5)*"+f4(cella[0])+",0.003,0.997)+fc)/"+cella[2]+".0,(clamp(iT.y+(uv.y-0.5)*"+f4(cella[1])+",0.006,0.994)+fw)/"+cella[3]+".0);"):
      svela?("vC=vec2((iT.x+(uv.x-0.5)*"+cella[0].toFixed(5)+"*(1.0-2.0*lato))*0.5+lato*0.5,iT.y+(uv.y-0.5)*"+cella[1].toFixed(5)+");"):sci?"vC=vec2(uv.x,(floor(iT.z*2.999)+0.04+0.92*uv.y)/3.0);":gira?"vC=vec2(iT.x*0.5+lato*0.5,iT.y);":netta?("vC=iT.xy+vec2(uv.x-0.5,uv.y-0.5)*vec2("+cella[0].toFixed(5)+","+cella[1].toFixed(5)+");"):"vC=iT.xy+vec2(uOf.x,0.0);",
      "vO=(0.86+0.16*fract(iT.z*13.7))*(0.90+0.10*uv.y);",film?"vO*=0.55+0.45*sp;":"",
      "vec3 transformed=p;"].join("\n"));
    sh.fragmentShader="varying vec2 vC;varying float vO;\n"+sh.fragmentShader.replace("#include <map_fragment>","vec4 tc=mapTexelToLinear(texture2D(map,vC));diffuseColor=vec4("+(largo2472()>0.7?"max(tc.rgb,vec3(0.020))":"tc.rgb")+"*vO,1.0);");};/* [giro 2472] un cartoncino nero prende luce: a zero sembrava un buco nella curva */
  mat.customProgramCacheKey=()=>"tessere1732"+modo+(largo2472()>0.7?"n":"")+(netta||svela||film?cella.join():"");
  m.frustumCulled=false;m.raycast=()=>{};m.userData.n1732=n;return m;
}
/* [giro 1671 PO-1898] IL PRATO SI LEGGEVA COME UN PANNO VERDE. Misurato a 412 px: rosso del pixel a zero (verde fluorescente), due sole fasce in
   quadro, chiazze scure ovali ripetute, con la neve tinta unita senza grana. La regola del prato sta qui e la leggono sia il 3D (src/12) sia il
   campo 2D (src/15), perche' i due non devono essere diversi: verde naturale (la lega e il club ne spostano la tinta), numero di fasce vero
   (5-6 u l'una), verso e motivo del taglio dal seme del club: 0 fasce in larghezza · 1 fasce in lunghezza · 2 scacchi. `ch`/`sc` = fascia
   chiara e scura, sRGB 0..1. Rosso __CPM_NO_G1671. */
const _g1671=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1671);
function prato1671(club,meteo,big){
  const pal=getStadiumPalette(club||{}),ga=pal.grassA,R=((ga>>16)&255)/255,G=((ga>>8)&255)/255;
  const ws=String((meteo&&typeof meteo==="object")?((meteo.id||"")+" "+(meteo.name||"")+" "+(meteo.pitchFx||"")):(meteo||"")).toLowerCase();
  const neve=/snow|neve/.test(ws),bagnato=/rain|pioggia|temporal|storm|drizzle/.test(ws),sole=/seren|sole|\bsun\b|clear|☀/.test(ws);
  const sd=Math.abs(hashStr(((club&&(club.id||club.n))||"x")+"_pitch")),motivo=(sd>>3)%5===0?2:((sd>>3)&1)?0:1;
  const cal=Math.max(0,Math.min(1,(R/Math.max(G,0.01)-0.33)/0.3)),lum=(1+(G-0.33)*0.45)*(bagnato?0.86:sole?1.05:1),d=big?0.12:0.095;
  const base=[0.265+0.075*cal,0.430,0.175-0.02*cal].map(v=>v*lum);
  const f=k=>base.map(v=>{const c=Math.min(1,v*k);return neve?c+(0.90-c)*0.22:c;});
  return {motivo,nx:18,nz:12,ch:f(1+d),sc:f(1-d),d,neve,bagnato,sd};
}

/* [giro 1672 PO-1899] LE GRADINATE ERANO SCATOLE GRIGIE. A 412 px il cemento, la copertura e il sottotetto uscivano a tinta piena, le scale come una
   striscia lilla, la ringhiera un listello. Il dettaglio lo scrive il materiale (nessuna trama, nessuna mesh, nessun disegno in piu'): pannelli e
   colature sul cemento, corsi sui mattoni, giunti sull'acciaio, lamiera sulla copertura, travi e fila di faretti nel sottotetto, gradini con la
   riga chiara sulle scale, ringhiera a montanti col campo che si vede attraverso. Ogni riga sottile svanisce con la distanza, cosi' da lontano
   non sfarfalla. Rosso __CPM_NO_G1672. */
const _g1672=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1672);
const _GL1672=['varying vec3 vP72,vN72,vO72;','float h72(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
  'float n72(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h72(i),h72(i+vec2(1.0,0.0)),f.x),mix(h72(i+vec2(0.0,1.0)),h72(i+vec2(1.0,1.0)),f.x),f.y);}',
  'float r72(float v,float p,float w,float dc){float t=abs(fract(v/p+0.5)-0.5)*p;float a=0.012+dc*0.0016;return (1.0-smoothstep(w,w+a,t))*(1.0-smoothstep(p*14.0,p*46.0,dc));}',''].join('\n');/* riga ogni p, larga w */
/* [giro 1675 PO-1902] sui telefoni lenti (qualita' ridotta del giro 1632) ringhiere e prato non compilano programmi propri: la ringhiera torna al
   listello pieno, il prato tiene colori, fasce e motivo ma coi materiali di serie (src/12). Rosso __CPM_NO_G1675. */
const _lieve1675=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1675)&&typeof effetto1632==='function'&&!effetto1632('caro');
/* [giro 2176 PO-2403, rosso __CPM_NO_G2176C] DOV'E' LA TELECAMERA, DENTRO UN MATERIALE LAMBERT. three r128 non passa cameraPosition ai Lambert: valeva sempre
   zero, quindi l'ombra della tribuna (giro 1676) camminava sul campo insieme alla camera e grana e taglio dell'erba (giro 1671) partivano dal centro del
   campo invece che da chi guarda. La posizione si ricava da viewMatrix, che ai Lambert arriva. Chi scrive un materiale Lambert usa questa. */
const _cam2176=()=>typeof window!=='undefined'&&window.__CPM_NO_G2176C?'cameraPosition':'(-(viewMatrix[3].xyz*mat3(viewMatrix)))';
function _det1672(m,tipo){
  if(typeof effetto1632==='function'&&!effetto1632('caro'))return m;/* telefoni lenti: materiale liscio, il resto dello stadio uguale */
  const T={cemento:['float jx=r72(u,3.2,0.035,dc),jy=r72(v,1.5,0.03,dc);float col=n72(vec2(u*1.7,v*0.16))*0.6+n72(vec2(u*0.35,v*0.35))*0.4;',
      'k*=0.86+0.30*col;k*=1.0-0.34*max(jx,jy);k*=0.93+0.14*h72(floor(vec2(u/3.2+0.5,v/1.5+0.5)));c*=vec3(1.03,1.0,0.95);'],
    mattoni:['float rg=floor(v/0.32);float jy=r72(v,0.32,0.02,dc),jx=r72(u+mod(rg,2.0)*0.45,0.9,0.02,dc);float vic=1.0-smoothstep(18.0,60.0,dc);',
      'k*=mix(1.0,0.80+0.36*h72(vec2(floor((u+mod(rg,2.0)*0.45)/0.9),rg)),vic);k*=0.90+0.20*n72(vec2(u,v)*0.3);c=mix(c,vec3(0.52,0.48,0.43),0.55*max(jx,jy));'],
    acciaio:['k*=1.0-0.30*r72(u,4.0,0.03,dc);k*=0.92+0.16*n72(vec2(u*0.4,v*2.0));'],
    tetto:['float s=r72(vO72.x,1.1,0.07,dc);k*=1.0-0.22*s;k*=0.90+0.20*n72(vec2(vO72.x*0.12,vO72.z*0.5));'],
    /* piano del sottotetto: x lungo la tribuna, y dal retro al filo campo */
    sotto:['float tr=r72(vO72.x,6.0,0.20,dc),ar=r72(vO72.y,2.2,0.09,dc),la=r72(vO72.x,0.55,0.05,dc*2.0);k*=1.0-0.10*la;k*=1.0-0.42*max(tr,ar);k*=0.72+0.5*clamp(0.5+vO72.y*0.05,0.0,1.0);',
      'vec2 q=vec2((fract(vO72.x/6.0)-0.5)*6.0,(fract(vO72.y/4.4)-0.5)*4.4);float fl=1.0-smoothstep(0.16,0.24+dc*0.002,length(q*vec2(0.55,1.0)));e72=vec3(1.0,0.95,0.84)*(fl*0.95+0.10*exp(-dot(q,q)*0.55));'],
    scala:['float g=fract(vO72.y/0.62);float vic=1.0-smoothstep(16.0,60.0,dc);k*=mix(0.86,(g<0.42?0.60:1.02),vic);c=mix(c,vec3(0.86,0.78,0.42),vic*0.75*step(0.42,g)*step(g,0.54));k*=1.0-0.35*vic*smoothstep(0.36,0.42,abs(vO72.x));']};const B=Object.keys(T).map((k,i)=>(i?'else ':'')+'if(uT72<'+i+'.5){'+T[k].join('\n')+'}').join('\n'),iT=Object.keys(T).indexOf(tipo);/* un programma solo per tutti i tipi: la scena non deve compilarne sei */
  m.onBeforeCompile=sh=>{sh.uniforms.uT72={value:iT};sh.vertexShader='varying vec3 vP72,vN72,vO72;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w=vec4(position,1.0);vec3 nn=normal;\n#ifdef USE_INSTANCING\nw=instanceMatrix*w;nn=mat3(instanceMatrix)*nn;\n#endif\nvO72=position;vP72=(modelMatrix*w).xyz;vN72=mat3(modelMatrix)*nn;}');
    sh.fragmentShader='uniform float uT72;\n'+_GL1672+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 e72=vec3(0.0);{vec3 aN=abs(normalize(vN72));float dc=length('+_cam2176()+'-vP72);float u=aN.y>0.7?vP72.x:(aN.x>aN.z?vP72.z:vP72.x),v=aN.y>0.7?vP72.z:vP72.y,k=1.0;vec3 c=diffuseColor.rgb;\n'+B+'\ndiffuseColor.rgb=c*k;}').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=e72;');};
  m.customProgramCacheKey=()=>'det1672';m.userData.det1672=tipo;m.needsUpdate=true;return m;
}
/* ringhiera: un piano alto 1 u con corrimano, due correnti e montanti ogni 1,5 u; da lontano diventa un velo pari alla copertura media */
function _ringhiera1672(){const m=new THREE.MeshLambertMaterial({color:0xb4bac2,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  m.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 vP72,vN72,vO72;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO72=position;vN72=normal;vP72=(modelMatrix*vec4(position,1.0)).xyz;');
    sh.fragmentShader=_GL1672+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{float dc=length('+_cam2176()+'-vP72),aa=0.012+dc*0.0014,y=vO72.y;float cm=1.0-smoothstep(0.045,0.045+aa,abs(y-0.44));float co=1.0-smoothstep(0.018,0.018+aa,min(abs(y-0.16),abs(y+0.12)));float mo=1.0-smoothstep(0.035,0.035+aa,abs(fract(vO72.x/1.5)-0.5)*1.5);float fi=1.0-smoothstep(0.03,0.03+aa,abs(y+0.42));float vic=1.0-smoothstep(30.0,90.0,dc);diffuseColor.a=max(max(cm,fi*0.9),max(co*0.75,mo*0.9)*vic+0.16*(1.0-vic))*0.95+0.05;}');};
  m.customProgramCacheKey=()=>'ringhiera1672';return m;}

/* [giro 1676 PO-1903] OGNI ORA HA LA SUA LUCE. Giorno, tramonto e notte avevano la stessa luce piatta: cambiava solo il pezzo di cielo. Ora la
   sagoma VERA dello stadio (tribune, copertura, torri) si disegna UNA volta dalla parte del sole in una mappa di profondita': di giorno l'ombra della
   tribuna cade sul prato e taglia gli spalti, al tramonto il sole basso accende solo le file alte, di notte e col cielo coperto la luce viene
   dall'alto e il fondo sotto la copertura resta scuro. Nessuna luce in piu' e nessun disegno per fotogramma: una moltiplicazione alla fine dei
   materiali che ci sono gia' (prato, righe, spalti, folla). Nel secondo tempo lo stadio gira: gira anche il sole (uK.x).
   Qualita' ridotta: niente. Rosso __CPM_NO_G1676. */
const _g1678=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1678)&&!(typeof effetto1632==='function'&&!effetto1632('caro'));/* pioggia fine e prato che specchia (src/12) */
const _g1677=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1677);
const _g1676=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1676)&&!(typeof effetto1632==='function'&&!effetto1632('caro'));
const ORE1676={/* s = verso del sole · L al sole · O all'ombra · q = quanto si scurisce salendo · r = morbidezza del bordo (parti di mappa) */
  day:{s:typeof window!=='undefined'&&window.__CPM_NO_G2176C?[-36,58,-44]:[-30,34,-50],/* [giro 2176] sole piu' basso: ora che l'ombra sta ferma, a 45 gradi la tribuna media non arrivava al campo */L:[1.36,1.29,1.15],O:[0.66,0.73,0.87],q:0,r:0.0011},
  dusk:{s:[-78,25,-30],L:[1.36,1.10,0.82],O:[0.72,0.68,0.80],q:0,r:0.0028},
  night:{s:[-7,60,-5],L:[1.06,1.06,1.06],O:[0.46,0.50,0.60],q:0.45,r:0.0040},
  coperto:{s:[-7,60,-5],L:[1.0,1.0,1.0],O:[0.56,0.60,0.66],q:0.12,r:0.0050}};
function luce1676(renderer,radice,tod,wfx){
  const cop=/rain|storm|snow|fog/.test(wfx||""),ora=tod==="night"?"night":cop?"coperto":(ORE1676[tod]?tod:"night"),P=ORE1676[ora],N=1024,R=112;
  const cam=new THREE.OrthographicCamera(-R,R,R,-R,1,420);cam.position.set(P.s[0],P.s[1],P.s[2]).normalize().multiplyScalar(210);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
  const rt=new THREE.WebGLRenderTarget(N,N,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false});
  const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});let T=new THREE.Scene(),n=0,alto=0;T.autoUpdate=false;
  radice.updateMatrixWorld(true);const bb=new THREE.Box3();
  radice.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry||o.name==='folla129'||(o.userData&&o.userData.forma499))return;const m=Array.isArray(o.material)?o.material[0]:o.material;
    if(!m||(m.transparent&&m.opacity<0.9)||m.isShaderMaterial||m.isSpriteMaterial||m.depthWrite===false)return;
    const q=o.isInstancedMesh?new THREE.InstancedMesh(o.geometry,dm,0):new THREE.Mesh(o.geometry,dm);if(o.isInstancedMesh){q.instanceMatrix=o.instanceMatrix;q.count=o.count;}
    q.matrixAutoUpdate=false;q.matrixWorld.copy(o.matrixWorld);q.frustumCulled=false;T.add(q);n++;
    if(!o.isInstancedMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);if(bb.max.y<60)alto=Math.max(alto,bb.max.y);}});
  const pr=renderer.getRenderTarget(),cc=new THREE.Color(),ca=renderer.getClearAlpha(),sm=renderer.shadowMap.autoUpdate;renderer.getClearColor(cc);
  renderer.shadowMap.autoUpdate=false;renderer.setClearColor(0xffffff,1);renderer.setRenderTarget(rt);renderer.clear();renderer.render(T,cam);renderer.setRenderTarget(pr);renderer.setClearColor(cc,ca);renderer.shadowMap.autoUpdate=sm;dm.dispose();T.clear();T=null;/* le chiusure dei materiali vivono quanto la partita: non devono tenere la scena di servizio */
  const U={uD76:{value:rt.texture},uM76:{value:new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)},uL76:{value:new THREE.Vector3().fromArray(P.L)},uO76:{value:new THREE.Vector3().fromArray(P.O)},
    uK76:{value:new THREE.Vector4(1,P.r,P.q,Math.max(8,alto))}};
  const GL=['varying vec4 vP76;uniform sampler2D uD76;uniform vec3 uL76,uO76;uniform vec4 uK76;',
    'float d76(vec2 p,float z){return step(z,dot(texture2D(uD76,p),vec4(0.99609375/16777216.0,0.99609375/65536.0,0.99609375/256.0,0.99609375)));}',
    'vec3 luce76(){vec3 s=vP76.xyz;float z=s.z-0.0022,r=uK76.y;',
    'float a=2.0*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))-1.0;vec2 u=vec2(a,1.0-abs(a))*r*1.2;',
    'float l=d76(s.xy+u*0.8,z),l2=d76(s.xy-u,z);if(l!=l2)l=(l+l2+d76(s.xy+vec2(-u.y,u.x)*0.5,z))/3.0;',/* due letture sfalsate ai lati opposti; la terza solo sul bordo dell'ombra (giro 1679: l'ingresso inquadra tutto lo stadio e pagava tre letture su ogni punto) */
    'return mix(uO76,uL76,l)*(1.0-uK76.z*smoothstep(3.0,uK76.w,vP76.w));}',''].join('\n');
  /* [giro 2176 PO-2403, rosso __CPM_NO_G2176] LA LUCE DEL PRATO SI CALCOLA UNA VOLTA SOLA. Il prato e' il piano piu' grande del quadro ed e' fermo a quota
     zero: rifare a ogni fotogramma due o tre letture della mappa di profondita' su ogni suo punto era lavoro buttato. Qui si cuoce dall'alto la sua
     pianta di luce (16 letture per punto, una volta) e il prato la legge con UNA lettura sfumata: meno conti e bordo dell'ombra morbido, senza grana. */
  let rc=null;if(!(typeof window!=='undefined'&&window.__CPM_NO_G2176))try{rc=new THREE.WebGLRenderTarget(896,640,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,depthBuffer:false});
    const cm=new THREE.ShaderMaterial({uniforms:{uD76:U.uD76,uM76:U.uM76,uR:{value:Math.max(P.r,0.0016)}},depthTest:false,depthWrite:false,toneMapped:false,
      vertexShader:'varying vec3 vS;uniform mat4 uM76;void main(){vS=(uM76*vec4(position.x*56.0,0.01,position.y*40.0,1.0)).xyz*0.5+0.5;gl_Position=vec4(position.xy,0.0,1.0);}',
      fragmentShader:'varying vec3 vS;uniform sampler2D uD76;uniform float uR;void main(){float l=0.0;for(int i=0;i<16;i++){float k=float(i)+0.5,a=k*2.3999632,q=sqrt(k/16.0)*uR*1.3;l+=step(vS.z-0.0022,dot(texture2D(uD76,vS.xy+vec2(cos(a),sin(a))*q),vec4(0.99609375/16777216.0,0.99609375/65536.0,0.99609375/256.0,0.99609375)));}gl_FragColor=vec4(vec3(l/16.0),1.0);}'});
    const cs=new THREE.Scene(),cg=new THREE.PlaneGeometry(2,2),cq=new THREE.Mesh(cg,cm);cq.frustumCulled=false;cs.add(cq);const p0=renderer.getRenderTarget(),s0=renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(rc);renderer.render(cs,new THREE.Camera());renderer.setRenderTarget(p0);renderer.shadowMap.autoUpdate=s0;cm.dispose();cg.dispose();U.uC76={value:rc.texture};}catch(_e){if(rc)rc.dispose();rc=null;}
  const F={U,rt,rc,ora,disegni:n,alto,materiali:0,sole:P.s,fatti:new WeakSet(),
    veste(m){if(!m||F.fatti.has(m)||!m.isMeshLambertMaterial)return;/* si veste TUTTA la famiglia Lambert della scena, arredi compresi: una famiglia mezza vestita sono due programmi da compilare prima del fischio (misurato: 0 in piu' cosi', 3-6 a meta') */F.fatti.add(m);const pre=m.onBeforeCompile,pk=m.customProgramCacheKey.bind(m),proto=THREE.Material.prototype,k0=pre===proto.onBeforeCompile?'':(m.customProgramCacheKey===proto.customProgramCacheKey?pre.toString():pk());
      m.onBeforeCompile=function(sh,re){if(pre!==proto.onBeforeCompile)pre.call(this,sh,re);if(sh.vertexShader.indexOf('#include <project_vertex>')<0||sh.fragmentShader.indexOf('#include <tonemapping_fragment>')<0)return;Object.assign(sh.uniforms,U);
        if(F.rc&&k0==='prato1671'){/* [giro 2176] */sh.fragmentShader='uniform sampler2D uC76;uniform vec3 uL76,uO76;uniform vec4 uK76;\n'+sh.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=mix(uO76,uL76,texture2D(uC76,vP1671.xz*uK76.x/vec2(112.0,80.0)+0.5).r);\n#include <tonemapping_fragment>');return;}
        sh.vertexShader='varying vec4 vP76;uniform mat4 uM76;uniform vec4 uK76;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec3 w76='+_cam2176()+'+mvPosition.xyz*mat3(viewMatrix);vP76=vec4((uM76*vec4(w76.x*uK76.x,w76.y,w76.z*uK76.x,1.0)).xyz*0.5+0.5,w76.y);}');
        sh.fragmentShader=GL+sh.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=luce76();\n#include <tonemapping_fragment>');};
      m.customProgramCacheKey=()=>'l1676|'+k0+(F.rc&&k0==='prato1671'?'|c':'');m.needsUpdate=true;F.materiali++;},
    applica(rad,tardi){rad.traverse(o=>{if(!o.material||!o.isMesh||(tardi&&o.isSkinnedMesh))return;(Array.isArray(o.material)?o.material:[o.material]).forEach(F.veste);});},
    gira(v){U.uK76.value.x=v;},via(){rt.dispose();if(rc)rc.dispose();}};
  return F;
}
/* [giro 1676] un palazzo del fondale: facciata con la luce da un lato, finestre in griglia, cornicione. Da vicino la citta' era una fila di rettangoli piatti */
function palazzo1676(x,px,py,w,h,tod,r){const g=tod==="day";
  if(g){const t=[["#c9bfae","#8f8779"],["#b9a48e","#84705d"],["#c2c4c4","#8a8f93"],["#a9b3bb","#76818b"],["#c7ab93","#8e725d"],["#d3cdbf","#99917f"]][(r()*6)|0];const q=x.createLinearGradient(px,0,px+w,0);q.addColorStop(0,t[0]);q.addColorStop(0.62,t[0]);q.addColorStop(0.64,t[1]);q.addColorStop(1,t[1]);x.fillStyle=q;}
  else{const q=x.createLinearGradient(px,py,px+w,py);q.addColorStop(0,"#6b4a55");q.addColorStop(0.25,"#33233a");q.addColorStop(1,"#1c1526");x.fillStyle=q;}
  x.fillRect(px,py,w,h);x.fillStyle=g?"rgba(255,255,255,0.45)":"rgba(255,170,110,0.55)";x.fillRect(px-1,py-1.5,w+2,1.5);
  for(let wy=py+5;wy<py+h-5;wy+=6)for(let wx=px+3;wx<px+w-4;wx+=5){const k=r();x.fillStyle=g?(k<0.12?"rgba(235,244,250,0.75)":"rgba(58,74,92,0.62)"):(k<0.34?"rgba(255,206,128,0.92)":"rgba(16,12,26,0.55)");x.fillRect(wx,wy,2.4,3.2);}}
/* [giro 2476 PO-2703] I MONUMENTI DEL FONDALE. Dietro gli spalti il duomo era un ritaglio marrone con due minareti, i grattacieli nove barre blu a righe, il
   porto cinque «T» grigie, il paese una fila di ovali. Ora hanno volume e dettagli: cupola a spicchi con tamburo, lanterna e un campanile solo; torri di vetro
   raccolte in un centro, con teste diverse; gru, nave e container; case, alberi e chiesa. Di notte il monumento e' illuminato dal basso. Si dipinge una volta sola
   nella tela del cielo che c'e' gia' (niente texture, mesh o programmi nuovi). Rosso __CPM_NO_G2476. */
const _g2476=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2476);
function fondale2476(x,tipo,hz,tod,r){
  const D=tod==="day",N=tod==="night",PI=Math.PI;
  const mx=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),u=p(a),v=p(b);return "rgb("+u.map((c,i)=>Math.round(c+(v[i]-c)*k)).join(",")+")";};
  const C=c=>D?c:N?mx(c,"#05070e",0.90):mx(c,"#2a1730",0.70),L=c=>D?c:N?mx(c,"#0a0d18",0.84):mx(c,"#c2674f",0.55);/* C ombra o tinta piena, L lato in luce */
  const H=c=>"#"+[1,3,5].map((i,j)=>Math.round(parseInt(c.substr(i,2),16)*0.6+[196,216,232][j]*0.4).toString(16).padStart(2,"0")).join("");/* piu' lontano, piu' chiaro */
  const F=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h);},P=(c,p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fill();};
  const V=(a,w,c,d)=>{const g=x.createLinearGradient(a,0,a+w,0);g.addColorStop(0,L(c));g.addColorStop(0.45,D?c:L(c));g.addColorStop(1,C(d));return g;};/* volume: luce da sinistra, come sui palazzi */
  const arco=(c,a,b,w,h)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b);x.lineTo(a,b-h+w/2);x.arc(a+w/2,b-h+w/2,w/2,PI,0);x.lineTo(a+w,b);x.closePath();x.fill();};
  const buio=D?"rgba(60,48,44,0.72)":N?"rgba(255,206,128,0.85)":"rgba(255,196,120,0.80)";
  const faro=(a,b,w,h,k)=>{if(!N)return;const g=x.createLinearGradient(0,b+h,0,b);g.addColorStop(0,"rgba(255,190,110,"+k+")");g.addColorStop(1,"rgba(255,190,110,"+(k*0.25).toFixed(3)+")");x.fillStyle=g;x.fillRect(a,b,w,h);};
  const n2={};
  if(tipo==="duomo"){const cx=700+r()*600,S="#e2d3bb",O="#a08f78",T="#b9694a",U="#7c4030",y=hz-78;
    /* navata: corpo di pietra con tetto in cotto e finestre ad arco */
    F(V(cx-125,250,S,O),cx-125,y+14,250,64);P(V(cx-130,260,T,U),[[cx-130,y+14],[cx-112,y-6],[cx+112,y-6],[cx+130,y+14]]);F(C("#f2e8d6"),cx-128,y+13,256,2.5);
    for(let i=0;i<9;i++)if(Math.abs(i-4)>2)arco(buio,cx-114+i*26,hz-22,10,30);
    /* corpo centrale col rosone */
    F(V(cx-58,116,S,O),cx-58,y-18,116,96);F(C("#f2e8d6"),cx-60,y-20,120,3);x.fillStyle=buio;x.beginPath();x.arc(cx,y+12,11,0,6.29);x.fill();x.strokeStyle=C("#f2e8d6");x.lineWidth=1.5;x.beginPath();for(let i=0;i<4;i++){const a=i*PI/4;x.moveTo(cx-11*Math.cos(a),y+12-11*Math.sin(a));x.lineTo(cx+11*Math.cos(a),y+12+11*Math.sin(a));}x.stroke();
    /* tamburo */
    F(V(cx-50,100,S,O),cx-50,y-46,100,28);F(C("#f2e8d6"),cx-54,y-49,108,4);for(let i=0;i<7;i++){x.fillStyle=buio;x.beginPath();x.arc(cx-39+i*13,y-32,3.6,0,6.29);x.fill();}
    /* cupola a sesto acuto, con le costole chiare */
    const by=y-49,ch=74,cv=k=>{x.moveTo(cx+k*52,by);x.bezierCurveTo(cx+k*52,by-ch*0.55,cx+k*30,by-ch*0.9,cx+k*7,by-ch);};
    x.fillStyle=V(cx-52,104,T,U);x.beginPath();cv(-1);x.lineTo(cx+7,by-ch);x.bezierCurveTo(cx+30,by-ch*0.9,cx+52,by-ch*0.55,cx+52,by);x.closePath();x.fill();
    x.strokeStyle=C("#efe2cc");x.lineWidth=1.8;[-1,-0.62,-0.21,0.21,0.62,1].forEach(k=>{x.beginPath();cv(k);x.stroke();});
    /* lanterna */
    F(V(cx-7,14,"#f2e8d6","#b8a68c"),cx-7,by-ch-15,14,16);for(let i=0;i<2;i++)arco(buio,cx-4.5+i*5.5,by-ch-2,3.2,10);P(V(cx-9,18,"#f2e8d6","#b8a68c"),[[cx-9,by-ch-15],[cx,by-ch-27],[cx+9,by-ch-15]]);x.fillStyle=N?"#ffd58a":C("#d9b25a");x.beginPath();x.arc(cx,by-ch-29,2.6,0,6.29);x.fill();
    /* il campanile: uno, quadrato, a piani con le bifore */
    const kx=cx+168,kw=30,kh=186;F(V(kx,kw,S,O),kx,hz-kh,kw,kh);for(let i=0;i<4;i++){const q=hz-kh+8+i*42;F(C("#f2e8d6"),kx-1.5,q+34,kw+3,2.5);arco(buio,kx+6,q+30,7,20);arco(buio,kx+17,q+30,7,20);}
    F(C("#f2e8d6"),kx-3,hz-kh-3,kw+6,5);P(V(kx-1,kw+2,T,U),[[kx-1,hz-kh-3],[kx+kw/2,hz-kh-24],[kx+kw+1,hz-kh-3]]);
    faro(cx-125,y+14,250,64,0.34);faro(cx-58,y-49,116,63,0.30);faro(kx,hz-kh,kw,kh,0.34);
    if(N){x.save();x.beginPath();cv(-1);x.lineTo(cx+7,by-ch);x.bezierCurveTo(cx+30,by-ch*0.9,cx+52,by-ch*0.55,cx+52,by);x.closePath();x.clip();faro(cx-52,by-ch,104,ch,0.30);x.restore();faro(cx-7,by-ch-15,14,16,0.4);}
    n2.cupola=[Math.round(cx),ch];n2.campanili=1;
  }else if(tipo==="grattacieli"){/* un centro solo: le torri piu' alte in mezzo, quelle dietro piu' chiare per la distanza */
    const c0=980,tor=[];for(let i=0;i<15;i++){const u=(i/14)*2-1,w=36+r()*28;tor.push({a:c0+u*430+(r()-0.5)*30-w/2,w,h:96+(1-u*u)*120+r()*62,d:i%2,t:(r()*4)|0,k:(r()*4)|0});}
    tor.sort((p,q)=>q.d-p.d);
    for(const o of tor){const cl=[["#8fb2cc","#4c6f8d"],["#a9b9c4","#667a89"],["#7f9fae","#3f5d6d"],["#b7b3ab","#77746f"]][o.k].map(c=>D&&o.d?H(c):c),by=hz-o.h,fw=o.w*0.68,a=o.a;
      const top=o.t===1?14:0;/* testa inclinata */
      const f1=x.createLinearGradient(0,by,0,hz);f1.addColorStop(0,D?mx(cl[0],"#dcecf8",0.35):L(cl[0]));f1.addColorStop(1,D?cl[0]:C(cl[0]));
      P(f1,[[a,by+top],[a+fw,by],[a+fw,hz],[a,hz]]);P(C(cl[1]),[[a+fw,by],[a+o.w,by+top*0.6+3],[a+o.w,hz],[a+fw,hz]]);
      if(o.t===2){const s=o.w*0.22;F(L(cl[0]),a+s*0.6,by-18,fw-s,18);F(C(cl[1]),a+fw-s*0.4,by-18,s*0.9,18);}
      if(o.t===3||o.h>250){F(C("#8b98a4"),a+fw*0.5-1,by-(o.t===2?48:30),2,30);if(!D){F("#ff5a4a",a+fw*0.5-1.5,by-(o.t===2?50:32),3,3);}}
      /* piani e montanti */
      for(let wy=by+top+5;wy<hz-6;wy+=5.5){for(let wx=a+2.5;wx<a+fw-3;wx+=4.6){const k=r();x.fillStyle=D?(k<0.10?"rgba(245,251,255,0.62)":"rgba(38,62,86,0.36)"):N?(k<0.30?"rgba(255,216,146,0.82)":k<0.40?"rgba(176,212,255,0.72)":"rgba(4,6,12,0.5)"):(k<0.34?"rgba(255,206,130,0.88)":"rgba(20,14,32,0.45)");x.fillRect(wx,wy,3.2,3.3);}
        x.fillStyle=D?"rgba(22,40,60,0.30)":N?(r()<0.25?"rgba(255,206,130,0.30)":"rgba(2,3,8,0.5)"):"rgba(255,190,120,0.12)";x.fillRect(a+fw+2,wy,o.w-fw-4,2.6);}
      if(D){const q=x.createLinearGradient(a,by,a+fw,by+fw*2.4);q.addColorStop(0,"rgba(255,255,255,0)");q.addColorStop(0.45,"rgba(255,255,255,0.26)");q.addColorStop(0.55,"rgba(255,255,255,0.04)");q.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=q;x.fillRect(a,by+top,fw,o.h-top);}
}
    n2.torri=tor.length;
  }else if(tipo==="mare"){const m=hz-46,g=x.createLinearGradient(0,m,0,hz);g.addColorStop(0,D?"#9fc3da":N?"#0a1424":"#d98a62");g.addColorStop(1,D?"#3f7497":N?"#04080f":"#5b3550");x.fillStyle=g;x.fillRect(0,m,2048,46);
    for(let i=0;i<130;i++){const q=r();F(D?"rgba(255,255,255,0.34)":N?"rgba(255,214,150,0.22)":"rgba(255,214,150,0.42)",r()*2048,m+2+q*38,5+q*16,1+(q>0.7?0.6:0));}
    /* vele al largo */
    if(!N)for(let i=0;i<7;i++){const a=80+i*290+r()*120,b=m+8+r()*8;P(D?"#ffffff":C("#ffffff"),[[a,b],[a,b-17],[a+9,b]]);P(D?"#dfe8ee":C("#dfe8ee"),[[a-1.5,b],[a-1.5,b-13],[a-7,b]]);F(C("#6a4b3a"),a-7,b,16,2);}
    const TT=["#c8453a","#2f6ea5","#d99a2b","#3f8a5c","#8c97a0","#b8653a"],cas=(a,b,n,h)=>{for(let j=0;j<h;j++)for(let i=0;i<n;i++)if(j<h-1||r()<0.7){const c=TT[(r()*6)|0];F(L(c),a+i*13,b-(j+1)*6,12.4,5.6);F(D?"rgba(0,0,0,0.16)":"rgba(0,0,0,0.3)",a+i*13,b-(j+1)*6+4.4,12.4,1.2);}};
    /* la nave portacontainer */
    const nx=560+r()*80,nb=hz-14;P(V(nx,250,"#2f4f74","#1c3049"),[[nx,nb-20],[nx+250,nb-20],[nx+236,nb],[nx+12,nb]]);F(C("#a8392f"),nx+12,nb-3,226,4);cas(nx+18,nb-20,13,4);F(V(nx+198,28,"#f0f2f3","#b4bcc2"),nx+198,nb-58,28,38);for(let i=0;i<4;i++)F(buio,nx+201,nb-54+i*8,22,2.4);F(C("#c8453a"),nx+206,nb-68,9,10);
    /* le gru di banchina: cavalletto, braccio sul mare, tiranti e carrello */
    [[430,"#c4473b"],[830,"#2f6ea5"],[985,"#c4473b"],[1290,"#e0a63a"],[1445,"#2f6ea5"]].forEach(q=>{const a=q[0]+r()*24,c=L(q[1]),b=hz-4,h=104+r()*16,t=b-h;x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.moveTo(a,b);x.lineTo(a+4,t);x.moveTo(a+40,b);x.lineTo(a+34,t);x.stroke();
      x.lineWidth=2;x.beginPath();x.moveTo(a+1,b-30);x.lineTo(a+39,b-30);x.moveTo(a+1,b-30);x.lineTo(a+37,b-66);x.moveTo(a+39,b-30);x.lineTo(a+3,b-66);x.moveTo(a+3,b-66);x.lineTo(a+37,b-66);x.stroke();
      F(c,a-88,t-3,156,5);x.lineWidth=2.4;x.beginPath();x.moveTo(a+6,t);x.lineTo(a+18,t-34);x.lineTo(a+32,t);x.stroke();x.lineWidth=1.2;x.beginPath();x.moveTo(a+18,t-34);x.lineTo(a-80,t-3);x.moveTo(a+18,t-34);x.lineTo(a-38,t-3);x.moveTo(a+18,t-34);x.lineTo(a+64,t-3);x.stroke();
      F(L("#e8ecee"),a+44,t-15,20,12);const gx=a-26-r()*40;x.lineWidth=1;x.beginPath();x.moveTo(gx,t);x.lineTo(gx,t+34);x.moveTo(gx+10,t);x.lineTo(gx+10,t+34);x.stroke();F(L(TT[(r()*6)|0]),gx-2,t+34,14,6);if(!D){F("#ff5a4a",a+16.5,t-37,3.4,3.4);for(let i=0;i<5;i++)F("rgba(255,232,180,0.9)",a-74+i*34,t+2,3,2);}});
    for(let i=0;i<11;i++)cas(380+i*112+r()*40,hz-2,3+((r()*4)|0),2+((r()*3)|0));
    /* il faro sul molo */
    const fx=1720+r()*120,ft=hz-104;F(C("#8d8a84"),fx-26,hz-14,62,14);for(let i=0;i<6;i++){const u=i/6,w=17-u*5;F(V(fx+u*2.5,w,i%2?"#c8453a":"#f4f4f1",i%2?"#8c2c24":"#b9bcbd"),fx+u*2.5,hz-14-(i+1)*13,w,13.4);}F(C("#3a4148"),fx-0.5,ft+9,18,3);F(D?"#ffeeb0":"#ffe08a",fx+4,ft,9,9);P(C("#8c2c24"),[[fx+1.5,ft],[fx+8.5,ft-9],[fx+15.5,ft]]);
    if(!D){const q=x.createRadialGradient(fx+8,ft+4,1,fx+8,ft+4,42);q.addColorStop(0,"rgba(255,232,170,0.75)");q.addColorStop(1,"rgba(255,232,170,0)");x.fillStyle=q;x.fillRect(fx-36,ft-40,90,90);}
    n2.gru=5;n2.nave=1;n2.faro=1;
  }else if(tipo==="paese"){const mu=["#efe3cc","#e6cfa8","#dcb694","#f3efe6","#d9c3b0"],te=["#b5613f","#a5533a","#c07650"];
    const alb=(a,h,b)=>{const c=["#4f7040","#5d8148","#45633a","#6f8f50"][(r()*4)|0];if(r()<0.2){/* cipresso */x.fillStyle=C("#3a5636");x.beginPath();x.ellipse(a,b-h*0.7,h*0.17,h*0.75,0,0,6.29);x.fill();return;}
      F(C("#5a4636"),a-1.2,b-h*0.4,2.4,h*0.4);for(let i=0;i<4;i++){const e=(i-1.5)*h*0.2,s=h*(0.27+r()*0.08);x.fillStyle=C(c);x.beginPath();x.arc(a+e,b-h*0.6-(i%3)*h*0.09,s,0,6.29);x.fill();x.fillStyle=D?"rgba(226,238,170,0.20)":N?"rgba(120,140,170,0.05)":"rgba(255,170,110,0.16)";x.beginPath();x.arc(a+e-s*0.3,b-h*0.6-(i%3)*h*0.09-s*0.32,s*0.6,0,6.29);x.fill();}};
    const casa=(a,b,w,h)=>{const c=mu[(r()*5)|0],t=te[(r()*3)|0],tt=h*0.34;F(V(a,w,c,"#a4907c"),a,b-h,w,h);P(V(a-3,w+6,t,"#7c4030"),[[a-3,b-h],[a+w*0.16,b-h-tt],[a+w*0.84,b-h-tt],[a+w+3,b-h]]);if(r()<0.5)F(C("#b89a84"),a+w*0.66,b-h-tt-4,4,7);
      for(let wy=b-h+5;wy<b-8;wy+=10)for(let wx=a+4;wx<a+w-6;wx+=8.5){const k=r();x.fillStyle=D?"rgba(66,74,82,0.72)":k<0.55?"rgba(255,206,122,0.90)":"rgba(12,10,20,0.6)";x.fillRect(wx,wy,3.4,5);if(D&&k<0.6){F("rgba(74,104,84,0.8)",wx-1.3,wy,1.3,5);F("rgba(74,104,84,0.8)",wx+3.4,wy,1.3,5);}}};
    for(let a=0;a<2048;a+=26+r()*34)alb(a,34+r()*26,hz-4);
    const cx=420+r()*1200;let a=0;while(a<2040){const w=28+r()*26;if(r()<0.60&&Math.abs(a+w/2-cx)>86)casa(a,hz,Math.min(w,2044-a),24+r()*24);a+=w*(0.9+r()*0.6);}
    /* la chiesa: facciata, tetto, campanile con l'orologio */
    F(V(cx-52,74,"#efe3cc","#b09c84"),cx-52,hz-54,74,54);P(V(cx-57,84,"#b5613f","#7c4030"),[[cx-57,hz-54],[cx-15,hz-82],[cx+27,hz-54]]);x.fillStyle=buio;x.beginPath();x.arc(cx-15,hz-46,6,0,6.29);x.fill();arco(buio,cx-21,hz,12,24);
    F(V(cx+30,24,"#e6d6bc","#a4907c"),cx+30,hz-122,24,122);arco(buio,cx+35,hz-98,5.5,16);arco(buio,cx+43.5,hz-98,5.5,16);F(C("#f6efe0"),cx+28,hz-95,28,2.4);F(C("#f6efe0"),cx+28,hz-124,28,3);x.fillStyle=N?"#ffe9b8":C("#fbf8f0");x.beginPath();x.arc(cx+42,hz-80,6,0,6.29);x.fill();x.strokeStyle=C("#3a3230");x.lineWidth=1.2;x.beginPath();x.moveTo(cx+42,hz-80);x.lineTo(cx+42,hz-84.5);x.moveTo(cx+42,hz-80);x.lineTo(cx+45,hz-79);x.stroke();P(V(cx+29,26,"#b5613f","#7c4030"),[[cx+28,hz-124],[cx+42,hz-156],[cx+56,hz-124]]);
    faro(cx+30,hz-122,24,122,0.36);faro(cx-52,hz-54,74,54,0.30);
    for(let q=0;q<2048;q+=20+r()*46)alb(q,15+r()*13,hz+2);
    n2.chiesa=1;
  }
  return n2;}
/* [giro 1673 PO-1900] CIELO E RIFLETTORI. Il cielo di giorno era una tinta unita, quello di notte un nero con puntini tutti uguali; negli stadi con le
   luci sul tetto le testate erano scatole bianche appese nel cielo degli angoli, dove il tetto non c'e'; l'alone era un disco grigio. Il cielo si
   dipinge una volta sola nella tela del fondale (nessun costo per fotogramma). Generatore suo: il profilo della citta' resta quello di prima.
   Rosso __CPM_NO_G1673. */
const _g1673=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1673);
/* [giro 1674 PO-1901] CARTELLONI CHE SI LEGGONO INTERI. Tre file di scritte una davanti all'altra: la striscia LED a terra copriva la meta' bassa dei
   cartelloni (il motto), i cartelloni e il nastro coprivano la meta' bassa della fascia sul muretto («PROV/PROVINI» tagliata in orizzontale). Ora ogni
   scritta sta nella parte che si vede: fascia del muretto a una riga sopra il bordo dei cartelloni, senza testo dove davanti c'e' gia' il nastro
   (lati lunghi); cartelloni dei lati lunghi col testo sopra la striscia LED; trame con mipmap (da lontano non sfarfallano). Rosso __CPM_NO_G1674. */
const _g1674=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1674);
function cielo1673(x,W,hz,tod,wfx,seme){
  let sd=(Math.abs(seme|0)*31+77)>>>0||7;const r=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
  const notte=tod!=="day"&&tod!=="dusk",cop=/rain|storm|snow/.test(wfx||""),info={nuvole:0,stelle:0,luna:false};if(wfx==="fog")return info;
  const puf=c=>{const k=document.createElement("canvas");k.width=k.height=64;const g=k.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba("+c+",0.55)");q.addColorStop(0.45,"rgba("+c+",0.30)");q.addColorStop(1,"rgba("+c+",0)");g.fillStyle=q;g.fillRect(0,0,64,64);return k;};
  const dis=(k,cx,cy,w,h)=>{x.drawImage(k,cx-w/2,cy-h/2,w,h);if(cx<w)x.drawImage(k,cx-w/2+W,cy-h/2,w,h);if(cx>W-w)x.drawImage(k,cx-w/2-W,cy-h/2,w,h);};
  if(notte&&!cop){
    for(let i=0;i<620;i++){const y=Math.pow(r(),1.25)*(hz-90),m=Math.pow(r(),5),a=(0.16+0.75*m)*(1-0.75*y/hz),cx=r()*W,c=r()<0.2?"255,226,190":r()<0.4?"190,212,255":"236,240,255";x.fillStyle="rgba("+c+","+a.toFixed(2)+")";const d=0.8+1.3*m;x.beginPath();x.arc(cx,y,d,0,6.29);x.fill();info.stelle++;
      if(m>0.72){x.fillStyle="rgba("+c+",0.07)";x.beginPath();x.arc(cx,y,d*2.1,0,6.29);x.fill();}}
    const lx=(0.12+r()*0.76)*W,ly=70+r()*70,R=15,g=x.createRadialGradient(lx,ly,R*0.8,lx,ly,R*7);g.addColorStop(0,"rgba(214,226,255,0.34)");g.addColorStop(0.3,"rgba(190,208,255,0.10)");g.addColorStop(1,"rgba(190,208,255,0)");x.fillStyle=g;x.fillRect(lx-R*7,ly-R*7,R*14,R*14);
    x.fillStyle="#eef1f6";x.beginPath();x.arc(lx,ly,R,0,6.29);x.fill();x.save();x.beginPath();x.arc(lx,ly,R,0,6.29);x.clip();for(let i=0;i<9;i++){x.fillStyle="rgba(150,160,180,"+(0.14+r()*0.16).toFixed(2)+")";x.beginPath();x.arc(lx+(r()-0.5)*R*1.6,ly+(r()-0.5)*R*1.6,2+r()*4,0,6.29);x.fill();}x.restore();info.luna=true;}
  const col=cop?(notte?["26,30,42","44,48,62"]:tod==="dusk"?["84,62,78","138,98,98"]:["132,143,156","186,194,204"]):notte?["14,20,38","40,48,70"]:tod==="dusk"?["112,52,78","255,176,120"]:["176,196,216","255,255,255"];
  const om=puf(col[0]),lu=puf(col[1]),N=cop?46:notte?9:17;
  for(let i=0;i<N;i++){const lont=r(),cy=cop?40+r()*(hz-110):60+Math.pow(lont,0.8)*(hz-190),sc=(cop?1.5:1)*(1.15-0.75*cy/hz),w=(150+r()*210)*sc,cx=r()*W,n=cop?16:22;x.globalAlpha=(cop?0.62:notte?0.42:0.80)*Math.min(1,cy/70);
    for(let q=0;q<n;q++){const t=r()*2-1,al=(1-t*t),px=cx+t*w*0.5,py=cy-r()*al*w*0.17,d=(0.16+r()*0.20)*w*(0.5+0.5*al);dis(om,px,py+d*0.16,d*1.5,d*0.62);dis(lu,px,py-d*0.05,d*1.3,d*0.60);}info.nuvole++;}
  if(!cop&&!notte)for(let i=0;i<7;i++){const cy=30+r()*150,cx=r()*W;x.globalAlpha=0.22;for(let q=0;q<9;q++)dis(lu,cx+q*26+r()*18,cy-q*2.2+r()*7,120+r()*90,7+r()*8);}/* velature alte */
  x.globalAlpha=1;return info;}

function getStadiumPalette(club){
  // Helper: hex string/number → {r,g,b} 0-1
  const toRGB=h=>{const n=typeof h==='string'?parseInt(h.replace('#',''),16):h;return{r:((n>>16)&255)/255,g:((n>>8)&255)/255,b:(n&255)/255};};
  const toHex=(r,g,b)=>((Math.round(Math.max(0,Math.min(1,r))*255)<<16)|(Math.round(Math.max(0,Math.min(1,g))*255)<<8)|Math.round(Math.max(0,Math.min(1,b))*255));
  const lerp=(a,b,t)=>a+(b-a)*t;

  const lg=club?.lg||"Lega A";
  const pres=club?.p||65;
  const clubHex=club?.c||'#3a7bd5';
  const idHash=club?.id?club.id.split('').reduce((a,c)=>a+c.charCodeAt(0),0):42;

  // League base palettes — more dramatic, clearly different hues
  const bases={
    // Lega A: deep midnight blue
    "Lega A":      {skyT:0x030818,skyH:0x0c2050,fog:0x061430,gA:0x1e4a0a,gB:0x184008,gC:0x224e0c,aCol:0xd0e4ff,aInt:0.50,flood:0xd8eeff},
    "Lega B":      {skyT:0x050a18,skyH:0x0e2240,fog:0x081628,gA:0x1c4808,gB:0x163c06,gC:0x204c0a,aCol:0xc8dcff,aInt:0.44,flood:0xcce4ff},
    // Premier Division: cold slate grey — like a rainy Manchester night
    "Premier Division":{skyT:0x080c10,skyH:0x1a2830,fog:0x101c22,gA:0x205818,gB:0x1a4c14,gC:0x24601c,aCol:0xb8d4ee,aInt:0.56,flood:0xc0d8ee},
    "Championship":{skyT:0x090d12,skyH:0x182230,fog:0x0e1a24,gA:0x1e5616,gB:0x184a12,gC:0x225e1a,aCol:0xb4d0e8,aInt:0.48,flood:0xb8d4e8},
    // 1. Liga: crisp cold white — Dortmund/Bayern broadcast look
    "Deutsche Liga":   {skyT:0x04060e,skyH:0x0c1828,fog:0x081020,gA:0x245a12,gB:0x1e500e,gC:0x285e16,aCol:0xfff5e8,aInt:0.62,flood:0xfff8ee},
    "Deutsche Liga 2":{skyT:0x06080e,skyH:0x0e1a28,fog:0x0a1220,gA:0x225810,gB:0x1c4e0c,gC:0x265c14,aCol:0xfff0e0,aInt:0.52,flood:0xfff0e0},
    // Ligue Nationale: deep purple-violet — Parc des Princes nocturne
    "Ligue Nationale":      {skyT:0x0a0416,skyH:0x280a48,fog:0x14062c,gA:0x1c5210,gB:0x16480c,gC:0x205614,aCol:0xe0ccff,aInt:0.48,flood:0xe4d0ff},
    "Ligue Nationale 2":      {skyT:0x08031a,skyH:0x1e0838,fog:0x100424,gA:0x1a500e,gB:0x14460a,gC:0x1e5412,aCol:0xd8c8ff,aInt:0.44,flood:0xd8c8ff},
    // Primera División: warm orange desert dusk — Camp Nou / Bernabeu summer nights
    "Liga Ibérica":      {skyT:0x1c0800,skyH:0x481800,fog:0x2c1000,gA:0x385810,gB:0x2e4c0a,gC:0x3e6014,aCol:0xffe8c0,aInt:0.60,flood:0xffe8b0},
    "Liga Ibérica 2":{skyT:0x180600,skyHorizon:0x3c1400,fog:0x240e00,gA:0x345608,gB:0x2a4a05,gC:0x395e0c,aCol:0xffe0b0,aInt:0.52,flood:0xffdca8},
    // Primeira Liga: teal Atlantic coast — rainy nights in Lisbon/Porto
    "Liga Lusitana":{skyT:0x020c0e,skyH:0x082030,fog:0x051620,gA:0x205a14,gB:0x1a4e10,gC:0x245e18,aCol:0xc0eeff,aInt:0.54,flood:0xb8f0ff},
    // Eredivisie: dark grey-blue — windy Amsterdam
    "Liga Oranje":   {skyT:0x060a0e,skyH:0x121e28,fog:0x0c1820,gA:0x225a14,gB:0x1c4e10,gC:0x265e18,aCol:0xc8dcf0,aInt:0.52,flood:0xc8dcf0},
    // Pro League: very dark, cold
    "Liga Belga":   {skyT:0x050810,skyH:0x101e2e,fog:0x0c1828,gA:0x1e5812,gB:0x184c0e,gC:0x225c16,aCol:0xbcd4ee,aInt:0.50,flood:0xbcd4f0},
    // Süper Lig: warm brick red — Istanbul summer nights
    "Liga Anatolica":    {skyT:0x140400,skyH:0x380c00,fog:0x240800,gA:0x305c0e,gB:0x28500a,gC:0x366412,aCol:0xffe0c8,aInt:0.56,flood:0xffd8b0},
  };
  const b=bases[lg]||bases["Lega A"];

  // Per-club: blend club primary colour into sky horizon (30% weight, max capped)
  const cr=toRGB(clubHex);
  const hr=toRGB(b.skyH||b.skyT);
  const t=0.30; // blend strength
  const blendedH=toHex(
    Math.min(lerp(hr.r,cr.r*0.45,t),0.38),
    Math.min(lerp(hr.g,cr.g*0.45,t),0.38),
    Math.min(lerp(hr.b,cr.b*0.45,t),0.38)
  );

  // Per-club grass tone: ±6% brightness shift from id hash
  const gv=((idHash%7)-3)*0.02; // -0.06 to +0.06
  const adjG=hex=>{const {r,g,b}=toRGB(hex);return toHex(r+gv,g+gv*1.1,b+gv*0.8);};

  // Per-club fog: blend club colour subtly (15%)
  const fr=toRGB(b.fog);
  const blendedFog=toHex(
    Math.min(lerp(fr.r,cr.r*0.25,0.15),0.22),
    Math.min(lerp(fr.g,cr.g*0.25,0.15),0.22),
    Math.min(lerp(fr.b,cr.b*0.25,0.15),0.22)
  );

  // Flood light: prestige tiers (warm for elite, cool for lower)
  const flood=pres>85?0xfff8ee:pres>70?b.flood||0xf4f8ff:pres>55?0xeef4ff:0xe8eeff;

  return {
    skyTop:b.skyT,
    skyHorizon:blendedH,
    fog:blendedFog,
    grassA:adjG(b.gA),
    grassB:adjG(b.gB),
    grassC:adjG(b.gC),
    ambient:b.aCol,
    ambInt:b.aInt,
    flood,
  };
}

// ── LOGO DEL GIOCO su canvas (per le texture 3D) — replica di LogoMark / BallO / Wordmark ──────────
function _cvRoundRect(x,g,y,w,h,r){x.beginPath();x.moveTo(g+r,y);x.arcTo(g+w,y,g+w,y+h,r);x.arcTo(g+w,y+h,g,y+h,r);x.arcTo(g,y+h,g,y,r);x.arcTo(g,y,g+w,y,r);x.closePath();}
// pallone bianco/nero (stile BallO): cerchio + pentagono centrale + 5 al bordo (ritagliati)
function _cvBall(x,cx,cy,r){
  x.save();
  x.beginPath();x.arc(cx,cy,r,0,6.2832);x.fillStyle="#fff";x.fill();
  x.lineWidth=Math.max(0.8,r*0.12);x.strokeStyle="#1e293b";x.stroke();
  x.beginPath();x.arc(cx,cy,r,0,6.2832);x.clip();
  const sc=r/10.3,P=[[12,8.5,15.33,10.92,14.06,14.83,9.94,14.83,8.67,10.92],[16.06,6.42,14.82,2.62,18.05,0.27,21.29,2.62,20.05,6.42],[18.56,14.13,21.8,11.78,25.03,14.13,23.79,17.93,19.8,17.93],[12,18.9,15.23,21.25,14,25.05,10,25.05,8.77,21.25],[5.44,14.13,4.2,17.93,0.21,17.93,-1.03,14.13,2.2,11.78],[7.94,6.42,3.95,6.42,2.71,2.62,5.95,0.27,9.18,2.62]];
  x.fillStyle="#1e293b";
  for(const p of P){x.beginPath();for(let i=0;i<p.length;i+=2){const X=cx+(p[i]-12)*sc,Y=cy+(p[i+1]-12)*sc;i===0?x.moveTo(X,Y):x.lineTo(X,Y);}x.closePath();x.fill();}
  x.restore();
}
// badge del gioco (stile LogoMark): quadrato arrotondato granata + 3 barre bianche ascendenti + pallone
function _cvLogoBadge(x,cx,cy,s){
  x.save();x.translate(cx-s/2,cy-s/2);const k=s/100;x.scale(k,k);
  const g=x.createLinearGradient(0,0,100,100);g.addColorStop(0,"#a3263a");g.addColorStop(1,"#5e0f1d");
  x.fillStyle=g;_cvRoundRect(x,2,2,96,96,27);x.fill();
  x.translate(50,52);x.scale(0.8,0.8);x.translate(-51.75,-38.5);
  x.fillStyle="#fff";_cvRoundRect(x,24,46,15,26,7);x.fill();_cvRoundRect(x,43,36,15,36,7);x.fill();_cvRoundRect(x,62,24,15,48,7);x.fill();
  _cvBall(x,69.5,15,10);
  x.restore();
}
// [6.69.0] wordmark "Korward" (la "o" è il pallone) + SOTTOTITOLO "Elite" corsivo ambra IMPILATO sotto, centrato. Ritorna la larghezza di "Korward".
//   color!=null → forza mono (cartelloni monocromatici). ⚠ il blocco di misura lascia x.font=fElite → il fill RE-IMPOSTA fMain prima di "K"/"rward".
function _cvWordmark(x,cx,cy,h,color,outline){
  const gran=color||"#a3263a";
  const amber=color||"#f59e0b";
  const fMain="900 "+Math.round(h*1.0)+"px 'Segoe UI',Arial,sans-serif";
  const eH=Math.max(9,Math.round(h*(0.42)))*1,eSmall=eH<15;
  const eScriptH=Math.round(eH*1.3);// Great Vibes ha x-height piccola → ingrandita
  const fElite=eSmall?("italic 700 "+eH+"px Arial,sans-serif"):("400 "+eScriptH+"px 'KWScript','Segoe Script','Brush Script MT','Snell Roundhand','Apple Chancery',cursive");
  const br=h*0.30,gap=h*0.02;
  x.textBaseline="alphabetic";x.textAlign="left";
  x.font=fMain;const wK=x.measureText("K").width,wR=x.measureText("rward").width;
  const total=wK+gap+br*2+gap+wR;
  let px=cx-total/2;const baseY=cy+h*0.34;
  const ballCy=baseY-h*0.30,xR=px+wK+gap+br*2+gap;
  let kFill=gran;
  if(!color){const g=x.createLinearGradient(0,baseY-h,0,baseY+h*0.2);g.addColorStop(0,"#a3263a");g.addColorStop(1,"#5e0f1d");kFill=g;}
  if(outline){x.lineWidth=Math.max(2,h*0.09);x.strokeStyle="rgba(7,12,26,0.95)";x.lineJoin="round";
    x.font=fMain;x.strokeText("K",px,baseY);x.strokeText("rward",xR,baseY);}
  x.font=fMain;x.fillStyle=kFill;// ⚠ CRITICO: re-imposta fMain (la misura ha lasciato fElite)
  x.fillText("K",px,baseY);
  _cvBall(x,px+wK+gap+br,ballCy,br);
  x.fillText("rward",xR,baseY);
  // sottotitolo "Elite" centrato sotto
  const eY=baseY+eH*1.08;x.font=fElite;x.textAlign="center";
  if(outline){x.lineWidth=Math.max(1.5,eH*0.12);x.strokeStyle="rgba(7,12,26,0.95)";x.lineJoin="round";x.strokeText("Elite",cx,eY);}
  x.fillStyle=amber;x.fillText("Elite",cx,eY);
  x.textAlign="left";
  return total;
}

/* [giro 1048 PO-1250 «Migliora esteticamente il tunnel», foto PO dell'ingresso in campo — rosso window.__CPM_NO_G1048: il tubo di prima]
   IL TUNNEL A SOFFIETTO. Prima il tratto telescopico (tribuna arretrata, tutte le tipologie tranne borgo e arena) era tre scatole:
   due pareti grigie piatte da 0,16, un tetto piatto e una fascia nel colore del club. Ora e' il tunnel retrattile degli stadi veri:
   2-4 moduli che si allargano di qualche centimetro verso il campo (si vede l'innesto), ognuno con pareti e volta ribassata in lamiera
   chiara sfumata (vertici piu' scuri in basso: contatto col prato senza ombre vere), zoccolo scuro, riga nel colore del club, costole
   metalliche agli innesti; dentro una striscia luminosa in chiave di volta per modulo e due battiscopa a LED; sulla bocca un portale nel
   colore del club con il bordo interno a LED. Vincoli misurati dai guardiani del tunnel: nessun pezzo oltre z della bocca (_mz) ne'
   piu' largo di ±3,3 ne' piu' alto di 3,85 (tunnel-285, tunnel-485), e vicino alla bocca entro ±3,16 (l'uscita della sostituzione, tunnel-304); facce interne mai dentro ±2,90 (i corpi, tunnel-245); pareti,
   zoccoli, costole e montanti etichettati `ost245` come prima. Peso: nessuna texture, 6 materiali, geometrie condivise per modulo,
   ~10 mesh per modulo + 6 del portale. Testimone inerte window.__CPM_T1048. */
/* [giro 1086 · PO-1317 provv., rosso del collaudo 1057 «stadi-071: arena 328 mesh oltre il tetto 300»] PEZZI UGUALI, UNA MESH SOLA.
   Misurato: l'arena era a 296 mesh prima del tubo di vetro del giro 1048, che ne ha portate 36 (prima 4): 16 montanti e traversi e 6 centine
   d'acciaio, ognuno una mesh. Inoltre le 27 righe scure sopra i cartelloni erano 27 mesh col loro materiale. Ora pezzi con lo stesso materiale
   e fermi si fondono in una geometria sola (posizioni gia' nel mondo): stesso aspetto, meno mesh e meno draw call. Le parti etichettate
   `ost245` (pareti del tunnel) si fondono SOLO lato per lato, cosi' la scatola che misurano tunnel-245/285 resta quella della parete.
   Testimone __CPM_STADI246.tun1086 (mesh del tunnel). Rosso window.__CPM_NO_G1086 = una mesh per pezzo come prima. */
function _g1086(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G1086);}catch(_e){return true;}}
function _unisci1086(pezzi){/* pezzi: [{geo, m4}] -> una BufferGeometry non indicizzata con position/normal (uv se tutti l'hanno) */
  const L=pezzi.map(p=>{let g=p.geo.index?p.geo.toNonIndexed():p.geo.clone();g.applyMatrix4(p.m4);return g;});
  const n=L.reduce((a,g)=>a+g.attributes.position.count,0),uv=L.every(g=>g.attributes.uv),col=L.every(g=>g.attributes.color);
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=uv?new Float32Array(n*2):null,C=col?new Float32Array(n*3):null;let o=0;
  L.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(U)U.set(g.attributes.uv.array,o*2);if(C)C.set(g.attributes.color.array,o*3);o+=g.attributes.position.count;g.dispose();});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)G.setAttribute('color',new THREE.BufferAttribute(C,3));
  G.computeBoundingBox();G.computeBoundingSphere();G.userData.pezzi1086=pezzi.length;return G;}
function _m4_1086(x,y,z,ry){const m=new THREE.Matrix4();m.makeRotationY(ry||0);m.setPosition(x,y,z);return m;}
function _grad1048(geo,lo,hi){/* colore per vertice dall'altezza: lo in basso, hi in alto (moltiplica il colore del materiale) */
  geo.computeBoundingBox();const y0=geo.boundingBox.min.y,y1=geo.boundingBox.max.y,P=geo.attributes.position,c=new Float32Array(P.count*3);
  for(let i=0;i<P.count;i++){const f=y1>y0?(P.getY(i)-y0)/(y1-y0):1,v=lo+(hi-lo)*Math.pow(f,0.7);c[i*3]=v;c[i*3+1]=v;c[i*3+2]=v*1.02;}
  geo.setAttribute('color',new THREE.BufferAttribute(c,3));return geo;}
function _volta1048(r,len,s,seg){/* mezza volta ribassata: asse lungo z, base a y 0, apice a r*s */
  const g=new THREE.CylinderGeometry(r,r,len,seg||16,1,true,Math.PI/2,Math.PI);g.rotateX(Math.PI/2);g.scale(1,s,1);return g;}
function _out1048(stile){return {stile,moduli:0,mesh:0,pezzi:0,maxX:0,maxY:0,maxZ:-1e9,minIn:1e9};}/* [giro 1086] pezzi = parti disegnate (una mesh fusa ne conta piu' d'una); mesh = oggetti nella scena */
/* registra un pezzo (mesh o gruppo) nella scena e nel testimone: maxX/maxZ contano SOLO i pezzi che scendono sotto 2,6 (corpi, varco di
   tunnel-285, uscita della sostituzione di tunnel-304); maxY conta tutto */
function _add1048(out,scene,tx){return (m,tag)=>{if(tag)m.userData.ost245=tag;m.userData.t1048=1;scene.add(m);m.updateMatrixWorld(true);const bb=new THREE.Box3();
  m.traverse(c=>{if(!c.isMesh)return;out.mesh++;out.pezzi+=(c.geometry&&c.geometry.userData&&c.geometry.userData.pezzi1086)||1;bb.setFromObject(c);out.maxY=Math.max(out.maxY,bb.max.y);
    if(bb.min.y<2.6){out.maxX=Math.max(out.maxX,Math.abs(bb.max.x-tx),Math.abs(bb.min.x-tx));out.maxZ=Math.max(out.maxZ,bb.max.z);}});return m;};}
function _fine1048(out,mz){out.maxZ=out.maxZ>-1e8?+out.maxZ.toFixed(3):null;out.maxX=+out.maxX.toFixed(3);out.maxY=+out.maxY.toFixed(3);out.minIn=out.minIn<1e8?+out.minIn.toFixed(3):null;out.mz=mz;
  try{if(typeof window!=='undefined')window.__CPM_T1048=out;}catch(_e){}return out;}
function _tunnel1048(o){const {scene,tx,fz,mz,L,w,h,homeHex,frM}=o;const out=_out1048('soffietto');const add=_add1048(out,scene,tx);
  const shM=new THREE.MeshLambertMaterial({color:0xb8bdc5,vertexColors:true,side:THREE.DoubleSide});
  const plM=new THREE.MeshLambertMaterial({color:0x33373e}),ribM=new THREE.MeshLambertMaterial({color:0x6b717a});
  const hc=new THREE.Color(homeHex),ledM=new THREE.MeshBasicMaterial({color:hc.clone().lerp(new THREE.Color(0xffffff),0.55)});
  const lightM=new THREE.MeshBasicMaterial({color:0xfff0d2}),stripeM=frM;
  const W2=w/2,nS=Math.max(2,Math.min(4,Math.round(L/1.7))),sl=L/nS,OFF=0.06,R_MAX=W2+OFF+0.10,S=0.8/R_MAX;
  for(let k=0;k<nS;k++){const off=OFF*k/(nS-1),zc=fz+sl*(k+0.5),len=sl-0.02,xi=W2+off;/* xi = asse della parete; faccia interna xi-0,08 */
    const wg=_grad1048(new THREE.BoxGeometry(0.16,h,len),0.62,1.0),pg=new THREE.BoxGeometry(0.18,0.32,len),stg=new THREE.BoxGeometry(0.03,0.2,len),
      lg=new THREE.BoxGeometry(0.02,0.04,len*0.9);
    [-1,1].forEach(sd=>{
      const wa=new THREE.Mesh(wg,shM);wa.position.set(tx+sd*xi,h/2,zc);add(wa,'tunnel-parete');
      const pl=new THREE.Mesh(pg,plM);pl.position.set(tx+sd*(xi+0.01),0.16,zc);add(pl,'tunnel-parete');
      const st=new THREE.Mesh(stg,stripeM);st.position.set(tx+sd*(xi+0.085),1.55,zc);add(st);
      const le=new THREE.Mesh(lg,ledM);le.position.set(tx+sd*(xi-0.09),0.42,zc);add(le);out.minIn=Math.min(out.minIn,xi-0.1);});
    const r=xi+0.08,vo=new THREE.Mesh(_grad1048(_volta1048(r,len,S),0.86,1.0),shM);vo.position.set(tx,h,zc);add(vo);
    const lp=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.03,len*0.62),lightM);lp.position.set(tx,h+r*S-0.07,zc);add(lp);
    if(k<nS-1){const zr=fz+sl*(k+1);/* costola all'innesto col modulo successivo, piu' largo */
      const rr=W2+OFF*(k+1)/(nS-1)+0.08+0.02,rb=new THREE.Mesh(_volta1048(rr,0.12,S,14),ribM);rb.position.set(tx,h,zr);add(rb);
      const rbg=new THREE.BoxGeometry(0.1,h,0.12);[-1,1].forEach(sd=>{const m=new THREE.Mesh(rbg,ribM);m.position.set(tx+sd*(rr-0.05),h/2,zr);add(m,'tunnel-parete');});}
    out.moduli++;}
  /* il portale sulla bocca: dentro z <= mz, largo fino a ±3,16 (la sostituzione passa a 3,57 dal centro col corpo di raggio 0,35: tunnel-304) */
  const xF=W2+OFF,pz=mz-0.16,pg=new THREE.BoxGeometry(0.18,h,0.32);
  [-1,1].forEach(sd=>{const p=new THREE.Mesh(pg,frM);p.position.set(tx+sd*(xF+0.01),h/2,pz);add(p,'tunnel-pilastro');
    const le=new THREE.Mesh(new THREE.BoxGeometry(0.03,h-0.25,0.06),ledM);le.position.set(tx+sd*(xF-0.08-0.015),(h-0.25)/2+0.12,mz-0.05);add(le);});
  const ar=new THREE.Mesh(_volta1048(R_MAX,0.32,S),frM);ar.position.set(tx,h,pz);add(ar);
  const al=new THREE.Mesh(_volta1048(xF-0.06,0.06,S,20),ledM);al.position.set(tx,h-0.02,mz-0.05);add(al);
  return _fine1048(out,mz);}
/* [giro 1048, pezzo 2 — richiesta del coordinatore 17/12 08:37: «la richiesta di Antonio riguardava il tunnel in generale»]
   IL TUBO DI VETRO DELL'ARENA. Prima: due lastre di plexiglas quasi invisibili (opacita' 0,18), un tetto piatto scuro e una fascia chiara.
   Ora: vetrata con montanti d'acciaio ogni ~1,4, traverso a terra e in alto, fascia satinata nel colore del club all'altezza degli occhi
   (come le vetrofanie vere), volta di vetro con le centine, due linee LED lungo l'imposta della volta, luce in chiave dentro e il portale
   nel colore del club col bordo a LED. Stessi vincoli del soffietto (pezzi bassi entro ±3,16 e mai oltre la bocca, facce interne >= 2,90). */
function _vetro1048(o){const {scene,tx,fz,mz,L,w,h,homeHex,frM}=o;const out=_out1048('vetro');const add=_add1048(out,scene,tx);
  const hc=new THREE.Color(homeHex),W2=w/2;
  const glM=new THREE.MeshLambertMaterial({color:0xcfe6f5,transparent:true,opacity:0.26,side:THREE.DoubleSide,depthWrite:false});
  const mulM=new THREE.MeshLambertMaterial({color:0x4c535d}),satM=new THREE.MeshLambertMaterial({color:hc.clone().lerp(new THREE.Color(0xffffff),0.35)});
  const ledM=new THREE.MeshBasicMaterial({color:hc.clone().lerp(new THREE.Color(0xffffff),0.55)}),lightM=new THREE.MeshBasicMaterial({color:0xfff0d2});
  const R0=W2+0.06,RP=W2+0.16,S=0.6/RP,zc=fz+L/2,n=Math.max(3,Math.round(L/1.4));
  const gg=new THREE.BoxGeometry(0.06,h,L),rlg=new THREE.BoxGeometry(0.14,0.18,L),rtg=new THREE.BoxGeometry(0.14,0.12,L),sg=new THREE.BoxGeometry(0.07,0.12,L),
    lg=new THREE.BoxGeometry(0.04,0.04,L),mg=new THREE.BoxGeometry(0.12,h,0.1);
  [-1,1].forEach(sd=>{
    const gl=new THREE.Mesh(gg,glM);gl.position.set(tx+sd*W2,h/2,zc);add(gl,'tunnel-parete');
    if(_g1086()){/* [giro 1086] traverso a terra, traverso in alto e montanti di questo lato: una mesh sola, sempre etichettata parete */
      const pz=[{geo:rlg,m4:_m4_1086(tx+sd*(W2+0.01),0.09,zc)},{geo:rtg,m4:_m4_1086(tx+sd*(W2+0.01),h-0.06,zc)}];
      for(let i=1;i<n;i++)pz.push({geo:mg,m4:_m4_1086(tx+sd*(W2+0.02),h/2,fz+L*i/n)});add(new THREE.Mesh(_unisci1086(pz),mulM),'tunnel-parete');}
    else{const rl=new THREE.Mesh(rlg,mulM);rl.position.set(tx+sd*(W2+0.01),0.09,zc);add(rl,'tunnel-parete');
    const rt=new THREE.Mesh(rtg,mulM);rt.position.set(tx+sd*(W2+0.01),h-0.06,zc);add(rt,'tunnel-parete');}
    const st=new THREE.Mesh(sg,satM);st.position.set(tx+sd*W2,1.15,zc);add(st);
    const le=new THREE.Mesh(lg,ledM);le.position.set(tx+sd*(W2+0.05),h+0.03,zc);add(le);
    if(!_g1086())for(let i=1;i<n;i++){const m=new THREE.Mesh(mg,mulM);m.position.set(tx+sd*(W2+0.02),h/2,fz+L*i/n);add(m,'tunnel-parete');}});
  out.minIn=W2-0.07;
  add((()=>{const m=new THREE.Mesh(_volta1048(R0,L,S,18),glM);m.position.set(tx,h,zc);return m;})());
  const cg=_volta1048(R0+0.03,0.08,S,14);if(_g1086()){const pz=[];for(let i=1;i<n;i++)pz.push({geo:cg,m4:_m4_1086(tx,h,fz+L*i/n)});add(new THREE.Mesh(_unisci1086(pz),mulM));}/* [giro 1086] le centine: una mesh */
  else for(let i=1;i<n;i++){const m=new THREE.Mesh(cg,mulM);m.position.set(tx,h,fz+L*i/n);add(m);}
  add((()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.03,L*0.9),lightM);m.position.set(tx,h+R0*S-0.06,zc);return m;})());
  const pz=mz-0.16,pg=new THREE.BoxGeometry(0.18,h,0.32);
  [-1,1].forEach(sd=>{const p=new THREE.Mesh(pg,frM);p.position.set(tx+sd*(W2+0.07),h/2,pz);add(p,'tunnel-pilastro');
    const le=new THREE.Mesh(new THREE.BoxGeometry(0.03,h-0.25,0.06),ledM);le.position.set(tx+sd*(W2-0.035),(h-0.25)/2+0.12,mz-0.05);add(le);});
  add((()=>{const m=new THREE.Mesh(_volta1048(RP,0.32,S),frM);m.position.set(tx,h,pz);return m;})());
  add((()=>{const m=new THREE.Mesh(_volta1048(W2-0.02,0.06,S,20),ledM);m.position.set(tx,h-0.02,mz-0.05);return m;})());
  out.moduli=n;return _fine1048(out,mz);}
/* [giro 1048, pezzo 2] LA PENSILINA DEL BORGO. Prima: una lastra verde piatta inclinata. Ora una pensilina a sbalzo: lastra di
   policarbonato traslucido tinta col colore del club, telaio d'acciaio con tre travi, trave di bordo nel colore del club, due mensole
   a ginocchio ancorate alla tribuna, LED sotto e sul bordo, due faretti. Tutto sopra 3,3: il varco davanti alla bocca (fino a 2,6) resta libero. */
function _pensilina1048(o){const {scene,tx,fz,w,h,homeHex,frM}=o;const out=_out1048('pensilina');const add=_add1048(out,scene,tx);
  const hc=new THREE.Color(homeHex),W2=w/2,D=2.4,WW=w+1.2;
  const pcM=new THREE.MeshLambertMaterial({color:hc.clone().lerp(new THREE.Color(0xc9d6dc),0.6),transparent:true,opacity:0.82,side:THREE.DoubleSide,depthWrite:false});
  const stM=new THREE.MeshLambertMaterial({color:0x5a6069}),ledM=new THREE.MeshBasicMaterial({color:hc.clone().lerp(new THREE.Color(0xffffff),0.55)}),lightM=new THREE.MeshBasicMaterial({color:0xfff0d2});
  const g=new THREE.Group();g.position.set(tx,h+0.45,fz+0.02);g.rotation.x=-0.1;
  const M=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;};
  M(new THREE.BoxGeometry(WW,0.04,D),pcM,0,0,D/2);
  M(new THREE.BoxGeometry(WW+0.1,0.28,0.14),frM,0,0,D);M(new THREE.BoxGeometry(WW+0.12,0.04,0.02),ledM,0,0.04,D+0.08);
  const sb=new THREE.BoxGeometry(0.1,0.16,D);[-1,0,1].forEach(k=>M(sb,stM,k*(WW/2-0.05),-0.06,D/2));
  M(new THREE.BoxGeometry(WW-0.2,0.03,0.05),ledM,0,-0.11,D-0.1);
  const dl=new THREE.BoxGeometry(0.26,0.02,0.26);[-1,1].forEach(k=>M(dl,lightM,k*1.1,-0.03,D*0.5));
  /* mensole a ginocchio sotto la lastra: dalla tribuna (0,5 sotto) a 1 m di sbalzo; piastre d'ancoraggio */
  const by=0.5,bz=1.0,bl=Math.hypot(by,bz),bg=new THREE.BoxGeometry(0.07,bl,0.07),ag=new THREE.BoxGeometry(0.16,0.7,0.06);
  [-1,1].forEach(k=>{const t=M(bg,stM,k*(WW/2-0.05),-0.08-by/2,bz/2+0.03);t.rotation.x=Math.atan2(bz,by);M(ag,stM,k*(WW/2-0.05),-0.3,0.03);});
  add(g);return _fine1048(out,fz);}
/* [giro 1055 PO-1258 «Migliora esteticamente il tunnel», seguito del giro 1048 — rosso window.__CPM_NO_G1055: i due pilastri e
   l'architrave pieni di prima] IL PORTALE NELLA PARETE. Negli stadi con la tribuna a ridosso del campo (inglese e simili: nessun tratto
   coperto, _L <= 0,6) la bocca era un rettangolo di tre blocchi pieni. Ora e' lo stesso linguaggio del soffietto: strombatura in lamiera
   chiara sfumata che prosegue le pareti del corridoio (facce interne a ±2,72, come il corridoio del giro 411), zoccolo scuro e battiscopa
   a LED, architrave con la luce in intradosso, cornice nel colore del club col bordo a LED, arco ribassato e lunetta luminosa nel colore
   del club sopra l'apertura, piastra di fondo scura, zerbino di soglia con la riga del club. Vincoli: sotto 2,6 nessun pezzo oltre
   ±3,16 (tunnel-304) ne' piu' avanti della cornice di prima (fz+0,475, tunnel-285: il varco parte 5 cm davanti alla cornice); niente
   sopra 3,85 (tunnel-485). Peso: nessuna texture, geometrie piccole, ~24 mesh. Testimone inerte window.__CPM_T1055. */
function _parete1055(o){const {scene,tx,fz,w,h,homeHex,frM}=o;const out=_out1048('parete');const add=_add1048(out,scene,tx);
  const hc=new THREE.Color(homeHex),W2=w/2,XI=2.72,D=0.42,ZF=fz+0.46;
  const shM=new THREE.MeshLambertMaterial({color:0xb8bdc5,vertexColors:true,side:THREE.DoubleSide});
  const plM=new THREE.MeshLambertMaterial({color:0x33373e}),bkM=new THREE.MeshLambertMaterial({color:0x2a2e35});
  const ledM=new THREE.MeshBasicMaterial({color:hc.clone().lerp(new THREE.Color(0xffffff),0.55)}),lightM=new THREE.MeshBasicMaterial({color:0xfff0d2});
  const luM=new THREE.MeshBasicMaterial({color:new THREE.Color(0xe8dcc4).lerp(hc,0.18),side:THREE.DoubleSide});/* vetro retroilluminato caldo, appena tinto dal club (un club nero o bianco non lo spegne) */
  const XO=Math.min(3.1,W2+0.1),R=XO,S=0.8/R,hl=2.75;
  /* piastra di fondo scura dietro arco e lunetta, sopra l'apertura (y h..h+0,82) */
  add((()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(2*XO+0.1,0.84,0.06),bkM);m.position.set(tx,h+0.42,fz+0.03);return m;})());
  /* strombatura: due spalle in lamiera sfumata, zoccolo, battiscopa a LED, riga del club sul fianco */
  const jg=_grad1048(new THREE.BoxGeometry(0.18,hl,D),0.62,1.0),zg=new THREE.BoxGeometry(0.2,0.32,D),lg=new THREE.BoxGeometry(0.02,0.04,D*0.9);
  [-1,1].forEach(sd=>{const xj=XI+0.09;
    const j=new THREE.Mesh(jg,shM);j.position.set(tx+sd*xj,hl/2,fz+D/2);add(j,'tunnel-parete');
    const z=new THREE.Mesh(zg,plM);z.position.set(tx+sd*(xj+0.01),0.16,fz+D/2);add(z,'tunnel-parete');
    const le=new THREE.Mesh(lg,ledM);le.position.set(tx+sd*(XI-0.01),0.42,fz+D/2);add(le);out.minIn=Math.min(out.minIn,XI);});
  /* architrave: soffitto della strombatura con la luce in intradosso, poi il traverso fra apertura e lunetta */
  add((()=>{const m=new THREE.Mesh(_grad1048(new THREE.BoxGeometry(2*XI+0.36,h-hl,D),0.86,1.0),shM);m.position.set(tx,(hl+h)/2,fz+D/2);return m;})());
  add((()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.03,D*0.6),lightM);m.position.set(tx,hl-0.016,fz+D/2);return m;})());
  add((()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(2*XO,0.12,0.12),plM);m.position.set(tx,h+0.04,ZF-0.08);return m;})());
  /* cornice nel colore del club: due montanti col bordo a LED */
  const pg=new THREE.BoxGeometry(0.2,h,ZF-fz+0.02),eg=new THREE.BoxGeometry(0.03,h-0.25,0.03);
  [-1,1].forEach(sd=>{const p=new THREE.Mesh(pg,frM);p.position.set(tx+sd*(XO-0.1),h/2,(fz-0.02+ZF)/2);add(p,'tunnel-pilastro');
    const le=new THREE.Mesh(eg,ledM);le.position.set(tx+sd*(XO-0.215),(h-0.25)/2+0.12,ZF-0.02);add(le);});
  /* arco ribassato nel colore del club, filo a LED, lunetta luminosa */
  /* arco: un anello piatto a sezione piena (non una volta: la camera dell'ingresso sta in alto e una volta copriva la lunetta) */
  const anello=(ro,ri,dep)=>{const sh=new THREE.Shape();sh.absarc(0,0,ro,0,Math.PI,false);sh.lineTo(-ri,0);sh.absarc(0,0,ri,Math.PI,0,true);sh.lineTo(ro,0);
    const g=new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:false,curveSegments:20});g.scale(1,S,1);return g;};
  add((()=>{const m=new THREE.Mesh(anello(R,R-0.24,0.3),frM);m.position.set(tx,h,ZF-0.3);return m;})());
  add((()=>{const m=new THREE.Mesh(anello(R-0.24,R-0.28,0.02),ledM);m.position.set(tx,h,ZF-0.03);return m;})());
  add((()=>{const sh=new THREE.Shape();sh.absarc(0,0,R-0.14,0,Math.PI,false);sh.lineTo(R-0.14,0);
    const g=new THREE.ShapeGeometry(sh,20);g.scale(1,S,1);const m=new THREE.Mesh(g,luM);m.position.set(tx,h+0.04,fz+0.08);return m;})());
  /* montanti a raggiera sulla lunetta (telaio del vetro) */
  {const gr=new THREE.Group();gr.position.set(tx,h+0.04,fz+0.1);gr.scale.set(1,S,1);const mg=new THREE.BoxGeometry(0.06,R-0.2,0.03);
   [30,60,90,120,150].forEach(a=>{const m=new THREE.Mesh(mg,plM),r=(R-0.2)/2,t=a*Math.PI/180;m.position.set(Math.cos(t)*r,Math.sin(t)*r,0);m.rotation.z=t-Math.PI/2;gr.add(m);});add(gr);}
  /* zerbino di soglia con la riga del club */
  add((()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2*XI,D),new THREE.MeshLambertMaterial({color:0x1d1f23}));m.rotation.x=-Math.PI/2;m.position.set(tx,0.011,fz+D/2);return m;})());
  add((()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2*XI,0.06),frM);m.rotation.x=-Math.PI/2;m.position.set(tx,0.013,fz+D-0.05);return m;})());
  _fine1048(out,fz);out.zMax=out.maxZ;out.zCornice=+(fz+0.475).toFixed(3);
  try{if(typeof window!=='undefined'){window.__CPM_T1055=out;window.__CPM_T1048=null;}}catch(_e){}return out;}
/* [giro 2704 · PO-2931 «occhio che i tifosi siano quelli giusti» — rosso __CPM_NO_G2704] OGNI TIFOSO COI COLORI DEL SUO CLUB, E I DUE
   TIFI NON SI CONFONDONO. MISURATO: buildStadium riceveva solo il PRIMO colore e il secondo era un bianco fisso nello shader, quindi il
   pubblico di una squadra rosso-nera era bianco-nero in ogni settore; e nel 21% delle coppie dello stesso campionato i primi colori sono
   quasi uguali (due rosse, due blu): il settore ospiti sembrava un altro pezzo di curva di casa. Ora: righe, colletti, sciarpe e
   bandierine hanno il secondo colore vero; col primo quasi nero la gente porta soprattutto il secondo (regola della mappa 2D);
   se i due tifi si somigliano gli ospiti vestono il LORO secondo colore. Chi va in borghese non porta il colore dell'avversario. */
const _g2704=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G2704);
const _lab2704=(h)=>{h=String(h||"").replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");const n=parseInt(h,16);if(!(n>=0))return null;
  const r=[(n>>16)&255,(n>>8)&255,n&255].map(v=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);});const f=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116;
  const X=f((0.4124*r[0]+0.3576*r[1]+0.1805*r[2])/0.9505),Y=f(0.2126*r[0]+0.7152*r[1]+0.0722*r[2]),Z=f((0.0193*r[0]+0.1192*r[1]+0.9505*r[2])/1.089);return[116*Y-16,500*(X-Y),200*(Y-Z)];};
const distTifo2704=(a,b)=>{const A=_lab2704(a),B=_lab2704(b);return A&&B?Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]):999;};
/* -> {casa:[prevale,altro],osp:[prevale,altro]}; altro=null: il bianco di prima */
function tifi2704(c,c2,o,o2){if(!_g2704())return{casa:[c,null],osp:[o,null]};
  const una=(a,b)=>{if(!b)return[a,null];const A=_lab2704(a),B=_lab2704(b);return A&&B&&A[0]<20&&B[0]>=26?[b,a]:[a,b];};
  const H=una(c,c2);let O=una(o,o2);if(O[1]&&distTifo2704(H[0],O[0])<30&&distTifo2704(H[0],O[1])>distTifo2704(H[0],O[0]))O=[O[1],O[0]];return{casa:H,osp:O};}
/* il vestito in borghese: se somiglia al colore dell'altra tifoseria (e non al proprio) diventa un grigio, senza toccare i dadi */
const abito2704=(c,mio,altro)=>(!_g2704()||mio===altro||distTifo2704(c,altro)>=34||distTifo2704(c,altro)>=distTifo2704(c,mio))?c:"#5f646e";
/* [giro 2732 PO-2959, Antonio 25/12 «Per striscia, intendo il led dello stadio che vola» — rosso __CPM_NO_G2732] quota VERA della falda sotto un
   pannello luminoso largo w sul filo x (verso = da che parte sale la tribuna): si scende coi raggi sulle mesh della curva. Il colmo sta 2-5 u piu' su
   (timpano, fari): appoggiandosi a quello il pannello restava nel cielo su due montanti sottili. null = nessuna falda, vale la regola di prima. */
function falda2732(g,x,w,verso,colmo){
  if(!g||!isFinite(colmo)||(typeof window!=='undefined'&&window.__CPM_NO_G2732))return null;
  const rc=new THREE.Raycaster(),da=new THREE.Vector3(),giu=new THREE.Vector3(0,-1,0),M=[],h=[];let max=-1e9,min=1e9;
  g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&o.geometry&&!o.isInstancedMesh)M.push(o);});
  for(const k of [-0.45,-0.22,0,0.22,0.45])for(const d of [0.3,0.8]){rc.set(da.set(x+verso*d,colmo+1,k*w),giu);rc.far=12;h.length=0;
    for(const o of M)THREE.Mesh.prototype.raycast.call(o,rc,h);if(!h.length)return null;let y=-1e9;for(const q of h)if(q.point.y>y)y=q.point.y;if(y>max)max=y;if(y<min)min=y;}
  return {max,min};
}
/* [giro 3588 · PO-3815] lo stadio si costruisce a pezzi: buildStadiumG3588 e' il corpo di sempre con dei punti di cessione
   (gli yield marcati 3588: fra le quattro tele della folla, prima delle tribune, del bordo e della folla 3D; nessun
   caricamento asincrono dentro). buildStadium lo fa girare tutto in un colpo, identico a prima, per chi lo chiama da fuori
   (serate, cerimonie); il montaggio della partita (src/12) lo fa avanzare a pezzi con _stadio3588. Rosso __CPM_NO_G3588. */
const _g3588=()=>{try{return !(typeof window!=='undefined'&&window.__CPM_NO_G3588);}catch(_e){return true;}};
function buildStadium(...a){const g=buildStadiumG3588(...a);let r;do{r=g.next();}while(!r.done);return r.value;}
function* _stadio3588(...a){if(!_g3588())return buildStadium(...a);const g=buildStadiumG3588(...a);let W={cessioni:0};try{if(typeof window!=='undefined')W=window.__CPM_W3588={cessioni:0};}catch(_e){}let r;while(!(r=g.next()).done){W.cessioni++;yield;}return r.value;}
function* buildStadiumG3588(scene,homeHex,awayHex,stadCfg={prestige:65,style:0}){
  // Scale by prestige: XL(>88) / LG(>72) / MD(>55) / SM(<55)
  const p=typeof stadCfg==="number"?stadCfg:stadCfg.prestige||65;
  const style=typeof stadCfg==="object"?stadCfg.style||0:0;
  // [6.1.0 VERIFICA MASSIVA PO «stadi piccoli»] la taglia viene dalla CAPIENZA (fonte di verità di
  //   stadiumConfigFor), non più dal solo prestigio: un 61k non può essere geometria LG con curva 13u.
  const _capB=(typeof stadCfg==="object"&&stadCfg.tpl&&stadCfg.tpl.capacity)||null;
  const xl=_capB?_capB>=45000:p>88,lg=_capB?_capB>=26000:p>72,md=_capB?_capB>=12000:p>55;
  // [5.88.0 STADI S2] ASSEMBLATORE: i parametri architettonici arrivano dal template (stadiumConfigFor);
  //   senza template (tpl assente) ogni valore ricade sul comportamento legacy ESATTO → zero regressioni.
  const T=stadCfg.tpl||null;
  /* [giro 46 PO-071 fase 3 — NUOVE TIPOLOGIE. Rosso __CPM_NO_STADI246: gli stadi di prima] borgo · catino · mattoni · arena
     (STADIUM_TEMPLATES, assegnati in stadiumConfigFor). Qui la loro architettura: terrapieni d'erba, coronamento continuo,
     mattoni e frontone, copertura anulare con corona LED; luci, cartelloni e tunnel d'ingresso coerenti con la tipologia. */
  let K46=(T&&T.kind&&!(typeof window!=='undefined'&&window.__CPM_NO_STADI246))?T.kind:null;
  if((K46==="quattro"||K46==="ferro"||K46==="vela"||K46==="collina")&&typeof window!=='undefined'&&window.__CPM_NO_G1239)K46=null;
  if(K46==="collina"&&typeof window!=='undefined'&&window.__CPM_NO_G1239B)K46=null;/* [giro 1239 PO-1466] rosso: le sagome nuove spente */
  try{if(typeof window!=='undefined')window.__CPM_STADI246={};}catch(_e){}
  const _dK=T?Math.min(T.dist||1,xl?1.00:lg?1.04:1.08):1;// [6.1.0] clamp: mai più il fossato da pista (gap misurati fino a 36u)
  const _hGrad61=_capB?(xl?clamp((_capB-45000)/37000,0,1)*0.20:lg?clamp((_capB-26000)/19000,0,1)*0.18:md?clamp((_capB-12000)/14000,0,1)*0.15:clamp((_capB-3000)/9000,0,1)*0.12):0;// [6.1.0] gradazione DENTRO la classe: 43k ≠ 27k
  const _hK=(T?T.standH:1)*(1+_hGrad61);
  const endZ=(xl?64:lg?56:md?50:44)*_dK;
  let sideX=(xl?78:lg?70:md?64:58)*_dK;
  const endH=(xl?22:lg?16:md?13:10)*_hK*((T&&T.asym)?0.55:1);// sudamericano: una tribuna bassa (asimmetria reale)
  const sideH=(xl?20:lg?14:md?11:8)*_hK;
  /* [giro 1239 PO-1466 — Antonio 22/12 «nuovi template, molto spesso sono tutti uguali». Rosso __CPM_NO_G1239] tre impianti nuovi con una
     sagoma propria: QUATTRO TRIBUNE (ognuna diversa: Est bassa, Nord bassa, Sud alta, angoli aperti), FERRO DI CAVALLO (la Sud, dietro la porta che si attacca
     negli highlight, e' un terrapieno basso col tabellone su tralicci) e VELA (un arco bianco sopra la Curva Sud, il resto scoperto salvo la Ovest). */
  const _hmX=K46==="quattro"?{es:0.58,es1:true,no:0.64,no1:true,su:1.14,su1:true}:K46==="ferro"?{es:1,no:1,su:0.42,su1:true}:K46==="collina"?{es:0.5,es1:true,no:1,su:1}:(T&&T.bassa==="est")?{es:0.62,es1:true,no:1,su:1}/* [giro 3528] una tribuna lunga piu' bassa e a un anello */:{es:1,no:1,su:1};
  const _sudH=sideH*((T&&T.megaCurva)?1.28:1)*_hmX.su;
  const _estH=endH*_hmX.es,_nordH=sideH*_hmX.no;// tedesco: il "muro" — curva di casa alta ma NON esagerata [6.5.1 Polish D: 1.5→1.28, ~-15%, segnalazione PO]
  const _tiers=T?(!stadCfg.isDesktop?Math.min(T.rings,2):T.rings):2;// mobile cap: max 2 anelli
  /* [giro 3528, seguito: l'Arechi] dove finisce l'anello basso (z1,y1), dove sta il camminamento (zw,yw), dove comincia l'alto (z2,y2), in quote di profondita' e
     altezza della tribuna; rl/ru = file in proporzione alla nuova lunghezza. Senza altoGrande i numeri sono quelli di sempre. */
  const _an3528=(T&&T.altoGrande)?{z1:-0.27,y1:0.38,zw:-0.23,yw:0.405,z2:-0.19,y2:0.44,rl:0.55,ru:1.5}:{z1:-0.10,y1:0.62,zw:-0.06,yw:0.645,z2:-0.02,y2:0.68,rl:1,ru:1};
  const _roofT=T?T.roof:"legacy";// none | west | partial | full | legacy
  const _fenceT=T?T.fence:"legacy";
  const _towerT=T?T.tower:"legacy";
  const endD=xl?28:lg?20:md?16:13;
  const sideD=xl?26:lg?20:md?16:13;
  // [7.71.0 collaudo PO «in alcuni stadi (es. Everton/inglese) la porta non si vede e i cartelloni della curva sono
  //   nascosti»] CAUSA: col template `inglese` (dist 0.85) la curva dietro-porta si avvicina troppo → la sua BASE
  //   (profonda sideD+3) arrivava a world-x ~46-50, DAVANTI ai cartelloni (x=50.2) e ADDOSSO alla porta (48.6),
  //   nascondendoli. FIX template-agnostico: la curva dietro-porta non entra MAI oltre un margine dietro i cartelloni
  //   (front della base ≥ ~51.3). Vale per ogni template/taglia → porta+cartelloni sempre liberi. (endZ/lati intatti.)
  sideX=Math.max(sideX,51.3+((_sudH>sideH?sideD*1.15:sideD)+3)/2);
  const endW=xl?126:lg?118:md?110:100;
  const sideW=xl?84:lg?76:md?68:60;
  // 3DV-12: rimosso crowdBias generico — ora 4 texture separate per settore
  // Style variation: 0=standard, 1=modern dark, 2=compact bowl, 3=traditional
  const roofOpacity=style===1?0.90:style===2?0.70:0.80;
  const roofColor=style===1?0x333344:style===3?0x888877:0x555566;
  const floodH=(xl?32:lg?28:md?24:20)*(K46==="borgo"?0.78:1); // floodlight pole height · [giro 46] borgo: torri basse di paese
  /* [giro 1239 parte 4 — coordinatore 22/12 «stesso grigio delle tribune»] la TINTA della struttura e della copertura per club:
     0 di prima · 1 bianco moderno · 2 cemento sabbia · 3 copertura nel colore del club · 4 acciaio scuro. Rosso __CPM_NO_G1239E. */
  const _t1239=(stadCfg.tpl&&!(typeof window!=='undefined'&&window.__CPM_NO_G1239E))?((typeof window!=='undefined'&&window.__CPM_TINTA1239!=null)?(window.__CPM_TINTA1239|0)/* solo sonde */:(stadCfg.tpl.tinta1239|0)):0;
  const _cM1239=K46==="mattoni"?null:[null,0xb9bec5,0x8c8374,null,0x23272e][_t1239];
  const _rC1239=[null,0xe4e8ec,0x6e675d,new THREE.Color(homeHex).multiplyScalar(0.8).getHex(),0x1c2026][_t1239];
  try{if(typeof window!=='undefined')window.__CPM_TINTA_X1239=_t1239;}catch(_e){}
  const cM=_cM1239!=null?new THREE.MeshLambertMaterial({color:_cM1239}):new THREE.MeshLambertMaterial({color:K46==="mattoni"?(((stadCfg.tpl&&stadCfg.tpl.wallTone===1)?0x7a3f2c:0x6a3527)):(stadCfg.tpl&&stadCfg.tpl.wallTone===1)?0x3d3833:0x32323e});// [5.92.0] cemento caldo/freddo per club · [giro 46] mattoni rossi
  const _grassM46=(K46==="borgo"||K46==="ferro"||K46==="collina")?new THREE.MeshLambertMaterial({color:_g2478()?0x223a15:0x3f6334}):null;/* [giro 46] terrapieno */
  const stM=new THREE.MeshLambertMaterial({color:0x808088});
  const roofColor92=(stadCfg.tpl&&stadCfg.tpl.roofTone!=null)?[roofColor,0x3a3a46,0x6a6a75][stadCfg.tpl.roofTone]||roofColor:roofColor;// [5.92.0] tono tetto per club
  const roofM=new THREE.MeshLambertMaterial({color:_rC1239!=null?_rC1239:roofColor92,transparent:true,opacity:roofOpacity});
  /* [7.437.0 EVOLUTIVA STADI — direttiva PO «coperture: priorità assoluta», livelli piccolo/medio/
     importante/prestigioso] IL LIVELLO ARCHITETTONICO deriva dai parametri GIA' esistenti (capienza
     dal profilo piazza + modernita' del template): 0 provincia (pensilina o nulla) · 1 medio (sbalzo
     con travi) · 2 importante (copertura profonda, reticolo, fascia plexi) · 3 prestigioso
     (monumentale: piloni, stralli, sottotetto illuminato). Nessun campo nuovo nel save. */
  const _lvl437=(function(){const _cp=_capB||((typeof stadCfg==="object"&&stadCfg.tpl&&stadCfg.tpl.capacity))||18000;const _md=(T&&T.mod)||0.4;
    let _l=(_cp>=40000||(_cp>=30000&&_md>=0.7))?3:(_cp>=24000)?2:(_cp>=12000)?1:0;
    /* il TEMPLATE ha una dignita' propria: un 3-anelli/muro/moderno non porta mai la pensilina di
       provincia, qualunque sia la capienza del giorno (vale anche per il force-hook di collaudo) */
    if(T){if(T.rings>=3||T.megaCurva||_md>=0.75)_l=Math.max(_l,2);else if(T.rings>=2)_l=Math.max(_l,1);}
    if(_cp>=52000&&_md>=0.6)_l=3;
    return _l;})();
  const _roofDarkM=new THREE.MeshLambertMaterial({color:0x23262c});/* sottotetto */
  const _plexiM=new THREE.MeshLambertMaterial({color:0xcfe4f2,transparent:true,opacity:0.18,side:THREE.DoubleSide});
  const _ledM437=new THREE.MeshBasicMaterial({color:0xdfe9f5});/* fascia luminosa sottocopertura (basic = sempre accesa) */
  const _aisleM437=new THREE.MeshLambertMaterial({color:0x9aa3ad});/* scale/corridoi radiali */
  yield;/*3588*/const _steelDark437=new THREE.MeshLambertMaterial({color:0x3a4048});/* [7.438.0 collaudo PO «cosa sono questi fili bianchi sulla copertura?? brutti!»] travi e stralli in acciaio SCURO: i cilindri sottili in stM chiaro, a bassa risoluzione, diventavano fili bianchi sulla falda */
  const _vomM437=new THREE.MeshLambertMaterial({color:0x14161c});/* vomitori (accessi scuri) */
  const _railM1672=_g1672()&&!_lieve1675()?_ringhiera1672():null;
  if(_g1672()){_det1672(cM,K46==="mattoni"?"mattoni":"cemento");_det1672(stM,"acciaio");_det1672(roofM,"tetto");_roofDarkM.color.setHex(0x4a4f57);_det1672(_roofDarkM,"sotto");_aisleM437.color.setHex(0xa39e93);_det1672(_aisleM437,"scala");}
  // ── CROWD 2.0 §5 — distribuzione settori dal contesto (computeCrowdContext) + CROWD_CFG.sectors ──
  // Curva Sud (x=+sideX, LATO TABELLONE) SOLO casa/ultras · Curva Nord (x=-sideX) SOLO ospiti (riempita
  // da awayFill: derby=piena, provino=vuota) · Tribuna Est (z=+endZ) casa+famiglie+spicchio ospiti ·
  // Tribuna Ovest (z=-endZ) casa/famiglie/VIP. Mai gruppi ospiti fuori da Nord+spicchio Est.
  const _crowd314=stadCfg.crowd||{fill:0.9,awayFill:0.5,intensity:0.6,tier:"league",seed:1};
  /* [giro 314 · PO-601 «nella serata di presentazione non ci devono essere tifosi ospiti»] MISURATO: la serata chiamava buildStadium col
     secondo colore del club al posto del colore ospite e senza pubblico dichiarato, quindi la Curva Nord e lo spicchio della Tribuna Est
     uscivano come settore OSPITI (colore c2, riempimento 0,5). Con stadCfg.soloCasa314 (lo chiede SOLO la serata) non esiste tifoso
     ospite: ogni settore ha il colore di casa e il riempimento di casa. La partita e le altre scene non passano la voce e restano uguali. */
  const _g314=!!stadCfg.soloCasa314;if(_g314)awayHex=homeHex;
  const crowd=_g314?{..._crowd314,awayFill:_crowd314.fill}:_crowd314;
  const isMob=!stadCfg.isDesktop;
  const SEC=CROWD_CFG.sectors;
  /* [7.187.0 direttiva PO «rendi realistica la COMPATTEZZA del tifo»] finora OGNI settore usava lo stesso fill:
     a metà riempimento anche la curva era mezza vuota — irreale. In uno stadio vero la CURVA (abbonati, ultras) è
     l'ultimo settore a svuotarsi e le TRIBUNE le prime. Qui il riempimento viene REDISTRIBUITO tra i settori a
     somma quasi costante (i posti aggiunti in curva vengono tolti alle tribune, pesati per larghezza) → la
     affluenza dichiarata resta veritiera, cambia solo DOVE sta la gente. L'effetto scala con passione e fedeltà
     della piazza e si spegne sotto il 10% di riempimento (provini/amichevoli: nessun nucleo organizzato). */
  /* [giro 141] la regola vive in settoriFolla141 (src/10): la stessa la leggono gli spalti della partita 2D */
  const _SF141=settoriFolla141(crowd,sideW,endW);
  const _pssC=_SF141.passion,_loyC=_SF141.loyalty,_bfC=_SF141.fill,_ultrasOn=_SF141.ultras,_curvaK=_SF141.curvaK;
  const _fillCurva=_SF141.curvaCasa,_awBase=_SF141.away,_fillCurvaAw=_SF141.curvaOsp,_fillTrib=_SF141.tribuna;
  /* [giro 129 PO-330] FOLLA A SAGOME (rosso __CPM_NO_FOLLA129). Manopola di densita' per la ritirata se il telefono soffre:
     window.__CPM_FOLLA129_DENS o localStorage 'cpm-folla' = 'vera' (default, ~22.000 a 50k/85%) | 'oggi' (la griglia di prima, ~1/3). */
  const _F129=(function(){try{if(typeof window!=='undefined'&&window.__CPM_NO_FOLLA129)return null;if(stadCfg&&stadCfg.noFolla129)return null;/* [giro 192] la presentazione chiede la folla dipinta */
    let d=(typeof window!=='undefined'&&window.__CPM_FOLLA129_DENS)||null;if(!d){try{d=localStorage.getItem('cpm-folla');}catch(_e){}}
    return {dens:d==="oggi"?"oggi":"vera",forma:formaFolla499().forma};}catch(_e){return {dens:"vera",forma:"sagome"};}})();
  const _f129Planes=[];
  const _fi=(k,v)=>stadCfg.riemp2559&&stadCfg.riemp2559[k]!=null?stadCfg.riemp2559[k]:v;/* [giro 2559 · PO-2786] la presentazione riempie ogni tribuna per conto suo (il club piccolo apre solo quella davanti) */
  const _seat1239=(typeof window!=='undefined'&&window.__CPM_NO_G1239C)?0:(typeof window!=='undefined'&&window.__CPM_SEAT1239!=null)?(window.__CPM_SEAT1239|0)/* solo sonde */:T?(T.seatScheme|0):0;/* [giro 1239 parte 3] */
  const _tifi2704=_g314?(t=>({casa:t.casa,osp:t.casa}))(tifi2704(homeHex,stadCfg.casa2_2704,homeHex,null)):(f=>f?tifi2704(f[0],f[1],f[2],f[3]):tifi2704(homeHex,stadCfg.casa2_2704,awayHex,stadCfg.osp2_2704))(_CPM_TEST&&window.__CPM_TIFI2704F||null);
  const mkSpec=(key,sec,isAway,width,fillOv,rowsMul)=>({key,homeHex,awayHex,tifi2704:_tifi2704,width,isMobile:isMob,soloCasa314:_g314,cnt192:stadCfg.cnt192||null,seedKey:key+"_"+(crowd.seed||0),f129:_F129,
    fill:fillOv!=null?fillOv:crowd.fill,anelli3528:_an3528.rl!==1?_an3528:null,intensity:Math.max(0,Math.min(1,(crowd.intensity||0.6)*((sec&&sec.heat)||1))),isAway,sector:sec,wedgeFill:crowd.awayFill,rowsMul:rowsMul||1,/* [7.187.0] calore PER SETTORE */
    passion:_pssC,ultras:!!(sec&&sec.ultras)&&_ultrasOn,meteo23:crowd.meteo23||"",seatScheme:_seat1239,seatCol:homeHex,seatCol2:(T&&T.seatCol2&&T.seatCol2!=="#3a3a44")?T.seatCol2:"#e6e7ea",grass:K46==="borgo"&&key!=="tribunaOvest"});
  /* [6.2.0 CROWD-SCALE, collaudo PO «tifosi giganti»] file derivate dall ALTEZZA REALE coperta dalla
     texture con TIFOSO-TARGET ~0.9u (giocatori ~1.9u): anello unico = muro intero con texFull (fronte
     grande + fondo fitto = LOD naturale), 2-3 anelli = banda bassa (52%) sull anello inferiore.
     Il moltiplicatore 5.92 era inefficace sull anello basso (lw fissa a 6 file → extra NaN). */
  const _q92=CROWD_CFG.quality;
  const _rmFor=(sH,oneTier)=>{const covered=oneTier?Math.max(4,sH-2):Math.max(3,sH*0.62-3);
    return Math.max(0.55,Math.min(3.4,(covered/0.9)/(oneTier?(_q92.rowsLow+_q92.rowsUp):_q92.rowsLow)));};
  const _sud1T=!!(T&&T.megaCurva)||_tiers===1||!!_hmX.su1,_est1T=!!(T&&T.asym)||_tiers===1||!!_hmX.es1;
  const _sudRM=_rmFor(_sudH,_sud1T),_endRM=_rmFor(_estH,_est1T),_ovRM=_rmFor(endH,_tiers===1),_nrdRM=_rmFor(_nordH,_tiers===1||!!_hmX.no1);
  // [6.78.0 direttiva PO] FINALE in campo neutro = TIFO 50/50: Est e Ovest divise a metà tra le due
  //   tifoserie (wedge 0.5, colonne lato Nord = ospiti), curve invariate (Sud casa piena, Nord ospiti piena).
  const _finE=crowd.isFinal?{...SEC.tribunaEst,wedge:0.5}:SEC.tribunaEst;
  const _finO=crowd.isFinal?{...SEC.tribunaOvest,wedge:0.5,wedgeDx:!(typeof window!=='undefined'&&window.__CPM_NO_G2473)/* [giro 2473] le colonne delle due tribune corrono in versi opposti: qui la meta' ospite finiva accanto alla curva di casa */}:SEC.tribunaOvest;
  yield;/*3588*/const _sud=makeCrowdTex(mkSpec("curvaSud",SEC.curvaSud,false,sideW,_fi('sud',_fillCurva),_sudRM));/* [7.187.0] curva compatta */
  yield;/*3588*/const _nord=makeCrowdTex(mkSpec("curvaNord",SEC.curvaNord,true,sideW,_fi('nord',_fillCurvaAw),_nrdRM));
  yield;/*3588*/const _est=makeCrowdTex(mkSpec("tribunaEst",_finE,false,endW,_fi('est',_fillTrib),_endRM));/* [7.187.0] tribune: le prime a svuotarsi */
  yield;/*3588*/const _ovest=makeCrowdTex(mkSpec("tribunaOvest",_finO,false,endW,_fi('ovest',_fillTrib),_ovRM));
  const crowdAnims=_F129?null:[_ovest.redraw,_est.redraw,_sud.redraw,_nord.redraw];/* [giro 129] a sagome nessuna tela si ridisegna: il tifo e' nel vertex shader */

  // Helper: gradinata a DUE ANELLI inclinati verso il campo (§1 profondità reale, via muro piatto)
  // + LOD1 (§2): prime file di BUSTI 3D instanziati (2 draw call per settore, bob solo nei burst)
  /* [7.301.0 richiesta PO «striscioni con logo e nome della competizione sui muretti delle tribune»] Fascia
     brandizzata sul MURETTO (la base in cemento davanti a ogni settore, la stessa quota a cui il 3DV-TIFO appende
     gli striscioni): fondo scuro, filetti nel colore della competizione e il motivo «badge + NOME» ripetuto, come
     le fasce a bordo campo delle coppe vere. UNA texture per tutto lo stadio, ripetuta per la larghezza del
     settore → 4 mesh e 1 canvas: costo trascurabile anche su mobile. */
  const _compBanner=(function(){try{
    const _c=(stadCfg.comp&&stadCfg.comp.lbl)?stadCfg.comp:null;if(!_c)return null;
    /* [7.309.0 collaudo PO «gli striscioni della competizione si accavallano tra di loro» + «per logo intendo
       ad esempio il logo con le stelle della bandiera europea e l'acronimo KCC»]
       DUE difetti nella prima stesura. (a) ACCAVALLAMENTO: la piastrella era larga 512px ma il nome ci veniva
       scritto a 58px senza misurarlo — «KORWARD CHAMPIONS CUP» occupa ~670px, quindi sbordava DENTRO la
       piastrella successiva e si sovrapponeva al suo motivo: da qui il «KORWARD CHA…KORWARD CH» dello
       screenshot. (b) IL LOGO: era il badge generico del gioco, non un marchio della COMPETIZIONE.
       Ora ogni piastrella contiene UN solo motivo, costruito per non toccare mai i bordi: emblema a CORONA
       DI STELLE nel colore della competizione con la SIGLA al centro (KCC/KEC/KCF…), poi la sigla in grande
       e il nome per esteso sotto — entrambi FIT-TO-WIDTH (misurati e rimpiccioliti finche' entrano nello
       spazio disponibile), quindi nessun testo puo' piu' invadere la piastrella accanto. */
    const cv=document.createElement("canvas");cv.width=1024;cv.height=128;const x=cv.getContext("2d");
    const col=_c.col||"#d27f8c";
    const nm=String(_c.lbl||"").toUpperCase().replace(/\s+/g," ").trim();
    /* la SIGLA: quella ufficiale del gioco se il nome e' una coppa europea, altrimenti le iniziali delle
       parole (KORWARD CHAMPIONS CUP → KCC · LEGA A → LA), sempre 2-4 lettere. */
    const _sig=(function(){try{
      if(typeof EURO_SIGLA==="object")for(const k in EURO_SIGLA){const v=EURO_SIGLA[k];if(v&&nm.indexOf(v)>=0)return v;}
      const w=nm.split(/[^A-ZÀ-Ý0-9]+/).filter(t=>t&&!/^(DI|DE|DEL|DELLA|IL|E)$/.test(t));/* i token di UNA lettera/cifra contano: sono i marcatori di categoria (LEGA A → LA · PRIMAVERA 1 → P1) */
      const ini=w.map(t=>t[0]).join("");
      return (ini.length>=2?ini:nm.replace(/[^A-Z0-9]/g,"")).slice(0,4)||"CUP";
    }catch(_e){return "CUP";}})();
    const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,"#111a27");g.addColorStop(0.5,"#0b1220");g.addColorStop(1,"#0a0f1a");
    x.fillStyle=g;x.fillRect(0,0,1024,128);
    x.fillStyle=col;x.globalAlpha=0.9;x.fillRect(0,0,1024,7);x.fillRect(0,121,1024,7);x.globalAlpha=1;
    /* testo che si RIMPICCIOLISCE finche' entra: la misura e' la sola difesa contro lo sbordo */
    const _fit=(txt,maxW,px,weight)=>{let f=px;x.font=(weight||"800")+" "+f+"px system-ui,Segoe UI,Arial";
      let w=x.measureText(txt).width;
      while(w>maxW&&f>10){f-=1;x.font=(weight||"800")+" "+f+"px system-ui,Segoe UI,Arial";w=x.measureText(txt).width;}
      return f;};
    /* EMBLEMA: corona di 12 stelle (come le bandiere delle competizioni continentali) + sigla al centro */
    const _star=(cx,cy,r,rot)=>{x.beginPath();
      for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,rr=(i%2===0)?r:r*0.44;
        const px2=cx+Math.cos(a-Math.PI/2)*rr,py2=cy+Math.sin(a-Math.PI/2)*rr;
        i?x.lineTo(px2,py2):x.moveTo(px2,py2);}
      x.closePath();x.fill();};
    const _emblem=(cx,cy,R)=>{
      x.save();
      x.fillStyle="#0d1524";x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.fill();
      x.strokeStyle=col;x.lineWidth=Math.max(2,R*0.09);x.globalAlpha=0.95;x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.stroke();x.globalAlpha=1;
      x.fillStyle=col;
      for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2;_star(cx+Math.cos(a)*R*0.74,cy+Math.sin(a)*R*0.74,R*0.135,0);}
      x.fillStyle="#f2f5fa";x.textAlign="center";x.textBaseline="middle";
      const fs=_fit(_sig,R*1.02,Math.round(R*0.62),"900");x.font="900 "+fs+"px system-ui,Segoe UI,Arial";
      x.fillText(_sig,cx,cy+1);
      x.restore();};
    if(_g1674()){/* due motivi per canvas, una riga sola: emblema e nome intero, centrati nella piastrella */
      cv.width=1024;cv.height=80;x.fillStyle=g;x.setTransform(1,0,0,80/128,0,0);x.fillRect(0,0,1024,128);x.setTransform(1,0,0,1,0,0);x.fillStyle=col;x.globalAlpha=0.9;x.fillRect(0,0,1024,5);x.fillRect(0,75,1024,5);x.globalAlpha=1;
      const R=29,f=_fit(nm,512-2*R-70,40,"900"),w=x.measureText(nm).width,W=2*R+16+w;
      for(let u=0;u<2;u++){const ox=u*512+(512-W)/2;_emblem(ox+R,40,R);x.textAlign="left";x.textBaseline="middle";x.font="900 "+f+"px system-ui,Segoe UI,Arial";x.fillStyle="#f2f5fa";x.fillText(nm,ox+2*R+16,42);
        x.fillStyle=col;x.globalAlpha=0.55;x.fillRect(u*512+509,20,3,40);x.globalAlpha=1;}
      const t=new THREE.CanvasTexture(cv);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=8;return t;}
    const unit=1024/2;/* due piastrelle per canvas: il motivo resta leggibile anche sui settori stretti */
    for(let u=0;u<2;u++){const ox=u*unit;
      const R=42,ex=ox+16+R,tx=ox+16+R*2+18,tw=unit-(tx-ox)-26;/* margine 26px a destra: mai a filo del bordo */
      _emblem(ex,64,R);
      x.textAlign="left";x.textBaseline="alphabetic";
      const f1=_fit(_sig,tw,46,"900");x.font="900 "+f1+"px system-ui,Segoe UI,Arial";
      x.fillStyle="#f2f5fa";x.fillText(_sig,tx,60);
      const f2=_fit(nm,tw,26,"700");x.font="700 "+f2+"px system-ui,Segoe UI,Arial";
      x.fillStyle="rgba(226,232,240,0.78)";x.fillText(nm,tx,96);
      x.strokeStyle=col;x.globalAlpha=0.45;x.lineWidth=3;x.beginPath();x.moveTo(ox+unit-13,30);x.lineTo(ox+unit-13,98);x.stroke();x.globalAlpha=1;}
    const t=new THREE.CanvasTexture(cv);t.wrapS=THREE.RepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;
    return t;
  }catch(_e){return null;}})();
  /* [stadio dei provini · Antonio 29/12 «va bene lo stadio dei provini, migliorerei solo un pò la tribuna, c'è un muro di cemento sotto i led» — rosso
     __CPM_NO_PANNPROV] fra il prato e la fascia col nome restava nudo il basamento delle tribune, visibile negli angoli e sopra i cartelloni. Ora e' rivestito di
     pannelli imbottiti nel colore di casa, con giunte, filetto chiaro in alto e zoccolo scuro in basso. Solo dove lo stadio lo chiede (tpl.pannelliProvino:
     src/15 lo accende nei provini): gli altri impianti restano uguali. Una trama e un materiale per tutto lo stadio. */
  const _pannProv=(T&&T.pannelliProvino&&!(typeof window!=='undefined'&&window.__CPM_NO_PANNPROV))?(()=>{try{
    const cv=document.createElement("canvas");cv.width=512;cv.height=128;const x=cv.getContext("2d"),L=(c,k)=>{const q=new THREE.Color(c).lerp(new THREE.Color(0x3c3a40),0.24)/* stoffa, non smalto */.multiplyScalar(k).convertSRGBToLinear();return "rgb("+[q.r,q.g,q.b].map(v=>Math.round(v*255)).join(",")+")";};
    for(let i=0;i<4;i++){const g=x.createLinearGradient(i*128,0,i*128+128,0);g.addColorStop(0,L(homeHex,0.72));g.addColorStop(0.14,L(homeHex,0.98));g.addColorStop(0.6,L(homeHex,i%2?0.95:1));g.addColorStop(1,L(homeHex,0.76));
      x.fillStyle=g;x.fillRect(i*128,0,128,128);x.fillStyle=L("#14161c",1);x.fillRect(i*128,0,3,128);}
    x.fillStyle=L("#e9e4da",1);x.fillRect(0,5,512,7);x.fillStyle=L("#1d2027",1);x.fillRect(0,112,512,16);
    const t=new THREE.CanvasTexture(cv);t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return new THREE.MeshLambertMaterial({color:0xffffff,map:t,side:THREE.DoubleSide});}catch(_e){return null;}})():null;
  try{if(typeof window!=='undefined')window.__CPM_PANNPROV=!!_pannProv;}catch(_e){}/* testimone di prova */
  const frontRows=[];
  const _gronde1673=[];/* [giro 1673] fili delle coperture vere: le testate a tetto stanno li' */
  const _tst2112=[];/* [giro hl2112 N] profili delle tribune per le testate */
  const _ins2262={};/* [giro 2262] dove si appoggia l'insegna col nome dello stadio, tribuna per tribuna: sul filo della copertura o sul bordo alto dei posti */
  yield;/*3588*/const addStand=(cx,cz,rotY,standW,standD,standH,crowdObj,frontFill,isHome,isAway,opts)=>{
    opts=opts||{};const _nt=opts.tiers||2,_roofOn=opts.roofOn!==false;// anelli variabili + tetto per-settore (S2)
    const g=new THREE.Group();
    // struttura posteriore in cemento (chiude la sagoma dello stadio dietro l'anello alto)
    const _bank46=!!opts.bank&&!!_grassM46;/* [giro 46] borgo: terrapieno d'erba al posto della gradinata in cemento */
    const back=new THREE.Mesh(new THREE.BoxGeometry(standW,standH,standD*0.26),_bank46?_grassM46:cM);
    back.position.set(0,standH/2,standD*0.36);back.receiveShadow=true;back.name='retro2260';g.add(back);
    /* [giro 2260 · PO-2487 — rosso __CPM_NO_G2260] IL MURO DIETRO NON BUCA PIU' LA GRADINATA. Lo spigolo alto davanti di questo blocco stava sopra il piano dei
       posti e usciva fra le file come una striscia bianca a denti di sega, lunga quanto la tribuna. Lo spigolo arretra fin dove il piano dei posti e' gia' piu' alto del
       blocco: stessa sagoma da dietro e di lato, nessun triangolo in piu'. */
    if(!(typeof window!=='undefined'&&window.__CPM_NO_G2260)){const [a0,b0,a1,b1]=_nt===1?[-standD/2+0.6,3.0,standD*0.40,standH+0.6]:[standD*_an3528.z2,standH*_an3528.y2,standD*0.32,standH+1.4];
      const zf=Math.min(standD*0.47,a0+(a1-a0)*(standH+0.15-b0)/(b1-b0)+0.35)-standD*0.36,P=back.geometry.attributes.position;
      if(zf>-standD*0.13){for(let i=0;i<P.count;i++)if(P.getY(i)>0&&P.getZ(i)<0)P.setZ(i,zf);back.geometry.computeVertexNormals();}}
    if(_bank46){/* il fianco esterno del terrapieno scende verso la campagna */
      const _bz=standD*0.49,_run=standH*1.7,_L=Math.hypot(_run,standH+0.8);
      const sl=new THREE.Mesh(new THREE.PlaneGeometry(standW,_L),_grassM46);sl.position.set(0,(standH+0.8)/2,_bz+_run/2);
      sl.rotation.x=-Math.atan2(_run,standH+0.8);g.add(sl);}
    const mkTier=(z0,y0,z1,y1,tex,band129)=>{
      const dz=z1-z0,dy=y1-y0,L=Math.hypot(dz,dy);
      const m=new THREE.MeshLambertMaterial({color:0xffffff,map:tex,side:THREE.DoubleSide});
      const _pg=new THREE.PlaneGeometry(standW,L);
      if(crowdObj.f129){const ts=crowdObj.tierSplit,v0=band129==="low"?0:band129==="up"?ts:0,v1=band129==="low"?ts:1;/* [giro 129] banda scelta con le UV: una texture sola */
        const uv=_pg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,v0+uv.getY(i)*(v1-v0));uv.needsUpdate=true;}
      const t=new THREE.Mesh(_pg,m);
      if(crowdObj.f129)_f129Planes.push({mesh:t,obj:crowdObj,band:band129||"full",W:standW,L});
      t.position.set(0,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(dz,dy);// fronte-basso → retro-alto
      t.userData.tier127=1;/* [giro 127 PO-329] gradone riconoscibile dal testimone di sola prova __CPM_G127 (faccia posteriore in vista) */
      g.add(t);return m;
    };
    // pendenze da vero stadio (~33°/42°): più piatte, dalla camera broadcast alta si vedrebbero di taglio
    let mLow,mUp;
    if(_nt===1){// anello UNICO ripido (provincia/comunale · curva-muro tedesca)
      mLow=mkTier(-standD/2+0.6,3.0,standD*0.40,standH+0.6,crowdObj.texFull,"full");/* [6.2.0 CROWD-SCALE] muro intero = canvas INTERA · [6.5.1 Polish D] top arretrato 0.30→0.40 + cap +1.0→+0.6 → RAKE più dolce (stessa altezza distribuita su più profondità = incline meno ripido) */
      mUp=mkTier(standD*0.40,standH+0.6,standD*0.44,standH+0.8,crowdObj.texUp,"up");// fascia sommitale minima (tiene vivo texUp) · [6.5.1] start allineato al nuovo top di mLow
    }else{
      mLow=mkTier(-standD/2+0.6,3.0,standD*_an3528.z1,standH*_an3528.y1,crowdObj.texLow,"low");
      mUp=mkTier(standD*_an3528.z2,standH*_an3528.y2,standD*0.32,standH+1.4,crowdObj.texUp,"up");
      const walk=new THREE.Mesh(new THREE.BoxGeometry(standW,0.5,standD*0.10),cM);
      walk.position.set(0,standH*_an3528.yw,standD*_an3528.zw);g.add(walk);
      if(_nt>=3){// terzo anello (spagnolo/sudamericano): riusa texUp, arretrato e più alto
        mkTier(standD*0.34,standH+1.6,standD*0.52,standH*1.34+2.2,crowdObj.texUp,"up");
        const walk2=new THREE.Mesh(new THREE.BoxGeometry(standW,0.5,standD*0.08),cM);
        walk2.position.set(0,standH+1.5,standD*0.33);g.add(walk2);
      }
    }
    /* [7.437.0 EVOLUTIVA STADI — «evita l'effetto massa geometrica ripetuta»] STRATIFICAZIONE:
       parapetti sul fronte degli anelli, SCALE RADIALI sopra i gradoni (i corridoi che spezzano la
       texture-folla in settori), VOMITORI scuri sul camminamento. Tutta geometria condivisa, ~15
       mesh per tribuna. */
    if(!_bank46){const _lvS=opts.lvl!=null?opts.lvl:_lvl437;
      const _mkRail=(y,z)=>{if(_railM1672){const q=new THREE.Mesh(new THREE.PlaneGeometry(standW,1),_railM1672);q.position.set(0,y+0.36,z);q.name='ringhiera1672';g.add(q);return;}const r=new THREE.Mesh(new THREE.BoxGeometry(standW,0.34,0.12),stM);r.position.set(0,y,z);g.add(r);};
      _mkRail(3.15,-standD/2+0.55);/* balaustra fronte-campo dell'anello basso */
      if(_nt>1)_mkRail(standH*_an3528.y2+0.2,standD*_an3528.z2-0.05);/* fronte anello alto */
      const _mkAisle=(z0,y0,z1,y1)=>{const dz=z1-z0,dy=y1-y0,L=Math.hypot(dz,dy);
        const _na=Math.max(3,Math.round(standW/18));
        for(let ai=0;ai<_na;ai++){const ax=-standW/2+(ai+0.5)*standW/_na;
          const st2=new THREE.Mesh(new THREE.PlaneGeometry(0.9,L*0.96),_aisleM437);
          st2.position.set(ax,(y0+y1)/2+0.06,(z0+z1)/2-0.03);st2.rotation.x=Math.atan2(dz,dy);g.add(st2);}};
      if(_nt===1)_mkAisle(-standD/2+0.6,3.0,standD*0.40,standH+0.6);
      else{_mkAisle(-standD/2+0.6,3.0,standD*_an3528.z1,standH*_an3528.y1);_mkAisle(standD*_an3528.z2,standH*_an3528.y2,standD*0.32,standH+1.4);}
      if(_nt>1){const _nv=Math.max(2,Math.round(standW/26));
        for(let vi=0;vi<_nv;vi++){const vx=-standW/2+(vi+0.7)*standW/_nv;
          const vm=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.15,0.6),_vomM437);
          vm.position.set(vx,standH*_an3528.yw+0.85,standD*_an3528.zw);g.add(vm);}}
    }
    if(_bank46&&_railM1672&&_g2478()){const q=new THREE.Mesh(new THREE.PlaneGeometry(standW,1),_railM1672);q.position.set(0,3.51,-standD/2+0.55);q.name='ringhiera2478';g.add(q);}
    const _bm2478=_bank46&&!_g2478()?_grassM46:cM;/* [giro 2478] il muretto davanti e' di cemento come quello delle tribune */
    // Concrete base strip
    const _v411=opts.varco411||null;/* [giro 411 PO-677] il basamento della Tribuna Ovest ha il corridoio del tunnel: tre blocchi invece di uno */
    if(!_v411){const base=new THREE.Mesh(new THREE.BoxGeometry(standW+2,3,standD+3),_bm2478);
    base.position.set(0,1.5,0);g.add(base);}
    else{/* [giro 411 PO-677 «sembrano appiccicati al tunnel» — rosso __CPM_NO_G411: il blocco pieno col piano nero davanti]
        in locale il campo sta a -z: il corridoio (largo _v411.w, profondo _v411.d dalla faccia campo) e' scavato al centro del
        basamento; ai lati due blocchi a tutta profondita', dietro il corridoio il resto del blocco; sopra il corridoio il soffitto. */
      const _BW=standW+2,_BD=standD+3,_cw=_v411.w,_cd=Math.min(_v411.d,_BD-0.4),_sw=(_BW-_cw)/2,_bm=_bm2478;
      [-1,1].forEach(sd=>{const b=new THREE.Mesh(new THREE.BoxGeometry(_sw,3,_BD),_bm);b.position.set(sd*(_cw/2+_sw/2),1.5,0);g.add(b);});
      const bk=new THREE.Mesh(new THREE.BoxGeometry(_cw,3,_BD-_cd),_bm);bk.position.set(0,1.5,-_BD/2+_cd+(_BD-_cd)/2);g.add(bk);
      const cl=new THREE.Mesh(new THREE.BoxGeometry(_cw,0.25,_cd),_bm);cl.position.set(0,2.875,-_BD/2+_cd/2);g.add(cl);}
    if(_compBanner&&_g1674()){/* [giro 1674] sopra il bordo dei cartelloni (y 1,95-2,93). Lati lunghi (rotY 0 e π): davanti corre il nastro col nome, qui resta la fascia nei colori, senza una seconda scritta coperta a meta' */
      const _bw=standW+2,_lungo=Math.abs(Math.sin(rotY))<0.5,_tr=_v411?[-1,1].map(sd=>[(_bw-_v411.w)/2,sd*(_v411.w/2+(_bw-_v411.w)/4)]):[[_bw,0]];
      _tr.forEach(([w,xc])=>{const _t=_compBanner.clone();_t.wrapS=THREE.RepeatWrapping;if(_lungo){_t.repeat.set(0.004,1);_t.offset.set(0.004,0);}else _t.repeat.set(Math.max(1,Math.round(w/12.5))/2,1);_t.needsUpdate=true;
        const m=new THREE.Mesh(new THREE.PlaneGeometry(w,0.98),new THREE.MeshBasicMaterial({map:_t}));m.position.set(xc,2.44,-(standD+3)/2-0.06);m.rotation.y=Math.PI;m.name='fascia1674';m.userData.testo1674=_lungo?0:1;g.add(m);});
    }else if(_compBanner){/* [7.301.0] striscione della competizione sulla FACCIA CAMPO del muretto (in locale il campo
        sta a -z: stessa convenzione dei gradoni, che partono da -standD/2) */
      const _bw=standW+2,_bh=1.7,_m=_compBanner.clone();
      _m.wrapS=THREE.RepeatWrapping;_m.repeat.set(Math.max(1,Math.round(_bw/26)),1);_m.needsUpdate=true;
      if(_v411){/* [giro 411] la fascia si interrompe sulla bocca del corridoio: due tratti, uno per lato */
        const _sw=(_bw-_v411.w)/2,_m2=_compBanner.clone();_m2.wrapS=THREE.RepeatWrapping;_m2.repeat.set(Math.max(1,Math.round(_sw/26)),1);_m2.needsUpdate=true;
        [-1,1].forEach(sd=>{const _bq=new THREE.Mesh(new THREE.PlaneGeometry(_sw,_bh),new THREE.MeshBasicMaterial({map:_m2}));_bq.position.set(sd*(_v411.w/2+_sw/2),1.85,-(standD+3)/2-0.06);_bq.rotation.y=Math.PI;g.add(_bq);});}
      const _bn=_v411?null:new THREE.Mesh(new THREE.PlaneGeometry(_bw,_bh),new THREE.MeshBasicMaterial({map:_m}));
      if(_bn){
      /* [7.306.1 collaudo PO «sui muretti gli striscioni della competizione non ci sono, solo quelli dei
         tifosi»] la fascia c'era ma spariva: per tenerla SOTTO ai teli degli ultras le avevo messo
         `renderOrder:-2` + `depthWrite:false`, cioe' disegnata PRIMA di tutto e senza scrivere profondita' —
         e il muro di cemento, opaco e disegnato dopo, la ricopriva. (Su qualche settore sopravviveva per puro
         ordine di traversata della scena: da qui il «a volte si vede».) Ora e' un opaco normale, 0.06 davanti
         alla faccia del muro: occlude il cemento per profondita' REALE. La gerarchia col tifo resta perche' i
         teli ultras sono TRASPARENTI (quindi disegnati dopo ogni opaco) e appesi piu' avanti, a 0.14. */
      _bn.position.set(0,1.85,-(standD+3)/2-0.06);_bn.rotation.y=Math.PI;g.add(_bn);}}
    if(_pannProv){/* rivestimento del muro sotto la fascia LED: un piano per tribuna, due dove si apre il tunnel; la trama va a metri (un pannello = 2 u) */
      const _bw=standW+2,_tr=_v411?[-1,1].map(sd=>[(_bw-_v411.w)/2,sd*(_v411.w/2+(_bw-_v411.w)/4)]):[[_bw,0]];
      _tr.forEach(([w,xc])=>{const gm=new THREE.PlaneGeometry(w,1.95),uv=gm.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*Math.round(w/8));
        const m=new THREE.Mesh(gm,_pannProv);m.position.set(xc,0.975,-(standD+3)/2-0.06);m.rotation.y=Math.PI;m.receiveShadow=true;m.name='pannelli-provino';g.add(m);});}
    // Roof: PENSILINA arretrata sopra il fondo dell'anello alto — il vecchio sbalzo in avanti, visto
    // dalla camera broadcast alta, COPRIVA l'anello inferiore (banda opaca al posto dei tifosi)
    if(cx===0){const _lv=opts.lvl!=null?opts.lvl:_lvl437,D=standD,H=standH,tre=_nt>=3,rt=tre?H*1.34+2.4:H+1.8,zb=D*(tre?0.52:_lv<=0?0.34:0.36),dp=_lv<=0?D*0.20:D*(_lv>=3?0.62:_lv>=2?0.52:0.40);
      _ins2262[cz<0?'ovest':'est']=_roofOn?{tetto:true,z:Math.abs(cz)+(_lv<=0?zb-dp/2:zb-dp),y:_lv<=0?rt+0.4+dp*0.05:rt+0.65+Math.sin(_lv>=3?0.16:0.12)*dp,pend:_lv<=0?-0.10:_lv>=3?-0.16:-0.12,prof:dp}
        :{tetto:false,z:Math.abs(cz)+D*(_nt===1?0.44:_nt===2?0.32:0.52)+0.5,y:_nt===1?H+0.8:_nt===2?H+1.4:H*1.34+2.2};}
    if(_roofOn){
      const _rTop=(_nt>=3)?standH*1.34+2.4:standH+1.8;
      const _lv=opts.lvl!=null?opts.lvl:_lvl437;
      if(_lv<=0){/* PROVINCIA: la pensilina storica, con due pilastrini in piu' per non sembrare sospesa */
        const roof=new THREE.Mesh(new THREE.BoxGeometry(standW+8,0.8,standD*0.20),roofM);
        roof.position.set(0,_rTop,standD*((_nt>=3)?0.52:0.34));roof.rotation.x=0.10;g.add(roof);
        [-standW/2+4,-standW/6,standW/6,standW/2-4].map(px=>(opts.varco411&&Math.abs(px)<opts.varco411.w/2+0.6)?(px<0?-1:1)*(opts.varco411.w/2+0.6):px).forEach(px=>{/* [giro 411] mai dentro il corridoio */
          const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.28,_rTop+0.2,8),stM);
          pl.position.set(px,_rTop/2,standD*((_nt>=3)?0.48:0.30));g.add(pl);});
      } else {/* [7.437.0] COPERTURA VERA A SBALZO: falda che copre l'anello alto, sottotetto scuro,
          travi reticolari istanziate dal retro al filo, piloni posteriori; dal liv.2 fascia frontale
          plexi + striscia luminosa; al liv.3 piloni alti sopra il tetto con STRALLI e falda piu' profonda. */
        const _dp=standD*(_lv>=3?0.62:_lv>=2?0.52:0.40);/* profondita' falda */
        const _zBack=standD*((_nt>=3)?0.52:0.36);/* attacco posteriore */
        const _zFront=_zBack-_dp;/* filo campo della falda */
        const _slope=_lv>=3?0.16:0.12;
        /* [giro 2293 / PO-2520] LA GRONDA STA SUL BORDO DEL TETTO: la falda sale verso il campo, ma gronda, vetro, striscia di luce, fari e frontone erano alla quota
           del bordo dietro: pendevano staccati sotto il filo, fino a 2,9 u. Ora salgono col bordo. Rosso __CPM_NO_G2293. */
        const _al2293=(typeof window!=='undefined'&&window.__CPM_NO_G2293)?0:Math.sin(_slope)*_dp;
        const roof=new THREE.Mesh(new THREE.BoxGeometry(standW+8,0.55,_dp),roofM);
        roof.position.set(0,_rTop+Math.sin(_slope)*_dp*0.5,_zBack-_dp/2);roof.rotation.x=_slope;roof.name='falda2293';roof.userData.gronda2293=_rTop+0.1+_al2293;g.add(roof);
        const under=new THREE.Mesh(new THREE.PlaneGeometry(standW+7.6,_dp*0.96),_roofDarkM);
        under.position.set(0,_rTop-0.34+Math.sin(_slope)*_dp*0.5,_zBack-_dp/2);under.rotation.x=Math.PI/2+_slope;g.add(under);
        /* fascia di gronda sul filo (bordo visibile dalla broadcast) */
        const fascia=new THREE.Mesh(new THREE.BoxGeometry(standW+8,1.1,0.35),stM);_gronde1673.push({g,y:_rTop+0.65+_al2293,z:_zFront,w:standW});
        fascia.position.set(0,_rTop+0.1+_al2293,_zFront);g.add(fascia);
        /* [7.439.0 collaudo PO «tralicci sulle coperture brutti e senza senso»] le aste diagonali
           spuntavano SOPRA la falda dalle inquadrature basse. Ora CENTINE sotto-falda: costole
           trasversali che seguono la pendenza, sempre SOTTO il piano del tetto — la struttura si
           legge dall'interno dello stadio, il profilo esterno resta pulito. */
        const _nTr=Math.max(4,Math.round((standW+8)/(_lv>=3?8:11)));
        const rib=new THREE.InstancedMesh(new THREE.BoxGeometry(0.5,0.42,_dp*0.94),_steelDark437,_nTr);
        rib.frustumCulled=false;const _tm=new THREE.Matrix4();const _te=new THREE.Euler(_slope,0,0);
        for(let ti=0;ti<_nTr;ti++){const tx=-standW/2-3+(ti+0.5)*(standW+8)/_nTr;
          _tm.makeRotationFromEuler(_te);_tm.setPosition(tx,_rTop-0.62+Math.sin(_slope)*_dp*0.5,_zBack-_dp/2);rib.setMatrixAt(ti,_tm);}
        g.add(rib);
        /* piloni posteriori */
        const _nPy=_lv>=3?5:_lv>=2?4:3;
        const _pyTop=_rTop+Math.sin(_slope)*_dp+1.0;/* appena sopra il colmo posteriore, mai antenne nel cielo */
        for(let pi=0;pi<_nPy;pi++){let px=-standW/2+2+(pi+0.5)*(standW-4)/_nPy;if(opts.varco411&&Math.abs(px)<opts.varco411.w/2+0.6)px=(px<0?-1:1)*(opts.varco411.w/2+0.6);/* [giro 411] nessun pilone dentro il corridoio del tunnel: si sposta di lato */
          const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.44,_pyTop,8),stM);
          pl.position.set(px,_pyTop/2,_zBack+0.6);g.add(pl);}
        if(_lv>=3){/* PORTALE posteriore: una trave di colmo continua che lega i piloni — il disegno
            «da grande impianto» senza pali e cavi che bucano il profilo */
          const portal=new THREE.Mesh(new THREE.BoxGeometry(standW+6,1.2,1.0),_steelDark437);
          portal.position.set(0,_pyTop+0.4,_zBack+0.6);g.add(portal);}
        if(_lv>=2){/* fascia frontale semitrasparente sotto la gronda (vetro/policarbonato) */
          const px2=new THREE.Mesh(new THREE.PlaneGeometry(standW+7,2.0),_plexiM);
          px2.position.set(0,_rTop-1.2+_al2293,_zFront+0.02);g.add(px2);
          /* striscia luminosa sottocopertura */
          const led=new THREE.Mesh(new THREE.BoxGeometry(standW+6,0.16,0.16),_ledM437);
          led.position.set(0,_rTop-0.55+_al2293,_zFront+0.35);g.add(led);}
        if(opts.gable){/* [giro 46] STORICO IN MATTONI: frontone sul colmo della tribuna principale, nel colore del club con cornice chiara */
          const _gw=Math.min(26,standW*0.24),_gh=_gw*0.26;
          const _tri=(w,h)=>{const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(0,h);sh.lineTo(-w/2,0);return new THREE.ShapeGeometry(sh);};
          const gT=new THREE.Mesh(_tri(_gw+1.2,_gh+0.5),new THREE.MeshLambertMaterial({color:0xe9e2d0,side:THREE.DoubleSide}));
          gT.position.set(0,_rTop+0.2+_al2293,_zFront+0.05);g.add(gT);
          const gC=new THREE.Mesh(_tri(_gw,_gh),new THREE.MeshLambertMaterial({color:new THREE.Color(homeHex),side:THREE.DoubleSide}));
          gC.position.set(0,_rTop+0.45+_al2293,_zFront-0.02);g.add(gC);
          try{if(typeof window!=='undefined')(window.__CPM_STADI246=window.__CPM_STADI246||{}).gable=true;}catch(_e){}}
      }
    }
    // Fence rail at pitch-side bottom
    if(_bank46)try{if(typeof window!=='undefined'){const w=(window.__CPM_STADI246=window.__CPM_STADI246||{});w.bank=(w.bank|0)+1;}}catch(_e){}
    if(_fenceT!=="none"){// inglese: niente recinzione, tribune a filo campo
      const _fH=_fenceT==="high"?2.6:_fenceT==="plexi"?1.1:0.9;// sudamericano alta · moderna plexi · legacy/metal
      const _fM=_fenceT==="plexi"?new THREE.MeshLambertMaterial({color:0xbfd8e8,transparent:true,opacity:0.35}):new THREE.MeshLambertMaterial({color:_fenceT==="high"?0x3a3f46:0x2a6038});
      /* [giro 2352 PO-2579] la recinzione della Tribuna Ovest attraversava il corridoio del tunnel: nell'ingresso in campo i ventidue ci passavano attraverso, con le gambe tagliate. Si apre sulla bocca, come il basamento (giro 411). Rosso __CPM_NO_G2352. */
      const _a2352=opts.varco411&&!(typeof window!=='undefined'&&window.__CPM_NO_G2352)?opts.varco411.w/2:0;
      (_a2352?[-1,1].map(sd=>[standW/2-_a2352,sd*(standW/2+_a2352)/2]):[[standW,0]]).forEach(([w,xc])=>{const fence=new THREE.Mesh(new THREE.BoxGeometry(w,_fH,0.3),_fM);
        fence.position.set(xc,_fH/2,-(standD/2+0.15));fence.userData.recinto2352=1;g.add(fence);});
    }
    // LOD1 — prime file 3D: busti instanziati appena dietro la balaustra (seedati, deterministici)
    let front=null;
    const nFront=Math.round(CROWD_CFG.anim.frontRowPerStand*Math.min(1,(frontFill||0)*1.4));
    if(nFront>2&&!crowdObj.f129){/* [giro 129] a sagome le prime file sono gia' persone: niente busti cilindro+sfera */
      let fs=Math.abs(hashStr("front_"+cx+"_"+cz+"_"+(crowd.seed||0)))>>>0;
      const fr=()=>{fs=(fs*1664525+1013904223)>>>0;return fs/4294967296;};
      const teamHex=_tifi2704[isAway?'osp':'casa'][0];
      const CLT=["#2b3a55","#7a2b2b","#2f5d3a","#4a3b6b","#6b6f78","#3a3f4a","#5a4030"];
      const SKT=[0xf5c5a3,0xe8a870,0xc8956a,0xa06a42,0x8B5030,0x5f3818];
      const body=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17,0.24,0.95,6),new THREE.MeshLambertMaterial({color:0xffffff}),nFront);
      const head=new THREE.InstancedMesh(new THREE.SphereGeometry(0.145,7,5),new THREE.MeshLambertMaterial({color:0xffffff}),nFront);
      body.frustumCulled=false;head.frustumCulled=false;
      const bases=[],headBases=[],ph=new Float32Array(nFront);
      const _m=new THREE.Matrix4(),_col=new THREE.Color();
      for(let i=0;i<nFront;i++){
        const x=-standW*0.46+(i+0.5)/nFront*standW*0.92+(fr()-0.5)*1.2;
        const z=-standD/2+0.95+fr()*0.5, s=0.72+fr()*0.24, sy=fr()<0.30?s*0.78:s;// alcuni seduti · [6.2.0 CROWD-SCALE] ridotti ~15% (collaudo PO)
        const y=3.0+0.48*sy;
        const bm=new THREE.Matrix4().makeScale(s,sy,s);bm.setPosition(x,y,z);bases.push(bm);
        const hm=new THREE.Matrix4().makeScale(s,s,s);hm.setPosition(x,y+0.62*sy,z);headBases.push(hm);
        body.setMatrixAt(i,bm);head.setMatrixAt(i,hm);
        _col.set(fr()<0.72?teamHex:CLT[(fr()*CLT.length)|0]);_col.multiplyScalar(0.8+fr()*0.35);body.setColorAt(i,_col);
        _col.set(SKT[(fr()*SKT.length)|0]);head.setColorAt(i,_col);
        ph[i]=fr()*6.28;
      }
      g.add(body);g.add(head);
      front={body,head,n:nFront,bases,headBases,ph,isHome:!!isHome};
      frontRows.push(front);
    }
    g.position.set(cx,0,cz);g.rotation.y=rotY;
    /* [giro hl2112 N] profilo della tribuna per le TESTATE (muri di fianco): costruite piu' sotto, dopo gli angoli (_testate2112) */
    if(!_bank46){const D=standD,H=standH,P=[[-(D/2+1.5),0],[-(D/2+1.5),3],[-D/2+0.6,3]],E=[];
      if(_nt===1){P.push([D*0.40,H+0.6],[D*0.44,H+0.8],[D*0.49,H+0.8]);E.push([-D/2+0.6,3,D*0.40,H+0.6]);}
      else{const a=_an3528;P.push([D*a.z1,H*a.y1],[D*a.z2,H*a.y2],[D*0.32,H+1.4]);E.push([-D/2+0.6,3,D*a.z1,H*a.y1],[D*a.z2,H*a.y2,D*0.32,H+1.4]);
        if(_nt>=3){P.push([D*0.34,H+1.6],[D*0.52,H*1.34+2.2],[D*0.55,H*1.34+2.2]);E.push([D*0.34,H+1.6,D*0.52,H*1.34+2.2]);}
        else P.push([D*0.49,H+1.4]);}
      const zb=P[P.length-1][0];P.push([zb,3],[D/2+1.5,3],[D/2+1.5,0]);
      _tst2112.push({g,W:standW,P,E,k:[standW,D,H,_nt].map(v=>+(+v).toFixed(2)).join('|')});}
    g.userData.dim127={W:standW,D:standD,H:standH};/* [giro 127 PO-329] volume della tribuna per il testimone __CPM_G127 */
    scene.add(g);return {mats:[mLow,mUp],front,g};
  };

  // Settori — Ovest/Est dietro le porte visive (z±), curve sui lati corti (x±)
  // FIX rotazioni tribune di fondo: con rotY 0/π invertite il fronte (recinzione+anelli) guardava FUORI
  // dallo stadio — invisibile coi vecchi box-folla a 6 facce, evidente con le gradinate inclinate.
  // [5.88.0 S2] tetto per settore: none=nessuno · west=solo Ovest · partial=Est+Ovest · full/legacy=tutti
  yield;/*3588*/const _roofFor=k=>{if(T&&T.tetti3528)return T.tetti3528.includes(k);/* [giro 3528] stadio vero coperto solo in parte: i lati nominati nella sua riga */if(_roofT==="none")return false;/* catino aperto: identita' (sudamericano) */
    if(T&&T.vero&&_roofT==="full")return true;if(K46==="quattro")return k==="ovest"||k==="sud";if(K46==="ferro")return k!=="sud";if(K46==="vela")return k==="ovest";if(K46==="collina")return k==="ovest";/* [giro 1239 PO-1466] la copertura fa parte della sagoma */
    if(T&&T.vero&&_roofT==="west")return k==="ovest";/* [giro 3528 PO-3755] stadio vero coperto solo sulla tribuna principale: la regola qui sotto lo copriva tutto */
    if(_lvl437>=2)return true;/* [7.438.0 collaudo PO «la copertura, soprattutto negli stadi importanti, deve esserci anche in curva!»] dal livello importante l'anello di copertura e' COMPLETO: le curve non restano scoperte */
    return _roofT==="legacy"||_roofT==="full"?true:_roofT==="west"?k==="ovest":(_roofT==="partial"?(k==="ovest"||k==="est"):true);};
  /* [giro 411 PO-677] corridoio del tunnel scavato nel basamento della Tribuna Ovest (bocca a meta' campo, giro 245): largo quanto la
     luce della bocca (5,4), profondo fin davanti alla struttura posteriore della tribuna, al massimo 14. Rosso __CPM_NO_G411. */
  const _G411=!(typeof window!=='undefined'&&(window.__CPM_NO_G411||window.__CPM_NO_STADI246||window.__CPM_NO_G245));
  const _v411=_G411?{w:5.4,d:Math.max(4,Math.min(14,(endD+3)/2+0.23*endD-0.15))}:null;
  yield;/*3588*/const _ovStand=addStand(0,-endZ,Math.PI, endW,endD,endH,_ovest,_fi('ovest',crowd.fill),true,false,{tiers:_tiers,roofOn:_roofFor("ovest"),gable:K46==="mattoni",varco411:_v411});   // Tribuna Ovest — casa/famiglie/VIP
  /* [giro 860 · PO-1087] il PALCO VIP della Tribuna Ovest (campata centrale della fila alta dell'anello basso, x fra 40 e 60% della
     tribuna): un punto sulla gradinata, nel riferimento della tribuna (il fronte guarda -z), per il padre del figlio d'arte. x locale +6:
     dentro il palco (largo +-0,1 x endW) e fuori dal varco del tunnel (+-4,77, giro 245). Il gruppo della tribuna gira con lo stadio
     alla ripresa (7.732): chi ci siede sopra ne e' figlio. */
  let _vip860=null;try{if(_ovStand&&_ovStand.g&&!(typeof window!=='undefined'&&window.__CPM_NO_G860)){const nt=_tiers||2;
    const z0=-endD/2+0.6,y0=3.0,z1=nt===1?endD*0.40:endD*_an3528.z1,y1=nt===1?endH+0.6:endH*_an3528.y1,f=nt===1?Math.max(0.2,((_ovest&&_ovest.tierSplit)||0.62)-0.05):0.93;
    _vip860={g:_ovStand.g,x:Math.min(6,endW*0.09),y:+(y0+f*(y1-y0)).toFixed(3),z:+(z0+f*(z1-z0)).toFixed(3),pend:Math.atan2(y1-y0,z1-z0)};}}catch(_e860){_vip860=null;}
  yield;/*3588*/const _esStand=addStand(0, endZ,0,       endW,endD,_estH,_est,_fi('est',crowd.fill),true,false,{tiers:((T&&T.asym)||_hmX.es1)?1:_tiers,roofOn:_roofFor("est"),bank:K46==="borgo"||K46==="collina"});     // Tribuna Est — casa + spicchio ospiti (asym: bassa a 1 anello)
  yield;/*3588*/const _sudStand=addStand(sideX, 0, Math.PI/2, sideW,(_sudH>sideH?sideD*1.15:sideD),_sudH,_sud,_fi('sud',crowd.fill),true,false,{tiers:((T&&T.megaCurva)||_hmX.su1)?1:_tiers,roofOn:_roofFor("sud"),gable:K46==="quattro",bank:K46==="borgo"||K46==="ferro"});// [5.89.1 HOTFIX] un argomento in PIÙ (sideD duplicato) scalava tutti i parametri → crowdObj arrivava come NUMERO → curva Sud BIANCA senza tifosi/bandiere in ogni partita (segnalazione PO con screenshot)   // Curva Sud (tabellone) — SOLO casa · tedesco: MURO a 1 anello
  yield;/*3588*/const _nordStand=addStand(-sideX,0,-Math.PI/2, sideW,sideD,_nordH,_nord,_fi('nord',crowd.awayFill),false,true,{tiers:_hmX.no1?1:_tiers,roofOn:_roofFor("nord"),bank:K46==="borgo"});
  /* [giro 1239 PO-1466] i segni delle tipologie nuove: l'ARCO della vela e il TABELLONE su tralicci dietro il terrapieno del ferro di cavallo */
  try{if(typeof window!=='undefined')window.__CPM_X1239={kind:K46,seat:_seat1239,tetti:['ovest','est','sud','nord'].filter(_roofFor).join(' ')/* [giro 3528] */,anelli:_tiers===2?+((1-_an3528.y2)/_an3528.y1).toFixed(2):0};if(K46==="vela"){const _wM=new THREE.MeshLambertMaterial({color:0xf2f4f6,emissive:0x2a2e34});
      const _ax=sideW/2+7,_axX=sideX+sideD*0.2,_g2296=!(typeof window!=="undefined"&&window.__CPM_NO_G2296),_ay=_sudH+(_g2296?19:11);/* [giro 2296 PO-2523] l'arco passava davanti al tabellone: ora lo incornicia */
      const _cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(_axX,0,-_ax),new THREE.Vector3(_axX,_ay*2-0.5,0),new THREE.Vector3(_axX,0,_ax));
      const _arc=new THREE.Mesh(new THREE.TubeGeometry(_cv,40,1.3,8,false),_wM);_arc.userData.s1239="arco";scene.add(_arc);
      const _pts=[],_rT=_sudH+1.2;for(let i=1;i<12;i++){const q=_cv.getPoint(i/12);if(_g2296||q.y<_rT+2)continue;/* [giro 2340] tolti anche i due cavi di lato: dal campo erano pezzetti di filo bianco appesi */_pts.push(q.x,q.y,q.z,sideX-sideD*0.3,_rT,q.z*0.9);}
      if(_pts.length){const _cg=new THREE.BufferGeometry();_cg.setAttribute('position',new THREE.Float32BufferAttribute(_pts,3));
        const _cb=new THREE.LineSegments(_cg,new THREE.LineBasicMaterial({color:0xc8ccd2}));_cb.userData.s1239="cavi";scene.add(_cb);}
      try{(window.__CPM_X1239=window.__CPM_X1239||{}).arco=+_ay.toFixed(1);}catch(_e){}}
    if(K46==="collina"){/* [giro 1239 parte 2] la collina dietro la tribuna Est: un pendio largo e alberi a istanze (2 chiamate) */
      const _hz=endZ+endD*0.49+_estH*1.7,_hw=endW+sideD*2.6,_hd=40,_hh=_estH+16;
      if(!(typeof window!=='undefined'&&window.__CPM_NO_G2479)){const n=collina2479({scene,hz:_hz,hw:_hw,hd:_hd,y0:_estH+0.6,hh:_hh,seme:String(homeHex)});try{(window.__CPM_X1239=window.__CPM_X1239||{}).collina=n;}catch(_e){}}
      else{const _hg=new THREE.PlaneGeometry(_hw,Math.hypot(_hd,_hh),1,1),_hl=new THREE.Mesh(_hg,new THREE.MeshLambertMaterial({color:0x46703a,side:THREE.DoubleSide}));
      _hl.position.set(0,(_estH+0.8+_hh)/2,_hz+_hd/2);_hl.rotation.x=Math.atan2(_hd,_hh-_estH-0.8);_hl.userData.s1239="collina";scene.add(_hl);
      const NA=70,_ct=new THREE.InstancedMesh(new THREE.ConeGeometry(2.6,8,7),new THREE.MeshLambertMaterial({color:0x2f5a2c}),NA),_tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.35,0.45,2.2,6),new THREE.MeshLambertMaterial({color:0x5a4330}),NA);
      const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v=new THREE.Vector3();let _r=hashStr(String(homeHex)+"|collina")>>>0;const R=()=>((_r=(_r*1664525+1013904223)>>>0)/4294967296);
      for(let i=0;i<NA;i++){const f=0.15+R()*0.8,x=(R()-0.5)*_hw*0.95,z=_hz+f*_hd,y=_estH+0.8+f*(_hh-_estH-0.8),k=0.8+R()*0.6;
        _m.compose(_v.set(x,y+1.1*k,z),_q,new THREE.Vector3(k,k,k));_tr.setMatrixAt(i,_m);_m.compose(_v.set(x,y+(2.2+3.5)*k,z),_q,new THREE.Vector3(k,k*(0.9+R()*0.4),k));_ct.setMatrixAt(i,_m);}
      _ct.userData.s1239="alberi";scene.add(_ct);scene.add(_tr);
      try{(window.__CPM_X1239=window.__CPM_X1239||{}).collina=NA;}catch(_e){}}}
    if(K46==="ferro"){const _px=sideX+sideD*0.62,_bw=Math.min(26,sideW*0.42),_by=_sudH+9;
      const _pM=new THREE.MeshLambertMaterial({color:0x5c6068});
      const _b=new THREE.Mesh(new THREE.BoxGeometry(1.2,7.5,_bw),new THREE.MeshLambertMaterial({color:0x14161a,emissive:new THREE.Color(homeHex).multiplyScalar(0.18)}));
      _b.position.set(_px,_by,0);_b.userData.s1239="tabellone";scene.add(_b);
      const _gp=new THREE.CylinderGeometry(0.45,0.6,_by-3.75,8);[-1,1].forEach(sg=>{const c=new THREE.Mesh(_gp,_pM);c.position.set(_px-0.4,(_by-3.75)/2,sg*_bw*0.36);scene.add(c);});
      try{(window.__CPM_X1239=window.__CPM_X1239||{}).tabellone=+_by.toFixed(1);}catch(_e){}}}catch(_e){}// Curva Nord — SOLO ospiti
  const homeMats=[..._sudStand.mats,..._ovStand.mats,..._esStand.mats];
  const awayMats=[..._nordStand.mats];
  // Corner sections — filled or open based on style
  /* [giro hl2112 M — coordinatore 21/12 per il PO «niente blocco grigio, angoli rifiniti e realistici»] ANGOLI DEGLI STADI.
     MISURATO in galleria (viste «angolo»/«angolo2», tutti gli stili): negli angoli pieni la gradinata era una rampa liscia senza
     scale ne' parapetto, col basamento 24x24 NON girato: il suo spigolo sporgeva verso la bandierina come un blocco di cemento;
     negli angoli aperti (provincia, comunale, inglese, francese, borgo, mattoni) fra le due tribune c'era il vuoto fino ai palazzi.
     Ora: angolo pieno = parapetto col filo nel colore del club, due scale, un vomitorio, ringhiera in cima (e negli stadi grandi
     coperti un maxischermo d'angolo su due angoli opposti); angolo aperto = muro di cinta col cancello e, secondo lo stile,
     una tribunetta d'angolo (comunale, mattoni, provincia grande, legacy) o un maxischermo su traliccio (inglese, francese, due
     angoli opposti; gli altri due una tribunetta). Il punto piu' avanzato si calcola sullo spazio libero fra le due tribune.
     Geometrie e materiali condivisi; rosso window.__CPM_NO_G2112M (gli angoli di prima). Testimone __CPM_ANGOLI2112. */
  const _G2112M=!(typeof window!=='undefined'&&window.__CPM_NO_G2112M);
  const _ang2112n={pieni:0,aperti:0,scale:0,vomitori:0,parapetti:0,schermi:0,tribunette:0,muri:0,cancelli:0,front:[]};
  let _sh2112=null;const _gr2112=[];
  const _fondi2112=()=>{try{const lotti=new Map();
    /* matrici RELATIVE al contenitore dello stadio (gruppo-radice che gira alla ripresa, 7.732), mai di mondo */
    _gr2112.forEach(g=>{g.updateMatrix();const via=g.children.filter(o=>o.isMesh&&o.userData.b2112);
      via.forEach(o=>{o.updateMatrix();const k=o.geometry.uuid+'|'+o.material.uuid;let L=lotti.get(k);if(!L){L={geo:o.geometry,mat:o.material,m:[]};lotti.set(k,L);}L.m.push(g.matrix.clone().multiply(o.matrix));g.remove(o);});});
    lotti.forEach(L=>{const im=new THREE.InstancedMesh(L.geo,L.mat,L.m.length);L.m.forEach((m,i)=>im.setMatrixAt(i,m));im.frustumCulled=false;im.userData.angolo2112="lotto";scene.add(im);});
    _ang2112n.lotti=lotti.size;}catch(_e){try{if(typeof window!=='undefined')window.__CPM_ANGOLI2112_ERR='fondi: '+String(_e&&_e.message||_e);}catch(_e2){}}};
  const _shared2112=()=>{if(_sh2112)return _sh2112;
    const clubM=new THREE.MeshLambertMaterial({color:new THREE.Color(homeHex)});
    const railM=new THREE.MeshLambertMaterial({color:0xc9ced4});
    const gateM=new THREE.MeshLambertMaterial({color:0x23272d});
    let scrM=null;try{const cv=document.createElement('canvas');cv.width=256;cv.height=128;const c=cv.getContext('2d');
      const hc=new THREE.Color(homeHex);const css='#'+hc.getHexString();const dk='#'+hc.clone().multiplyScalar(0.35).getHexString();
      const gr=c.createLinearGradient(0,0,256,128);gr.addColorStop(0,'#05070c');gr.addColorStop(0.55,dk);gr.addColorStop(1,'#05070c');c.fillStyle=gr;c.fillRect(0,0,256,128);
      c.fillStyle=css;c.fillRect(0,100,256,10);c.fillStyle='#ffffff';c.globalAlpha=0.9;c.fillRect(0,112,256,3);c.globalAlpha=1;
      /* stemma stilizzato al centro: scudo nel colore del club con bordo bianco, niente scritte (stadi di ogni nazione) */
      c.beginPath();c.moveTo(128,18);c.lineTo(156,28);c.lineTo(152,64);c.lineTo(128,86);c.lineTo(104,64);c.lineTo(100,28);c.closePath();
      c.fillStyle=css;c.fill();c.lineWidth=5;c.strokeStyle='#ffffff';c.stroke();
      c.fillStyle='rgba(255,255,255,0.85)';c.fillRect(112,44,32,6);
      const t=new THREE.CanvasTexture(cv);t.anisotropy=2;scrM=new THREE.MeshBasicMaterial({map:t});}catch(_e){scrM=new THREE.MeshBasicMaterial({color:0x141a26});}
    _sh2112={clubM,railM,gateM,scrM,
      boxG:new THREE.BoxGeometry(1,1,1),
      stairG:new THREE.PlaneGeometry(1,1),legG:new THREE.CylinderGeometry(0.28,0.34,1,8)};
    return _sh2112;};
  /* i pezzi piccoli nascono come mesh marcate (b2112) e a fine costruzione si fondono in UNA InstancedMesh per (geometria, materiale)
     su tutto lo stadio (_fondi2112): ~10 draw call per gli otto-sedici dettagli di quattro angoli. */
  const _pz2112=(g,geo,m)=>{const b=new THREE.Mesh(geo,m);b.userData.b2112=1;g.add(b);return b;};
  const _box2112=(g,m,w,h,d,x,y,z)=>{const b=_pz2112(g,_shared2112().boxG,m);b.scale.set(w,h,d);b.position.set(x,y,z);return b;};
  /* scala su una rampa: striscia chiara + gradini (InstancedMesh) dal piede (y0, zF) alla cima (y1, zB), locale x = ax */
  const _scala2112=(g,ax,y0,zF,y1,zB,w)=>{const S=_shared2112();const dz=zB-zF,dy=y1-y0,L=Math.hypot(dz,dy),th=Math.atan2(dy,-dz);
    const st=_pz2112(g,S.stairG,_aisleM437);st.scale.set(w,L*0.97,1);st.position.set(ax,(y0+y1)/2+0.07,(zF+zB)/2+0.02);st.rotation.x=-(Math.PI/2-th);
    const n=Math.max(4,Math.round(L/1.1));
    for(let i=0;i<n;i++){const f=(i+0.5)/n;_box2112(g,stM,w,0.1,0.1,ax,y0+dy*f+0.12,zF+dz*f+0.02);}/* gradini */
    /* corrimano su un lato */
    const r=_box2112(g,S.railM,L*0.95,0.12,0.12,ax+w/2+0.08,(y0+y1)/2+1.0,(zF+zB)/2);r.rotation.set(0,Math.PI/2,0);r.rotateZ(th);
    _ang2112n.scale++;};
  const _ringhiera2112=(g,w,y,z)=>{const S=_shared2112();_box2112(g,S.railM,w,0.12,0.12,0,y+1.0,z);
    const n=Math.max(3,Math.round(w/2.4));for(let i=0;i<=n;i++)_box2112(g,S.railM,0.1,1,0.1,-w/2+i*w/n,y+0.5,z);};
  const _schermo2112=(g,ux,zl,yb,W,H,legs)=>{const S=_shared2112();
    const scr=_pz2112(g,S.stairG,S.scrM);scr.scale.set(W,H,1);scr.position.set(ux,yb+H/2,zl+0.33);
    _box2112(g,_steelDark437,W+0.7,H+0.7,0.6,ux,yb+H/2,zl);/* cassa */
    _box2112(g,S.clubM,W+0.7,0.28,0.66,ux,yb-0.2,zl);/* filo nel colore del club */
    if(legs){[-1,1].forEach(sd=>{const lg=_pz2112(g,S.legG,_steelDark437);lg.scale.set(1,yb+H*0.6,1);lg.position.set(ux+sd*(W*0.36),(yb+H*0.6)/2,zl-0.6);});
      _box2112(g,_steelDark437,W*0.8,0.35,0.35,ux,yb+H*0.35,zl-0.6);/* traverso */
      _box2112(g,_steelDark437,W*0.8,0.35,0.35,ux,yb*0.45,zl-0.6);}
    else if(legs===0){[-1,1].forEach(sd=>_box2112(g,_steelDark437,0.22,1.6,0.22,ux+sd*(W*0.3),yb+H+1.1,zl-0.1));}/* [giro hl2112 O] appeso sotto la falda d'angolo: due tiranti verso l'alto */
    else{[-1,1].forEach(sd=>_box2112(g,_steelDark437,0.3,2.2,0.3,ux+sd*(W*0.3),yb-1.1,zl-0.2));}/* staffe sul muro */
    _ang2112n.schermi++;};
  /* tribunetta d'angolo: gradinata bassa larga W, profonda run, dal fronte zF verso l'esterno, alta rise */
  yield;/*3588*/const _tribunetta2112=(g,x,W,zF,run,rise,steel)=>{const y0=1.1,zB=zF-run,th=Math.atan2(rise,run),L=Math.hypot(run,rise);
    const ramp=new THREE.Mesh(new THREE.PlaneGeometry(W,L),new THREE.MeshLambertMaterial({color:0xffffff,map:x>0?_sud.texFull:_nord.texFull}));
    ramp.position.set(0,y0+rise/2,(zF+zB)/2);ramp.rotation.x=-(Math.PI/2-th);g.add(ramp);
    if(_F129)_f129Planes.push({mesh:ramp,obj:x>0?_sud:_nord,band:"full",W,L});
    const sideM=steel?_steelDark437:cM;
    const sh=new THREE.Shape();sh.moveTo(zF,0);sh.lineTo(zB-0.5,0);sh.lineTo(zB-0.5,y0+rise+0.2);sh.lineTo(zF,y0);sh.lineTo(zF,0);
    const sg=new THREE.ShapeGeometry(sh);[-W/2,W/2].forEach(sx=>{const sd=new THREE.Mesh(sg,new THREE.MeshLambertMaterial({color:sideM.color,side:THREE.DoubleSide}));sd.rotation.y=-Math.PI/2;sd.position.set(sx,0,0);g.add(sd);});
    _box2112(g,sideM,W,y0+rise+0.2,0.5,0,(y0+rise+0.2)/2,zB-0.25);/* schiena */
    _box2112(g,cM,W+0.4,y0+0.9,0.35,0,(y0+0.9)/2,zF+0.18);/* parapetto */
    _box2112(g,_shared2112().clubM,W+0.42,0.22,0.37,0,y0+0.95,zF+0.18);
    _scala2112(g,0,y0,zF,y0+rise,zB,1.0);
    _ringhiera2112(g,W,y0+rise+0.2,zB);
    if(steel){const n=Math.max(3,Math.round(W/3));
      for(let i=0;i<n;i++){const xx=-W/2+(i+0.5)*W/n;[0.35,0.75].forEach(f=>{const h=y0+rise*f;const lg=_pz2112(g,_shared2112().legG,_steelDark437);lg.scale.set(0.5,h,0.5);lg.position.set(xx,h/2,zF-run*f);});}}
    _ang2112n.tribunette++;_ang2112n.parapetti++;};
  const _dett2112=(x,z,ry,cH,pieno,ci,tetto)=>{try{const S=_shared2112();const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.userData.angolo2112=pieno?"pieno":"aperto";
    if(pieno){const y0=1.6,rise=Math.max(1,cH-y0);
      /* parapetto al piede (nasconde il gradino di cemento), filo nel colore del club */
      _box2112(g,cM,24,y0+1.0,0.4,0,(y0+1.0)/2,12.2);_box2112(g,S.clubM,24.05,0.26,0.44,0,y0+1.05,12.2);_ang2112n.parapetti++;
      [-6.5,6.5].forEach(ax=>_scala2112(g,ax,y0,12,cH,-12,1.0));
      /* vomitorio a meta' rampa: bocca scura con architrave */
      const yv=y0+rise*0.5;_box2112(g,_vomM437,2.4,1.5,1.2,0,yv+0.55,0.0);_box2112(g,stM,3.0,0.3,1.3,0,yv+1.45,0.05);_ang2112n.vomitori++;
      _ringhiera2112(g,24,cH,-12);
      if(tetto){/* [giro hl2112 O] falda d'angolo che lega le coperture delle due tribune: sottile, inclinata verso il fuori, col filo di gronda */
        const rT=cH+1.8,dp=15;const rf=_box2112(g,roofM,27,0.5,dp,0,rT+Math.sin(0.12)*dp*0.5,-12.6+dp/2);rf.rotation.x=-0.12;
        const fa=_box2112(g,stM,27.5,1.0,0.35,0,rT+0.1,-12.6+dp);
        [-9,0,9].forEach(px=>_box2112(g,_steelDark437,0.5,0.42,dp*0.94,px,rT-0.5+Math.sin(0.12)*dp*0.5,-12.6+dp/2).rotation.x=-0.12);
        _ang2112n.tetti=(_ang2112n.tetti|0)+1;}
      if(_lvl437>=2&&K46!=="arena"&&K46!=="catino"&&_roofT!=="none"&&(x*z<0)){/* con le torri di luce nell'angolo (spagnolo: pali perimetrali) lo schermo stava dietro il palo: si sposta di lato */
        if(tetto)_schermo2112(g,0,1.2,cH+1.8-0.5-5.4-1.5,9.6,5.4,0);/* [giro hl2112 O] con la falda d'angolo lo schermo pende sotto il suo filo, sopra i gradoni */
        else _schermo2112(g,(_towerT==="tetto"&&_roofT!=="none")?0:6.2,-12.2,cH+1.6,9.6,5.4,false);}
      _ang2112n.pieni++;}
    else{/* spazio libero fra le due tribune (basamenti compresi): in locale +z guarda il centro, u = laterale */
      const a=Math.abs(x)-(endW/2+1),b=Math.abs(z)-(sideW/2+1),k=Math.SQRT1_2;
      const W=Math.max(8,Math.min(18,(Math.min(a,b)/k)*0.9));
      const zMax=Math.min(a/k,b/k)-W/2-1;/* fronte massimo con larghezza W */
      const big=_capB?_capB>=9000:(_lvl437>=1);
      const zF=Math.max(-2,Math.min(8,zMax));_ang2112n.front.push(+zF.toFixed(1));
      /* muro di cinta col cancello dietro all'angolo */
      const zW=zF-(big?11:4);const wW=Math.max(W+10,26);
      _box2112(g,cM,wW,3.4,0.6,0,1.7,zW);_box2112(g,S.clubM,wW+0.05,0.24,0.64,0,3.3,zW);_ang2112n.muri++;
      _box2112(g,S.gateM,4.2,2.7,0.66,W/2+3,1.35,zW+0.02);_box2112(g,stM,4.6,0.25,0.7,W/2+3,2.8,zW+0.02);_ang2112n.cancelli++;
      const schermo=(T&&(T.roof==="full")&&K46!=="mattoni"&&(ci===1||ci===2));/* inglese, francese: due angoli opposti col maxischermo su traliccio */
      if(K46==="borgo"||(!big&&!schermo)){/* campo di paese: solo il muro col cancello */}
      else if(schermo){/* varco stretto (inglese): le due tribune quasi si toccano e lo schermo basso restava dietro i loro fianchi: sale nella V */const yb=zMax<3?Math.max(6.2,Math.min(endH,sideH)*0.78):6.2;_schermo2112(g,0,zF-3,yb,10.5,5.9,true);/* piedi del traliccio su due plinti piccoli, non un blocco */[-1,1].forEach(sd=>_box2112(g,stM,1.3,0.5,1.3,sd*10.5*0.36,0.25,zF-3.6));}
      else{const rise=Math.max(2.6,Math.min(5.2,endH*0.34)),run=Math.max(6,Math.min(10,zF-zW-1));
        _tribunetta2112(g,x,W,zF,run,rise,_capB?_capB<12000:false);}
      _ang2112n.aperti++;}
    scene.add(g);_gr2112.push(g);}catch(_e){try{if(typeof window!=='undefined')window.__CPM_ANGOLI2112_ERR=String(_e&&_e.message||_e);}catch(_e2){}}};
  const _gArena3528=!(typeof window!=='undefined'&&window.__CPM_NO_G3528);
  const hasCorners=T?(T.corner!=="open"):(style!==3); // [5.88.0 S2] template: open=angoli liberi · closed/curve=pieni · legacy: style 3 aperti
  if(hasCorners)[[-sideX,-endZ,Math.PI/4],[sideX,-endZ,-Math.PI/4],[-sideX,endZ,3*Math.PI/4],[sideX,endZ,-3*Math.PI/4]].forEach(([x,z,ry])=>{
    /* [giro hl2112 O] angolo CHIUSO (moderno, tedesco, spagnolo, olandese): la gradinata d'angolo sale fino al colmo delle tribune
       che unisce (prima l'80% della media: dalla camera alta del cross restava una tacca di cielo nero fra le due tribune) e,
       con la copertura completa, ha il suo tetto. Le curve (storico, sudamericano, catino) e l'arena (corona) restano com'erano.
       Rosso __CPM_NO_G2112O. */
    const _arena1=K46==="arena"&&_gArena3528;/* [giro 3528 PO-3755] anche l'arena sale fino al colmo; il tetto dell'angolo e' la falda della corona */
    const _chiuso2112=!!(T&&(T.corner==="closed"&&K46!=="arena"||_arena1)&&!(typeof window!=='undefined'&&window.__CPM_NO_G2112O));
    const _g2297=K46==="catino"&&!(typeof window!=='undefined'&&window.__CPM_NO_G2297);/* [giro 2297 PO-2524] catino: gli angoli salivano all'80% e la trave del coronamento li scavalcava sospesa nel vuoto; ora arrivano in cima e il coronamento ci poggia sopra */
    const cH=_g2297?((x>0?_sudH:sideH)+endH)/2+0.6:_chiuso2112?Math.min(z>0?Math.min(endH,_estH):endH,sideH)+(_tiers>=2?1.4:0.6):Math.round((endH+sideH)/2)*0.8;
    // angoli vicino Curva Sud (+x, casa) → texture casa; vicino Curva Nord (-x) → texture ospiti
    if(!(typeof window!=='undefined'&&window.__CPM_NO_ANGOLI70)){/* [7.999.70 stadi fase 2 — galleria fase 1: «blocco a puntini dietro la curva». Rosso __CPM_NO_ANGOLI70]
       IL SETTORE D'ANGOLO ERA UN CUBO col pubblico dipinto su TUTTE e sei le facce: visto di sbieco, una torre rosa a puntini.
       Ora e' una GRADINATA: rampa inclinata verso il campo (il lato +z locale guarda il centro con questa ry) col pubblico
       sopra, fianchi triangolari e muro posteriore in cemento. Stessa impronta 24×24 e stessa altezza. */
      const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
      const _y0=1.6,_run=24,_rise=Math.max(1,cH-_y0),_th=Math.atan2(_rise,_run),_len=Math.hypot(_run,_rise);
      const ramp=new THREE.Mesh(new THREE.PlaneGeometry(24,_len),new THREE.MeshLambertMaterial({color:0xffffff,map:x>0?_sud.texFull:_nord.texFull}));
      ramp.position.set(0,_y0+_rise/2,0);ramp.rotation.x=-(Math.PI/2-_th);g.add(ramp);
      if(_F129)_f129Planes.push({mesh:ramp,obj:x>0?_sud:_nord,band:"full",W:24,L:_len});
      const back=new THREE.Mesh(new THREE.BoxGeometry(24,cH,0.8),cM);back.position.set(0,cH/2,-12.4);g.add(back);
      const _sh=new THREE.Shape();_sh.moveTo(12,0);_sh.lineTo(-12.8,0);_sh.lineTo(-12.8,cH);_sh.lineTo(12,_y0);_sh.lineTo(12,0);
      const _sg=new THREE.ShapeGeometry(_sh);
      [-12,12].forEach(sx=>{const sd=new THREE.Mesh(_sg,new THREE.MeshLambertMaterial({color:cM.color,side:THREE.DoubleSide}));sd.rotation.y=-Math.PI/2;sd.position.set(sx,0,0);g.add(sd);});
      scene.add(g);try{if(typeof window!=='undefined')(window.__CPM_ANGOLI70=window.__CPM_ANGOLI70||{n:0}).n++;}catch(_e){}
    }else{
    const cm=new THREE.Mesh(new THREE.BoxGeometry(24,cH,24),new THREE.MeshLambertMaterial({color:0xffffff,map:x>0?_sud.texFull:_nord.texFull}));
    cm.position.set(x,cH/2,z);cm.rotation.y=ry;scene.add(cm);}
    const cb=new THREE.Mesh(new THREE.BoxGeometry(24,2,24),cM);cb.position.set(x,1,z);if(_G2112M)cb.rotation.y=ry;/* [giro hl2112 M] il basamento girato con la gradinata: dritto, il suo spigolo sporgeva 5 u verso il campo davanti alla rampa (il «blocco grigio» al piede dell'angolo) */scene.add(cb);
    if(_G2112M)_dett2112(x,z,ry,cH,true,undefined,_chiuso2112&&_roofT==="full"&&!_arena1);
    if(_chiuso2112)_ang2112n.alti=(_ang2112n.alti|0)+1;
  });
  yield;/*3588*/if(!hasCorners&&_G2112M)[[-sideX,-endZ,Math.PI/4],[sideX,-endZ,-Math.PI/4],[-sideX,endZ,3*Math.PI/4],[sideX,endZ,-3*Math.PI/4]].forEach(([x,z,ry],ci)=>_dett2112(x,z,ry,0,false,ci));
  /* [giro hl2112 N — coordinatore 21/12 «poi tribune, tetto, cartelloni e panchine visti dagli highlights»] TESTATE DELLE TRIBUNE.
     MISURATO (galleria e partite vere a 412 px, giorno e notte): le gradinate erano piani appesi senza fianchi; dove una tribuna
     finisce (angoli aperti, varchi, inquadrature di sbieco del cross) si vedeva il taglio della gradinata e sotto il vuoto, o il
     rovescio dei gradoni. Ora ogni tribuna ha i due muri di testata col profilo vero degli anelli, una copertina di cemento e il
     corrimano lungo il bordo inclinato. Un profilo per forma di tribuna, istanze fuse come gli angoli. Rosso __CPM_NO_G2112N. */
  const _G2112N=!(typeof window!=='undefined'&&window.__CPM_NO_G2112N);
  if(_G2112N){try{const S=_shared2112();const cheekM=new THREE.MeshLambertMaterial({color:cM.color,side:THREE.DoubleSide});const geos={};
    _tst2112.forEach(r=>{let geo=geos[r.k];if(!geo){const sh=new THREE.Shape();r.P.forEach(([z,y],i)=>i?sh.lineTo(z,y):sh.moveTo(z,y));geo=geos[r.k]=new THREE.ShapeGeometry(sh);}
      [-1,1].forEach(sd=>{const c=_pz2112(r.g,geo,cheekM);c.rotation.y=-Math.PI/2;c.position.set(sd*(r.W/2+0.03),0,0);
        r.E.forEach(([z0,y0,z1,y1])=>{const L=Math.hypot(z1-z0,y1-y0),a=Math.atan2(y1-y0,z1-z0);
          const cp=_box2112(r.g,stM,0.55,0.32,L,sd*(r.W/2+0.03),(y0+y1)/2+0.12,(z0+z1)/2);cp.rotation.x=-a;
          const rl=_box2112(r.g,S.railM,0.1,0.1,L,sd*(r.W/2+0.03),(y0+y1)/2+1.05,(z0+z1)/2);rl.rotation.x=-a;});});
      _gr2112.push(r.g);_ang2112n.testate=(_ang2112n.testate|0)+2;});}catch(_e){try{if(typeof window!=='undefined')window.__CPM_ANGOLI2112_ERR='testate: '+String(_e&&_e.message||_e);}catch(_e2){}}}
  if(_G2112M||_G2112N)_fondi2112();try{if(typeof window!=='undefined')window.__CPM_ANGOLI2112=_ang2112n;}catch(_e){}

  /* [giro 46 PO-071 fase 3] CORONAMENTO CONTINUO (catino) / CORONA LED con copertura anulare (arena): un anello che lega le
     quattro sommita' passando sopra gli angoli — la firma che separa queste due tipologie da tutte le altre. Otto segmenti in
     UNA InstancedMesh per materiale (1-2 draw call), piu' quattro falde d'angolo nell'arena. */
  let _crown46=0;
  if(K46==="catino"||K46==="arena"){try{
    const _isA=K46==="arena";
    const _topOf=(H,D,nt)=>{if(!_isA)return {y:H+1.25,z:D*0.47};
      const rT=nt>=3?H*1.34+2.4:H+1.8,lv=_lvl437,dp=D*(lv>=3?0.62:lv>=2?0.52:0.40),sl=lv>=3?0.16:0.12;
      return {y:rT+Math.sin(sl)*dp+0.9,z:D*(nt>=3?0.52:0.36)+0.5};};
    const _sD=(_sudH>sideH?sideD*1.15:sideD);
    const oV=_topOf(endH,endD,_tiers),eS=_topOf(endH,endD,(T&&T.asym)?1:_tiers),sU=_topOf(_sudH,_sD,(T&&T.megaCurva)?1:_tiers),nO=_topOf(sideH,sideD,_tiers);
    const P=[/* [x,z,y] in senso orario: Ovest (z-), angolo, Sud (x+), angolo, Est (z+), angolo, Nord (x-), angolo */
      [-endW/2,-(endZ+oV.z),oV.y],[endW/2,-(endZ+oV.z),oV.y],[sideX+sU.z,-sideW/2,sU.y],[sideX+sU.z,sideW/2,sU.y],
      [endW/2,endZ+eS.z,eS.y],[-endW/2,endZ+eS.z,eS.y],[-(sideX+nO.z),sideW/2,nO.y],[-(sideX+nO.z),-sideW/2,nO.y]];
    if((K46==="catino"&&!(typeof window!=='undefined'&&window.__CPM_NO_G2297)||_isA&&_gArena3528)&&hasCorners){/* [giro 2297] nell'angolo il coronamento segue il bordo alto della gradinata d'angolo (24 u a 45 gradi, muro di fondo a 12,4 u dal centro) */
      const e=12*Math.SQRT1_2,f=12.4*Math.SQRT1_2,A=(sx,sz,prima)=>{const y=_isA?((sx>0?sU.y:nO.y)+(sz>0?eS.y:oV.y))/2:((sx>0?_sudH:sideH)+endH)/2+1.25,k=prima?1:-1;return [sx*(sideX+f)+sx*k*e,sz*(endZ+f)-sz*k*e,y];};
      P.splice(8,0,A(-1,-1,true),A(-1,-1,false));P.splice(6,0,A(-1,1,false),A(-1,1,true));P.splice(4,0,A(1,1,true),A(1,1,false));P.splice(2,0,A(1,-1,false),A(1,-1,true));}
    const _nP=P.length;
    const _segH=_isA?0.7:1.3,_segD=_isA?0.6:2.2;
    const _cMat=_isA?new THREE.MeshBasicMaterial({color:new THREE.Color(homeHex).lerp(new THREE.Color(0xffffff),0.25)}):cM;
    const _im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),_cMat,_nP);_im.frustumCulled=false;
    const _st=_isA?null:new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({color:new THREE.Color(homeHex)}),_nP);
    if(_st)_st.frustumCulled=false;
    _im.name="coronamento46";const _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_ax=new THREE.Vector3(0,1,0);
    for(let i=0;i<_nP;i++){const a=P[i],b=P[(i+1)%_nP];const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)+_segD*0.6,y=(a[2]+b[2])/2;
      _q.setFromAxisAngle(_ax,-Math.atan2(dz,dx));
      _m4.compose(new THREE.Vector3((a[0]+b[0])/2,y,(a[1]+b[1])/2),_q,new THREE.Vector3(L,_segH,_segD));_im.setMatrixAt(i,_m4);
      if(_st){_m4.compose(new THREE.Vector3((a[0]+b[0])/2,y+_segH*0.5+0.18,(a[1]+b[1])/2),_q,new THREE.Vector3(L,0.36,_segD*1.04));_st.setMatrixAt(i,_m4);}
      if(_isA&&(i%2===1||(_nP===16&&i%4===2))){/* falda d'angolo: la copertura diventa un anello senza interruzioni */
        const cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,ang=-Math.atan2(dz,dx),Ds=Math.max(10,endD*0.55);
        let nx=-dz,nz=dx;const nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl;if(nx*cx+nz*cz>0){nx=-nx;nz=-nz;}/* normale verso il campo */
        const rf=new THREE.Mesh(new THREE.BoxGeometry(L,0.5,Ds),roofM);
        rf.position.set(cx+nx*(Ds/2-0.4),y-0.9,cz+nz*(Ds/2-0.4));rf.rotation.y=ang;scene.add(rf);}}
    _im.instanceMatrix.needsUpdate=true;scene.add(_im);if(_st){_st.instanceMatrix.needsUpdate=true;scene.add(_st);}
    if(_nP===16){/* [giro 2297] sotto gli otto raccordi fra tribuna e angolo restava uno spicchio di cielo: muro pieno fino a terra, arretrato di mezza trave */
      const mu=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),_isA?new THREE.MeshLambertMaterial({color:cM.color.clone().multiplyScalar(0.42)}):cM,_isA?12:8);mu.frustumCulled=false;mu.name="muri2297";let n=0;
      for(let i=0;i<16;i++){if(i%4!==1&&i%4!==3&&!(_isA&&i%4===2))continue;/* [giro 3528] arena: muro anche dietro l'angolo, o fra gradinata e falda resta una fessura di cielo */const a=P[i],b=P[(i+1)%16],dx=b[0]-a[0],dz=b[1]-a[1],y=(a[2]+b[2])/2;
        _q.setFromAxisAngle(_ax,-Math.atan2(dz,dx));_m4.compose(new THREE.Vector3((a[0]+b[0])/2,y/2,(a[1]+b[1])/2),_q,new THREE.Vector3(Math.hypot(dx,dz)+0.6,y,0.8));mu.setMatrixAt(n++,_m4);}
      mu.instanceMatrix.needsUpdate=true;scene.add(mu);}
    _crown46=_nP;
  }catch(_e46){}}
  // Floodlights — colour from league palette
  let lightColor=stadCfg.floodColor||0xf4f8ff;
  /* [giro 46] luci coerenti con la tipologia (stesso NUMERO di luci): il borgo ha riflettori caldi da campo di paese, l'arena
     il bianco freddo dei LED. */
  if(K46==="borgo")lightColor=new THREE.Color(lightColor).lerp(new THREE.Color(0xffd49a),0.45).getHex();
  else if(K46==="arena")lightColor=new THREE.Color(lightColor).lerp(new THREE.Color(0xe6f0ff),0.35).getHex();
  // [5.88.0 S2] stile torri: traliccio (provincia, esili) · perimetrali (6 pali bassi) · angolari_alte (iconiche ×1.3) · tetto (bank sul tetto, niente pali) · legacy
  const _fH2=_towerT==="angolari_alte"?floodH*1.3:_towerT==="perimetrali"?floodH*0.7:floodH;
  const _towPos=_towerT==="perimetrali"
    ?[[-sideX+8,-endZ+8],[sideX-8,-endZ+8],[-sideX+8,endZ-8],[sideX-8,endZ-8]].concat((typeof window!=='undefined'&&window.__CPM_NO_PALI69)?[[0,-endZ+6],[0,endZ-6]]:[[0,-(endZ+endD/2+1.5)],[0,endZ+endD/2+1.5]])/* [7.999.69 stadi fase 2 — galleria fase 1: «pali davanti alla tribuna centrale». Rosso __CPM_NO_PALI69] i due pali centrali dei lati lunghi stavano a endZ-6, cioe' sui primi gradoni della tribuna (fronte a endZ-endD/2), in mezzo all'inquadratura TV: ora stanno DIETRO la tribuna, come negli impianti comunali veri. Luci invariate. */
    :[[-sideX+8,-endZ+8],[sideX-8,-endZ+8],[-sideX+8,endZ-8],[sideX-8,endZ-8]];
  try{if(typeof window!=='undefined')window.__CPM_PALI69={tipo:_towerT,sideX:+sideX.toFixed(1),endZ:+endZ.toFixed(1),endD,pos:_towPos.map(q=>[+q[0].toFixed(1),+q[1].toFixed(1)])};}catch(_e69){}
  const _onRoof=_towerT==="tetto"&&_roofT!=="none";// senza tetto non esistono bank a tetto → fallback pali
  let floodH2=_fH2;
  /* [giro 504 · PO-715 seguito, decisione PO 01/12 «Si', alzala»] MISURATO (misura-504, partita vera): la torre «perimetrale» (0,7
     dell'altezza standard) stava col fondo della testata 2,5 m sopra il colmo della tribuna nel comunale e 3,8 m SOTTO nello spagnolo al
     telefono (testata nascosta): la torre centrale sembrava appoggiata sul tetto o spariva. Ora l'altezza si misura sul colmo VERO delle
     tribune gia' costruite davanti a ogni palo (raggi verticali dal palo verso il campo, una volta sola alla costruzione, nessun lavoro per
     fotogramma): fondo della testata almeno 0,35 dell'altezza standard sopra il colmo, mai piu' basso di prima e mai oltre 1,5 volte lo
     standard (spagnolo da PC, tre anelli: colmo 27 m). Le luci vere (Spot+Point) e l'alone seguono floodH2 come prima: salgono con lei;
     l'intensita' delle due luci e' COMPENSATA (_k504) perche' al centro del campo l'irradianza resti quella di prima (stessa formula di
     three r128 senza luce fisica: coseno d'incidenza x (1-d/distanza)^decadimento). Posizioni dei pali invariate (tunnel 245/285). Rosso window.__CPM_NO_G504: l'altezza del giro 497. Testimone __CPM_LUCI504. */
  if(_towerT==="perimetrali"&&!_onRoof&&!(typeof window!=='undefined'&&window.__CPM_NO_G504)){try{
    const _t0=(typeof performance!=='undefined')?performance.now():0;scene.updateMatrixWorld(true);const _occ=[];scene.traverse(o=>{if(o.isMesh&&o.visible&&!o.isSprite)_occ.push(o);});
    const _rc=new THREE.Raycaster(),_dn=new THREE.Vector3(0,-1,0),_o=new THREE.Vector3();_rc.far=800;let _colmo=0;
    for(const q of _towPos){const L=Math.hypot(q[0],q[1])||1;for(let k=0;k<=12;k++){const d=k*1.5;_rc.set(_o.set(q[0]-q[0]/L*d,400,q[1]-q[1]/L*d),_dn);const h=_rc.intersectObjects(_occ,false);if(h.length&&h[0].point.y>_colmo)_colmo=h[0].point.y;}}
    floodH2=Math.min(floodH*1.5,Math.max(_fH2,_colmo+floodH*0.35));
    if(typeof window!=='undefined')window.__CPM_LUCI504={colmo:+_colmo.toFixed(2),prima:+_fH2.toFixed(2),dopo:+floodH2.toFixed(2),spotY:+(floodH2+5).toFixed(2),pointY:+(floodH2+4).toFixed(2),ms:+(((typeof performance!=='undefined')?performance.now():0)-_t0).toFixed(1),occ:_occ.length};
  }catch(_e504){floodH2=_fH2;}}
  /* [7.470.0 direttiva PO «migliora riflettori, rendili piu' moderni e prevedi la copertura anche nei
     settori angolari»] LA LUCE A TETTO ERA QUATTRO SCATOLE SUGLI ASSI, e gli ANGOLI restavano al buio:
     i quattro bank stavano a (±0.7·sideX, ±endZ), cioe' sui lati lunghi, e nessuno guardava i settori
     d'angolo — che nello screenshot del PO sono infatti la parte spenta della curva. Due interventi:
     (a) COPERTURA — le posizioni diventano OTTO (quattro lati + quattro angoli) ma il NUMERO DI LUCI
         resta quello di prima: i quattro faretti direzionali restano sui lati (illuminano il campo) e le
         quattro luci di riempimento si spostano sugli ANGOLI, dove serviva copertura. Zero luci nuove —
         su mobile ogni luce e' costo per frammento, e la nota non chiedeva uno stadio piu' pesante.
     (b) MODERNI — al posto delle quattro scatole isolate, una FASCIA LED CONTINUA lungo tutto il bordo
         del tetto, angoli compresi, in `InstancedMesh` (un solo draw call): e' la firma degli stadi
         nuovi, dove la luce e' una linea e non quattro torri. */
  /* [giro 206 PO-373 «Atmosfera si', campo no» — rosso __CPM_NO_G206] RIFLETTORI VISIBILI DI NOTTE. Misurato (misura-notte-206): negli
     stadi con le luci sul tetto e in quelli coi pali perimetrali la testata era una scatola bianca senza alone, di notte come di giorno.
     Di notte (stadCfg.notte206) ogni testata ha il suo alone (sprite additivo, la stessa trama del giro 23: una texture sola, nessuna
     luce nuova) e gli aloni delle torri moderne sono piu' larghi e pieni. Testimone __CPM_FARI206 (teste, aloni). */
  yield;/*3588*/const _N206=!!stadCfg.notte206;let _nAl206=0;
  const _a73=_g1673(),_giorno73=_a73&&stadCfg.tod1673==="day";
  /* bagliore: nucleo stretto, caduta esponenziale e sei raggi sottili — niente disco dal bordo netto */
  const _tAlone1673=()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),D=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+0.5)/n*2-1,v=(y+0.5)/n*2-1,d=Math.hypot(u,v),a=Math.atan2(v,u),b=Math.max(0,1-d);
    const f=Math.min(1,(0.85*Math.exp(-d*9)+0.24*Math.exp(-d*3.1)+0.30*Math.pow(Math.abs(Math.cos(a*3)),60)*Math.exp(-d*4))*Math.min(1,b*2.4)),i=4*(y*n+x);D.data[i]=255;D.data[i+1]=246;D.data[i+2]=222;D.data[i+3]=Math.round(255*f);}g.putImageData(D,0,0);return new THREE.CanvasTexture(c);};
  const _alone206=(ax,ay,az,aw,aop)=>{try{if(!buildStadium._alone23&&_a73)buildStadium._alone23=_tAlone1673();if(!buildStadium._alone23){const c=document.createElement('canvas');c.width=c.height=128;const g2=c.getContext('2d');const rg=g2.createRadialGradient(64,64,0,64,64,64);
      rg.addColorStop(0,'rgba(255,248,225,0.95)');rg.addColorStop(0.25,'rgba(255,240,200,0.45)');rg.addColorStop(1,'rgba(255,240,200,0)');g2.fillStyle=rg;g2.fillRect(0,0,128,128);buildStadium._alone23=new THREE.CanvasTexture(c);}
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:buildStadium._alone23,color:lightColor,transparent:true,opacity:aop,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
    s.position.set(ax,ay,az);s.scale.set(aw,aw*0.78,1);s.userData.alone206=true;scene.add(s);_nAl206++;}catch(_e206){}};
  const _roofLit=_onRoof?[[-sideX*0.7,-endZ+3,1],[sideX*0.7,-endZ+3,1],[-sideX*0.7,endZ-3,1],[sideX*0.7,endZ-3,1],
                          [-sideX+4,-endZ+4,0],[sideX-4,-endZ+4,0],[-sideX+4,endZ-4,0],[sideX-4,endZ-4,0]]:_towPos;
  let _banchi73=0;
  if(_onRoof&&_a73&&_gronde1673.length){try{/* [giro 1673] due testate per copertura, montate sul filo vero della falda: telaio scuro e due file di fari tondi volti al campo (due disegni in tutto) */
    const nx=9,ny=2,B=[];scene.updateMatrixWorld(true);for(const q of _gronde1673){q.g.updateMatrixWorld(true);for(const k of(q.w<34?[0]:[-0.27,0.27]))B.push([q,k*q.w]);}
    const tel=new THREE.InstancedMesh(new THREE.BoxGeometry(8.2,1.7,0.34),new THREE.MeshLambertMaterial({color:0x20242b}),B.length),far=new THREE.InstancedMesh(new THREE.CircleGeometry(0.33,14),new THREE.MeshBasicMaterial({color:_giorno73?0xd6dce2:0xfff6dc}),B.length*nx*ny);
    const L=new THREE.Matrix4(),M=new THREE.Matrix4(),O=new THREE.Matrix4(),v=new THREE.Vector3();let n=0;
    B.forEach(([q,x],i)=>{L.makeRotationFromEuler(new THREE.Euler(0.42,Math.PI,0,'YXZ'));L.setPosition(x,q.y+0.85,q.z-0.25);M.multiplyMatrices(q.g.matrixWorld,L);tel.setMatrixAt(i,M);
      for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){O.makeTranslation((a-(nx-1)/2)*0.88,(b-0.5)*0.78,0.19);O.premultiply(M);far.setMatrixAt(n++,O);}
      if(_N206){v.set(0,0,4).applyMatrix4(M);_alone206(v.x,v.y,v.z,20,0.9);}});
    tel.frustumCulled=far.frustumCulled=false;tel.name='telai1673';far.name='fari1673';scene.add(tel);scene.add(far);_banchi73=B.length;
  }catch(_e73){_banchi73=0;}}
  if(_onRoof&&!_banchi73){try{
    const _ledG=new THREE.BoxGeometry(1.5,0.34,0.5),_ledM=new THREE.MeshBasicMaterial({color:0xfffdf2});
    const _pts=[];const _stepX=Math.max(3,(sideX*2)/16),_stepZ=Math.max(3,(endZ*2)/10);
    for(let x=-sideX;x<=sideX;x+=_stepX){_pts.push([x,-endZ+2.2,0]);_pts.push([x,endZ-2.2,0]);}
    for(let z=-endZ+2.2;z<=endZ-2.2;z+=_stepZ){_pts.push([-sideX+1.6,z,Math.PI/2]);_pts.push([sideX-1.6,z,Math.PI/2]);}
    const _led=new THREE.InstancedMesh(_ledG,_ledM,_pts.length);const _lm=new THREE.Matrix4(),_lq=new THREE.Quaternion(),_lv=new THREE.Vector3(1,1,1);
    _pts.forEach((q,qi)=>{_lq.setFromAxisAngle(new THREE.Vector3(0,1,0),q[2]);_lm.compose(new THREE.Vector3(q[0],endH+3.6,q[1]),_lq,_lv);_led.setMatrixAt(qi,_lm);});
    _led.instanceMatrix.needsUpdate=true;scene.add(_led);
  }catch(_e470L){}}
  /* [giro 497 · PO-715 seguito, risposta PO 30/11 «Si', portale anche alla torre moderna»] MISURATO (misura-497, comunale, notte,
     telefono): in PARTITA gli stadi con le torri «perimetrali» (comunale, spagnolo) avevano ancora la torre «legacy» del giro 492 —
     palo, braccio e tre scatole bianche piatte (18 scatole su 6 torri), testata alta 0,011 del quadro. Ora ogni torre su palo e' quella
     moderna del 23/09 (fusto rastremato, testata scura a volume con lampade tonde, alone): stessa costruzione della serata, stesse luci
     vere (Spot+Point), geometrie e materiali condivisi fra le torri. Le posizioni delle torri non cambiano (le due centrali stanno
     DIETRO le tribune, fuori dal bordo campo: invariante tunnel 245/285). Rosso window.__CPM_NO_G497. */
  const _g497=!(typeof window!=='undefined'&&window.__CPM_NO_G497);let _tm497=null;
  /* [giro 504] compensazione delle luci di una torre alzata: rapporto fra l'irradianza al centro del campo (0,0,0) con la luce alla quota del
     497 (_fH2+dy) e alla quota nuova (floodH2+dy). 1 se la torre non e' stata alzata. */
  const _k504=(x,z,dy,dist,dec)=>{if(floodH2===_fH2)return 1;const lx=x+(x>0?-5:5),irr=h=>{const d=Math.hypot(lx,h,z);return (h/d)*Math.pow(Math.max(0,1-d/dist),dec);};
    const a=irr(_fH2+dy),b=irr(floodH2+dy);return b>0?a/b:1;};
  _roofLit.forEach(([x,z,_dir])=>{
    if(_onRoof){// bank luminosi sul bordo del tetto (stadi moderni): niente pali
      if(!_banchi73){const head=new THREE.Mesh(new THREE.BoxGeometry(_dir?7:3.2,0.9,_dir?2.2:3.2),new THREE.MeshBasicMaterial({color:0xfffff0}));
      head.position.set(x,endH+4.2,z);scene.add(head);}
      if(_N206&&!_banchi73)_alone206(x,endH+4.4,z,_dir?19:10,_dir?0.85:0.6);
      if(_dir){const spot=new THREE.SpotLight(lightColor,1.4,180,Math.PI/5,0.3,1.2);
        spot.position.set(x,endH+5,z);spot.target.position.set(0,0,0);scene.add(spot);scene.add(spot.target);}
      else{const fl=new THREE.PointLight(lightColor,0.50,280);fl.position.set(x,endH+4,z);scene.add(fl);}
      return;
    }
    /* [7.437.0 EVOLUTIVA STADI passata 3] TORRE VERA, non palo+scatola: per traliccio/angolari_alte
       quattro montanti rastremati + crociere istanziate + TESTATA a griglia di proiettori (mini-box
       emissivi su telaio scuro, ballatoio dietro); perimetrali restano pali snelli con fila di tre
       proiettori. Le LUCI (Spot+Point) sono INVARIATE: cambia solo la scenografia. */
    const _latt=(_towerT==="traliccio"||_towerT==="angolari_alte"||!!stadCfg.fari492||(_g497&&!!T));/* [giro 497] solo con template (la partita): la serata senza template resta governata da fari492 e dal suo rosso *//* [giro 492 · PO-715 «i riflettori si vedono male»] MISURATO
       (misura-492): nella serata dello stadio «legacy» la torre era un palo sottile con un braccio e tre scatole bianche piatte, senza alone
       (la serata non dichiarava la notte). Con stadCfg.fari492 (solo la serata, src/16) la torre e' quella moderna del 23/09: fusto
       rastremato, testata scura a volume con le lampade tonde, alone. Le luci vere (Spot+Point) sono le stesse. Rosso __CPM_NO_G492. */
    /* [23/09 POC — collaudo PO «bruttissimi i riflettori»] TORRE MODERNA: un solo fusto rastremato color grafite (non piu'
       quattro montanti e crociere che a distanza leggevano come un'impalcatura), testata sottile e scura con LAMPADE TONDE
       calde disposte a griglia, e un ALONE morbido (sprite additivo) che a notte fa brillare la testata come nei broadcast.
       Le luci vere (Spot+Point) sono invariate. Rosso __CPM_NO_FARI23: il traliccio del 7.437. */
    if(_latt&&!(typeof window!=='undefined'&&window.__CPM_NO_FARI23)){
      const _gw=_towerT==="angolari_alte"?5.8:4.6,_gh=_towerT==="angolari_alte"?2.9:2.2;
      const _cols=_towerT==="angolari_alte"?6:5,_rows=_towerT==="angolari_alte"?3:2;const _cw=_gw/_cols,_ch=_gh/_rows;
      /* [giro 497] geometrie e materiali della torre moderna CONDIVISI fra le torri dello stesso stadio (floodH2 e testata sono uguali
         per tutte): una volta sola in memoria invece di una per torre. Il buio di notte (src/12, giro 206) passa per un Set di materiali,
         quindi un materiale condiviso si scurisce una volta sola. Rosso __CPM_NO_G497: una copia per torre, come prima. */
      const _sh=(_g497&&_tm497)||{mastM:new THREE.MeshLambertMaterial({color:0x5b6270}),mastG:new THREE.CylinderGeometry(0.28,0.62,floodH2,12),
        frameG:new THREE.BoxGeometry(_gw+0.3,_gh+0.3,0.32),frameM:new THREE.MeshLambertMaterial({color:0x22262e}),neckG:new THREE.BoxGeometry(0.5,0.9,0.5),
        lampG:new THREE.CircleGeometry(Math.min(_cw,_ch)*0.36,14),lampM:new THREE.MeshBasicMaterial({color:_giorno73?0xd6dce2:0xfff4d6})};if(_g497)_tm497=_sh;
      const _mastM=_sh.mastM;
      const mast=new THREE.Mesh(_sh.mastG,_mastM);mast.position.set(x,floodH2/2,z);mast.userData.faro492="palo";mast.userData.torre497=1;scene.add(mast);
      const frame=new THREE.Mesh(_sh.frameG,_sh.frameM);
      frame.position.set(x,floodH2+_gh/2,z);frame.lookAt(0,4,0);frame.userData.faro492="testa";frame.userData.torre497=1;scene.add(frame);
      const neck=new THREE.Mesh(_sh.neckG,_mastM);neck.position.set(x,floodH2-0.2,z);neck.userData.torre497=1;scene.add(neck);
      const lamps=new THREE.InstancedMesh(_sh.lampG,_sh.lampM,_cols*_rows);
      lamps.frustumCulled=false;const _pm=new THREE.Matrix4();const _fq=frame.quaternion;let _li=0;
      for(let rr=0;rr<_rows;rr++)for(let cc2=0;cc2<_cols;cc2++){const _off=new THREE.Vector3((cc2+0.5-_cols/2)*_cw,(rr+0.5-_rows/2)*_ch,0.17).applyQuaternion(_fq);
        _pm.makeRotationFromQuaternion(_fq);_pm.setPosition(x+_off.x,floodH2+_gh/2+_off.y,z+_off.z);lamps.setMatrixAt(_li++,_pm);}
      lamps.userData.torre497=1;scene.add(lamps);
      try{if(!buildStadium._alone23&&_a73)buildStadium._alone23=_tAlone1673();if(!buildStadium._alone23){const c=document.createElement('canvas');c.width=c.height=128;const g2=c.getContext('2d');const rg=g2.createRadialGradient(64,64,0,64,64,64);
          rg.addColorStop(0,'rgba(255,248,225,0.95)');rg.addColorStop(0.25,'rgba(255,240,200,0.45)');rg.addColorStop(1,'rgba(255,240,200,0)');g2.fillStyle=rg;g2.fillRect(0,0,128,128);
          buildStadium._alone23=new THREE.CanvasTexture(c);}
        const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:buildStadium._alone23,color:lightColor,transparent:true,opacity:0.55,depthWrite:false,blending:THREE.AdditiveBlending}));
        const _hp=new THREE.Vector3(0,0,0.6).applyQuaternion(_fq);halo.position.set(x+_hp.x,floodH2+_gh/2+_hp.y,z+_hp.z);halo.scale.set(_gw*2.6,_gw*2.0,1);if(_a73&&_N206)halo.scale.multiplyScalar(1.25);if(_N206){halo.scale.multiplyScalar(1.55);halo.material.opacity=0.9;halo.material.fog=false;}halo.userData.alone206=true;_nAl206++;if(_giorno73)halo.material.opacity=0.22;/* di giorno solo un velo */scene.add(halo);}catch(_e){}
    } else if(_latt){
      const _lw=_towerT==="angolari_alte"?1.7:1.2;/* semi-lato base */
      for(const [lx,lz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
        const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.14,floodH2,5),stM);
        leg.position.set(x+lx*_lw*0.6,floodH2/2,z+lz*_lw*0.6);leg.rotation.z=-lx*0.045;leg.rotation.x=lz*0.045;scene.add(leg);}
      const _nb=Math.max(3,Math.round(floodH2/7));
      const brace=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05,0.05,_lw*2.3,4),stM,_nb*2);
      brace.frustumCulled=false;const _bm=new THREE.Matrix4();const _e1=new THREE.Euler(0,0,Math.PI/2),_e2=new THREE.Euler(Math.PI/2,0,0);
      for(let bi=0;bi<_nb;bi++){const by=(bi+0.7)*floodH2/_nb;
        _bm.makeRotationFromEuler(_e1);_bm.setPosition(x,by,z-_lw*0.55);brace.setMatrixAt(bi*2,_bm);
        _bm.makeRotationFromEuler(_e2);_bm.setPosition(x-_lw*0.55,by,z);brace.setMatrixAt(bi*2+1,_bm);}
      scene.add(brace);
      /* testata: telaio scuro + griglia di proiettori + ballatoio */
      const _gw=_towerT==="angolari_alte"?5.6:4.4,_gh=_towerT==="angolari_alte"?3.4:2.6;
      const frame=new THREE.Mesh(new THREE.BoxGeometry(_gw+0.6,_gh+0.6,0.5),new THREE.MeshLambertMaterial({color:0x1c1f26}));
      frame.position.set(x,floodH2+_gh/2,z);frame.lookAt(0,6,0);scene.add(frame);
      const _cols=_towerT==="angolari_alte"?5:4,_rows=_towerT==="angolari_alte"?4:3;
      const projs=new THREE.InstancedMesh(new THREE.BoxGeometry(_gw/_cols*0.72,_gh/_rows*0.62,0.28),new THREE.MeshBasicMaterial({color:0xfffff0}),_cols*_rows);
      projs.frustumCulled=false;const _pm=new THREE.Matrix4();const _fq=frame.quaternion;
      let _pi2=0;for(let rr=0;rr<_rows;rr++)for(let cc2=0;cc2<_cols;cc2++){
        const _ox=(cc2+0.5-_cols/2)*(_gw/_cols),_oy=(rr+0.5-_rows/2)*(_gh/_rows);
        const _off=new THREE.Vector3(_ox,_oy,0.3).applyQuaternion(_fq);
        _pm.makeRotationFromQuaternion(_fq);_pm.setPosition(x+_off.x,floodH2+_gh/2+_off.y,z+_off.z);projs.setMatrixAt(_pi2++,_pm);}
      scene.add(projs);
      const walkT=new THREE.Mesh(new THREE.BoxGeometry(_gw+1.2,0.18,1.1),stM);
      walkT.position.set(x,floodH2-0.35,z);walkT.lookAt(0,floodH2-0.35,0);scene.add(walkT);
      if(_N206){const _hp206=new THREE.Vector3(0,0,0.8).applyQuaternion(_fq);_alone206(x+_hp206.x,floodH2+_gh/2+_hp206.y,z+_hp206.z,_gw*3.6,0.88);}
    } else {
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.4,floodH2,8),stM);
      pole.position.set(x,floodH2/2,z);pole.castShadow=true;pole.userData.faro492="palo";pole.userData.torre497=1;scene.add(pole);
      const arm=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.4,8),stM);
      arm.position.set(x+(x>0?-4:4),floodH2+2,z);arm.userData.torre497=1;scene.add(arm);
      for(let hp=0;hp<3;hp++){const head=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.8,2.5),new THREE.MeshBasicMaterial({color:0xfffff0}));
        head.position.set(x+(x>0?-4:4)+(hp-1)*1.7,floodH2+2.5,z);head.userData.faro492="testa";head.userData.torre497=1;scene.add(head);}
      if(_N206)_alone206(x+(x>0?-4:4),floodH2+2.5,z,13,0.85);
    }
    // SpotLight pointing down at pitch — focused beam, realistic TV look
    const spot=new THREE.SpotLight(lightColor,1.4*_k504(x,z,5,180,1.2),180,Math.PI/5,0.3,1.2);// 3DV-10: 2.8→1.4 meno fluorescente · [giro 504] compensata
    spot.position.set(x+(x>0?-5:5),floodH2+5,z);
    spot.target.position.set(0,0,0);scene.add(spot);scene.add(spot.target);
    // Soft fill PointLight at lower intensity
    const fl=new THREE.PointLight(lightColor,0.50*_k504(x,z,4,280,1),280);fl.position.set(x+(x>0?-5:5),floodH2+4,z);scene.add(fl);// 3DV-10: 1.0→0.50
  });
  yield;/*3588*/try{if(typeof window!=='undefined'&&window.__CPM_LUCI504&&floodH2!==_fH2)window.__CPM_LUCI504.k=_towPos.map(q=>[+_k504(q[0],q[1],5,180,1.2).toFixed(3),+_k504(q[0],q[1],4,280,1).toFixed(3)]);}catch(_e504k){}
  try{if(typeof window!=='undefined')window.__CPM_FARI206={notte:_N206,tipo:_onRoof?'tetto':_towerT,teste:_banchi73||_roofLit.length,banchi1673:_banchi73,aloni:_nAl206};}catch(_e206w){}

  // Goal nets (wireframe-style transparent planes)
  // [7.9.2 collaudo PO «pali e traversa non ancora disegnati bene, risolvi definitivamente»] la "rete" era un
  //   PIANO BIANCO PIENO a opacity 0.42: sopra il fondale quasi nero del 7.8.26 leggeva come una LASTRA DI VETRO
  //   GRIGIA che riempiva lo specchio (e a distanza ingrigiva la bocca, ammazzando il contrasto del telaio).
  //   Ora è una MAGLIA VERA: texture canvas a griglia bianca su fondo trasparente (repeat per-piano ~35cm/cella)
  //   → lo specchio resta una cavità scura attraversata da una rete sottile, come una porta reale.
  const _mkNetTex=()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.clearRect(0,0,64,64);g.strokeStyle='rgba(255,255,255,0.9)';g.lineWidth=1.0;/* [7.15.0 collaudo PO: la porta leggeva come LASTRA lattiginosa] filo 1.5→1.0: alla minificazione (mipmap) la griglia media ~35% di bianco → slab; a ~23% resta una velatura da rete reale */for(let i=0;i<=64;i+=8){g.beginPath();g.moveTo(i+0.5,0);g.lineTo(i+0.5,64);g.stroke();g.beginPath();g.moveTo(0,i+0.5);g.lineTo(64,i+0.5);g.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;};
  /* [giro hl2112, «rete e porta» · Antonio 21/12 «dettagli di qualita', credibili e realistici»] LA RETE SI VEDE. MISURATO (412 px,
     notte, corpi accesi, gol su punizione gi78 col portiere a 3 u dalla rete): nessun filo visibile, si leggeva il cartellone dietro
     come se la porta fosse vuota. Causa: la texture sopra ha 8 maglie per piastrella e la piastrella e' gia' di 35 cm (repeat
     w/0,35), cioe' maglie da 4,4 cm: 168 maglie su 290 px di porta, meno di 2 px a maglia, e il mipmap le media in una velatura del 9%.
     Ora UNA maglia per piastrella, piastrella da 0,22 u (maglia da 22 cm), filo da 3 su 32 texel: da vicino fili netti, da lontano
     una velatura leggera (copertura ~18%, meno della «lastra» del 7.15 al 35%). Rosso __CPM_NO_G2112I (rete di prima). */
  const _no2112i=(typeof window!=='undefined'&&window.__CPM_NO_G2112I);
  const _mkNetTex2112=()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.clearRect(0,0,32,32);g.fillStyle='rgba(255,255,255,0.95)';g.fillRect(0,0,3,32);g.fillRect(0,0,32,3);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;};
  const G79=_g1679()&&!_no2112i;const _netTex=G79?rete1679():_no2112i?_mkNetTex():_mkNetTex2112();
  const _netCol=new THREE.Color(homeHex||"#ffffff").lerp(new THREE.Color(0xffffff),G79?0.74:0.42);/* [7.16.1 collaudo PO «la rete la farei dei colori del club»] maglia della rete TINTA col colore sociale di casa, schiarita per restare leggibile (bianco 42%) */
  const _mkNetMat=(w,h,op)=>{const t=_netTex.clone();t.needsUpdate=true;const _ps=G79?0.26:_no2112i?0.35:0.22;t.repeat.set(Math.max(2,Math.round(w/_ps)),Math.max(2,Math.round(h/_ps)));const _op=(op!=null?op:0.5)*(G79?1.9:_no2112i?1:1.5);return new THREE.MeshBasicMaterial({map:t,color:_netCol,transparent:true,opacity:Math.min(0.85,_op),side:THREE.DoubleSide,fog:false,depthWrite:false});};/* [7.13.1] opacità per-piano: i piani visti DI TAGLIO (tetto/lati) compattano la griglia in un pannello bianco → molto più trasparenti · [7.15.0] fondo 0.65→0.5 (anti-slab) */
  const netM=_mkNetMat(7.32,2.44);// materiale base (rete di fondo) — i piani laterali/tetto creano il proprio con la maglia alla stessa scala
  const _g1701=!(typeof window!=='undefined'&&window.__CPM_NO_G1701),_reti1701=[];
  let awayGoalNet=null; // CINE-6: rete porta avversaria (+x) esposta per il pulse al gol
  [[-51,1],[ 51,-1]].forEach(([gx,sign])=>{
    // Back net — la porta avversaria (gx>0) usa un materiale dedicato per gonfiarsi al gol
    const back=new THREE.Mesh(_g1701?new THREE.PlaneGeometry(7.32,2.44,30,12):new THREE.PlaneGeometry(7.32,2.44),gx>0?netM.clone():netM);/* [giro 1701 PO-1928] rete di fondo a maglie piegabili: la gonfia il pallone nel ciclo di src/12 (rosso __CPM_NO_G1701) */if(_g1701)_reti1701.push(back);
    back.rotation.y=Math.PI/2;back.position.set(gx+sign*1.6,1.22,0);scene.add(back);
    if(gx>0){awayGoalNet=back;back._restX=back.position.x;back._op2112=back.material.opacity;/* [giro hl2112] opacita' di riposo della rete */}
    // Side nets
    [-3.66,3.66].forEach(gz=>{
      const side=new THREE.Mesh(new THREE.PlaneGeometry(2,2.44),_mkNetMat(2,2.44,0.28));/* [7.9.2] maglia alla stessa scala su ogni piano (repeat per-dimensione) · [7.15.0] 0.38→0.28 anti-slab */
      side.position.set(gx+sign*0.85,1.22,gz);scene.add(side);
    });
    // Top net — [6.74.0 3D-11] era PlaneGeometry(7.32,2) con solo rotation.x: il "tetto" si estendeva 7.32u lungo X
    //   (sporgendo 2.5u oltre la porta davanti e dietro) e copriva solo 2u lungo Z. Parametri scambiati: 7.32 lungo Z (bocca porta), 2 di profondità.
    const top=new THREE.Mesh(new THREE.PlaneGeometry(2,7.32),_mkNetMat(2,7.32,0.2));/* [7.9.2] · [7.15.0] 0.3→0.2 anti-slab */
    top.rotation.x=Math.PI/2;top.position.set(gx+sign*0.85,2.44,0);scene.add(top);
  });
  // 5.43.3: TELAIO PORTA (pali + traversa) bianco brillante — prima la porta era impercettibile (solo reti trasparenti, niente pali)
  // [7.8.7 collaudo PO «di nuovo le porte invisibili con la neve!»] i pali BIANCHI+emissive sono leggibili di
  //   NOTTE ma AFFOGANO nel fondo bianco della NEVE; pali scuri farebbero il contrario (invisibili di notte /
  //   contro le tribune scure). Soluzione: CONTORNO SCURO (inverted-hull, BackSide) → il nucleo bianco resta
  //   visibile su fondo scuro, il bordo scuro lo stacca dal fondo chiaro. Funziona in OGNI meteo.
  // [7.8.11 collaudo tester «sparita nuovamente la porta»] La causa REALE non era il buio ma l'OCCLUSIONE: negli
  //   stadi a catino profondo (Premier/…), dalla camera broadcast alta e obliqua, la fascia scura tra la linea di
  //   porta e le tribune (muretto perimetrale/gradinata bassa) COPRE la porta LONTANA → «sparita». Verificato dal
  //   vivo (partita di campionato notturna, stadio inglese): coi soli pali più luminosi/spessi restava invisibile;
  //   con depthTest:false riappare nitida. Fix ROBUSTO e indipendente dal template: i pali (nucleo + contorno) si
  //   disegnano SEMPRE sopra la geometria dello stadio (depthTest:false) → la porta non sparisce in nessuno stadio/
  //   meteo/ora. renderOrder alto e rim<core → resa corretta (bianco sopra il bordo scuro). Pali un filo più spessi
  //   (0.15->0.18) e rim più sottile (0.075->0.045) per leggibilità a distanza; emissive 0.7->1.0.
  /* [7.15.0 collaudo PO «i pali devono essere in PRIMO PIANO rispetto ai cartelloni!»] i cartelloni dietro-porta
     (_mkAdBoard) e le altre insegne sono materiali TRASPARENTI → Three.js li disegna nel pass trasparente, DOPO
     tutto il pass opaco: i pali (opachi, depthTest:false ⇒ NIENTE scrittura depth) venivano quindi RICOPERTI dai
     cartelloni ovunque il loro depth-test passasse (renderOrder non ordina TRA i due pass). Fix: postMat
     transparent:true (opacity 1) → i pali entrano nel pass trasparente e il renderOrder 21 li mette DOPO i
     cartelloni ⇒ telaio SEMPRE in primo piano, in ogni stadio/inquadratura. */
  /* [giro 1991 · PO-2218, Antonio 24/12 «Occhio c'ha la porta in testa»] LA PORTA STA AL SUO POSTO. Con depthTest:false pali e traversa erano stampati
     sopra a tutto: anche sulla testa e sulle spalle di chi stava fra la camera e la porta (misurato sulla camera del gioco: fino a 243 punti su 5405
     in un tiro). Il giro 1705 li rimetteva a posto solo nel primo piano dell'eroe. Lo stadio che nel 7.8.11 copriva la porta lontana oggi non la copre
     piu' (misura-1991.mjs, tutti i modelli di stadio). Resta il pass trasparente col renderOrder 21: davanti ai cartelloni. Rosso __CPM_NO_G1991. */
  const _prof1991=!(typeof window!=='undefined'&&window.__CPM_NO_G1991);
  const postMat=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0.8,roughness:0.3,metalness:0.05,fog:false,depthTest:_prof1991,transparent:true,opacity:1});/* [7.8.25] emissive 1.0->0.8: meno "glow", aspetto più solido/pulito (pali «mal disegnati») */
  /* [7.9.2 collaudo PO «pali/traversa non ancora disegnati bene, risolvi definitivamente»] VIA il contorno scuro
     inverted-hull (postOutMat): a distanza era LUI a far leggere il telaio come NERO col filo bianco dentro
     (verificato con screenshot far-goal). Col FONDALE scuro del 7.8.26 (qui ALLARGATO: copre pali+margine anche
     in obliquo) il bianco ha sempre contrasto alle spalle in OGNI meteo → telaio bianco PIENO, pulito, continuo. */
  const _GW=7.32,_GH=2.44,_PR=0.15;/* [7.16.1 collaudo PO «i pali finalmente si vedono ma sono TROPPO SPESSI»] 0.24→0.15: ora che il telaio è sempre-in-primo-piano (7.15.0, pass trasparente) lo spessore extra per la leggibilità non serve più *//* [7.8.27 collaudo tester «pali tagliati/discontinui, il pezzo troppo fine risulta non visibile»] diagnosi ESATTA: il nucleo bianco 0.18 era TROPPO FINE e il rim 0.12 TROPPO SPESSO → a distanza il sottile filo bianco si spezza in pixel mentre il rim scuro affoga nelle tribune scure = palo «discontinuo». Ora che il FONDALE SCURO (7.8.26) garantisce il contrasto, il BIANCO può DOMINARE: nucleo 0.18→**0.24** (palo pieno e continuo anche da lontano) + rim 0.12→**0.05** (solo un filo di contorno dove il palo tocca il prato chiaro). *//* storico: [7.6.1] 0.12->0.15 · [7.8.11] ->0.18 rim 0.045 · [7.8.15] rim 0.10 · [7.8.23] nucleo 0.20 rim 0.17 · [7.8.25] nucleo 0.18 rim 0.12 */
  // [7.8.26 collaudo tester «i pali continuano a non essere ben visibili / la porta sembra disegnata sul muro» — FIX DEFINITIVO]
  //   dopo 8+ tarature del rim (0.045→0.17), il problema è un COMPROMESSO DI CONTRASTO impossibile da chiudere con lo
  //   spessore del bordo: pali bianchi su striscioni/cielo bianchi servono un bordo scuro, ma un bordo spesso li fa
  //   sembrare «scuri/blocchi» su fondo scuro; e senza profondità la porta appare «disegnata sul muro». Soluzione
  //   STRUTTURALE: un FONDALE SCURO dietro la rete. Così i pali bianchi hanno SEMPRE un fondo scuro alle spalle → nucleo
  //   nitido in OGNI stadio/meteo/ora, e la porta acquista una CAVITÀ (profondità reale) invece di un contorno piatto.
  //   Il rim scuro dei pali si fonde col fondale dietro la bocca e resta visibile solo dove il palo incontra il prato
  //   chiaro (adattivo per costruzione). depthTest:true → un giocatore davanti alla bocca la occlude correttamente
  //   (niente overdraw sui corpi); fog:false → resta scuro anche nella neve/nebbia bianca. Poco più largo/alto della
  //   bocca (peek dietro pali e traversa), appena dietro la rete di fondo (49.4) e davanti ai cartelloni (50.2).
  /* [7.768.0 collaudo PO 03/09 18:01 e 04/09 03:19 «pannello nero dietro la porta!» — rosso __CPM_NO768]
     IL PANNELLO NERO E' QUESTO FONDALE, NON UNA TEXTURE MANCANTE. La diagnosi del 7.758 (allocazione GPU
     fallita, firma 7.535) era SBAGLIATA e resta a verbale come revoca: il PO l'ha rivisto identico sulla
     7.767 (63', FC Mers-FC Sociedad), e la sagoma nel suo screenshot — 1,5 porte di larghezza, poco piu'
     alto della traversa, centrato sulla bocca — e' esattamente questo piano da 11,9x3,2 a 0x090c11. Sul
     telefono, con l'esposizione del 7.539, un piano opaco quasi nero davanti a cartelloni chiari e' un
     muro nero. Il fondale serviva ai pali (7.8.26): lo si tiene come OMBRA della cavita', non come parete —
     largo quanto la bocca piu' un margine di mezzo palo, alto quanto la traversa piu' il margine, e
     semitrasparente: scurisce quello che sta dietro (i pali bianchi hanno sempre un fondo piu' scuro)
     senza coprirlo. Misura: fotografia dalla camera di cronaca col pallone in area, ON vs rosso —
     pixel quasi neri (lum<32) nella zona della porta e luminanza media dietro i pali. */
  yield;/*3588*/if(G79)bordo1679(scene,(typeof homeHex==='string'?homeHex:'')+'|'+(typeof awayHex==='string'?awayHex:''));
  const _bd768=!(typeof window!=='undefined'&&window.__CPM_NO768);
  /* ⚠️ SECONDA DIAGNOSI, PROVATA CON LA VERNICE: il piano e' a UNA FACCIA (FrontSide, normale +x per entrambe
     le porte) — dal campo lo si vede solo dietro la porta a -x. Alla ripresa lo stadio ruota di 180 gradi (7.732)
     e quella porta finisce dove attacca l'eroe: il muro nero compare SOLO nel secondo tempo, ed entrambi gli
     screenshot del PO sono del secondo tempo (86' e 63'). Nel primo tempo la porta d'attacco non aveva alcun
     fondale (misurato: mesh in quadro, 0 pixel rossi dipinti). Ora due facce e ombra leggera (0,35): stessa
     cavita' in entrambi i tempi, nessuna parete. */
  const goalBackdropMat=_bd768?new THREE.MeshBasicMaterial({color:0x090c11,fog:false,transparent:true,opacity:G79?0.42:0.35,depthWrite:false,side:THREE.DoubleSide,...(G79?{map:ombra1679()}:{})}):new THREE.MeshBasicMaterial({color:0x090c11,fog:false});
  [[-51,1],[51,-1]].forEach(([gx,sign])=>{
    const bw=_bd768?(_GW+1.2):(_GW+4.6),bh=_bd768?(_GH+0.5):(_GH+0.8),bd=new THREE.Mesh(new THREE.PlaneGeometry(bw,bh),goalBackdropMat);/* [7.13.1 collaudo PO «manca un pezzo per ogni palo!»] la banda mancante era ESATTAMENTE l'altezza dei cartelloni dietro porta: da viste OBLIQUE il raggio camera→palo esce dal fondale (±4.36) e il palo bianco finisce sul cartellone chiaro → invisibile in quella fascia. Fondale ±5.96 (copre il worst-case realistico ~±5.3) e +0.8 in alto; i bordi esterni dei cartelloni (±6.5) restano visibili frontalmente. */
    bd.rotation.y=Math.PI/2;bd.position.set(gx+sign*1.35,bh/2-0.02,0);bd.renderOrder=1;scene.add(bd);// fondale porta (dietro la rete)
  });
  /* [7.16.1 collaudo PO «manca l'effetto 3D dei pali interni»] TELAIO POSTERIORE (stanchion): pali interni +
     barra di fondo + montanti superiori che raccordano la traversa al retro — la porta diventa un BOX con
     profondità reale invece di un rettangolo piatto. Più sottile e meno luminoso del telaio frontale (legge
     come «dietro»); stesso pass trasparente, renderOrder 20 (sotto i pali frontali 21). */
  const backMat=new THREE.MeshStandardMaterial({color:0xdfe4ea,emissive:0xdfe4ea,emissiveIntensity:0.35,roughness:0.45,metalness:0.05,fog:false,depthTest:_prof1991,transparent:true,opacity:1});
  const _BR=0.055;postMat.userData.porta1705=backMat.userData.porta1705=1;/* [giro 1705] nel primo piano dell'eroe il telaio torna dietro ai corpi */
  [[-51,1],[51,-1]].forEach(([gx,sign])=>{
    const fx=gx+sign*2.4;// faccia anteriore della porta (verso il campo), appena davanti alla rete
    const bx=gx+sign*1.6;// piano posteriore (rete di fondo)
    [-3.66,3.66].forEach(pz=>{
      const post=new THREE.Mesh(new THREE.CylinderGeometry(_PR,_PR,_GH,12),postMat);post.position.set(fx,_GH/2,pz);post.castShadow=true;post.renderOrder=21;scene.add(post);// [7.8.11] renderOrder alto (depthTest:false → disegna sopra lo stadio, la porta lontana non sparisce mai)
      // palo interno posteriore + montante superiore front→back (profondità)
      const bpost=new THREE.Mesh(new THREE.CylinderGeometry(_BR,_BR,_GH,10),backMat);bpost.position.set(bx,_GH/2,pz);bpost.renderOrder=20;scene.add(bpost);
      const strut=new THREE.Mesh(new THREE.CylinderGeometry(_BR,_BR,Math.abs(fx-bx),10),backMat);strut.rotation.z=Math.PI/2;strut.position.set((fx+bx)/2,_GH,pz);strut.renderOrder=20;scene.add(strut);
    });
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(_PR,_PR,_GW+_PR*2,12),postMat);bar.rotation.x=Math.PI/2;bar.position.set(fx,_GH,0);bar.castShadow=true;bar.renderOrder=21;scene.add(bar);
    const bbar=new THREE.Mesh(new THREE.CylinderGeometry(_BR,_BR,_GW,10),backMat);bbar.rotation.x=Math.PI/2;bbar.position.set(bx,_GH,0);bbar.renderOrder=20;scene.add(bbar);
  });

  // Advertising boards — home color tints only
  const _hC=new THREE.Color(homeHex);
  const hLight=new THREE.Color(homeHex).lerp(new THREE.Color(0xffffff),0.4);
  const hDark=new THREE.Color(homeHex).lerp(new THREE.Color(0x000000),0.35);
  const _led=!!(T&&stadCfg.tpl&&stadCfg.tpl.ledBoards);// [5.88.0 S2] stadi moderni: pannelli LED emissivi
  /* [23/09 POC — collaudo PO «lo sponsor deve comparire sui cartelloni pubblicitari»] con `stadCfg.sponsor` la
     faccia verso il campo (+z locale: i cartelloni sono ruotati per guardare il prato) porta il nome dello
     sponsor, un cartellone si' e uno no il marchio del gioco. Senza sponsor, i cartelloni di prima. */
  const _spTex={};const _spMat=(col,k)=>{const key=col.getHexString()+"|"+k;if(_spTex[key])return _spTex[key];
    const c=document.createElement("canvas");c.width=512;c.height=74;const x=c.getContext("2d");
    x.fillStyle="#"+col.getHexString();x.fillRect(0,0,512,74);
    const lum=0.2126*col.r+0.7152*col.g+0.0722*col.b,ink=lum>0.45?"#0f172a":"#ffffff";
    if(k==="s"){x.fillStyle=ink;let f=46;x.font="900 "+f+"px 'Barlow','Segoe UI',Arial,sans-serif";
      const t=String(stadCfg.sponsor).toUpperCase();while(f>18&&x.measureText(t).width>470){f-=2;x.font="900 "+f+"px 'Barlow','Segoe UI',Arial,sans-serif";}
      x.textAlign="center";x.textBaseline="middle";x.fillText(t,256,39);}
    else{try{_cvWordmark(x,256,32,34,ink);}catch(_e){x.fillStyle=ink;x.font="900 40px Arial";x.textAlign="center";x.textBaseline="middle";x.fillText("KORWARD",256,39);}}
    const t=new THREE.CanvasTexture(c);t.anisotropy=4;
    const base=_led?new THREE.MeshBasicMaterial({color:col}):new THREE.MeshLambertMaterial({color:col});
    const face=_led?new THREE.MeshBasicMaterial({map:t}):new THREE.MeshLambertMaterial({map:t});
    return (_spTex[key]=[base,base,base,base,face,base]);};
  /* [giro 46] cartelloni coerenti con la tipologia: nel borgo tavole dipinte degli sponsor di paese (crema, verde, ruggine,
     colore del club); nell'arena e nel catino i pannelli restano quelli del club (LED dove l'impianto e' moderno). */
  const _BORGO46=[new THREE.Color(0xd8ccb0),_hC,new THREE.Color(0x2f5a36),new THREE.Color(0x9a4a2a)];
  const _str1086=[];const _scuro74=new THREE.Color(0x15181f);/* [giro 1674] in partita questa fila sta DIETRO quella dei marchi: negli angoli ne spuntavano pezzi granata e rosa senza scritta. Ora e' il retro scuro */
  /* [giro 2261 / PO-2488] LA FILA VECCHIA IN PARTITA NON SI COSTRUISCE. Dal giro 1674 era il «retro scuro» dei cartelloni dei marchi, ma dietro
     le porte sta 3 u piu' indietro: dall'alto erano lastre nere staccate, coi buchi in mezzo, e sui lati lunghi ne sporgeva un pezzo oltre l'ultimo
     cartellone. Il retro vero lo fa src/12 (`_retro2261`), attaccato ai cartelloni. Resta dove i marchi non ci sono (serata, cerimonie).
     Rosso __CPM_NO_G2261. */
  const _via2261=_g1674()&&stadCfg.tod1673&&!stadCfg.sponsor&&!(typeof window!=='undefined'&&window.__CPM_NO_G2261);
  const addAd=(ax,az,aw,ah,rotY,idx)=>{
    if(_via2261)return;
    const col=(_g1674()&&stadCfg.tod1673&&!stadCfg.sponsor)?_scuro74:K46==="borgo"?_BORGO46[idx%4]:idx%3===0?_hC:idx%3===1?hLight:hDark;
    const m=new THREE.Mesh(new THREE.BoxGeometry(aw,ah,0.22),stadCfg&&stadCfg.sponsor?_spMat(col,(idx>>1)%2?"k":"s"):(_led?new THREE.MeshBasicMaterial({color:col}):new THREE.MeshLambertMaterial({color:col})));
    m.position.set(ax,ah/2,az);m.rotation.y=rotY;m.userData.ost245='cartellone-stadio';/* [giro 245] etichetta inerte per il testimone tunnel-245 */scene.add(m);
    // Small text-like stripe on top
    if(_g1086()){_str1086.push({geo:new THREE.BoxGeometry(aw,0.15,0.24),m4:_m4_1086(ax,ah+0.075,az,rotY)});return;}/* [giro 1086] le righe si fondono dopo l'ultimo cartellone */
    const stripe=new THREE.Mesh(new THREE.BoxGeometry(aw,0.15,0.24),new THREE.MeshLambertMaterial({color:0x111111}));
    stripe.position.set(ax,ah+0.075,az);stripe.rotation.y=rotY;scene.add(stripe);
  };
  let idx=0;
  /* [7.186.0 collaudo PO «la bandierina e le linee non sono allineate all'erba, si sovrappongono coi cartelloni»]
     i cartelloni dei lati lunghi stavano a z=±33.2 = ESATTAMENTE sulla TOUCHLINE (7.69.0) e sulle BANDIERINE
     d'angolo (stesse coordinate) → linea e bandierina risultavano «dentro» il cartellone. Ora stanno appena OLTRE
     il bordo del prato (z=±35.2, prato ±35.0): linee e bandierine restano sull'erba, i board le incorniciano. */
  const _tun46=!(typeof window!=='undefined'&&window.__CPM_NO_STADI246);/* [giro 46] il tunnel d'ingresso apre un varco nei cartelloni */
  /* [giro 245 PO-510 «il cartellone pubblicitario all'uscita del tunnel e' di intralcio. Il tunnel dovrebbe essere proprio a
     meta' campo tra le due panchine» — rosso __CPM_NO_G245: la disposizione di prima] LA BOCCA A META' CAMPO. Misurato prima
     (tunnel-245, 17 stadi): bocca a x -22, cioe' all'estremita' della panchina di casa (x -20,5..-7,5), e in ogni stadio 120-135
     fotogrammi dell'ingresso con un corpo dentro un oggetto — il cartellone LED di src/12 (x -19..-6), la striscia LED del
     perimetro (continua, senza varco), la panca bassa di casa, le pareti del tunnel (i bambini, larghi 0,72 dal giocatore).
     Ora la bocca e' a x 0, fra le due panchine (gia' simmetriche a ±14), larga 6 invece di 5,2; il varco nei cartelloni e'
     quello davanti alla bocca (qui il pannello x -4,5..4,5; in src/12 il pannello LED centrale e i due segmenti centrali
     della striscia). */
  yield;/*3588*/const _g245=!(typeof window!=='undefined'&&window.__CPM_NO_G245);
  /* [giro hl2112 pezzo 18 — rosso __CPM_NO_G2112Q] davanti alle due panchine (x ±7,5..±20,5) la fila si apre anche qui: i pannelli a x ±11
     coprivano seduta e panchinari dal campo (stesso varco del board LED e della striscia in src/12). */
  const _pan2112=_tun46&&!(typeof window!=='undefined'&&window.__CPM_NO_G2112Q);
  for(let i=-44;i<=44;i+=11){if(!(_tun46&&(_g245?(i===0):(i===-22||i===-33)))&&!(_pan2112&&(i===-11||i===11)))addAd(i,-35.2,9,1.3,0,idx);idx++;addAd(i,35.2,9,1.3,Math.PI,idx++);}
  for(let i=-28;i<=28;i+=12){addAd(53.2,i,9,1.3,Math.PI/2,idx++);addAd(-53.2,i,9,1.3,-Math.PI/2,idx++);}
  if(_str1086.length){/* una mesh per lato; il lato del tunnel in due meta' (la scatola non deve coprire il varco: tunnel-285 la conta) */
    const gr={},mR=new THREE.MeshLambertMaterial({color:0x111111});_str1086.forEach(p=>{const e=p.m4.elements,ry=Math.round(Math.atan2(e[8],e[10])*100),x=e[12];const k=ry+'|'+(Math.abs(e[14])>30?Math.sign(e[14])+'|'+Math.sign(x):'f');(gr[k]=gr[k]||[]).push(p);});
    Object.values(gr).forEach(L=>{const m=new THREE.Mesh(_unisci1086(L),mR);m.userData.k1086='righe-cartelloni';scene.add(m);L.forEach(p=>p.geo.dispose());});}

  /* [7.184.2 collaudo PO «le linee del fallo laterale non sono allineate con le bandierine!»] RIMOSSE le bandierine
     LEGACY di buildStadium a (±50,±30): stavano FUORI dalla linea di porta (48.6) e DENTRO la touchline (33.2) —
     staccate da entrambe le righe. Le bandierine vere (pennant 7.94/7.119) vivono agli incroci REALI ±_GLX/±_TLZ. */

  // Player tunnel
  const tun=new THREE.Mesh(new THREE.BoxGeometry(6,4.5,3.5),new THREE.MeshLambertMaterial({color:0x181824}));
  tun.position.set(-71.5,2.25,-2);scene.add(tun);
  // [5.88.0 S2] PANCHINE + AREA TECNICA (tutti i template): due dugout ai lati del tunnel, lato Ovest
  {const _dgM=new THREE.MeshLambertMaterial({color:0x1c2430});
   const _dgGl=new THREE.MeshLambertMaterial({color:0x9fc2dd,transparent:true,opacity:0.4});
   /* [giro 255, dubbio 4 del giro 245 — decisione PO 17/11 «Sì, toglila». Rosso __CPM_NO_G255] la panca bassa con pensilina di vetro
      (z -34,6, a cavallo dei cartelloni) non si costruisce piu': resta la panchina vera coi panchinari di src/12 (z -38,5), una per
      squadra ai lati del tunnel, in tutte le tipologie. */
   if(typeof window!=='undefined'&&window.__CPM_NO_G255)[[-14,-1],[14,1]].forEach(([dx])=>{
     const b1=new THREE.Mesh(new THREE.BoxGeometry(9,1.1,1.6),_dgM);b1.position.set(dx,0.55,-34.6);b1.userData.ost245='panca-stadio';scene.add(b1);
     const r1=new THREE.Mesh(new THREE.BoxGeometry(9.6,0.15,2.2),_dgGl);r1.position.set(dx,2.1,-34.8);r1.rotation.x=0.18;r1.userData.ost245='pensilina-stadio';scene.add(r1);
   });}
  /* [giro 46 PO-071 — INGRESSO IN CAMPO. Rosso __CPM_NO_STADI246] LA BOCCA DEL TUNNEL. Le due squadre partono da (x -24..-16,
     z -36) — src/12 _placeRow — ma li' non c'era nulla: uscivano da un cartellone. Ora un portale nella base della Tribuna
     Ovest e, se la tribuna e' arretrata, il tunnel telescopico fino a bordo campo; lo stile segue la tipologia (borgo:
     pensilina verde · arena: vetro e LED nel colore del club · gli altri: cemento con cornice del club). */
  let _tun46info=null;
  if(_tun46){try{
    const _fz=-endZ+(endD+3)/2,_mz=-35.9,_L=Math.max(0,_mz-_fz),_tx=_g245?0:-22,_w=_g245?6.0:5.2,_h=3.0;/* [giro 245 PO-510] a meta' campo, 0,8 piu' larga: due file + bambini senza toccare pareti e pilastri */
    const _frM=new THREE.MeshLambertMaterial({color:new THREE.Color(homeHex)});
    const _inM=new THREE.MeshBasicMaterial({color:0x07080c});
    if(!_v411){const mouth=new THREE.Mesh(new THREE.PlaneGeometry(_w-0.6,_h-0.3),_inM);mouth.position.set(_tx,(_h-0.3)/2,_fz+0.12);/* davanti allo striscione della competizione (+0,06), che altrimenti tappa la bocca */scene.add(mouth);}
    /* [giro 1048, pezzo 2] nel borgo il portale e' in pietra chiara con la riga del club sull'architrave (prima: due pilastri e un
       architrave pieni nel colore del club, un blocco scuro sotto la pensilina). Rosso __CPM_NO_G1048. */
    const _pb1048=K46==="borgo"&&!(typeof window!=='undefined'&&window.__CPM_NO_G1048),_pM=_pb1048?new THREE.MeshLambertMaterial({color:0x9a9388}):_frM;
    /* [giro 1055 PO-1258] tribuna a ridosso del campo (nessun tratto coperto, non borgo): il portale nella parete al posto dei blocchi. Rosso __CPM_NO_G1055. */
    const _p1055=K46!=="borgo"&&!(_L>0.6)&&!(typeof window!=='undefined'&&window.__CPM_NO_G1055);
    try{if(typeof window!=='undefined')window.__CPM_T1055=null;}catch(_e){}
    if(_p1055)_parete1055({scene,tx:_tx,fz:_fz,w:_w,h:_h,homeHex,frM:_frM});
    else{
    [-1,1].forEach(sd=>{const pl=new THREE.Mesh(new THREE.BoxGeometry(0.45,_h,0.5),_pM);pl.position.set(_tx+sd*(_w/2-0.1),_h/2,_fz+0.2);pl.userData.ost245='tunnel-pilastro';scene.add(pl);});
    const lin=new THREE.Mesh(new THREE.BoxGeometry(_w+0.4,0.5,0.55),_pM);lin.position.set(_tx,_h+0.2,_fz+0.2);scene.add(lin);}
    if(_pb1048){const rg=new THREE.Mesh(new THREE.BoxGeometry(_w+0.42,0.12,0.02),_frM);rg.position.set(_tx,_h+0.2,_fz+0.48);scene.add(rg);
      [-1,1].forEach(sd=>{const zc=new THREE.Mesh(new THREE.BoxGeometry(0.47,0.35,0.52),new THREE.MeshLambertMaterial({color:0x6d675e}));zc.position.set(_tx+sd*(_w/2-0.1),0.175,_fz+0.2);zc.userData.ost245='tunnel-pilastro';scene.add(zc);});}
    let _stile="cemento";
    if(K46==="borgo"&&!(typeof window!=='undefined'&&window.__CPM_NO_G1048)){_stile="pensilina";_pensilina1048({scene,tx:_tx,fz:_fz,w:_w,h:_h,homeHex,frM:_frM});}
    else if(K46==="borgo"){_stile="pensilina";
      const can=new THREE.Mesh(new THREE.BoxGeometry(_w+1.2,0.14,2.4),new THREE.MeshLambertMaterial({color:0x2f5a36}));can.position.set(_tx,_h+0.5,_fz+1.1);can.rotation.x=-0.12;scene.add(can);}
    else if(_L>0.6){
      const _isA=K46==="arena";_stile=_isA?"vetro":"telescopico";
      const _g1048=!(typeof window!=='undefined'&&window.__CPM_NO_G1048);
      if(_g1048){(_isA?_vetro1048:_tunnel1048)({scene,tx:_tx,fz:_fz,mz:_mz,L:_L,w:_w,h:_h,homeHex,frM:_frM});}
      else{
      const wM=_isA?_plexiM:new THREE.MeshLambertMaterial({color:0x2a2f38});
      [-1,1].forEach(sd=>{const w=new THREE.Mesh(new THREE.BoxGeometry(0.16,_h,_L),wM);w.position.set(_tx+sd*_w/2,_h/2,_fz+_L/2);w.userData.ost245='tunnel-parete';scene.add(w);});
      const rf=new THREE.Mesh(new THREE.BoxGeometry(_w+0.5,0.3,_L),_isA?_roofDarkM:new THREE.MeshLambertMaterial({color:0x22262e}));rf.position.set(_tx,_h+0.15,_fz+_L/2);scene.add(rf);
      const band=new THREE.Mesh(new THREE.BoxGeometry(_w+0.6,0.32,0.3),_isA?new THREE.MeshBasicMaterial({color:new THREE.Color(homeHex).lerp(new THREE.Color(0xffffff),0.3)}):_frM);
      band.position.set(_tx,_h+0.05,_mz-0.1);scene.add(band);}}
    /* [giro 411 PO-677 «Tunnel dei giocatori ancora da migliorare. Sembrano appiccicati al tunnel e piano piano si staccano. Non c'e' un
       effetto 3D realistico» — rosso __CPM_NO_G411: il piano nero sulla faccia del basamento]
       MISURATO prima (misura-411, corpi accesi, telefono e PC, notte): la bocca era un piano nero sulla faccia di un blocco pieno, profondita'
       visibile 0; i 12 corpi di squadra aspettavano tutti nello STESSO punto (x ±1,3, z -36, a 0,1 dalla bocca) e se ne staccavano uno ogni
       0,65 s. Ora dietro la bocca c'e' un corridoio vero (pavimento, pareti, soffitto, fondo, tre plafoniere) scavato nel basamento, e il
       buio cresce con la profondita': veli neri trasparenti in fila (uno ogni ~1 u, il primo piu' forte, sulla soglia) scuriscono tutto cio'
       che sta dietro di loro, corpi compresi, senza toccare i materiali dei corpi (giro 412). Peso: 4 piani + 1 fondo + 3 plafoniere + fino a
       14 veli, nessuna texture, nessun asset; geometrie condivise. Nel vetro dell'arena il tubo resta chiaro: il buio comincia nel basamento. */
    let _i411=null;
    if(_v411){
      const _cw=_v411.w,_zEnd=_fz-_v411.d,_thr=(_L>0.6&&_stile!=="vetro")?_mz:_fz,_zF=_L>0.6?_mz:_fz+0.45,_hc=2.75;
      const _dM=new THREE.MeshLambertMaterial({color:0x2c2f36}),_flM=new THREE.MeshLambertMaterial({color:0x24262b});
      const _fl=new THREE.Mesh(new THREE.PlaneGeometry(_cw,_zF-_zEnd),_flM);_fl.rotation.x=-Math.PI/2;_fl.position.set(_tx,0.012,(_zF+_zEnd)/2);scene.add(_fl);
      const _cl=new THREE.Mesh(new THREE.PlaneGeometry(_cw,_fz-_zEnd),_dM);_cl.rotation.x=Math.PI/2;_cl.position.set(_tx,_hc-0.012,(_fz+_zEnd)/2);scene.add(_cl);
      [-1,1].forEach(sd=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(_fz-_zEnd,_hc),_dM);w.rotation.y=-sd*Math.PI/2;w.position.set(_tx+sd*(_cw/2-0.02),_hc/2,(_fz+_zEnd)/2);w.userData.ost245='tunnel-parete';scene.add(w);});
      const _en=new THREE.Mesh(new THREE.PlaneGeometry(_cw,_hc),new THREE.MeshBasicMaterial({color:0x040506}));_en.position.set(_tx,_hc/2,_zEnd+0.01);scene.add(_en);
      const _lpG=new THREE.BoxGeometry(1.6,0.05,0.35),_lpM=new THREE.MeshBasicMaterial({color:0xffe6bf});
      [0.25,0.55,0.85].forEach(f=>{const lp=new THREE.Mesh(_lpG,_lpM);lp.position.set(_tx,_hc-0.03,_fz-(_fz-_zEnd)*f);scene.add(lp);});
      const _vG=new THREE.PlaneGeometry(_cw-0.02,_hc-0.01),_D=_thr-_zEnd,_nv=Math.max(4,Math.min(14,Math.round(_D/1.0))),_sp=_D/_nv;
      const _v0M=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.36,depthWrite:false}),_vM=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.20,depthWrite:false});
      const _vGT=new THREE.PlaneGeometry(_w-0.18,_h-0.01);/* nel tratto telescopico il velo prende tutta la luce del tubo */
      for(let k=0;k<_nv;k++){const _zv=_thr-0.15-k*_sp,_tel=_zv>_fz+0.05;const v=new THREE.Mesh(_tel?_vGT:_vG,k===0?_v0M:_vM);v.position.set(_tx,_tel?(_h-0.01)/2:(_hc-0.01)/2,_zv);v.userData.velo411=1;scene.add(v);}
      _i411={zEnd:+_zEnd.toFixed(2),zMin:+(_fz-((endD+3)-0.6)).toFixed(2),thr:+_thr.toFixed(2),w:_cw,veli:_nv,a0:0.36,a:0.20,passo:+_sp.toFixed(2),d:+_v411.d.toFixed(2)};}
    try{if(typeof window!=='undefined'){const w=(window.__CPM_STADI246=window.__CPM_STADI246||{});w.tunnel={x:_tx,z0:+_fz.toFixed(2),z1:_mz,L:+_L.toFixed(2),stile:_stile,g411:_i411};}}catch(_e){}
    _tun46info={x:_tx,z1:_mz,L:_L,stile:_stile,g411:_i411};
  }catch(_eT46){}}
  // [5.88.0 S2] INSEGNA col nome dello stadio (canvas wordmark) sopra la Tribuna Ovest — identità immediata
  // [7.661.0] PO: «il vecchio pannello/cartellone con il nome dello stadio deve essere eliminato» — il nome
  //   vive sul LED a scorrimento (7.658+); questa insegna resta solo sotto il rosso __CPM_NO662 (confronto).
  yield;/*3588*/if(T&&stadCfg.tpl&&stadCfg.tpl.name&&(typeof window!=='undefined'&&window.__CPM_NO662)){
    try{const _sc2=document.createElement('canvas');_sc2.width=1024;_sc2.height=128;
      const _g2=_sc2.getContext('2d');_g2.fillStyle="#0e1420";_g2.fillRect(0,0,1024,128);
      _g2.fillStyle=homeHex;_g2.fillRect(0,116,1024,12);
      _g2.font="700 64px system-ui,Arial";_g2.fillStyle="#f2f5fa";_g2.textAlign="center";_g2.textBaseline="middle";
      _g2.fillText(String(stadCfg.tpl.name).toUpperCase().slice(0,26),512,58);
      const _st2=new THREE.CanvasTexture(_sc2);
      const _sign=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(endW*0.7,66),Math.min(endW*0.7,66)/8),new THREE.MeshBasicMaterial({map:_st2,transparent:true}));
      _sign.position.set(0,endH+((_tiers>=3)?endH*0.4:0)+4.6,-endZ+endD*0.30);scene.add(_sign);
    }catch(_e){}
  }
  // [5.88.0 S2] 2° MAXISCHERMO decorativo (top club, screens≥2) sulla Curva Nord — il TABELLONE resta a Sud (charter)
  const _g2341=!(typeof window!=='undefined'&&window.__CPM_NO_G2341);
  if(T&&stadCfg.tpl&&(stadCfg.tpl.screens||1)>=2&&!(_g2341&&_capB&&_capB<12000)/* [giro 2341] negli stadi piccoli niente schermi */&&(stadCfg.isDesktop||!(typeof window!=='undefined'&&window.__CPM_NO_G2295))){/* [giro 2295] anche sul telefono: due soli disegni in piu' */
    const _scr2=new THREE.Mesh(new THREE.BoxGeometry(14,7,0.8),new THREE.MeshLambertMaterial({color:0x0a0e16}));
    const _scrF=new THREE.Mesh(new THREE.PlaneGeometry(12.6,5.8),new THREE.MeshBasicMaterial({color:0x18324a}));
    if(!(typeof window!=="undefined"&&window.__CPM_NO_G2295)&&_nordStand&&_nordStand.g){
      /* [giro 2295 PO-2522] lo schermo della Curva Nord stava a quota fissa: azzurro spento davanti ai tifosi o infilato nel tetto. Ora segue la regola del
         tabellone di casa (giro 458): sul filo della copertura, oppure su due montanti sopra l'ultima fila. In partita src/12 gli da' il tabellino vero. */
      const g=_nordStand.g,bb=new THREE.Box3(),R=[];let my=-1e9,fx=-1e9;g.updateMatrixWorld(true);
      g.traverse(o=>{if(o.isMesh&&o.geometry&&!o.isInstancedMesh){bb.setFromObject(o);if(isFinite(bb.max.y)){R.push([bb.max.x,bb.max.y]);my=Math.max(my,bb.max.y);}}});
      const tetto=!!_roofFor("nord");for(const q of R)if(q[1]>my-2.5&&q[0]>fx)fx=q[0];
      const w=14,h=14*7.7/17,x=tetto?fx-0.4:-sideX-sideD*0.42,_f27=tetto?falda2732(g,x,w,-1,my):null,base=my+(tetto?0.5:1.4),y=base+h/2;
      _scrF.geometry.dispose();_scrF.geometry=new THREE.PlaneGeometry(w,h);_scrF.position.set(x,y,0);_scrF.rotation.y=Math.PI/2;
      /* telaio e montanti: un pezzo solo */
      const giu=_f27?_f27.min-0.1:tetto?my-1.2:my-4,lm=base+0.4-giu,Q=[new THREE.BoxGeometry(0.5,h*1.04,w*1.06).translate(-0.3,y,0)];[-1,1].forEach(q=>Q.push(new THREE.BoxGeometry(0.4,lm,0.4).translate(-0.35,giu+lm/2,q*w*0.32)));if(_f27)Q.push(new THREE.BoxGeometry(0.4,base+0.3-_f27.min+0.1,w*1.04).translate(-0.35,(base+0.3+_f27.min-0.1)/2,0));if(!tetto&&_g2341)Q.push(new THREE.BoxGeometry(0.4,base+0.3-my+0.5,w*(window.__CPM_NO_G2732?0.86:1.04)).translate(-0.35,(base+0.3+my-0.5)/2,0));
      _scr2.geometry.dispose();_scr2.geometry=_fondi1750(Q);Q.forEach(q=>q.dispose());_scr2.position.set(x,0,0);
      _scrF.userData.g2295={base,colmo:my,tetto,falda:_f27};
    }else{_scr2.position.set(-sideX-2,sideH+7,0);_scr2.rotation.y=Math.PI/2;_scrF.position.set(-sideX-1.55,sideH+7,0);_scrF.rotation.y=Math.PI/2;}
    _scr2.name='telaio2295';_scrF.name='schermo2295';scene.add(_scr2);scene.add(_scrF);
  }

  /* [7.190.0 collaudo PO «c'è SEMPRE quella fascia grigia o verde chiaro all'altezza della rimessa laterale»]
     CAUSA TROVATA: erano i 4 piani RESIDUI della vecchia "pista d'atletica" (5.88.0) — mai rimossi quando il PO
     l'ha bandita, solo RICOLORATI (asfalto 0x2e3238 / verde spento 0x2d4a2f). I due lunghi (106×5) stavano a
     z=±33 → cioè ESATTAMENTE a cavallo della linea laterale (_TLZ=33.2), dipinti SOPRA l'erba a y=0.02: da qui
     la fascia grigio/verde-chiaro all'altezza della rimessa, sopravvissuta ai fix 7.186/7.188 (che agivano sul
     piazzale ESTERNO, non su questi piani interni). RIMOSSI del tutto: sotto la touchline c'è solo prato. */
  // CROWD 2.0 §10 — cadenze di redraw ADATTIVE: folla rada quasi statica, stadio caldo più vivo, burst pieno solo su gol/occasioni
  const idleMs=crowd.fill<0.12?CROWD_CFG.anim.sparseRedrawMs:(crowd.intensity>0.7?CROWD_CFG.anim.idleRedrawMs:CROWD_CFG.anim.calmRedrawMs);
  const burstMs=isMob?CROWD_CFG.anim.burstRedrawMsMobile:CROWD_CFG.anim.burstRedrawMs;
  /* [7.185.0 collaudo PO «bandiere e sciarpe sparse in TUTTA la curva, troppo concentrato nel primo anello»]
     la scenografia tifo (in ThreeMatchView) piazzava tutto a quote fisse vicino al bordo campo perché NON conosceva
     la geometria vera della gradinata. Qui la esportiamo: posizione/profondità/altezza/anelli delle due curve →
     il tifo può salire lungo la PENDENZA reale (mLow/mUp di addStand) invece di ammassarsi in basso. */
  /* [7.565.0 collaudo PO «la copertura della tribuna impalla la camera»] IL FILO DELLA FALDA, ESPORTATO.
     L'impianto camera del 7.564 sceglieva la quota dall'altezza della tribuna e la distanza dal suo fronte,
     ma non sapeva NIENTE del tetto — e la copertura vera del 7.437 e' a SBALZO: la falda sporge verso il
     campo di 0,40-0,62 volte la profondita' del settore, quindi negli impianti grandi il suo filo arriva
     DAVANTI al punto in cui la camera stava. Da li' la falda taglia la linea di vista, ed e' esattamente
     quello che il PO vede. Qui si esporta la geometria REALE del tetto delle due tribune di fondo (quota
     della falda e z del filo verso il campo, gia' in coordinate mondo) cosi' la camera puo' mettersi
     DAVANTI al filo invece di indovinare una quota. Stessa disciplina del 7.185: la scenografia non
     stima piu' la gradinata, la legge. */
  const _roofEnd=(function(){try{
    const _mk=(nt,on)=>{ if(!on) return null;
      const _rTop=(nt>=3)?endH*1.34+2.4:endH+1.8;
      const _lv=_lvl437;
      const _zBack=endD*((nt>=3)?0.52:(_lv<=0?0.34:0.36));
      const _dp=(_lv<=0)?endD*0.20:endD*(_lv>=3?0.62:_lv>=2?0.52:0.40);
      const _zFrontLocal=(_lv<=0)?(_zBack-_dp/2):(_zBack-_dp);/* [lv<=0] la pensilina e' una scatola centrata su _zBack */
      return {top:_rTop,frontZ:endZ+_zFrontLocal};/* local -z guarda il campo: il filo in mondo e' endZ + zFrontLocal */
    };
    const _e=_mk((T&&T.asym)?1:_tiers,_roofFor("est")),_o=_mk(_tiers,_roofFor("ovest"));
    if(!_e&&!_o)return null;
    /* si tiene il piu' SPORGENTE dei due: la camera dev'essere davanti al filo peggiore, non a quello comodo */
    const _f=Math.min(_e?_e.frontZ:1e9,_o?_o.frontZ:1e9);
    const _t=Math.max(_e?_e.top:0,_o?_o.top:0);
    return {frontZ:_f,top:_t};
  }catch(_e){return null;}})();
  /* [C7 misura «tabelloni stadio per stadio» — nota PO 14/09] la SAGOMA della Curva Sud vista dal tabellone (x=55): fronte
     della base, fronte e cima dei gradoni, copertura se c'e'. Solo dati: nessuna mesh cambia. La stessa aritmetica di addStand
     (local z → world x per rotY=π/2: world x = sideX + z). */
  const _sudGeo=(function(){try{const D=(_sudH>sideH?sideD*1.15:sideD),nt=(T&&T.megaCurva)?1:_tiers;
    const top=nt===1?_sudH+0.8:nt===2?_sudH+1.4:_sudH*1.34+2.2, topX=sideX+D*(nt===1?0.44:nt===2?0.32:0.52);
    const on=_roofFor("sud"),lv=_lvl437;let roofTop=null,roofFrontX=null;
    if(on){roofTop=(nt>=3)?_sudH*1.34+2.4:_sudH+1.8;const zb=D*((nt>=3)?0.52:(lv<=0?0.34:0.36)),dp=(lv<=0)?D*0.20:D*(lv>=3?0.62:lv>=2?0.52:0.40);roofFrontX=sideX+((lv<=0)?(zb-dp/2):(zb-dp));}
    return {h:+_sudH.toFixed(2),tiers:nt,baseX:+(sideX-(D+3)/2).toFixed(2),frontX:+(sideX-D/2+0.6).toFixed(2),top:+top.toFixed(2),topX:+topX.toFixed(2),roofTop:roofTop==null?null:+roofTop.toFixed(2),roofFrontX:roofFrontX==null?null:+roofFrontX.toFixed(2)};}catch(_e){return null;}})();
  const _curveGeo={sideX,sideW,depthHome:(_sudH>sideH?sideD*1.15:sideD),anelli3528:_an3528,depthAway:sideD,hHome:_sudH,hAway:_nordH,tiers:_tiers,endZ,depthEnd:endD,hEnd:endH,roofEnd:_roofEnd,sud:_sudGeo,insegna:_ins2262};/* [7.189.0] + tribune Est/Ovest: servono per appoggiare gli striscioni al loro MURO */
  try{if(typeof window!=='undefined'){/* [giro 46] testimone: tipologia e costo dell'impianto (mesh = tetto dei draw call, indipendente dalla camera) */
    let nM=0,tri=0,nT=0;scene.traverse(o=>{if(o.isMesh&&o.geometry){nM++;if(o.userData&&o.userData.t1048)nT++;const g=o.geometry,c=((g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0))/3);tri+=o.isInstancedMesh?c*o.count:c;}});
    const w=(window.__CPM_STADI246=window.__CPM_STADI246||{});w.kind=K46;w.tpl=(T&&T.template)||null;w.cap=_capB;w.crown=_crown46;w.meshes=nM;w.tun1086=nT;w.tri=Math.round(tri);w.light=lightColor;}}catch(_e){}
  yield;/*3588*/let _folla129=null;
  yield;/*3588*/if(_F129&&_f129Planes.length){try{_folla129=buildFolla129(scene,_f129Planes,{prato3773:(typeof stadCfg==='object'&&stadCfg&&stadCfg.prato3773)||null,spicchi3925:(typeof stadCfg==='object'&&stadCfg&&stadCfg.spicchi3925)||0,lontani2559:(typeof stadCfg==='object'&&stadCfg&&stadCfg.lontani2559)||0,raccolta2560:(typeof stadCfg==='object'&&stadCfg&&stadCfg.raccolta2560)||0,escludi860:(typeof stadCfg==='object'&&stadCfg.padre860&&_vip860)?_vip860:null,/* [giro 860] i posti davanti al padre restano liberi */dens:_F129.dens,forma:_F129.forma,isMobile:isMob,meteo:crowd.meteo23||"",capacity:_capB||null,tifi2704:_tifi2704,fill:crowd.fill,awayFill:crowd.awayFill,tamburi:quanti2675(crowd),sciarpate:11/* [giro 1731] gruppi per curva a piena intensita' */});}
    catch(e){try{if(typeof window!=='undefined')window.__CPM_FOLLA129_ERR=String(e&&e.message||e);}catch(_e){}}}
  return {sud458:(_sudStand&&_sudStand.g)||null,/* [giro 458] la Curva Sud costruita: il maxischermo si misura sulla sua sagoma vera */stands127:[_ovStand.g,_esStand.g,_sudStand.g,_nordStand.g].filter(Boolean),folla129:_folla129,homeMats,awayMats,goalNet:awayGoalNet,reti1701:_reti1701,crowdAnims,frontRows,idleMs,burstMs,curve:_curveGeo,endH,lvl:_lvl437,kind:K46,tunnel:_tun46info,vip860:_vip860};// materiali per il goal pulse · redraw animati · prime file 3D (LOD1) · geometria curve per il tifo · [7.455.0] +endH/lvl: l'altezza REALE della tribuna di fondo e il livello architettonico, perche' il maxischermo si appoggi a cio' che c'e' davvero dietro invece che a una quota fissa
}

/* ========================================
   THREE FIELD  (full-screen, camera zoom, 22 players)
======================================== */
function makeToonGrad(){
  const c=document.createElement('canvas');c.width=4;c.height=1;
  const g=c.getContext('2d');
  ['#333','#777','#bbb','#eee'].forEach((col,i)=>{g.fillStyle=col;g.fillRect(i,0,1,1);});
  const t=new THREE.CanvasTexture(c);t.minFilter=t.magFilter=THREE.NearestFilter;return t;
}
const _glbCache={};
/* [giro 178 · PO-367 D6 «lo stesso club ha colori diversi in partita, presentazione e parata»] UN SOLO SVILUPPO DEL COLORE.
   MISURATO (sonda scene-178, campione piatto dello stesso esadecimale): la partita «sviluppa» il colore con ACES + uscita sRGB +
   esposizione 0,52 e le maglie portate in lineare (texture sRGB, 7.547); fuori partita c'erano altre tre catene — presentazione e
   parata senza nulla (l'esadecimale crudo, i gialli si bruciano a 255,255,48), intro e gala' con ACES ma SENZA uscita sRGB e con
   esposizione 1,05/1,12 — e i corpi CGTrader fuori partita (corpoCG23) prendevano l'esadecimale come se fosse gia' lineare.
   Questa funzione e' L'UNICA impostazione di resa delle scene fuori partita, allineata a quella della partita:
     · renderer: uscita sRGB, ACES, esposizione SVIL178.expo (lo stesso numero della partita, 12: toneMappingExposure 0,52);
     · materiali: ogni colore/emissivo scritto come esadecimale (sRGB) si porta in LINEARE, una volta; le texture-colore disegnate
       su canvas si dichiarano sRGB. I fattori dei GLB restano come sono (sono gia' lineari per specifica glTF): loadGLB li marca
       alla nascita (_g178), e un clone ritinto con un esadecimale si riconosce perche' il suo colore non e' piu' quello del file;
     · luce: le luci di una scena erano tarate sulla SUA vecchia catena; il guadagno `luce` (moltiplica l'intensita' solo durante
       il disegno, poi la ripristina) riporta la luminanza media della scena a quella misurata prima — cambia lo sviluppo, non la
       luce che il PO aveva approvato. Si applica dentro scene.onBeforeRender/onAfterRender: vale anche per i corpi che arrivano
       dopo (GLB asincroni) e per le luci animate.
   NON sceglie nessun colore: lo stesso esadecimale, deciso altrove (giri 168/171), appare uguale in tutte le scene.
   Rosso __CPM_NO_G178_COLORE: la funzione non fa nulla e ogni scena torna alla sua catena di prima. Guardiano npm run scene-178. */
/* [giro 192 · PO-407 «la coppa taglia il viso, non e' tra le mani»] LA PRESA DELLA COPPA E' UNA SOLA, per podio e parata: le mani
   stringono i manici (base = mani - presa) e il VOLTO (mento = sommita' - 0,30 .. sommita') non si copre mai: mani alte -> coppa sopra la
   testa, mani basse -> coppa sotto il mento. Era la regola del podio (7.997, _ALZA24); la parata non l'aveva. Tutte le quote nello stesso
   riferimento verticale; basso/alto = punto piu' basso/alto del trofeo rispetto alla sua base. */
/* [giro 1161 · PO-1387] fattore delle coppe in mano nella premiazione in campo (la parata e' gia' a 0,31 dell'eroe, sotto la scala vera): 0,78 = coppe a scala vera. Rosso __CPM_NO_G1161 = 1 */
function _K1161(){return (typeof window!=='undefined'&&window.__CPM_NO_G1161)?1:0.78;}
/* [giro 1750 · PO-1977, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] I METALLI RIFLETTONO E LE COPPE SONO CESELLATE.
   MISURATO: nessun materiale del gioco aveva un ambiente da riflettere (zero envMap in tutto src/), quindi ogni metallo mostrava solo il
   puntino delle luci: oro opaco in premiazione e parata, coppe verde oliva nella vetrina del presidente. E la coppa era un cono con tre
   cilindri. Ora: (1) `riflessi1750` disegna un ambiente piccolissimo (sei facce da 64 px con i livelli di sfocatura: 130 KB sulla scheda
   grafica) con fari, vetrate e fondo scuro; (2) `coppa1750` tornisce un pezzo solo (zoccolo d'ebano, piede, nodo, calice a costolature con la
   fascia incisa, manici a S, nastri del club) e `piatto1750` il piatto col bordo, l'alloro e la stella. L'INGOMBRO E' QUELLO DI PRIMA:
   le forme vecchie restano come sagoma non disegnata (`sagoma1750`), cosi' presa, mani, appoggio e trespolo leggono gli stessi vertici.
   Rosso __CPM_NO_G1750. */
function _g1750(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G1750);}catch(_e){return true;}}
function riflessi1750(tipo,srgb){try{if(!_g1750()||typeof THREE==='undefined'||typeof document==='undefined')return null;const S=64,sala=tipo!=='stadio';
  const P=sala?{su:'#2a2118',giu:'#4a3a28',alto:'#5e4c38',oriz:'#b8a07e',basso:'#54402b',luce:'#fff6e4',fredda:'#cfe0f5'}:{su:'#39424f',giu:'#6a6248',alto:'#6a7686',oriz:'#e8e4da',basso:'#6e684c',luce:'#ffffff',fredda:'#f1f4ff'};
  const F=[];for(let f=0;f<6;f++){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
    if(f===2){g.fillStyle=P.su;g.fillRect(0,0,S,S);g.fillStyle=P.luce;if(sala){g.fillRect(10,14,44,9);g.fillRect(10,40,44,9);}else for(const [x,y] of [[6,6],[46,6],[6,46],[46,46]])g.fillRect(x,y,12,12);}
    else if(f===3){const r=g.createRadialGradient(32,32,4,32,32,44);r.addColorStop(0,P.giu);r.addColorStop(1,P.basso);g.fillStyle=r;g.fillRect(0,0,S,S);}
    else{const l=g.createLinearGradient(0,0,0,S);l.addColorStop(0,P.su);l.addColorStop(0.3,P.alto);l.addColorStop(0.49,P.oriz);l.addColorStop(0.53,P.basso);l.addColorStop(1,P.giu);g.fillStyle=l;g.fillRect(0,0,S,S);
      /* lame di luce verticali, diverse per faccia: sono loro a far «girare» il metallo */
      g.fillStyle=P.luce;if(f===4||f===0){g.fillRect(8,6,13,25);g.fillStyle=P.fredda;g.fillRect(45,10,6,20);}else{g.fillRect(40,5,14,22);g.fillStyle=P.fredda;g.fillRect(12,12,5,18);}
      g.fillStyle='rgba(0,0,0,0.55)';g.fillRect(27,0,8,S);}
    F.push(c);}
  const t=new THREE.CubeTexture(F);t.format=THREE.RGBAFormat;if(srgb)t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;return t;}catch(_e){return null;}}
const ORO1750=0xffc94f,FORZA1750={premio:2.2,parata:2.6,gala:2.6,firma:2.8};/* guadagno dei riflessi per scena, tarato a occhio sulle foto a 384 px */
/* oro/argento lucido coi riflessi: un materiale per pezzo, da passare a coppa1750/piatto1750 */
function metallo1750(o){const T=THREE,x=o||{},col=new T.Color(x.colore==null?0xf0b63a:x.colore);if(x.lin)col.convertSRGBToLinear();/* in partita nessuno porta i colori in lineare (fuori lo fa _linMat178) */return new T.MeshStandardMaterial({color:col,metalness:x.met==null?1:x.met,roughness:x.rug==null?0.2:x.rug,envMap:x.env||null,envMapIntensity:x.forza==null?1.5:x.forza,emissive:x.emi==null?0x2b1a00:x.emi,emissiveIntensity:0.5});}
/* fonde geometrie indicizzate in una sola (posizione, normale, uv) */
function _fondi1750(L){const P=[],N=[],U=[],I=[];let b=0;for(const g of L){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u.getX(i),u.getY(i));}
    if(g.index)for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);b+=p.count;g.dispose();}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(P,3));r.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));r.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));r.setIndex(I);return r;}
function _incisione1750(srgb){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,512,128);
  /* solo la fascia fra v 0,30 e 0,70 e' incisa: foglie d'alloro e stelle; il resto della coppa legge il bianco pieno */
  g.fillStyle='#8a6a34';g.fillRect(0,36,512,4);g.fillRect(0,88,512,4);
  for(let k=0;k<32;k++){const x=k*16+8;g.save();g.translate(x,64);g.fillStyle=k%8===4?'#5c4218':'#86652e';if(k%8===4){g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?5:12;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();}
    else for(const s of [-1,1]){g.beginPath();g.ellipse(0,s*9,8,3.6,s*0.7,0,Math.PI*2);g.fill();}g.restore();}
  const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=2;if(srgb)t.encoding=THREE.sRGBEncoding;return t;}
/* la coppa nel riferimento del trofeo della premiazione: zoccolo 0,10-0,26 · bordo a 1,25 · manici entro +-0,52 (coppa) / +-0,64 (int) */
function coppa1750(o){const T=THREE,x=o||{},G=new T.Group(),grande=x.tipo==='int',srgb=!!x.srgb,mat=x.mat||metallo1750({env:x.env});
  /* profilo [raggio, quota, v]: v 0,30-0,70 solo sulla fascia incisa */
  const pr=[[0,0.255,0],[0.27,0.255,0.02],[0.292,0.275,0.03],[0.292,0.30,0.04],[0.262,0.318,0.05],[0.235,0.345,0.06],[0.15,0.385,0.08],[0.085,0.435,0.1],[0.062,0.49,0.12],[0.066,0.515,0.13],[0.108,0.54,0.14],[0.122,0.566,0.15],[0.108,0.592,0.16],[0.064,0.616,0.17],[0.062,0.65,0.18],[0.095,0.668,0.19],
    [0.175,0.695,0.2],[0.252,0.742,0.22],[0.3,0.8,0.24],[0.322,0.862,0.26],[0.326,0.9,0.28],[0.342,0.908,0.285],[0.342,0.922,0.29],[0.326,0.93,0.3],[0.329,1.0,0.5],[0.336,1.07,0.7],[0.353,1.078,0.72],[0.353,1.092,0.73],[0.34,1.1,0.75],[0.355,1.15,0.8],[0.385,1.205,0.85],[0.414,1.232,0.88],[0.42,1.243,0.9],[0.412,1.25,0.91],[0.4,1.243,0.92],[0.36,1.17,0.94],[0.315,1.06,0.96],[0.3,0.9,0.98],[0.2,0.76,0.99],[0,0.72,1]];
  /* [giro 1711 · PO-1938] presa = curva del manico (vedi _MAN1711 in src/12): stelo piu' corto e calice piu' fondo, cosi' i manici partono in
     basso, a portata delle mani alzate; zoccolo e piede stretti (non toccano i polsi), nastri dentro i manici. Senza presa la coppa del 1750. */
  const M17=x.presa||null;if(M17)for(const q of pr){const y=q[1];q[1]=y<=0.255?y:y<=0.695?0.255+(y-0.255)*0.443:0.45+(y-0.695)*(grande?1.352:1.198);if(y<=0.4)q[0]*=0.84;else if(y>1.1)q[0]*=1-0.12*Math.min(1,(y-1.1)/0.12);}
  const SG=56,gl=new T.LatheGeometry(pr.map(q=>new T.Vector2(q[0],q[1])),SG);{const p=gl.attributes.position,u=gl.attributes.uv,n=pr.length;
    for(let i=0;i<p.count;i++){const j=i%n,q=pr[j],a=u.getX(i)*Math.PI*2;u.setY(i,q[2]);u.setX(i,u.getX(i)*2);
      if(j>=16&&j<=20){const w=j===16?0.6:j===20?0.25:1,k=1-0.085*w*Math.pow(Math.abs(Math.cos(a*7)),3);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}}/* le costolature del calice */
    gl.computeVertexNormals();const nn=gl.attributes.normal;for(let j=0;j<n;j++){const A=j,B=SG*n+j,v=new T.Vector3(nn.getX(A)+nn.getX(B),nn.getY(A)+nn.getY(B),nn.getZ(A)+nn.getZ(B)).normalize();nn.setXYZ(A,v.x,v.y,v.z);nn.setXYZ(B,v.x,v.y,v.z);}}
  const L=[gl];
  if(M17)for(const s of [-1,1]){const t=new T.TubeGeometry(new T.CatmullRomCurve3(M17.P.map(q=>new T.Vector3(s*q[0],q[1],0))),34,M17.R,10,false);const u=t.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,0,0.1);L.push(t);}
  else for(const s of [-1,1]){const c=new T.CatmullRomCurve3((grande?[[0.345,1.14],[0.45,1.215],[0.565,1.19],[0.61,1.06],[0.565,0.92],[0.45,0.83],[0.33,0.775],[0.23,0.735]]:[[0.345,1.11],[0.41,1.165],[0.48,1.135],[0.487,1.03],[0.43,0.92],[0.365,0.845],[0.3,0.8]]).map(q=>new T.Vector3(s*q[0],q[1],0)));
    const t=new T.TubeGeometry(c,26,grande?0.028:0.026,8,false);{const u=t.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,0,0.1);}L.push(t);
    const r=new T.SphereGeometry(grande?0.045:0.04,10,8);r.translate(s*(grande?0.45:0.41),grande?1.225:1.17,0);{const u=r.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,0,0.1);}L.push(r);}/* il ricciolo in cima al manico */
  if(!mat.map){mat.map=_incisione1750(srgb);mat.needsUpdate=true;}
  const oro=new T.Mesh(_fondi1750(L),mat);oro.userData.oro1750=1;G.add(oro);
  /* zoccolo d'ebano lucido con la targhetta: un solo pezzo tornito */
  const ebano=new T.Color(0x2a1a12);if(x.lin)ebano.convertSRGBToLinear();const zo=new T.Mesh(new T.LatheGeometry([[0,0.1],[0.375,0.1],[0.38,0.112],[0.37,0.135],[0.35,0.15],[0.338,0.235],[0.325,0.255],[0,0.257]].map(q=>new T.Vector2(q[0]*(M17?0.72:1),q[1])),36),x.ebano||new T.MeshStandardMaterial({color:ebano,metalness:0.1,roughness:0.3,envMap:x.env||null,envMapIntensity:0.6}));G.add(zo);
  /* i nastri del club annodati ai manici: due code per lato, un solo pezzo a colori di vertice */
  if(x.nastri){const P=[],C=[],I=[],c1=new T.Color(x.nastri[0]),c2=new T.Color(x.nastri[1]||'#ffffff');if(x.lin){c1.convertSRGBToLinear();c2.convertSRGBToLinear();}let b=0;const lar=0.05,X=M17?(grande?0.47:0.43):grande?0.585:0.475,Y0=M17?(grande?1.08:1.01):1.05;
    for(const s of [-1,1])for(let k=0;k<2;k++){const c=k?c2:c1,L0=(k?0.42:0.5)*(M17?0.6:1);for(let i=0;i<=8;i++){const u=i/8,y=Y0-u*L0,on=Math.sin(u*7+k*2.1+s)*0.022*u,cx=s*(X-0.02+(k?0.028:-0.012)-u*0.02)+on,cz=(k?0.03:-0.012)+Math.cos(u*6+k)*0.03*u,tw=u*(k?0.5:-0.4);
        const om=0.78+0.22*Math.cos(u*9+k*2+s);for(const d of [-1,1]){P.push(cx+d*lar*0.5*Math.cos(tw),y-(i===8&&d>0?0.03:0),cz+d*lar*0.5*Math.sin(tw));C.push(c.r*om,c.g*om,c.b*om);}
        if(i<8)I.push(b+i*2,b+i*2+1,b+i*2+2,b+i*2+1,b+i*2+3,b+i*2+2);}b+=18;}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
    const nas=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));nas.userData.nastro1750=1;G.add(nas);}
  return G;}
/* il piatto dello scudetto, centrato nell'origine e rivolto a +z: raggio 0,60, spessore 0,07 */
function piatto1750(o){const T=THREE,x=o||{},G=new T.Group(),srgb=!!x.srgb,mat=x.mat||metallo1750({env:x.env});
  const pr=[[0,0.012],[0.2,0.014],[0.205,0.026],[0.222,0.03],[0.235,0.018],[0.4,0.004],[0.43,0.012],[0.44,0.03],[0.458,0.034],[0.47,0.02],[0.545,0.03],[0.565,0.046],[0.585,0.044],[0.6,0.02],[0.6,-0.02],[0.585,-0.04],[0.55,-0.036],[0.43,-0.02],[0,-0.012]];
  const g=new T.LatheGeometry(pr.map(q=>new T.Vector2(q[0],q[1])),64);{const p=g.attributes.position,u=g.attributes.uv,n=pr.length;for(let i=0;i<p.count;i++){const j=i%n,a=u.getX(i)*Math.PI*2;if(j>=11&&j<=16&&Math.round(u.getX(i)*64)%2){const k=0.978;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}/* il bordo godronato */
      u.setXY(i,0.5+p.getX(i)/1.24*(j>14?-1:1),0.5-p.getZ(i)/1.24);}g.computeVertexNormals();}
  g.rotateX(Math.PI/2);
  if(!mat.map){const c=document.createElement('canvas');c.width=c.height=512;const q=c.getContext('2d'),K=512/1.24,C=256;q.fillStyle='#ffffff';q.fillRect(0,0,512,512);
    const st=(cx,cy,r,col)=>{q.fillStyle=col;q.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.42:r;q.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}q.closePath();q.fill();};
    /* l'alloro inciso fra i due cordoni, la stella al centro, la corona di stelline sul bordo */
    for(const s of [-1,1])for(let k=0;k<15;k++){const a=Math.PI/2+s*(0.16+k*0.185),R=0.335*K,cx=C+Math.cos(a)*R,cy=C+Math.sin(a)*R;for(const e of [-1,1]){q.save();q.translate(cx+Math.cos(a)*e*13,cy+Math.sin(a)*e*13);q.rotate(a+s*Math.PI/2+e*s*0.55);q.fillStyle='#7a5a26';q.beginPath();q.ellipse(0,0,17,6.5,0,0,Math.PI*2);q.fill();q.strokeStyle='#e9d6a8';q.lineWidth=1.5;q.beginPath();q.moveTo(-14,0);q.lineTo(14,0);q.stroke();q.restore();}}
    st(C,C,62,'#6b4c1c');st(C,C,46,'#fff6da');for(let k=0;k<24;k++){const a=k*Math.PI/12;st(C+Math.cos(a)*0.507*K,C+Math.sin(a)*0.507*K,9,'#6b4c1c');}
    const t=new T.CanvasTexture(c);t.anisotropy=4;if(srgb)t.encoding=T.sRGBEncoding;mat.map=t;mat.needsUpdate=true;}
  const m=new T.Mesh(g,mat);m.userData.oro1750=1;G.add(m);return G;}
/* le forme vecchie restano a dire l'ingombro (presa, mani, appoggio) senza disegnarsi */
function sagoma1750(L){const m=new THREE.MeshBasicMaterial();m.visible=false;for(const o of L)if(o&&o.isMesh)o.material=m;return m;}
function presaCoppa192(o){let b=o.mani-o.presa;const mento=o.testa-0.30;
  if(b+o.alto>mento&&b+o.basso<o.testa){if(o.mani>=o.testa-0.35)b=o.testa+0.03-o.basso;else b=mento-o.alto;}return b;}
const SVIL178={expo:0.52};
/* guadagno di luce per scena (vedi sopra): tarato MISURANDO la luminanza media prima/dopo (docs/sviluppo/RAPPORTO-giro178.md) */
const LUCE178={intro:1,presentazione:2.3,parata:4.0,gala:2.2};/* regola: il guadagno piu' piccolo che lascia la luminanza media >= 90% di prima (misure cal1-cal3) */
function _marcaGLTF178(g){try{if(g&&g.scene)g.scene.traverse(o=>{const L=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
  for(const m of L){if(!m||!m.userData)continue;if(m.color)m.userData._g178=m.color.getHex();if(m.emissive)m.userData._ge178=m.emissive.getHex();}});}catch(_e){}}
function _linCol178(m,k,kg,kc,ks){const c=m[k];if(!c||!c.isColor)return;const u=m.userData||(m.userData={});const h=c.getHex();
  if(u[kc]===h)return;/* gia' portato in lineare da noi */
  if(u[kg]!==undefined&&u[kg]===h){u[kc]=h;return;}/* fattore glTF intatto: e' gia' lineare */
  if(ks)u[ks]='#'+c.getHexString();c.convertSRGBToLinear();u[kc]=c.getHex();}
function _linTex178(m,k){const t=m[k];if(!t||!t.isTexture||t.encoding!==THREE.LinearEncoding)return;const im=t.image;
  const ok=t.isCanvasTexture||(typeof HTMLCanvasElement!=='undefined'&&im instanceof HTMLCanvasElement)||(typeof HTMLImageElement!=='undefined'&&im instanceof HTMLImageElement)
    ||(typeof ImageBitmap!=='undefined'&&im instanceof ImageBitmap&&im._src1035!==undefined);/* [giro 1035] le mappe della testa ridotte (mappaTesta1035) sono ImageBitmap: senza questa riga restavano lette come lineari e i visi uscivano slavati (foto del primo tentativo) */
  if(!ok)return;t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;m.needsUpdate=true;}
function _linMat178(m){if(!m||m.isShaderMaterial||m.isRawShaderMaterial)return;
  /* materiali con shader modificato (folla a sagome del giro 147: i colori del club arrivano PER ISTANZA, non dal materiale): restano come
     in partita, dove nessuno li converte. MISURATO al primo giro: convertire la loro texture sbiancava il pubblico della presentazione. */
  if(m.onBeforeCompile&&m.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile&&!m.onBeforeCompile._g1741){if(m.userData)m.userData._c178=m.color?m.color.getHex():1;return;}_linCol178(m,'color','_g178','_c178','_s178');_linCol178(m,'emissive','_ge178','_ce178',null);_linTex178(m,'map');_linTex178(m,'emissiveMap');}
function sviluppoColore178(renderer,scene,opts){try{
  if(typeof window!=='undefined'&&window.__CPM_NO_G178_COLORE)return false;if(!renderer||!scene)return false;
  let luce=(opts&&opts.luce)||1;
  try{if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&window.__CPM_G178_LUCE&&opts&&window.__CPM_G178_LUCE[opts.nome])luce=+window.__CPM_G178_LUCE[opts.nome];}catch(_e){}/* solo banco di prova: taratura del guadagno */
  renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=SVIL178.expo;
  const pB=scene.onBeforeRender,pA=scene.onAfterRender,L=[],C2298={v:-1,l:null,s:null,giri:0,rifatti:0,diversi:0};
  scene.onBeforeRender=function(r,s,c,t){try{L.length=0;
      if(s.fog&&s.fog.color&&!s.fog._f178){s.fog.color.convertSRGBToLinear();s.fog._f178=1;}
      const visita=o=>{if(o.isLight){if(luce!==1){L.push(o,o.intensity);o.intensity*=luce;}return;}const m=o.material;if(!m)return;
        if(m.vertexColors&&o.geometry&&o.geometry.attributes&&o.geometry.attributes.color&&!(o.geometry.userData&&o.geometry.userData._v178)){/* colori per vertice (coriandoli): anch'essi sRGB, una volta */
          const A=o.geometry.attributes.color,a=A.array,f=v=>v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);
          /* [giro 516 · PO-737 «i presentatori sono spariti»] dal giro 403 (WebP, glTF-Transform) i GLB degli attori Rocketbox hanno i
             vertici INTERFOGLIATI: posizione, normale, colore, uv, ossa e pesi nello stesso array (passo 72 byte). Su un attributo interfogliato
             A.array e' l'array INTERO, e il ciclo qui sotto convertiva in lineare anche posizioni, normali e (letti come float) gli indici delle
             ossa: corpi schiacciati e sfrangiati. Si convertono solo le componenti del colore, vertice per vertice. Rosso __CPM_NO_G516. */
          if(A.isInterleavedBufferAttribute&&!(typeof window!=='undefined'&&window.__CPM_NO_G516)){if(a instanceof Float32Array){const G=['getX','getY','getZ','getW'],S=['setX','setY','setZ','setW'],k4=Math.min(4,A.itemSize);for(let i=0;i<A.count;i++)for(let k=0;k<k4;k++)A[S[k]](i,f(A[G[k]](i)));A.data.needsUpdate=true;}
            try{if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST){const w=(window.__CPM_G516=window.__CPM_G516||{interfogliati:0});w.interfogliati++;}}catch(_e){}}
          else if(a&&!(a instanceof Uint8Array)){for(let i=0;i<a.length;i++)a[i]=f(a[i]);A.needsUpdate=true;}(o.geometry.userData||(o.geometry.userData={}))._v178=1;}
        if(Array.isArray(m)){for(let i=0;i<m.length;i++)_linMat178(m[i]);}else _linMat178(m);};
      /* [giro 2298 · PO-2525, Antonio 25/12 01:44 «la fluidita' dei movimenti»] LA VISITA DEI COLORI NON RIPERCORRE PIU' TUTTA LA SCENA.
         Questa funzione girava s.traverse a ogni fotogramma su tutti i nodi (2.005 nella parata, quasi tutti ossa senza materiale):
         misurato a CPU x4 9 ms a fotogramma su 55 di JavaScript, il pezzo piu' caro dopo il disegno. Ora si tiene l'elenco dei soli
         oggetti con materiale o luce, nell'ordine della visita, e lo si rifa' quando la scena cambia forma (la versione _VER1338 di
         src/12 conta add/remove/clear di three: il gioco non tocca mai `children` a mano, giri 1338 e 2195). Colori, trame e luci si
         leggono dal vivo dagli oggetti dell'elenco: stessa conversione, stesso guadagno. Testimone window.__CPM_V2298[nome] {giri,
         rifatti, diversi: elenchi diversi da una visita completa, contati solo con __CPM_VERIFICA2298}. Rosso __CPM_NO_G2298 (= visita
         completa a ogni fotogramma). Guardiano npm run colori-2298. */
      if(!(typeof window!=='undefined'&&window.__CPM_NO_G2298)&&typeof _VER1338!=='undefined'){
        if(!C2298.l||C2298.v!==_VER1338||C2298.s!==s){const l=[];s.traverse(o=>{if(o.isLight||o.material)l.push(o);});C2298.l=l;C2298.v=_VER1338;C2298.s=s;C2298.rifatti++;}
        const l=C2298.l;for(let i=0;i<l.length;i++)visita(l[i]);C2298.giri++;
        if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST){const W=(window.__CPM_V2298=window.__CPM_V2298||{});
          if(window.__CPM_VERIFICA2298){const q=[];s.traverse(o=>{if(o.isLight||o.material)q.push(o);});if(q.length!==l.length||q.some((o,i)=>o!==l[i]))C2298.diversi++;}
          /* [giro 2483 · PO-2710] il testimone porta una COPIA dei conti, non C2298: C2298.s e C2298.l tenevano viva la scena chiusa (con il suo
             renderer) finche' un'altra scena dello stesso nome non la sostituiva. Rosso __CPM_NO_G2482 (= C2298 come prima). */
          const k2483=(opts&&opts.nome)||'?';if(window.__CPM_NO_G2482)W[k2483]=C2298;else{let t=W[k2483];if(!t||!t.t2483)t=W[k2483]={t2483:1,l:{length:0}};t.giri=C2298.giri;t.rifatti=C2298.rifatti;t.diversi=C2298.diversi;t.l.length=l.length;}}}
      else s.traverse(visita);}catch(_e){}
    if(pB)pB.call(this,r,s,c,t);};
  scene.onAfterRender=function(r,s,c){for(let i=0;i<L.length;i+=2)L[i].intensity=L[i+1];L.length=0;if(pA)pA.call(this,r,s,c);};
  try{if(typeof _CPM_TEST!=='undefined'&&_CPM_TEST){const w=(window.__CPM_G178=window.__CPM_G178||{});(w.scene=w.scene||[]).push({nome:(opts&&opts.nome)||'?',luce,expo:SVIL178.expo});}}catch(_e){}
  return true;}catch(_e){return false;}}
/* [giro 1029 · PO-1219, Antonio 16/12 10:15 «molte scene 3D, compresi gli highlights, hanno i giocatori o i personaggi 3D che si muovono
   sul posto senza alcun senso»] L'ATTESA HA LE GAMBE FERME. MISURATO (passi-partita-1029.mjs, partita vera, corpi accesi, 412x915): negli
   highlights il 26% del tempo dei corpi in scelta e il 21% in esito era «sul posto» (bacino fermo entro 0,15 in 1,5 s, un piede che fa
   0,25-0,57 di strada o si alza due volte), eroe compreso, sempre con la sola clip «idle» a peso pieno e la corsa a zero. Causa: la «idle»
   dei corpi CGTrader dura 8,2 s e piega ginocchia fino a 57° e caviglie fino a 36° (passetti e cambi d'appoggio). Ora, una volta al
   caricamento del pacchetto, le tracce di bacino e gambe (coscia, ginocchio, piede, punta, torsioni, appoggi ik) restano sul primo
   fotogramma, lo stesso della posa ferma di _fermo577: busto, braccia e testa respirano come prima, i piedi stanno a terra. Vale per tutte
   le scene che usano quella clip (partita, panchina, ingresso, cerimonie). Rosso __CPM_NO_G1029P = la idle di prima. */
const _GAMBE1029=/^(pelvis|thigh_[lr]|calf_[lr]|foot_[lr]|ball_[lr]|thigh_twist_01_[lr]|calf_twist_01_[lr]|ik_foot_root|ik_foot_[lr])\./;
/* [giro 1050 PO-1253, rosso __CPM_NO_G1050D] LE GAMBE DEL DISAPPUNTO SONO QUELLE DEL RIPOSO. Il giro 1029 le ferma sul PRIMO fotogramma
   del disappunto, che col bacino inchiodato del pacchetto (giro 73) e' una posa a gambe alzate: nella dissolvenza disappunto<->riposo
   un piede si alzava fino a 0,24 e strisciava 0,3 u senza un passo (eroe-gambe-1029, partita vera seme 11, al 36' e al 76'; 1,0 s nella
   7.999.417, 1,1-1,4 s dopo, soglia 1,0). Ora le tracce delle gambe del disappunto tengono il primo fotogramma di `idle` (la base dei
   gesti fatti da noi, _fermo577): idle e disappunto stanno in pacchetti diversi, quindi la base si ricorda dal primo che arriva. */
const _B1050={idle:null,dis:[]};
function _gambeRiposo1050(){try{if(!_B1050.idle||!_B1050.dis.length||(typeof window!=='undefined'&&(window.__CPM_NO_G1050D||window.__CPM_NO_G1029E)))return;
  _B1050.dis.splice(0).forEach(c=>{c.tracks.forEach(t=>{const v=_B1050.idle[t.name];if(!v||!_GAMBE1029.test(t.name)||v.length!==t.getValueSize()||t.values.length!==2*v.length)return;t.values.set(v,0);t.values.set(v,v.length);});c.userData1050=1;});}catch(_e){}}
/* [giro 1345 · PO-1572, Antonio 22/12 23:24 «Eroe passeggia sul posto senza senso in alcune scene 3d come scambio maglia e festeggiamenti»]
   I CORPI DI RISERVA HANNO LE GAMBE FERME COME QUELLI COMPLETI. Il giro 1029 fermava le gambe della idle solo nei pacchetti CGTrader. Quando
   sul telefono quei corpi non arrivano (rete lenta, caricamento fallito), la partita mostra il corpo «regular» con la sua idle
   (regular-anim-idle.glb: ginocchia 52-62 gradi, bacino 36 cm di lato): nello scambio di maglia e nella cerimonia i due giocatori
   «camminano» sul posto. Misurato col banco che rifiuta i corpi CGTrader (tmp-cer: 176 finestre sul posto nella cerimonia, 0 coi corpi completi).
   Stesse ossa (pelvis/thigh/calf/foot): la stessa correzione, ma senza toccare la posa di riposo del disappunto (_B1050), che resta
   quella dei corpi CGTrader. Rosso __CPM_NO_G1345. */
/* [giro 1347 PO-1574, il coordinatore 23/12: «i corpi di riserva nello scambio di maglia, braccia a T e busto bianco: quando i modelli
   completi tardano il giocatore li vede davvero»] MISURATO (corpo «regular» con la sua idle, CGTrader rifiutati): l'omero sta a 1-10 gradi
   dall'orizzontale per tutta la clip (riposo del corpo = T, la clip ci resta sopra di pochi gradi), sui cinque corpi in quadro. La posa ferma
   di riserva porta le braccia lungo i fianchi: omero ruotato nel suo asse locale z (sinistro 80, destro 68: il destro della clip parte gia'
   piu' basso) e gomito piegato di 15 gradi in avanti. Si tocca solo la idle di riserva: le altre clip «regular» muovono davvero le braccia.
   Rosso __CPM_NO_G1347. */
function _braccia1347(c){try{const Z=new THREE.Vector3(0,0,1),X=new THREE.Vector3(1,0,0),q=new THREE.Quaternion();let n=0;
  const R={upperarm_l:new THREE.Quaternion().setFromAxisAngle(Z,-80*Math.PI/180),upperarm_r:new THREE.Quaternion().setFromAxisAngle(Z,68*Math.PI/180),
    lowerarm_l:new THREE.Quaternion().setFromAxisAngle(X,15*Math.PI/180),lowerarm_r:new THREE.Quaternion().setFromAxisAngle(X,15*Math.PI/180)};
  c.tracks.forEach(t=>{const i=t.name.lastIndexOf('.');if(t.name.slice(i+1)!=='quaternion')return;const r=R[t.name.slice(0,i)];if(!r)return;
    for(let k=0;k<t.values.length;k+=4){q.fromArray(t.values,k).multiply(r).normalize();q.toArray(t.values,k);}n++;});
  c.userData1347=n;try{window.__CPM_BR1347=(window.__CPM_BR1347|0)+n;}catch(_e){}}catch(_e1347){}}
/* [giro 2151 · PO-2378, «mi raccomando alla naturalezza dei gesti, in particolare delle braccia...sembrano sempre un po' storte» (Antonio 24/12 08:40)]
   L'INDICE AL CIELO NON PASSA PIU' SULLA FRONTE. Nella clip `rohr-pointing-up-cheering` (parata, gavettone, autografi, festa) l'avambraccio sinistro fa il tergicristallo:
   due volte in 3,7 s la mano arriva a 15 cm dal centro della testa, il gomito va davanti al petto e l'avambraccio copre fronte e tempia (sembra che si asciughi il sudore).
   Il braccio ora resta nella parte buona della stessa clip, fra il punto con l'indice in alto e quello un po' aperto di lato (_ARCO2151, secondi della clip), avanti e
   indietro tre volte per giro, senza stacco quando la clip ricomincia. Corpo, testa e gambe sono la clip. Rosso __CPM_NO_G2151. Guardiano indice-2151. */
const _ARCO2151=[2.42,2.12];
function _indice2151(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2151)return 0;const c=((g&&g.animations)||[]).find(x=>x&&x.name==='rohr-pointing-up-cheering');if(!c||c.g2151)return 0;const[a,b]=(typeof window!=='undefined'&&window.__CPM_ARCO2151)||_ARCO2151,N=48,tm=[],da=[];let n=0;
  for(let i=0;i<=N;i++){tm.push(c.duration*i/N);da.push(a+(b-a)*(0.5-0.5*Math.cos(i/N*Math.PI*6)));}
  c.tracks=c.tracks.map(t=>{const _d=/((middle|ring|pinky)_0\d_l)\.quaternion$/.exec(t.name),_q=_d&&_POSA2021.d[_d[1]];if(_q){n++;return new THREE.QuaternionKeyframeTrack(t.name,[0,c.duration],_q.concat(_q));}/* nella clip il mignolo restava fuori e le altre dita mezze chiuse: ora la mano e' chiusa come nel pugno del giro 2021, solo l'indice e' teso */if(!/(clavicle_l|upperarm_l|lowerarm_l|hand_l|(upper|lower)arm_twist_01_l)\.quaternion$/.test(t.name)||t.times.length<3)return t;const I=t.createInterpolant(new Float32Array(4)),v=[];for(const x of da)v.push(...I.evaluate(x));n++;return new THREE.QuaternionKeyframeTrack(t.name,tm,v);});c.g2151=n;return n;}
/* [giro 2021 · PO-2248, seguito di «mi raccomando alla naturalezza dei gesti, in particolare delle braccia...sembrano sempre un po' storte» (Antonio 24/12 08:40)]
   IL PUGNO AL CIELO SI ALZA DAVVERO. Nella clip `rohr-fist-up-cheering` (festa nello spogliatoio, autografi, parata, tifosi, premi) la mano sinistra sta
   ferma accanto alla tempia, 1-7 cm sopra il centro della testa, col polso piegato e le dita ad artiglio: sembrava una mano davanti alla faccia. Al caricamento
   omero, avambraccio, mano e dita sinistre prendono una posa calcolata una volta sul corpo CGTrader (gomito in fuori, pugno 15 cm sopra il centro della testa e 33 di
   lato, palmo avanti, polso dritto) con tre spinte di 7 cm nei 3,7 s della clip. Il resto del corpo e' la clip. Rosso __CPM_NO_G2021. Guardiano pugno-2021. */
const _POSA2021={u:[[-0.332,0.119,-0.428,0.832],[-0.348,0.09,-0.442,0.822],[-0.379,0.029,-0.471,0.796],[-0.395,-0.003,-0.486,0.78]],f:[[-0.037,-0.398,-0.528,0.748],[-0.038,-0.374,-0.5,0.778],[-0.041,-0.32,-0.433,0.84],[-0.042,-0.287,-0.391,0.871]],d:{"index_01_l":[-0.009,0.005,0.752,0.659],"index_02_l":[-0.006,-0.008,0.79,0.614],"index_03_l":[0.007,-0.01,0.614,0.79],"middle_01_l":[0.006,0.001,0.749,0.663],"middle_02_l":[0.01,-0.003,0.806,0.592],"middle_03_l":[0.008,0.0,0.611,0.791],"ring_01_l":[0.024,-0.009,0.76,0.649],"ring_02_l":[0.033,0.0,0.786,0.618],"ring_03_l":[0.015,0.009,0.615,0.789],"pinky_01_l":[0.036,-0.018,0.72,0.692],"pinky_02_l":[0.055,0.003,0.789,0.613],"pinky_03_l":[0.031,0.008,0.614,0.789],"thumb_01_l":[0.361,0.365,0.1,0.853],"thumb_02_l":[0.078,0.144,0.306,0.937],"thumb_03_l":[0.085,0.164,0.244,0.951]}};
const _CORSA2154=[-0.8,3];
function _pugno2021(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2021)return 0;const c=((g&&g.animations)||[]).find(x=>x&&x.name==='rohr-fist-up-cheering');if(!c||c.g2021)return 0;const P=_POSA2021,tm=[],U=[],F=[];let n=0;
  if(typeof window!=='undefined'&&window.__CPM_NO_G2154)for(let i=0;i<=18;i++){const k=i%6,j=k<4?k:6-k;tm.push(c.duration*i/18);U.push(...P.u[j]);F.push(...P.f[j]);}
  else{/* [giro 2154 · PO-2381] la spinta era di 7 cm: sul pullman della parata il braccio sembrava fermo. Stessa strada, prolungata ai due capi (_CORSA2154, 0 e 1 = i capi di prima), salita piu' svelta della discesa. Rosso __CPM_NO_G2154 */
    const [lo,hi]=(typeof window!=='undefined'&&window.__CPM_CORSA2154)||_CORSA2154,N8=8,q=(A,t)=>{const v=A[0].map((x,i)=>x+(A[3][i]-x)*t),l=Math.hypot(...v);return v.map(x=>x/l);};
    for(let i=0;i<=3*N8;i++){const f=(i%N8)/N8,e=f<0.4?0.5-0.5*Math.cos(Math.PI*f/0.4):0.5+0.5*Math.cos(Math.PI*(f-0.4)/0.6),t=lo+(hi-lo)*e;tm.push(c.duration*i/(3*N8));U.push(...q(P.u,t));F.push(...q(P.f,t));}}
  const fissa=q=>[[0,c.duration],q.concat(q)],a=-65*Math.PI/360,N={upperarm_l:[tm,U],lowerarm_l:[tm,F],hand_l:fissa([Math.sin(a),0,0,Math.cos(a)])};for(const k in P.d)N[k]=fissa(P.d[k]);
  c.tracks=c.tracks.map(t=>{const m=/([a-z0-9_]+)\.quaternion$/.exec(t.name),v=m&&N[m[1]];if(!v)return t;n++;return new THREE.QuaternionKeyframeTrack(t.name,v[0],v[1]);});c.g2021=n;return n;}
/* [giro 3783 · PO-4010] LE POSE DI FESTA CHE SI LEGGONO MALE. Due clip usate da parata, gavettone, autografi, tifosi e falo'. MISURATO sul corpo CGTrader: `rohr-pointing-up-cheering` tiene
   UN SOLO braccio quasi dritto a 34-48 gradi con l'altro lungo il fianco, quasi fermo: di spalle e' un gesto che puo' essere frainteso; `rohr-hands-up-looking-up` rovescia la testa indietro
   di oltre 100 gradi contro i 32-43 delle altre feste, e di fronte il viso sparisce. Una volta, al caricamento: la prima alza i DUE pugni al cielo (la posa del giro 2021, i due lati alternati: in questo
   scheletro le rotazioni locali di destra e sinistra si specchiano da sole), la seconda tiene le braccia della clip e raddrizza collo e testa di 64 gradi, alla pari con le altre feste. I nomi delle clip restano, quindi
   vale in ogni scena. Rosso __CPM_NO_G3783. Guardiano festa-pose-3783. */
function _festa3783(g){if(typeof window!=='undefined'&&window.__CPM_NO_G3783)return 0;const A=(g&&g.animations)||[],Q=(c,N)=>{let n=0;c.tracks=c.tracks.map(t=>{const m=/([a-z0-9_]+)\.quaternion$/.exec(t.name),f=m&&N[m[1]];if(!f)return t;n++;return f(t);});return n;};let n=0;
  const c=A.find(x=>x&&x.name==='rohr-pointing-up-cheering');if(c&&!c.g3783){const P=_POSA2021,N={},q=(B,t)=>{const v=B[0].map((x,i)=>x+(B[3][i]-x)*t),l=Math.hypot(...v);return v.map(x=>x/l);},K=36,a=-65*Math.PI/360;
    for(const [s,f0] of [['l',0],['r',0.5]]){const tm=[],U=[],F=[];for(let i=0;i<=K;i++){const e=0.5-0.5*Math.cos((i/K*3+f0)*2*Math.PI),t=-0.6+2.6*e;tm.push(c.duration*i/K);U.push(...q(P.u,t));F.push(...q(P.f,t));}
      const metti=(T,V)=>t=>new THREE.QuaternionKeyframeTrack(t.name,T,V),fermo=v=>metti([0,c.duration],v.concat(v));N['upperarm_'+s]=metti(tm,U);N['lowerarm_'+s]=metti(tm,F);N['hand_'+s]=fermo([Math.sin(a),0,0,Math.cos(a)]);for(const k in P.d)N[k.replace(/_l$/,'_'+s)]=fermo(P.d[k]);}
    c.g3783=Q(c,N);n+=c.g3783;}
  const d=A.find(x=>x&&x.name==='rohr-hands-up-looking-up');if(d&&!d.g3783){const giu=gr=>{const r=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-gr*Math.PI/180),q=new THREE.Quaternion();return t=>{const V=Float32Array.from(t.values);for(let i=0;i<V.length;i+=4){q.fromArray(V,i).multiply(r).normalize();q.toArray(V,i);}return new THREE.QuaternionKeyframeTrack(t.name,Float32Array.from(t.times),V);};};
    d.g3783=Q(d,{neck_01:giu(30),head:giu(34)});n+=d.g3783;}
  return n;}
/* [giro 3198 · PO-3425] IL POLSO DI LATO. Misurato (braccia-censimento-3197): in 35 gesti su 147 la mano pende verso il mignolo o verso il pollice oltre quello che un polso vero concede
   (20 gradi verso il pollice, 30 verso il mignolo, AAOS; punta 67 in mx-soccer-trip). Una volta sola, al caricamento, ogni chiave della mano oltre 14 e 22 gradi si raccoglie dolcemente verso 22 e 32:
   gira solo la mano nel suo piano, polso e avambraccio fermi. Rosso __CPM_NO_G3198. */
function _lato3198(g){if(!g||!g.scene||(typeof window!=='undefined'&&window.__CPM_NO_G3198))return 0;const T=THREE,q=new T.Quaternion(),r=new T.Quaternion(),h=new T.Vector3(),w=new T.Vector3(),a=new T.Vector3();let n=0;
  const riposo=(k,nome)=>{const H=g.scene.getObjectByName('hand_'+k);let b=g.scene.getObjectByName(nome+k);if(!H||!b)return null;const v=new T.Vector3();while(b&&b!==H){v.multiply(b.scale).applyQuaternion(b.quaternion).add(b.position);b=b.parent;}return b?v:null;};
  for(const k of ['l','r']){const m=riposo(k,'middle_01_'),i=riposo(k,'index_01_'),p=riposo(k,'pinky_01_');if(!m||!i||!p)continue;const f=new T.Vector3(k==='l'?1:-1,0,0),W=i.sub(p);m.normalize();
    for(const c of g.animations||[]){const t=c&&c.tracks&&c.tracks.find(x=>x.name.replace(/^.*[/:]/,'')==='hand_'+k+'.quaternion');if(!t||t['g3198'])continue;let v=null;
      for(let j=0;j+3<t.values.length;j+=4){q.fromArray(v||t.values,j).normalize();h.copy(m).applyQuaternion(q);w.copy(W).applyQuaternion(q);w.addScaledVector(h,-w.dot(h));w.addScaledVector(f,-w.dot(f)).normalize();const d=Math.asin(Math.max(-1,Math.min(1,h.dot(w))))*57.29578;let z=d;
        if(d>14)z=14+8*(1-Math.exp(-(d-14)/8));else if(d<-22)z=-22-10*(1-Math.exp((d+22)/10));if(Math.abs(z-d)<0.05)continue;
        a.crossVectors(f,w).normalize();r.setFromAxisAngle(a,(z-d)/57.29578);q.premultiply(r).normalize();if(!v)v=Float32Array.from(t.values);q.toArray(v,j);n++;}
      if(v)t.values=v;t.g3198=1;}}
  return n;}
/* [giro 2980 · PO-3207, Antonio 26/12 «Mi raccomando alle braccia sembrano sempre un po' storte in tutte le scene»] LE MANI ALZATE SEGUONO L'AVAMBRACCIO.
   MISURATO sulle clip di festa (40 istanti, solo con la mano sopra la spalla): la mano e' piegata sul polso di 33-67 gradi per TUTTA la durata (mani al cielo 49 e 67,
   ondeggio 44 e 33, applauso alto 45 e 53): nessuno tiene i polsi cosi', nella foto della festa sembrano spezzati. Una volta al caricamento: fino a 12 gradi com'e',
   oltre resta 0,3 della piega (45 -> 22, 67 -> 28); omero, avambraccio e dita sono quelli della clip. Vale per ogni festa che usa queste clip: spogliatoio, curva,
   parata, premiazione, tifosi. Rosso __CPM_NO_G2980, guardiano polsi-festa-2980. */
const _CLIP2980=/^rohr-(goal-celebration-0[123]|clapping-hands-up|pointing-up-cheering|clap-twice-hand-up|hands-up-swaying|hands-up-looking-up)$/;
function _polsiFesta2980(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2980)return 0;const T=THREE,q=new T.Quaternion(),r=new T.Quaternion(),X=new T.Vector3(1,0,0),d=new T.Vector3(),e=new T.Vector3();let n=0;
  for(const c of (g&&g.animations)||[]){if(!c||c.g2980||!_CLIP2980.test(c.name))continue;c.g2980=1;
    for(const t of c.tracks){if(!/(^|[.:/])hand_[lr]\.quaternion$/.test(t.name))continue;const v=Float32Array.from(t.values);
      for(let i=0;i<v.length;i+=4){q.fromArray(v,i).normalize();d.copy(X).applyQuaternion(q);const a=d.angleTo(X),m=12/57.29578;if(a<=m)continue;const b=m+(a-m)*0.3;e.crossVectors(d,X);if(e.lengthSq()<1e-9)continue;r.setFromAxisAngle(e.normalize(),a-b);q.premultiply(r).toArray(v,i);}
      t.values=v;n++;}}
  return n;}
/* [giro 2285 · PO-2512 — rosso __CPM_NO_G2285] IL PASSO SI CHIUDE SENZA SCATTO. Camminata, corsa, corsa all'indietro e passi laterali hanno l'ultima chiave mezzo fotogramma prima di tornare alla prima:
   a ogni falcata tutto il corpo saltava quel mezzo fotogramma (misurato nella camminata: ginocchio 3,9 gradi, omero 2,5, il piede fa 27 cm in un passo contro 20). Si aggiunge la chiave di
   chiusura uguale alla prima, distante quanto serve alla velocita' delle chiavi vicine: la velocita' del piede non cambia, il ciclo si allunga di circa mezzo fotogramma. */
const _CICLI2285=['walk','running','jog-back','strafe-left','strafe-right'];
function _giunta2285(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2285)return 0;let fatti=0;for(const c of (g&&g.animations)||[]){if(!c||c._g2285||_CICLI2285.indexOf(c.name)<0)continue;c._g2285=1;const R=[],qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),ang=(v,i,j)=>qa.fromArray(v,i*4).normalize().angleTo(qb.fromArray(v,j*4).normalize());
    const D=c.duration;let pas=0;for(const t of c.tracks){const n=t.times.length;if(n<6||t.getValueSize()!==4||!/quaternion$/.test(t.name)||Math.abs(t.times[n-1]-D)>1e-3)continue;const v=t.values,vic=(ang(v,0,1)+ang(v,n-2,n-1))/2;if(vic>0.02){R.push(ang(v,n-1,0)/vic);pas=(t.times[n-1]-t.times[0])/(n-1);}}
    if(R.length<6||!(pas>0))continue;R.sort((a,b)=>a-b);const k=Math.min(1,R[R.length>>1]);if(k<0.05)continue;const fine=D+pas*k;
    for(const t of c.tracks){const n=t.times.length,z=t.getValueSize();if(n<2)continue;const T=new Float32Array(n+1),V=new Float32Array((n+1)*z);T.set(t.times);V.set(t.values);T[n]=fine;for(let i=0;i<z;i++)V[n*z+i]=t.values[i];t.times=T;t.values=V;}
    c.duration=fine;fatti++;}return fatti;}
/* [giro 2375 · PO-2602, Antonio 25/12 «ora concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)»] IL POLSO NON FRULLA.
   MISURATO (partita vera seme 601 scena 1, corpi accesi, mano destra rispetto al bacino per fotogramma): il compagno che corre vicino alla camera
   tiene la mano ferma 3-4 fotogrammi e poi la gira di 40-50 gradi in uno; chi aspetta fermo gira il polso di 19 gradi a fotogramma. Le regole
   dopo l'animazione (146, 1875, 1592, 2316) spente non lo cambiano: viene dalle chiavi delle clip. Velocita' massima della mano rispetto
   all'avambraccio nelle chiavi: corsa 673 gradi/s (mano destra), riposo 1235, rincorsa 461; corsetta, camminata, passi di lato 120-290.
   Qui, una volta al caricamento (nessun costo per fotogramma), nelle clip di riposo e di corsa le chiavi della mano si ammorbidiscono
   (media coi vicini 1/4·1/2·1/4, chiavi di capo ferme: il giro si chiude uguale) finche' la mano non supera 300 gradi/s, come nella corsetta.
   Avambraccio, gomito, busto e gambe restano quelli della clip. Testimone window.__CPM_G2375 {clip/mano:[prima,dopo,passate]} (solo cpmtest).
   Rosso window.__CPM_NO_G2375. Guardiano polsi-2375. */
const _CLIP2375=['idle','running','recovery-run'],_CAP2375=300;
function _polsi2375(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2375)return 0;let fatti=0;
  const W=(typeof _CPM_TEST!=='undefined'&&_CPM_TEST&&typeof window!=='undefined')?(window.__CPM_G2375=window.__CPM_G2375||{}):null;
  for(const c of (g&&g.animations)||[]){if(!c||c._g2375||_CLIP2375.indexOf(c.name)<0)continue;c._g2375=1;
    for(const t of c.tracks){if(!/(^|[.:/])hand_[lr]\.quaternion$/.test(t.name)||t.getValueSize()!==4)continue;const K=t.times.length;if(K<5)continue;const T=t.times;let v=Float32Array.from(t.values);
      const dt=(a,i,j)=>a[i*4]*a[j*4]+a[i*4+1]*a[j*4+1]+a[i*4+2]*a[j*4+2]+a[i*4+3]*a[j*4+3];
      const vel=a=>{let m=0;for(let i=1;i<K;i++){const d=T[i]-T[i-1];if(d>1e-5)m=Math.max(m,2*Math.acos(Math.min(1,Math.abs(dt(a,i,i-1))))*57.29578/d);}return m;};
      const v0=vel(v);let p=0;
      while(vel(v)>_CAP2375&&p<40){const w=Float32Array.from(v);for(let i=1;i<K-1;i++){let x=0,y=0,z=0,q=0;for(const [j,k] of [[i-1,0.25],[i,0.5],[i+1,0.25]]){const sg=dt(v,j,i)<0?-k:k;x+=sg*v[j*4];y+=sg*v[j*4+1];z+=sg*v[j*4+2];q+=sg*v[j*4+3];}const l=Math.hypot(x,y,z,q)||1;w[i*4]=x/l;w[i*4+1]=y/l;w[i*4+2]=z/l;w[i*4+3]=q/l;}v=w;p++;}
      if(p){t.values=v;fatti++;}if(W)W[c.name+'/'+t.name.replace(/^.*[.:/](hand_[lr])\.quaternion$/,'$1')]=[+v0.toFixed(0),+vel(v).toFixed(0),p];}}
  return fatti;}
function _idleCalmo1029(g,reg){if(typeof window!=='undefined'&&window.__CPM_NO_G1029P)return 0;const L=(g&&g.animations)||[];let n=0;
  const _e1029=!(typeof window!=='undefined'&&window.__CPM_NO_G1029E);/* [giro 1029, Antonio 16/12 23:19 «Perche' l'eroe muove sempre all'impazzata piedi e gambe?» «Anche dopo un cross o dopo un gol»] anche il DISAPPUNTO dell'eroe (mx-disappunto, «Golf Bad Shot») ha le gambe ferme: misurato (sonda-eroe-gambe-1029, partita vera) piedi a 0,3-0,5 di strada col bacino fermo, 6 s su 26 dell'esito. Mani alla testa e busto restano. Rosso __CPM_NO_G1029E */
  L.forEach(c=>{if(!c||!(c.name==='idle'||(!reg&&_e1029&&c.name==='mx-disappunto'))||c.userData1029)return;
    if(!reg&&c.name==='idle'&&!_B1050.idle){_B1050.idle={};c.tracks.forEach(t=>{if(_GAMBE1029.test(t.name)){const k=t.getValueSize();_B1050.idle[t.name]=Array.from(t.values.slice(0,k));}});}
    c.tracks=c.tracks.map(t=>{if(!_GAMBE1029.test(t.name)||t.times.length<3)return t;const k=t.getValueSize(),v=Array.from(t.values.slice(0,k));n++;return new t.constructor(t.name,[0,c.duration],v.concat(v));});c.userData1029=n;
    if(c.name==='mx-disappunto')_B1050.dis.push(c);
    if(reg&&c.name==='idle'&&!(typeof window!=='undefined'&&window.__CPM_NO_G1347))_braccia1347(c);});
  if(!reg)_gambeRiposo1050();
  try{if(typeof window!=='undefined'&&reg)window.__CPM_IDLE1345=n;}catch(_e){}
  try{if(typeof window!=='undefined'&&!reg)(window.__CPM_IDLE1029=window.__CPM_IDLE1029||[]).push(n);}catch(_e){}return n;}
/* [giro 1552 PO-1779 «prima apertura dei tester nuovi su rete lenta»] il sito pubblica accanto ai .glb la loro copia gzip
   (tools/build-dist.mjs, misura li') e l'elenco in window.__CPM_GZ1552. Qui si scarica la copia compressa (byte arrivati annotati per la
   barra, come prima) e la si apre con DecompressionStream: il lettore riceve esattamente i byte del .glb. Se il file compresso manca,
   arriva gia' aperto dalla rete o il browser non sa decomprimere, si torna al caricamento di prima. Banco e app di Play non hanno
   l'elenco: nulla cambia. Rosso window.__CPM_NO_G1552. Guardiano npm run gz-1552. */
function _gz1552(url){try{if(typeof window==='undefined'||window.__CPM_NO_G1552||typeof DecompressionStream!=='function'||typeof fetch!=='function')return null;
  const L=window.__CPM_GZ1552;if(!L||!L.length)return null;const n=u=>String(u).replace(/^\.\//,'');if(!_gz1552.s)_gz1552.s=new Set(L.map(n));
  return _gz1552.s.has(n(url))?url+'.gz':null;}catch(_e){return null;}}
/* [giro 3860 · PO-4087, Antonio 29/12 «ora spingi sul gioco!»] I MODELLI SI LEGGONO A TRATTI. Il corpo con la maglia porta 33 animazioni e 7.425 canali: il lettore li costruiva tutti in un compito solo e, un secondo dopo
   che «Continua» era apparso, la schermata restava ferma 0,34-0,40 s (sito, CPU x4). Ora le animazioni si costruiscono una dopo l'altra e ogni 12 ms il lettore lascia passare tocchi e disegno. Stesse animazioni,
   stesso ordine, stessi numeri. Rosso __CPM_NO_G3860, guardiano modelli-3860. */
let _MC3860=null;const _FILA3860=[];
function _respiro3860(){return new Promise(r=>{try{if(!_MC3860&&typeof MessageChannel!=='undefined'){_MC3860=new MessageChannel();_MC3860.port1.onmessage=()=>{const f=_FILA3860.shift();if(f)f();};}if(_MC3860){_FILA3860.push(r);_MC3860.port2.postMessage(0);return;}}catch(_e){}setTimeout(r,0);});}
function _tratti3860(ld){try{if(typeof window!=='undefined'&&window.__CPM_NO_G3860)return ld;ld.register(pr=>{const tutte=pr.getDependencies.bind(pr);let gia=null;
  pr.getDependencies=tipo=>{const D=tipo==='animation'&&pr.json.animations;if(!D||D.length<4)return tutte(tipo);if(gia)return gia;
    for(const d of D)for(const c of d.channels){const n=c.target.node!==undefined?c.target.node:c.target.id;if(n!==undefined)pr.getDependency('node',n);}/* i nodi si chiedono subito e nell'ordine di prima: da quello dipende l'ordine dei figli nell'albero */
    return gia=(async()=>{const o=[];await _respiro3860();let t=performance.now();for(let i=0;i<D.length;i++){o.push(await pr.getDependency('animation',i));if(performance.now()-t>12){await _respiro3860();t=performance.now();}}return o;})();};
  return {name:'tratti3860'};});}catch(_e){}return ld;}
/* [giro 3869 · PO-4096, Antonio 29/12 «deve essere veloce, stabile e di qualità il gioco»] UN FILE SENZA RISPOSTA NON FERMA LA PARTITA. Riprodotto col robot: se alla prima apertura la rete lascia a meta'
   qualche modello (la richiesta parte e non risponde piu', ne' dati ne' errore: capita passando da una rete all'altra), la promessa resta in cache in attesa per sempre e il 3D non si apre piu',
   fermo su «Si va in campo» all'80%. Chi perdeva il file con un errore invece lo richiedeva gia' (7.8.1). Ora chi tace per MUTO3869 secondi si abbandona e si richiede, fino a due volte. Una rete solo
   lenta non c'entra: ogni pezzo arrivato azzera il conto, e finche' arrivano altri file si aspetta fino a 25 s. Il conto va a battiti e non a orologio: un telefono fermo o l'app in secondo piano
   non lo fanno scattare. Rosso window.__CPM_NO_G3869, guardiano rete-muta-3869, testimone __CPM_W3869. */
const MUTO3869=6,_RETE3869={k:0};
function _g3869(){try{return typeof window!=='undefined'&&!window.__CPM_NO_G3869&&typeof fetch==='function'&&typeof AbortController==='function'&&/^https?:$/.test(location.protocol);}catch(_e){return false;}}
function _byte3869(url,onProg){let prova=0;const una=()=>new Promise((ok,ko)=>{const c=new AbortController();let mio=0,visto=0,zitto=0,k=_RETE3869.k,tutti=0;
    const iv=setInterval(()=>{if(document.hidden)return;if(mio!==visto){visto=mio;zitto=0;}else zitto++;if(k!==_RETE3869.k){k=_RETE3869.k;tutti=0;}else tutti++;
      if(zitto>=MUTO3869&&(tutti>=3||zitto>=25)){clearInterval(iv);const e=new Error('nessuna risposta: '+url);e.muto=true;ko(e);try{c.abort();}catch(_e){}}},1000);
    const passo=()=>{mio++;_RETE3869.k++;};
    fetch(url,prova?{signal:c.signal,cache:'no-store'}:{signal:c.signal}).then(r=>{passo();if(!r.ok)throw new Error('rete '+r.status+' '+url);if(!r.body)return r.blob();const tot=+r.headers.get('content-length')||0,rd=r.body.getReader(),P=[];let n=0;
      const giro=()=>rd.read().then(({done,value})=>{if(done)return new Blob(P);passo();P.push(value);n+=value.length;try{if(onProg)onProg({loaded:n,total:Math.max(tot,n)});}catch(_e){}return giro();});return giro();})
    .then(b=>{clearInterval(iv);ok(b);},e=>{clearInterval(iv);ko(e);});});
  const giro=()=>una().catch(e=>{if(!e||!e.muto||prova>=2)throw e;prova++;try{const W=window.__CPM_W3869||(window.__CPM_W3869={riprese:0,file:[]});W.riprese++;if(W.file.length<20)W.file.push(String(url).split('/').pop());}catch(_e){}return giro();});return giro();}
function _carica1552(url,onLoad,onProg,onErr){const ld=_tratti3860(new THREE.GLTFLoader());const gz=_gz1552(url),g38=_g3869();
  const intero=()=>{if(!g38){ld.load(url,onLoad,onProg,onErr);return;}_byte3869(url,onProg).then(b=>b.arrayBuffer()).then(ab=>{try{ld.parse(ab,THREE.LoaderUtils.extractUrlBase(url),onLoad,onErr);}catch(e){onErr(e);}},onErr);};
  if(!gz){intero();return;}
  (g38?_byte3869(gz,onProg):fetch(gz).then(r=>{if(!r.ok||!r.body)throw new Error('gz '+r.status);const tot=+r.headers.get('content-length')||0,rd=r.body.getReader(),P=[];let n=0;
    const giro=()=>rd.read().then(({done,value})=>{if(done)return;P.push(value);n+=value.length;try{if(onProg)onProg({loaded:n,total:Math.max(tot,n)});}catch(_e){}return giro();});
    return giro().then(()=>new Blob(P));}))
  .then(b=>b.slice(0,2).arrayBuffer().then(h=>{const u=new Uint8Array(h);return (u[0]===0x1f&&u[1]===0x8b)?new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b.arrayBuffer();}))
  .then(ab=>ab,()=>null).then(ab=>{if(!ab){intero();return;}
    try{(window.__CPM_GZ1552N=window.__CPM_GZ1552N||{})[url]=ab.byteLength;}catch(_e){}
    try{ld.parse(ab,THREE.LoaderUtils.extractUrlBase(url),onLoad,onErr);}catch(e){onErr(e);}});}
/* [giro 1611 · PO-1838, Antonio 23/12 «al movimento del braccio... in molte scene sembrano contorcersi»] LA CORSA NON SI FERMA A OGNI PASSO.
   Le clip del pacchetto dei corpi hanno la prima chiave a 1/24 di secondo, non a zero: quando il giro ricomincia la posa resta ferma 0,042 s
   e poi riparte di colpo. MISURATO (braccia-passi-1610, ritiro, passi di 1/30 s): braccia e gambe di chi corre fanno un fotogramma fermo e poi
   uno scatto di 11-14 gradi a ogni falcata (ogni 0,7 s). Nelle clip che girano in tondo (passo, corsa, passi di lato e all'indietro) il primo e
   l'ultimo fotogramma sono la stessa posa: si tolgono quei 0,042 s in testa. Le altre clip (gesti) non si toccano: i loro tempi di contatto
   sono tarati cosi'. Rosso window.__CPM_NO_G1611. */
function _giro1611(g){if(typeof window!=='undefined'&&window.__CPM_NO_G1611)return 0;let n=0;
  for(const c of (g&&g.animations)||[]){if(!/^(walk|jog|jogging|jog-back|running|recovery-run|strafe-left|strafe-right)$/.test(c.name))continue;
    let t0=Infinity;for(const t of c.tracks)t0=Math.min(t0,t.times[0]);if(!(t0>0.001&&t0<0.06))continue;
    for(const t of c.tracks)t.times=t.times.map(x=>x-t0);c.resetDuration();n++;}
  return n;}
/* [giro 1744 · PO-1971 «migliora tutti i dettagli 3D» — rosso __CPM_NO_G1744, guardiano piedi-1744] IL PIEDE E' PIATTO SUL PRATO.
   MISURATO (primi piani a 384 px, poi suola di ogni clip del pacchetto sul corpo): da fermi TUTTI i giocatori stavano sulle punte, col
   tallone 3 cm sopra il prato e la punta della scarpa 6-9 cm SOTTO (scarpino tagliato a meta' dal prato e dalla sua ombra). Non e' una
   posa: in 31 delle 33 clip del pacchetto dei corpi (idle, walk, header, pass...) l'osso del piede porta la stessa rotazione di troppo, 29 gradi a
   sinistra e 28 a destra, costante in ogni istante della idle: e' l'orientamento di riposo del vecchio scheletro, rimasto nel passaggio
   delle clip su questo corpo. Le clip di movimento vero (file po, po2, mixamo) non ce l'hanno (differenza punta-tallone fra -1,6 e +0,8 cm).
   Qui, una volta al caricamento, ogni chiave dei due piedi si moltiplica per la rotazione che riporta la suola piatta (_PIEDE1744, misurata
   sulla idle): walk da 8,0 cm di pendenza a 0,2, idle da 7,7 a 0,9, header da 8,0 a 0,1. Nessun costo per fotogramma. */
const _PIEDE1744={foot_l:[-0.00075,0.01270,0.25270,0.96746],foot_r:[-0.00132,0.02973,0.24350,0.96944]};
function _piede1744(g){if(typeof window!=='undefined'&&window.__CPM_NO_G1744)return 0;let n=0;const q=new THREE.Quaternion(),d=new THREE.Quaternion();
  for(const c of (g&&g.animations)||[]){if(!c||c._p1744||/^gk-(dive|block)$/.test(c.name))continue;/* queste due hanno il piede giusto */c._p1744=1;
    for(const t of c.tracks){const m=/(?:^|[/.])(foot_[lr])\.quaternion$/.exec(t.name);if(!m)continue;d.fromArray(_PIEDE1744[m[1]]).normalize();
      const v=t.values.slice();for(let i=0;i<v.length;i+=4)q.fromArray(v,i).multiply(d).normalize().toArray(v,i);t.values=v;n++;}}
  return n;}
/* [giro 1990 · PO-2217] RICERCHE VELOCI PER I RITOCCHI DEL CORPO, STESSO RISULTATO. Orlo (giro 1586) e colletto (giro 1817) guardavano, per ogni punto,
   tutti i vertici e tutti i triangoli della maglia. Ora i vertici stanno in ordine d'altezza e i triangoli in caselle attorno all'asse (2 mm d'altezza
   per 7,5 gradi): si guardano solo quelli che possono contare. Pesi e posizioni escono identici bit per bit. Rosso __CPM_NO_G1990 = ricerca intera.
   _vicino1990(coordinate, indici): il vertice piu' vicino; a pari distanza vince l'indice piu' basso, come nella ricerca intera. */
function _vicino1990(V,vs,lento){if(!lento)vs.sort((a,b)=>V[3*a+1]-V[3*b+1]||a-b);
  return (x,y,z)=>{let best=-1,bd=1e9;const prova=j=>{const a=V[3*j]-x,b=V[3*j+1]-y,c=V[3*j+2]-z,e=a*a+b*b+c*c;if(e<bd||(e===bd&&j<best)){bd=e;best=j;}};
    if(lento){for(const j of vs)prova(j);return best;}
    let lo=0,hi=vs.length;while(lo<hi){const m=(lo+hi)>>1;if(V[3*vs[m]+1]<y)lo=m+1;else hi=m;}
    let su=lo,giu=lo-1;for(;;){const ds=su<vs.length?V[3*vs[su]+1]-y:1e9,dg=giu>=0?y-V[3*vs[giu]+1]:1e9,d=Math.min(ds,dg);if(d>1e8||d*d>bd)return best;prova(ds<=dg?vs[su++]:vs[giu--]);}};}
/* _spicchi1990(asse, quote): `metti` mette un triangolo in tutte le caselle che tocca, con uno spicchio di margine per lato (largo o vicino all'asse: in
   tutti gli spicchi); `prendi` rende quelli che un raggio orizzontale uscito dall'asse puo' incontrare. Oltre le quote ci si ferma alla casella di bordo. */
function _spicchi1990(cx,cz,y0,y1){const PF=0.002,E=1e-5,NS=48,NF=Math.ceil((y1-y0)/PF)+1,C=new Map(),fa=y=>Math.max(0,Math.min(NF-1,Math.floor((y-y0)/PF))),sp=(x,z)=>Math.floor((Math.atan2(z,x)/(2*Math.PI)+0.5)*NS)%NS,vuoto=[];
  return {metti(t,ax,ay,az,bx,by,bz,dx,dy,dz){const a=fa(Math.min(ay,by,dy)-E),b=fa(Math.max(ay,by,dy)+E),s0=sp(ax-cx,az-cz),d1=(sp(bx-cx,bz-cz)-s0+NS*1.5)%NS-NS/2,d2=(sp(dx-cx,dz-cz)-s0+NS*1.5)%NS-NS/2,m0=Math.min(0,d1,d2)-1,m1=Math.max(0,d1,d2)+1,giro=m1-m0>NS/4;
      for(let k=a;k<=b;k++)for(let q=giro?0:m0;q<=(giro?NS-1:m1);q++){const c=k*NS+(giro?q:(s0+q+NS)%NS),l=C.get(c);if(l)l.push(t);else C.set(c,[t]);}},
    prendi(ux,uz,y){return C.get(fa(y)*NS+sp(ux,uz))||vuoto;}};}
/* testimone (solo col banco): tempo e impronta di cio' che un ritocco ha scritto */
function _impronta1990(nome,t0,A){const ms=performance.now()-t0;let h=2166136261;for(const q of A)for(let i=0;i<q.count;i++)for(const v of[q.getX(i),q.getY(i),q.getZ(i),q.itemSize>3?q.getW(i):0])h=Math.imul(h^Math.round(v*1e7),16777619)>>>0;(window.__CPM_G1990L=window.__CPM_G1990L||[]).push({nome,ms,h,punti:A[0].count});}
/* [giro 1586 · PO-1813 «macchie bianche sulle maglie» nella premiazione] MISURATO (premiazione forzata, corpi accesi, camera davanti al
   corpo): le punte bianche che salgono dall'orlo della maglia sono i PANTALONCINI che passano davanti (nascosti i pantaloncini, l'orlo e'
   dritto). Da fermi (posa del file) i pantaloncini stanno dentro la maglia (lod0 0 vertici fuori, lod1/lod2 4 fino a 1 cm), ma i due
   pezzi pesano su ossa diverse: l'orlo della maglia per il 60-68% sulle thigh_twist, la parte alta dei pantaloncini per il 60% sul pelvis.
   In posa le cosce spostano la maglia e non i pantaloncini, e un vertice fuori sul corpo leggero fa un triangolo bianco intero. Qui, una
   volta al caricamento, la parte dei pantaloncini coperta dalla maglia (da 3 mm sotto l'orlo) prende i pesi del vertice di maglia piu'
   vicino e sta almeno 12 mm dentro la maglia: si muove con la maglia e non la buca. Sotto l'orlo, dove si vedono, i pantaloncini non
   cambiano. Rosso __CPM_NO_G1586. */
function _orlo1586(scene){try{if(!scene||(typeof window!=='undefined'&&window.__CPM_NO_G1586))return 0;scene.updateMatrixWorld(true);let mossi=0;const v=new THREE.Vector3();
  const sh=[],pa=[];scene.traverse(o=>{if(!o.isSkinnedMesh||!o.geometry||!o.material||Array.isArray(o.material)||!o.skeleton)return;const n=o.material.name||'';if(n==='HyperShirt')sh.push(o);else if(n==='HyperShorts')pa.push(o);});
  for(const P of pa){const gp=P.geometry;if(gp.userData.orlo1586)continue;
    /* la maglia dello stesso livello: quella con lo stesso scheletro */
    const S=sh.find(m=>m.skeleton===P.skeleton)||sh.find(m=>m.skeleton.bones.length===P.skeleton.bones.length&&m.skeleton.bones.every((b,i)=>b.name===P.skeleton.bones[i].name));if(!S)continue;
    /* le misure (metri del file) valgono nello spazio del corpo: maglia e pantaloncini devono avere la stessa matrice (nel file la scena e' in centesimi) */
    if(!S.matrixWorld.elements.every((e,i)=>Math.abs(e-P.matrixWorld.elements[i])<1e-6))continue;
    const mapB=S.skeleton.bones.map(b=>{const j=P.skeleton.bones.findIndex(x=>x===b||x.name===b.name);return j;});if(mapB.some(j=>j<0))continue;
    const gs=S.geometry,SP=gs.attributes.position,SI=gs.attributes.skinIndex,SW=gs.attributes.skinWeight,n=SP.count,W=new Float32Array(n*3),_lento=typeof window!=='undefined'&&window.__CPM_NO_G1990,_t0=performance.now();const T3=gs.index?gs.index.array:Uint32Array.from({length:n},(_,i)=>i);
    for(let i=0;i<n;i++){v.fromBufferAttribute(SP,i);W[3*i]=v.x;W[3*i+1]=v.y;W[3*i+2]=v.z;}
    let mny=1e9;for(let i=1;i<W.length;i+=3)if(W[i]<mny)mny=W[i];let cx=0,cz=0,cn=0;for(let i=0;i<W.length;i+=3)if(W[i+1]<mny+0.1){cx+=W[i];cz+=W[i+2];cn++;}if(!cn)continue;cx/=cn;cz/=cn;
    const NB=36,hem=new Float32Array(NB).fill(1e9),bi=(x,z)=>{const t=Math.atan2(x-cx,z-cz);return Math.max(0,Math.min(NB-1,Math.floor((t+Math.PI)/(2*Math.PI)*NB)));};
    for(let i=0;i<W.length;i+=3){const k=bi(W[i],W[i+2]);if(W[i+1]<hem[k])hem[k]=W[i+1];}
    const PP=gp.attributes.position,PI_=gp.attributes.skinIndex,PW=gp.attributes.skinWeight;if(!PI_||!PW||!SI||!SW)continue;gp.userData.orlo1586=1;
    const vicino=_vicino1990(W,Array.from({length:n},(_,i)=>i),_lento),tutti=_lento?Array.from({length:T3.length/3},(_,i)=>3*i):null;let cas=null;/* giro 1990 */
    if(!_lento){let y0=1e9,y1=-1e9;for(let i=0;i<PP.count;i++){const y=PP.getY(i);y0=Math.min(y0,y);y1=Math.max(y1,y);}cas=_spicchi1990(cx,cz,y0,y1);for(let q=0;q<T3.length;q+=3){const a=3*T3[q],b=3*T3[q+1],c=3*T3[q+2];if(Math.max(W[a+1],W[b+1],W[c+1])>y0-0.001&&Math.min(W[a+1],W[b+1],W[c+1])<y1+0.001)cas.metti(q,W[a],W[a+1],W[a+2],W[b],W[b+1],W[b+2],W[c],W[c+1],W[c+2]);}}
    for(let i=0;i<PP.count;i++){v.fromBufferAttribute(PP,i);const k=bi(v.x,v.z),h=Math.min(hem[k],hem[(k+1)%NB],hem[(k+NB-1)%NB]);if(v.y<h-0.003)continue;
      const r=Math.hypot(v.x-cx,v.z-cz);let rin=1e9;const best=vicino(v.x,v.y,v.z);
      /* la maglia piu' vicina all'asse lungo la stessa direzione: raggio orizzontale dall'asse del busto, contro i triangoli della maglia
         (i vertici del corpo leggero sono radi: un vicinato di vertici sui fianchi restava vuoto) */
      if(r>1e-4){const ux=(v.x-cx)/r,uz=(v.z-cz)/r;for(const q of(cas?cas.prendi(ux,uz,v.y):tutti)){const i0=3*T3[q],i1=3*T3[q+1],i2=3*T3[q+2];
        const ex=W[i1]-W[i0],ey=W[i1+1]-W[i0+1],ez=W[i1+2]-W[i0+2],fx=W[i2]-W[i0],fy=W[i2+1]-W[i0+1],fz=W[i2+2]-W[i0+2];
        const px=0*fz-uz*fy,py=uz*fx-ux*fz,pz=ux*fy-0*fx,det=ex*px+ey*py+ez*pz;if(Math.abs(det)<1e-12)continue;const id=1/det;
        const sx=cx-W[i0],sy=v.y-W[i0+1],sz=cz-W[i0+2],uu=(sx*px+sy*py+sz*pz)*id;if(uu<0||uu>1)continue;
        const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex,vv=(ux*qx+0*qy+uz*qz)*id;if(vv<0||uu+vv>1)continue;const tt=(fx*qx+fy*qy+fz*qz)*id;if(tt>0.02&&tt<rin)rin=tt;}}
      if(best<0)continue;PI_.setXYZW(i,mapB[SI.getX(best)],mapB[SI.getY(best)],mapB[SI.getZ(best)],mapB[SI.getW(best)]);PW.setXYZW(i,SW.getX(best),SW.getY(best),SW.getZ(best),SW.getW(best));
      if(rin<1e9&&r>rin-0.012&&v.y>=h&&r>1e-4){const f=Math.max(0.5,(rin-0.012)/r);v.x=cx+(v.x-cx)*f;v.z=cz+(v.z-cz)*f;PP.setXYZ(i,v.x,v.y,v.z);}
      mossi++;}
    PP.needsUpdate=true;PI_.needsUpdate=true;PW.needsUpdate=true;if(typeof window!=='undefined'&&window.__CPM_G1990W)_impronta1990('orlo',_t0,[PP,PI_,PW]);try{gp.computeBoundingSphere();}catch(_eB){}}
  try{if(typeof window!=='undefined')window.__CPM_ORLO1586=(window.__CPM_ORLO1586|0)+mossi;}catch(_eW){}return mossi;}catch(_e){try{window.__CPM_ORLO1586E=String(_e);}catch(_){}return 0;}}
/* [giro 1740 · PO-1967, Antonio 24/12 «migliora tutti i dettagli 3D» (foto: buchi e macchie sulle maglie)] LA PELLE SOTTO I VESTITI NON SI
   DISEGNA. MISURATO da vicino (vicino-1740.mjs, partita e premiazione, corpi accesi): le chiazze di pelle su maniche, petto e pantaloncini
   sono cosce, braccia e collo del corpo che in posa passano davanti alla stoffa (pezzi diversi, ossa diverse; sui corpi leggeri un vertice
   fuori fa un triangolo intero). Quella pelle non si deve vedere mai: i triangoli tutti coperti (4 cm dentro l'orlo della manica, 2 cm
   sotto il colletto, 6 cm sopra l'orlo dei pantaloncini) escono dall'indice. Meno triangoli; la striscia che resta sotto l'orlo rientra di 1-3 cm. Collo e braccia una
   volta al caricamento; le cosce solo sui corpi in calzoncini (_cosce1740, dalla divisa): la tuta e l'abito ne fanno i pantaloni e se le
   riprendono intere (_cosce1740(corpo,true)). Misure in metri del file: i tre livelli hanno le stesse quote. Rosso __CPM_NO_G1740. */
const _G1740=new WeakMap();
function _g1740(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1740);}
function _taglia1740(g,sotto){const P=g.attributes.position,a=g.index&&g.index.array;if(!P||!a)return null;const c=new Uint8Array(P.count);for(let i=0;i<P.count;i++)c[i]=sotto(P.getX(i),P.getY(i),P.getZ(i))?1:0;
  const k=[];for(let t=0;t<a.length;t+=3)if(!(c[a[t]]&&c[a[t+1]]&&c[a[t+2]]))k.push(a[t],a[t+1],a[t+2]);return k.length<a.length?new a.constructor(k):null;}
/* la pelle che resta sotto la stoffa (il margine lungo l'orlo) rientra verso l'asse del pezzo: s cresce andando sotto, da s0 a s1 il rientro sale a `mm` metri */
function _rientra1740(P,s,s0,s1,mm){const B=0.03,C=new Map(),n=P.count;for(let i=0;i<n;i++){const k=Math.floor(s(i)/B);let c=C.get(k);if(!c)C.set(k,c=[0,0,0,0]);c[0]+=P.getX(i);c[1]+=P.getY(i);c[2]+=P.getZ(i);c[3]++;}
  let m=0;for(let i=0;i<n;i++){const v=s(i);const t=Math.min(1,(v-s0)/(s1-s0));if(!(t>0))continue;const c=C.get(Math.floor(v/B)),dx=c[0]/c[3]-P.getX(i),dy=c[1]/c[3]-P.getY(i),dz=c[2]/c[3]-P.getZ(i),d=Math.hypot(dx,dy,dz);if(d<0.02)continue;const q=t*mm/d;P.setXYZ(i,P.getX(i)+dx*q,P.getY(i)+dy*q,P.getZ(i)+dz*q);m++;}P.needsUpdate=true;return m;}
/* il collo sotto il colletto: vale per il collo del corpo e per le teste 470 (file a parte, che portano il loro collo: _teste470 lo chiama prima di montarle). Il profilo del colletto lo lascia _sotto1740 */
const _COL1740={sc:null};
/* [giro 1797 · PO-2024 «migliora tutti i dettagli 3D»] IL PALLONE FUORI DALLA PARTITA. Spot, scuola calcio, ritiro, spogliatoio, firma, bordo campo e video
   iniziale avevano ognuno il suo pallone: macchie tonde nere su una tela 2:1, schiacciate a clessidra verso i poli. Ora il disegno e' quello del pallone di
   gara (sei pannelli, cuciture, accento teal; stessa rotazione del cubo di _mkBallTex278 e _pelle1743), calcolato punto per punto sulla sfera, con l'incavo
   delle cuciture gia' ombreggiato. Una tela sola per tutte le scene; chi aggiunge un pallone usa questa. Null = ripiego sulla tela vecchia. Rosso __CPM_NO_G1797. */
let _telaPalla1797=null;
function _pallaTex1797(T){
  if(typeof window!=="undefined"&&window.__CPM_NO_G1797)return null;
  if(!_telaPalla1797){const W=512,H=256,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");if(!x)return null;
    const im=x.createImageData(W,H),D=im.data,B=[238,240,242],S=[34,41,54],A=[18,170,188],ca=Math.cos(0.6),sa=Math.sin(0.6),cb=Math.cos(0.45),sb=Math.sin(0.45);
    const p=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
    for(let j=0;j<H;j++){const lat=(0.5-(j+0.5)/H)*Math.PI,cl=Math.cos(lat),y0=Math.sin(lat);
      for(let i=0;i<W;i++){const lon=((i+0.5)/W)*2*Math.PI;let px=-Math.cos(lon)*cl,py=y0,pz=Math.sin(lon)*cl,t=px*ca-pz*sa;pz=px*sa+pz*ca;px=t;t=py*cb-pz*sb;pz=py*sb+pz*cb;py=t;
        const a=Math.abs(px),b=Math.abs(py),g=Math.abs(pz),m1=Math.max(a,b,g),m3=Math.min(a,b,g),m2=a+b+g-m1-m3,d=m1-m2;
        const cu=1-p(0.036,0.052,d),ac=Math.max(1-p(0.29,0.31,m1-m3),(1-p(0.013,0.027,Math.abs(d-0.17)))*p(0.05,0.30,m3)),om=0.80+0.20*p(0.045,0.15,d),o=(j*W+i)*4;
        for(let k=0;k<3;k++)D[o+k]=((B[k]+(A[k]-B[k])*ac)*om)*(1-cu)+S[k]*cu;
        D[o+3]=255;}}
    x.putImageData(im,0,0);_telaPalla1797=c;}
  const t=new T.CanvasTexture(_telaPalla1797);t.anisotropy=4;t.name="palla1797";return t;}
function _collo1740(g){const sc=_COL1740.sc;if(!g||!sc||!_g1740()||g.userData.sotto1740)return 0;g.userData.sotto1740=1;const cz=-0.03,ix=_taglia1740(g,(x,y,z)=>sc(x,y,z)>0.02);let tolti=0;if(ix){tolti=(g.index.count-ix.length)/3;g.setIndex(new THREE.BufferAttribute(ix,1));}
  const Q=g.attributes.position,v=[];for(let i=0;i<Q.count;i++)v.push(sc(Q.getX(i),Q.getY(i),Q.getZ(i)));
  /* il collo rientra in piano verso il suo asse. Il vertice sepolto oltre 2 cm (spalle, petto: sul dettaglio 2 i triangoli scendono 8-10 cm) va sotto il vertice del collo piu' vicino, dentro la
     colonna, coi SUOI pesi: coi pesi della spalla, spostato, usciva dalla maglia appena il braccio si muoveva */
  /* [giro 1795 PO-2022] IL COLLO FINIVA NEL VUOTO: rientrava di 28 mm e si fermava 2 cm sotto il colletto, e da poco sopra si vedevano l'orlo strappato del collo, la fodera e chiazze piu' chiare (la trama
     del petto). Ora rientra di 10 mm, scende dritto 5,5 cm dentro la maglia e porta giu' il colore del bordo. Rosso __CPM_NO_G1795 */
  const lungo=!(typeof window!=='undefined'&&window.__CPM_NO_G1795),UV=g.attributes.uv;
  const SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,su=[];for(let i=0;i<Q.count;i++)if(v[i]<=0.02&&v[i]>-0.03)su.push(i);const X=new Float32Array(Q.count*3);for(let i=0;i<Q.count;i++){X[i*3]=Q.getX(i);X[i*3+1]=Q.getY(i);X[i*3+2]=Q.getZ(i);}
  /* la cima del petto e' un pezzo a parte con la sua trama (tinta unita, piu' chiara): dove spunta dal colletto prende il colore del collo accanto, dallo stesso lato della cucitura */
  let lato=null;if(lungo&&UV&&g.index){const I=g.index;lato=new Float32Array(Q.count);for(let t=0;t<I.count;t+=3){const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2),m=X[a*3]+X[b*3]+X[c*3];lato[a]+=m;lato[b]+=m;lato[c]+=m;}
    const don=[],pet=[];for(let i=0;i<Q.count;i++){if(!lato[i]||v[i]<-0.07||Math.hypot(X[i*3],X[i*3+2]-cz)>0.13)continue;const t=UV.getY(i);if(t<0.25)don.push(i);else if(t>0.75)pet.push(i);}
    if(don.length>20)for(const i of pet){let b=1e9,k=-1;for(const j of don){if((lato[j]>0)!==(lato[i]>0))continue;const d=(X[j*3]-X[i*3])**2+(X[j*3+1]-X[i*3+1])**2+(X[j*3+2]-X[i*3+2])**2;if(d<b){b=d;k=j;}}if(k>=0){UV.setXY(i,UV.getX(k),UV.getY(k));}}}
  /* [giro 1994 · PO-2221] LA STRISCIA CHIARA AI LATI DEL COLLO: li' la pelle che scende verso la spalla guarda in su e prendeva tutta la luce del cielo, pur stando dentro il colletto. Vicino al bordo
     (da 5 cm sopra) la sua direzione si raddrizza come quella del collo: niente cielo, prende l'ombra del resto. Solo le direzioni per la luce, nessun punto spostato. Rosso __CPM_NO_G1994 */
  const NN=g.attributes.normal;if(NN&&!(typeof window!=='undefined'&&window.__CPM_NO_G1994)){let n94=0;for(let i=0;i<Q.count;i++){const x=NN.getX(i),y=NN.getY(i),z=NN.getZ(i),a=X[i*3],b=X[i*3+2]-cz,d=Math.hypot(a,b);if(!(y>0.05)||d>0.13||d<0.02)continue;let w=Math.min(1,Math.max(0,(v[i]+0.05)/0.035));w=w*w*(3-2*w);if(!w)continue;
      const l=Math.hypot(x,z)||1,Y=y*(1-w)-0.25*w*Math.min(1,y/0.4),h=Math.sqrt(Math.max(0,1-Y*Y))/l;NN.setXYZ(i,x*h,Y,z*h);n94++;}NN.needsUpdate=true;try{window.__CPM_LUCE1994=(window.__CPM_LUCE1994|0)+n94;}catch(_eW){}}
  for(let i=0;i<Q.count;i++){if(!(v[i]>0.003))continue;let k=i;if(v[i]>0.02&&su.length){let b=1e9;for(const j of su){if(lato&&lato[j]&&(lato[j]>0)!==(lato[i]>0))continue;const d=(X[j*3]-X[i*3])**2+(X[j*3+1]-X[i*3+1])**2+(X[j*3+2]-X[i*3+2])**2;if(d<b){b=d;k=j;}}
      if(SI&&SW){SI.setXYZW(i,SI.getX(k),SI.getY(k),SI.getZ(k),SI.getW(k));SW.setXYZW(i,SW.getX(k),SW.getY(k),SW.getZ(k),SW.getW(k));}}
    const x=X[k*3],z=X[k*3+2]-cz,r=Math.hypot(x,z);if(r<0.03)continue;const t=Math.min(1,(v[i]-0.003)/0.017),q=1-Math.min(0.5,t*(lungo?0.010:0.028)/r);Q.setXYZ(i,x*q,k===i?X[i*3+1]:X[k*3+1]+v[k]-(lungo?0.055:0.02),z*q+cz);if(lungo&&k!==i&&UV)UV.setXY(i,UV.getX(k),UV.getY(k));}
  /* [giro 3070 · PO-3297] LE PUNTE NERE SULLA GOLA: la testa preparata in anticipo (Home, disco) si calcola prima che arrivi la maglia, quindi coi punti di prima di questo taglio: il collo restava
     strappato sopra il colletto e si vedeva la fodera. Qui si ricorda di quanto scende ogni punto, e _chioma470 (src/16) lo applica alle teste che non lo hanno. E i punti doppi della cucitura
     prendono gli stessi pesi: a testa girata si aprivano di un decimo di millimetro (puntini scuri in fila sulla gola). Rosso __CPM_NO_G3070 */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G3070)){const mi=[],mx=[];for(let i=0;i<Q.count;i++){const a=Q.getX(i),b=Q.getY(i),c=Q.getZ(i);if(Math.abs(a-X[i*3])+Math.abs(b-X[i*3+1])+Math.abs(c-X[i*3+2])>1e-6){mi.push(i);mx.push(X[i*3],X[i*3+1],X[i*3+2],a,b,c);}}
    g.userData.sceso3070={i:new Uint32Array(mi),p:new Float32Array(mx)};
    if(SI&&SW){const V=new Map();let s70=0;for(let i=0;i<Q.count;i++){const c=Math.round(X[i*3]*1e5)+','+Math.round(X[i*3+1]*1e5)+','+Math.round(X[i*3+2]*1e5),j=V.get(c);if(j===undefined){V.set(c,i);continue;}
        if(v[i]>0.02)continue;/* i sepolti hanno gia' i pesi del punto sotto cui scendono */SI.setXYZW(i,SI.getX(j),SI.getY(j),SI.getZ(j),SI.getW(j));SW.setXYZW(i,SW.getX(j),SW.getY(j),SW.getZ(j),SW.getW(j));s70++;}g.userData.sceso3070.saldati=s70;}}
  if(SI&&SW){SI.needsUpdate=true;SW.needsUpdate=true;}if(lungo&&UV)UV.needsUpdate=true;Q.needsUpdate=true;
  /* [giro 2023 · PO-2250] IL TRIANGOLO SCURO SUL COLLO (portiere, compagni, avversari): sul collo alleggerito qualche triangolino resta girato al contrario delle direzioni dei suoi vertici, e la
     pelle, che si disegna sulle due facce, li' prendeva la luce da dentro. Si rigira: stessi punti, stessa forma. Rosso __CPM_NO_G2023 */
  if(NN&&g.index&&!(typeof window!=='undefined'&&window.__CPM_NO_G2023)){const I=g.index;let n23=0;for(let t=0;t<I.count;t+=3){const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2);if(Math.max(v[a],v[b],v[c])<-0.09||Math.max(Math.hypot(X[a*3],X[a*3+2]-cz),Math.hypot(X[b*3],X[b*3+2]-cz),Math.hypot(X[c*3],X[c*3+2]-cz))>0.145)continue;
      const x=Q.getX(a),y=Q.getY(a),z=Q.getZ(a),e=Q.getX(b)-x,f=Q.getY(b)-y,h=Q.getZ(b)-z,p=Q.getX(c)-x,q=Q.getY(c)-y,r=Q.getZ(c)-z,A=f*r-h*q,B=h*p-e*r,C=e*q-f*p;
      if(A*(NN.getX(a)+NN.getX(b)+NN.getX(c))+B*(NN.getY(a)+NN.getY(b)+NN.getY(c))+C*(NN.getZ(a)+NN.getZ(b)+NN.getZ(c))<0){I.setX(t+1,c);I.setX(t+2,b);n23++;}}
    if(n23)I.needsUpdate=true;try{(window.__CPM_COLLO2023=window.__CPM_COLLO2023||[]).push([Q.count,n23]);}catch(_eR){}}
  return tolti;}
/* [giro 1742 PO-1969] LE CUCITURE DEL BUSTO SI CHIUDONO. La maglia e' in quattro pannelli coi vertici della cucitura diversi (sul dettaglio 2 un lato
   ha un bordo solo di 25 cm, l'altro due): in posa i due bordi si aprono di qualche millimetro. I vertici di faccia (entro 7 mm) prendono posto, pesi e luce
   comuni; quelli che cadono a meta' del bordo dell'altro pannello prendono posto e pesi di quel punto. Cosi' i due bordi si muovono insieme. */
function _cuci1742(g){const P=g.attributes.position,I=g.index,N=g.attributes.normal,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight;if(!P||!I||!N||!SI||!SW)return 0;
  const E=new Map(),K=(a,b)=>a<b?a*65536+b:b*65536+a;for(let t=0;t<I.count;t+=3)for(let k=0;k<3;k++){const q=K(I.getX(t+k),I.getX(t+(k+1)%3));E.set(q,(E.get(q)||0)+1);}
  const ok=i=>{const x=P.getX(i),y=P.getY(i),z=P.getZ(i)+0.015;return y>0.93&&y<1.46&&Math.abs(x)<0.2&&(x*N.getX(i)+z*N.getZ(i))/(Math.hypot(x,z)||1)>0.3;},B=[],V=new Map();for(const [q,n] of E){if(n!==1)continue;const a=Math.floor(q/65536),b=q%65536;if(!ok(a)||!ok(b))continue;B.push([a,b]);for(const [u,w] of [[a,b],[b,a]]){if(!V.has(u))V.set(u,new Set());V.get(u).add(w);}}
  const xyz=i=>[P.getX(i),P.getY(i),P.getZ(i)],D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
  const mescola=(v,a,b,t)=>{const p=xyz(a),q=xyz(b),W=new Map();for(const [i,f] of [[a,1-t],[b,t]])for(const m of ['getX','getY','getZ','getW']){const w=SW[m](i)*f;if(w>0)W.set(SI[m](i),(W.get(SI[m](i))||0)+w);}
    const L=[...W].sort((x,y)=>y[1]-x[1]).slice(0,4);while(L.length<4)L.push([0,0]);const S=L.reduce((x,y)=>x+y[1],0)||1;const n=[N.getX(a)*(1-t)+N.getX(b)*t,N.getY(a)*(1-t)+N.getY(b)*t,N.getZ(a)*(1-t)+N.getZ(b)*t],h=Math.hypot(...n)||1;return {v,n:n.map(x=>x/h),p:p.map((x,k)=>x*(1-t)+q[k]*t),i:L.map(x=>x[0]),w:L.map(x=>x[1]/S)};};
  const metti=L=>{for(const m of L){P.setXYZ(m.v,...m.p);N.setXYZ(m.v,...m.n);SI.setXYZW(m.v,...m.i);SW.setXYZW(m.v,...m.w);}};let n=0;const fatti=new Set(),cop=[];
  for(const v of V.keys()){if(fatti.has(v))continue;let b=-1,bd=0.007;for(const u of V.keys()){if(u===v||fatti.has(u)||V.get(v).has(u))continue;const d=D(xyz(u),xyz(v));if(d<bd){bd=d;b=u;}}if(b<0)continue;fatti.add(v);fatti.add(b);const m=mescola(v,v,b,0.5);cop.push(m,Object.assign({},m,{v:b}));n+=2;}
  metti(cop);const mez=[];for(const v of V.keys()){if(fatti.has(v))continue;const c=xyz(v);let best=null;for(const [a,b] of B){if(a===v||b===v)continue;const p=xyz(a),q=xyz(b),d=q.map((x,k)=>x-p[k]),l=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];if(l<1e-8)continue;const t=((c[0]-p[0])*d[0]+(c[1]-p[1])*d[1]+(c[2]-p[2])*d[2])/l;if(t<0.03||t>0.97)continue;const e=D(c,p.map((x,k)=>x+t*d[k]));if(e<0.007&&(!best||e<best.e))best={a,b,t,e};}
    if(best){mez.push(mescola(v,best.a,best.b,best.t));n++;}}
  metti(mez);if(n)P.needsUpdate=N.needsUpdate=SI.needsUpdate=SW.needsUpdate=true;return n;}
/* [giro 1745 PO-1972] I BUCHI DEI CORPI ALLEGGERITI. I livelli 1 e 2 (compagni, avversari) sono stati ridotti pannello per pannello: lungo i tagli della trama i due lati non
   combaciano e restano aperture vere, da cui si vede l'interno o il prato (una stella sul collo dello scarpino, una fessura lunga il polpaccio, i palmi delle mani). Il livello 0
   dell'eroe non ne ha. Si seguono i bordi aperti (vertici uguali entro 0,1 mm), ogni giro chiuso si riempie coi triangoli di area totale minima; ogni triangolo prende il
   colore di un suo vertice. Solo gambe sotto l'orlo dei calzoncini e mani: gli altri bordi (maniche, collo, orli) sono aperture vere. Una volta al caricamento. */
function _tappa1745(g,dentro,mm){const P=g.attributes.position,I=g.index;if(!P||!I||g.userData.tappa1745)return 0;g.userData.tappa1745=1;const n=P.count,id=new Int32Array(n),W=new Map(),X=[];
  for(let i=0;i<n;i++){const k=Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4);let w=W.get(k);if(w===undefined){w=X.length;W.set(k,w);X.push([P.getX(i),P.getY(i),P.getZ(i),i]);}id[i]=w;}
  const N=X.length,E=new Map();for(let t=0;t<I.count;t+=3)for(let k=0;k<3;k++){const q=id[I.getX(t+k)]*N+id[I.getX(t+(k+1)%3)];E.set(q,(E.get(q)||0)+1);}
  const S=new Map();for(const [q,c] of E){const a=Math.floor(q/N),b=q%N;if(a===b||c<=(E.get(b*N+a)||0))continue;if(!S.has(b))S.set(b,[]);S.get(b).push(a);}
  const giri=[];for(const s of [...S.keys()])while(S.get(s).length){const via=[s];let c=s;while(S.has(c)&&S.get(c).length){c=S.get(c).pop();const j=via.indexOf(c);if(j>=0){giri.push(via.splice(j,via.length-j,c));}else via.push(c);}}
  const area=(a,b,c)=>{const A=X[a],B=X[b],C=X[c],u=B[0]-A[0],v=B[1]-A[1],w=B[2]-A[2],p=C[0]-A[0],q=C[1]-A[1],r=C[2]-A[2];return Math.hypot(v*r-w*q,w*p-u*r,u*q-v*p)/2;},lun=(a,b)=>Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1],X[a][2]-X[b][2]);
  /* il dritto del triangolo dove guardano le luci dei suoi vertici: di rovescio il materiale a due facce lo disegnerebbe in ombra */
  const M=g.attributes.normal,verso=(a,b,c)=>{if(!M)return true;const A=X[a],B=X[b],C=X[c],u=B[0]-A[0],v=B[1]-A[1],w=B[2]-A[2],p=C[0]-A[0],q=C[1]-A[1],r=C[2]-A[2];let x=0,y=0,z=0;for(const i of [A[3],B[3],C[3]]){x+=M.getX(i);y+=M.getY(i);z+=M.getZ(i);}return (v*r-w*q)*x+(w*p-u*r)*y+(u*q-v*p)*z>=0;};
  const T=[];for(const L of giri){const m=L.length;if(m<3||m>90||!L.some(i=>dentro(X[i])))continue;const C=new Float64Array(m*m),K=new Int16Array(m*m);
    for(let d=2;d<m;d++)for(let i=0;i+d<m;i++){const j=i+d;let b=Infinity,bk=i+1;for(let k=i+1;k<j;k++){const c=C[i*m+k]+C[k*m+j]+area(L[i],L[k],L[j]);if(c<b){b=c;bk=k;}}C[i*m+j]=b;K[i*m+j]=bk;}
    const pila=[[0,m-1]];while(pila.length){const [i,j]=pila.pop();if(j-i<2)continue;const k=K[i*m+j],a=L[i],b=L[k],c=L[j];pila.push([i,k],[k,j]);if(!(dentro(X[a])&&dentro(X[b])&&dentro(X[c])))continue;if(2*area(a,b,c)/Math.max(lun(a,b),lun(b,c),lun(c,a),1e-9)<mm)continue;T.push(verso(a,b,c)?[X[a][3],X[b][3],X[c][3]]:[X[a][3],X[c][3],X[b][3]]);}}
  if(!T.length)return 0;
  /* il colore si prende DENTRO il pannello (un quarto verso il centro del suo triangolo piu' grande): sul bordo della trama c'e' il fondo scuro */
  const U=g.attributes.uv,Q=new Map();if(U){const cerco=new Set(T.map(t=>t[0])),big=new Map();for(let t=0;t<I.count;t+=3){const q=[0,1,2].map(k=>I.getX(t+k)),u=q.map(i=>U.getX(i)),v=q.map(i=>U.getY(i)),ar=Math.abs((u[1]-u[0])*(v[2]-v[0])-(u[2]-u[0])*(v[1]-v[0]));for(let k=0;k<3;k++)if(cerco.has(q[k])&&ar>(big.get(q[k])||0)){big.set(q[k],ar);const cu=(u[0]+u[1]+u[2])/3,cv=(v[0]+v[1]+v[2])/3;Q.set(q[k],[u[k]*0.75+cu*0.25,v[k]*0.75+cv*0.25]);}}}
  for(const k in g.attributes){const A=g.attributes[k],z=A.itemSize;V=A.isInterleavedBufferAttribute?A.data:A,Z=V.stride||z,F=A.offset||0,D=new V.array.constructor((n+T.length*3)*z);let o=0;const copia=i=>{for(let j=0;j<z;j++)D[o++]=V.array[i*Z+F+j];};for(let i=0;i<n;i++)copia(i);for(const t of T)for(const v of t){const q=k==='uv'&&Q.get(t[0]);if(q){D[o++]=q[0];D[o++]=q[1];}else copia(k==='uv'?t[0]:v);}g.setAttribute(k,new THREE.BufferAttribute(D,z,A.normalized));}
  const J=new (n+T.length*3>65535?Uint32Array:Uint16Array)(I.count+T.length*3);J.set(I.array.subarray(0,I.count));for(let i=0;i<T.length*3;i++)J[I.count+i]=n+i;g.setIndex(new THREE.BufferAttribute(J,1));return T.length;}
/* [giro 1745] I DUE LATI DELLO STESSO TAGLIO DIVENTANO UNO. Riempire non basta: un lato ha un vertice dove l'altro ha un lato lungo e dritto, e quando la gamba si piega il vertice
   va dove dicono i suoi pesi, il lato lungo no: dietro al polpaccio si riapriva una fessura di un centimetro. Qui il lato lungo si spezza in quel punto e il vertice nuovo prende posto e
   pesi di quello di fronte (la trama resta la sua): i due lati si muovono insieme. Prima si uniscono i vertici di fronte quasi uguali. Tocca solo i bordi aperti sotto il ginocchio. */
function _salda1745(g,opz){const z46=opz||null,P0=g.attributes.position,I0=g.index;if(!P0||!I0||g.userData.salda1745)return 0;g.userData.salda1745=1;const nomi=Object.keys(g.attributes),A={},Z={};
  for(const k of nomi){const q=g.attributes[k],z=Z[k]=q.itemSize,V=q.isInterleavedBufferAttribute?q.data:q,st=V.stride||z,of=q.offset||0,D=A[k]=new Array(q.count*z);for(let i=0;i<q.count;i++)for(let j=0;j<z;j++)D[i*z+j]=V.array[i*st+of+j];}
  const P=A.position,I=Array.from(I0.array.subarray(0,I0.count)),ch=i=>((Math.round(P[3*i]*1e4)+20000)*40000+Math.round(P[3*i+1]*1e4)+10000)*40000+Math.round(P[3*i+2]*1e4)+10000;let fatti=0;
  const bordi=()=>{const id=new Map(),W=[],E=new Map();for(let i=0;i<P.length/3;i++){const k=ch(i);let w=id.get(k);if(w===undefined)id.set(k,w=id.size);W[i]=w;}
    for(let t=0;t<I.length;t++){const a=W[I[t]],b=W[I[t%3===2?t-2:t+1]];if(a!==b)E.set(a*1e5+b,t);}const B=[];for(const [q,t] of E){const b=q%1e5,a=(q-b)/1e5;if(!E.has(b*1e5+a)&&(z46||P[3*I[t]+1]<0.55))B.push(t);}
    const cop=new Map();for(let i=0;i<W.length;i++){if(!cop.has(W[i]))cop.set(W[i],[]);cop.get(W[i]).push(i);}return {W,B,cop};};
  const fine=t=>t%3===2?t-2:t+1,pt=i=>[P[3*i],P[3*i+1],P[3*i+2]],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),zona=z46?z46.zona:p=>p[1]>0.09&&p[1]<0.50,larga=z46?z46.larga:0.013,nor=A.normal,asse=q=>Math.hypot(Math.abs(q[0])-0.13,q[2]+0.087-(q[1]-0.12)*0.125);
  const come=(i,j)=>{for(const k of ['position','skinIndex','skinWeight'])if(A[k])for(let q=0;q<Z[k];q++)A[k][i*Z[k]+q]=A[k][j*Z[k]+q];};
  {const {W,B,cop}=bordi();if(B.length<12)return 0;const lato=new Set(),v=new Map(),dir=new Map();for(const t of B){if(z46){const p=pt(I[t]),q=pt(I[fine(t)]);for(const w of [W[I[t]],W[I[fine(t)]]]){const d=dir.get(w)||[0,0,0];for(let j=0;j<3;j++)d[j]+=q[j]-p[j];dir.set(w,d);}}const a=I[t],b=I[fine(t)];lato.add(W[a]+'_'+W[b]);lato.add(W[b]+'_'+W[a]);v.set(W[a],a);v.set(W[b],b);}const L=[...v],preso=new Set();
    for(const [w,i] of L){if(preso.has(w)||!zona(pt(i)))continue;let m=null,md=z46?z46.lega:0.004;for(const [x,j] of L){if(x===w||preso.has(x)||lato.has(w+'_'+x))continue;const d=dist(pt(i),pt(j));if(d<md&&(!z46||(()=>{const a=dir.get(w),b=dir.get(x);return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<0;})())){md=d;m=x;}}if(m===null)continue;preso.add(w);preso.add(m);for(const j of cop.get(m))come(j,i);fatti++;}}
  /* ogni vertice aperto si ricorda il suo lato di fronte: si ricalcola solo se quel lato e' cambiato */
  const {W,B:B0,cop}=bordi();let B=B0;const dir=new Map(),mio=new Map();for(const t of B){const a=I[t],b=I[fine(t)];for(const w of [W[a],W[b]]){let d=dir.get(w);if(!d)dir.set(w,d=[0,0,0]);for(let j=0;j<3;j++)d[j]+=P[3*b+j]-P[3*a+j];}}
  const prova=(w,t)=>{const a=I[t],b=I[fine(t)];if(W[a]===w||W[b]===w)return;const d=dir.get(w),i=cop.get(w)[0],px=P[3*a],py=P[3*a+1],pz=P[3*a+2],ex=P[3*b]-px,ey=P[3*b+1]-py,ez=P[3*b+2]-pz,l=ex*ex+ey*ey+ez*ez;if(l<1e-6)return;const contro=ex*d[0]+ey*d[1]+ez*d[2]<0;if(!contro&&!z46)return;
    const cx=P[3*i],cy=P[3*i+1],cz=P[3*i+2],s=((cx-px)*ex+(cy-py)*ey+(cz-pz)*ez)/l;if(s<0.01||s>0.99)return;const mx=px+s*ex,my=py+s*ey,mz=pz+s*ez,z=Math.hypot(mx-cx,my-cy,mz-cz),o=mio.get(w);if(z<(contro?larga:0.0015)&&(!o||z<o.z))mio.set(w,{z,i,w,t,s,m:[mx,my,mz],c:[cx,cy,cz]});};
  for(const w of [...dir.keys()]){if(!zona(pt(cop.get(w)[0])))dir.delete(w);else for(const t of B)prova(w,t);}
  for(let giro=0;giro<(z46?400:90);giro++){let best=null;const ap=new Set();for(const t of B){ap.add(W[I[t]]);ap.add(W[I[fine(t)]]);}for(const [w,o] of mio)if(ap.has(w)&&(!best||o.z<best.z))best=o;
    if(!best)break;const {t,s,i}=best,a=I[t],b=I[fine(t)],n=P.length/3,x=(z46&&nor?(best.m[0]-best.c[0])*nor[3*i]+(best.m[1]-best.c[1])*nor[3*i+1]+(best.m[2]-best.c[2])*nor[3*i+2]>0:asse(best.m)>asse(best.c))?best.m:best.c;for(const j of cop.get(best.w))for(let q=0;q<3;q++)P[3*j+q]=x[q];
    for(const k of nomi)for(let q=0;q<Z[k];q++)A[k].push(A[k][a*Z[k]+q]*(1-s)+A[k][b*Z[k]+q]*s);come(n,i);const o=t-t%3,c3=I[o+(t%3+2)%3];/* sotto le righine la trama rientra un po' nel pannello: il lato dritto attraversava un ritaglio bianco dello scarpino */if(A.uv&&!z46&&x[1]<0.38)for(let q=0;q<2;q++)A.uv[2*n+q]+=(A.uv[2*c3+q]-A.uv[2*n+q])*0.45;B=B.map(y=>y-y%3===o&&y!==t?(I[y]===b?I.length+1:o+2):y).filter(y=>y!==t);I[o]=a;I[o+1]=n;I[o+2]=c3;I.push(n,b,c3);W[n]=best.w;cop.get(best.w).push(n);
    for(const y of [o,I.length-3]){const A0=W[I[y]],B1=W[I[fine(y)]],r=B.findIndex(q=>W[I[q]]===B1&&W[I[fine(q)]]===A0);if(r>=0)B.splice(r,1);else if(A0!==B1)B.push(y);}fatti++;
    mio.delete(best.w);for(const [w,o] of [...mio]){const y=o.t;if(y-y%3===t-t%3||W[I[y]]===best.w||W[I[fine(y)]]===best.w){mio.delete(w);for(const q of B)prova(w,q);}else for(const q of [t-t%3,I.length-3])if(B.includes(q))prova(w,q);}for(const q of B)prova(best.w,q);}
  /* [giro 1746] la luce: i vertici dello stesso punto prendono la stessa normale, altrimenti resta una riga a meta' viso */
  if(z46&&nor){const {W}=bordi(),so=[];for(let i=0;i<W.length;i++){const w=W[i],q=so[w]||(so[w]=[0,0,0]);for(let j=0;j<3;j++)q[j]+=nor[3*i+j];}for(let i=0;i<W.length;i++){const q=so[W[i]],l=Math.hypot(q[0],q[1],q[2]);if(l>0.2)for(let j=0;j<3;j++)nor[3*i+j]=q[j]/l;}
    /* e la trama di chi sta su un taglio rientra di un paio di punti nel suo pannello: sul bordo c'e' il fondo del disegno (riga chiara sulla nuca, filo scuro sul braccio) */
    if(A.uv){const c=new Map(),r=[];for(const w of W)r[w]=(r[w]||0)+1;for(let t=0;t<I.length;t+=3){const u=(A.uv[2*I[t]]+A.uv[2*I[t+1]]+A.uv[2*I[t+2]])/3,v=(A.uv[2*I[t]+1]+A.uv[2*I[t+1]+1]+A.uv[2*I[t+2]+1])/3;for(let k=0;k<3;k++){const i=I[t+k];if(r[W[i]]<2)continue;const q=c.get(i)||[0,0,0];q[0]+=u;q[1]+=v;q[2]++;c.set(i,q);}}
      for(const [i,q] of c){const du=q[0]/q[2]-A.uv[2*i],dv=q[1]/q[2]-A.uv[2*i+1],l=Math.hypot(du,dv);if(l>1e-6){const f=Math.min(0.3,0.0022/l);A.uv[2*i]+=du*f;A.uv[2*i+1]+=dv*f;}}}}
  if(!fatti&&!z46)return 0;const n=P.length/3;for(const k of nomi){const q=g.attributes[k],T=(q.isInterleavedBufferAttribute?q.data.array:q.array).constructor;g.setAttribute(k,new THREE.BufferAttribute(new T(A[k]),Z[k],q.normalized));}
  g.setIndex(new THREE.BufferAttribute(new (n>65535?Uint32Array:Uint16Array)(I),1));return fatti;}
/* la testa porta il nome del suo corpo, prima che saldature e tagli ne cambino i vertici (_lod470, src/16). Rosso __CPM_NO_LOD1749 */
function _segna470(scene,url){try{const l=(/review-(lod[012])-/.exec(url)||[])[1];if(!l||(typeof window!=='undefined'&&window.__CPM_NO_LOD1749))return;scene.traverse(o=>{if(o.isMesh&&o.geometry&&o.material&&o.material.name==='Material.002')o.geometry.userData.lod470=l;});}catch(_e){}}
const _GAMBE1745=[];/* le gambe dei tre corpi, per la mappa del calzettone (_calza1745, src/12) */
function _buchi1745(scene){try{if(typeof window!=='undefined'&&window.__CPM_NO_G1745)return 0;const t0=performance.now(),R=[];scene.traverse(o=>{const n=o.isSkinnedMesh&&o.geometry&&o.material&&!Array.isArray(o.material)?o.material.name||'':'';
    /* [giro 1749 PO-1976] i corpi leggeri rifatti dal corpo dell'eroe (tools/corpi-1749) nascono chiusi: niente da saldare ne' da riempire, il caricamento si risparmia il lavoro */
    if(!n)return;const chiuso=!!((o.userData&&o.userData.chiuso1749)||(o.parent&&o.parent.userData&&o.parent.userData.chiuso1749)||(o.geometry.userData&&o.geometry.userData.chiuso1749));
    if(/^HyperLeg(Left|Right)$/.test(n)){if(n==='HyperLegLeft'&&_GAMBE1745.length<6&&!_GAMBE1745.includes(o.geometry))_GAMBE1745.push(o.geometry);if(chiuso){R.push('chiuso');return;}const sal=_salda1745(o.geometry);R.push(sal+'+'+_tappa1745(o.geometry,p=>p[1]<0.60,0.0002));}else if(n==='Material.001'||n==='Material.002'){if(chiuso){R.push('chiuso');return;}const no46=typeof window!=='undefined'&&window.__CPM_NO_G1746;if(no46){if(n==='Material.001')R.push(_tappa1745(o.geometry,p=>Math.abs(p[0])>0.45,0.0002));}else{const viso=n==='Material.002',sal=_salda1745(o.geometry,viso?{zona:p=>p[1]>1.40,lega:0.0025,larga:0.006}:{zona:p=>Math.abs(p[0])>0.2,lega:0.002,larga:0.006});R.push(sal+'+'+_tappa1745(o.geometry,viso?p=>p[1]>1.40:p=>Math.abs(p[0])>0.2,-1));}}});
  try{(window.__CPM_BUCHI1745=window.__CPM_BUCHI1745||[]).push({tri:R,ms:Math.round(performance.now()-t0)});}catch(_eW){}return 1;}catch(_e){return 0;}}
/* [giro 1747 / PO-1974] LE DITA DEI COMPAGNI. Sul corpo piu' leggero (lod2) una mano ha 66 triangoli: da vicino le dita erano schegge. Dal polso in giu' prende la mano del corpo medio (lod1), gia' in memoria: stessa
   posa, stesse ossa, stessa trama. I due pezzi si tagliano sullo stesso piano e quello nuovo entra 1 cm sotto il vecchio. Una volta al caricamento, circa 250 triangoli per mano. Rosso __CPM_NO_G1747 */
const _BR2232=new WeakMap();
function _mani1747(da,a){try{if(typeof window!=='undefined'&&(window.__CPM_NO_G1747||window.__CPM_NO_G1746||window.__CPM_NO_G1745))return 0;const t0=performance.now(),TX=0.525,SOTTO=0.01;
  const br=sc=>{const r={};sc.traverse(o=>{if(!o.isSkinnedMesh||!o.geometry||!o.geometry.index||!o.material||o.material.name!=='Material.001')return;const P=o.geometry.attributes.position;let m=0;for(let i=0;i<P.count;i++){const x=P.getX(i);if(Math.abs(x)>Math.abs(m))m=x;}r[m>0?'p':'n']=o;});return r;};
  const D=br(da),A=br(a),R=[];
  for(const k of ['p','n']){const od=D[k],oa=A[k];if(!od||!oa||oa.geometry.userData.mani1747)continue;const nd=od.skeleton.bones.map(b=>b.name).join(),na=oa.skeleton.bones.map(b=>b.name).join();if(nd!==na)continue;
    const g=oa.geometry,nomi=Object.keys(g.attributes);if(nomi.some(n=>!od.geometry.attributes[n]))continue;
    const B={};for(const n of nomi)B[n]=[];const X=[];let nv=0;
    const pezzo=(geo,taglio,fuori)=>{const T=geo.attributes,I=geo.index,mp=new Map(),sp=new Map(),leggi=(n,i)=>{const t=T[n],r=[t.getX(i),t.getY(i)];if(t.itemSize>2)r.push(t.getZ(i));if(t.itemSize>3)r.push(t.getW(i));return r;};
      const met=(v)=>{for(const n of nomi)for(const c of v[n])B[n].push(c);return nv++;},vert=i=>{let j=mp.get(i);if(j===undefined){const v={};for(const n of nomi)v[n]=leggi(n,i);j=met(v);mp.set(i,j);}return j;};
      const lato=i=>(Math.abs(T.position.getX(i))-taglio)*(fuori?1:-1);
      const mezzo=(i,j)=>{if(i>j){const t=i;i=j;j=t;}const key=i+'_'+j;let q=sp.get(key);if(q!==undefined)return q;const u=lato(i),w=lato(j),f=u/(u-w),v={};
        for(const n of nomi){if(n==='skinIndex'||n==='skinWeight')continue;const p=leggi(n,i),r=leggi(n,j);v[n]=p.map((c,h)=>c+(r[h]-c)*f);}
        if(v.normal){const l=Math.hypot(...v.normal)||1;v.normal=v.normal.map(c=>c/l);}
        if(T.skinIndex){const W=new Map();[[i,1-f],[j,f]].forEach(([e,m])=>{const s=leggi('skinIndex',e),p=leggi('skinWeight',e);s.forEach((b,h)=>{if(p[h]>0)W.set(b,(W.get(b)||0)+p[h]*m);});});const L=[...W].sort((x,y)=>y[1]-x[1]).slice(0,4),tot=L.reduce((x,y)=>x+y[1],0)||1;while(L.length<4)L.push([0,0]);v.skinIndex=L.map(e=>e[0]);v.skinWeight=L.map(e=>e[1]/tot);}
        q=met(v);sp.set(key,q);return q;};
      for(let t=0;t<I.count;t+=3){const T3=[I.getX(t),I.getX(t+1),I.getX(t+2)],S=T3.map(lato),dentro=S.filter(s=>s>=0).length;if(!dentro)continue;if(dentro===3){X.push(vert(T3[0]),vert(T3[1]),vert(T3[2]));continue;}
        const poli=[];for(let e=0;e<3;e++){const i=T3[e],j=T3[(e+1)%3],u=S[e],w=S[(e+1)%3];if(u>=0)poli.push(vert(i));if((u>=0)!==(w>=0))poli.push(mezzo(i,j));}for(let e=2;e<poli.length;e++)X.push(poli[0],poli[e-1],poli[e]);}};
    try{const l=new THREE.BufferGeometry();for(const n of nomi)l.setAttribute(n,g.attributes[n]);l.setIndex(g.index);_BR2232.set(g,l);}catch(_eB){}/* [giro 2232] il braccio di prima, per i corpi piccoli nel quadro */
    const prima=g.index.count/3;pezzo(g,TX,false);const n0=nv;pezzo(od.geometry,TX-SOTTO,true);
    for(const n of nomi){const v=g.attributes[n],Cl=(v.isInterleavedBufferAttribute?v.data.array:v.array).constructor;g.setAttribute(n,new THREE.BufferAttribute(new Cl(B[n]),v.itemSize,v.normalized));}
    g.setIndex(new THREE.BufferAttribute(nv>65535?new Uint32Array(X):new Uint16Array(X),1));g.userData.mani1747={prima,dopo:X.length/3,mano:n0};R.push([prima,X.length/3]);}
  try{window.__CPM_MANI1747={tri:R,ms:Math.round(performance.now()-t0)};}catch(_eW){}return R.length;}catch(_e){try{window.__CPM_MANI1747={err:String(_e)};}catch(_e2){}return 0;}}
/* [giro 1793 PO-2020] ORLO DELLA MAGLIA: a riposo la stoffa sta a 0-5 mm dai pantaloncini, in posa la cintura la bucava (un dentino del colore dei pantaloncini sul fianco). La cintura rientra di 12 mm da
   un centimetro sotto l'orlo in su, e nella parte coperta prende le ossa del punto di maglia che le sta davanti: cosi' le due stoffe si muovono insieme. Rosso __CPM_NO_G1793 */
function _orlo1793(g){if(!g||!g.index||g.userData.orlo1793||(typeof window!=='undefined'&&window.__CPM_NO_G1793))return 0;g.userData.orlo1793=1;const P=g.attributes.position,a=g.index.array,k=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4),E=new Map(),N=new Map();
  for(let t=0;t<a.length;t+=3)for(let i=0;i<3;i++){const p=a[t+i],q=a[t+(i+1)%3];if(P.getY(p)>0.98||P.getY(q)>0.98)continue;const x=k(p),y=k(q);if(x===y)continue;const c=x<y?x+'|'+y:y+'|'+x,e=E.get(c);if(e)e.n++;else E.set(c,{n:1,p,q,x,y});}
  for(const e of E.values())if(e.n===1)for(const v of [e.x,e.y]){let l=N.get(v);if(!l)N.set(v,l=[]);l.push(e);}
  const ag=[];for(const [v,l] of N){if(l.length!==2)continue;const f=e=>e.x===v?e.y:e.x;if(N.get(f(l[0])).length!==1||N.get(f(l[1])).length!==1)continue;ag.push(l[0].q,l[0].p,l[1].x===v?l[1].q:l[1].p);}
  if(ag.length){const n=new a.constructor(a.length+ag.length);n.set(a);n.set(ag,a.length);g.setIndex(new THREE.BufferAttribute(n,1));}
  try{window.__CPM_ORLO1793=(window.__CPM_ORLO1793||'')+' '+ag.length/3;}catch(_eW){}return ag.length/3;}
/* [giro 2162 · PO-2389] IL DENTINO SOTTO L'ORLO. La maglia e' doppia: dentro c'e' la fodera, e in qualche punto (sul corpo medio, dietro) scendeva fino a 6 mm sotto l'orlo di fuori:
   di fianco e da dietro se ne vedeva un triangolino sopra i pantaloncini. Una volta al caricamento i punti della fodera risalgono 2 mm sopra l'orlo di fuori. Rosso __CPM_NO_G2162 */
function _dentino2162(g){if(!g||!g.index||g.userData.dentino2162||(typeof window!=='undefined'&&window.__CPM_NO_G2162))return 0;g.userData.dentino2162=1;const P=g.attributes.position,I=g.index,cz=-0.015,E=[],F=new Set(),k=i=>Math.round(P.getX(i)*1e4)+','+Math.round(P.getY(i)*1e4)+','+Math.round(P.getZ(i)*1e4),an=i=>Math.atan2(P.getX(i),P.getZ(i)-cz);
  for(let t=0;t<I.count;t+=3){const q=[I.getX(t),I.getX(t+1),I.getX(t+2)];if(q.some(i=>P.getY(i)>1.02||Math.abs(P.getX(i))>0.24))continue;const [a,b,c]=q.map(i=>[P.getX(i),P.getY(i),P.getZ(i)-cz]),u=b.map((v,j)=>v-a[j]),w=c.map((v,j)=>v-a[j]),nx=u[1]*w[2]-u[2]*w[1],ny=u[2]*w[0]-u[0]*w[2],nz=u[0]*w[1]-u[1]*w[0],mx=a[0]+b[0]+c[0],mz=a[2]+b[2]+c[2];
    if((nx*mx+nz*mz)/((Math.hypot(nx,ny,nz)*Math.hypot(mx,mz))||1)<0.6)continue;for(let j=0;j<3;j++){F.add(k(q[j]));E.push([an(q[j]),P.getY(q[j]),an(q[(j+1)%3]),P.getY(q[(j+1)%3])]);}}
  const orlo=t=>{let m=9;for(const [a,ya,b,yb] of E){let d=b-a,e=t-a;d-=Math.round(d/(2*Math.PI))*2*Math.PI;e-=Math.round(e/(2*Math.PI))*2*Math.PI;if(Math.abs(d)<1e-6)continue;const f=e/d;if(f<0||f>1)continue;const y=ya+(yb-ya)*f;if(y<m)m=y;}return m;};
  let n=0;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y>0.95||Math.abs(P.getX(i))>0.24||F.has(k(i)))continue;const t0=an(i);let h=orlo(t0);if(h===9)h=Math.min(orlo(t0-0.12),orlo(t0+0.12));/* sul corpo leggero fra due triangoli di fuori resta uno spicchio vuoto */if(h<9&&y<h+0.002&&h-y<0.03){P.setY(i,h+0.002);n++;}}
  if(n)(P.data||P).needsUpdate=true;try{(window.__CPM_DENTINO2162=window.__CPM_DENTINO2162||[]).push([P.count,n]);}catch(_eW){}return n;}
function _vita1793(S,L){if(!S||!L||(typeof window!=='undefined'&&window.__CPM_NO_G1793))return 0;const P=S.attributes.position,NB=36,cz=-0.015,orlo=new Float32Array(NB).fill(9),bi=(x,z)=>Math.min(NB-1,Math.floor((Math.atan2(x,z-cz)+Math.PI)/(2*Math.PI)*NB)),V=[];
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(y>1.02||Math.abs(x)>0.24)continue;const k=bi(x,z);if(y<orlo[k])orlo[k]=y;V.push(i);}
  for(let k=0;k<NB;k++)if(orlo[k]>1)orlo[k]=Math.min(orlo[(k+1)%NB],orlo[(k+NB-1)%NB]);
  const SI=S.attributes.skinIndex,SW=S.attributes.skinWeight;let m=0;
  for(const g of L){if(g.userData.vita1793)continue;g.userData.vita1793=1;const Q=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight;
    for(let i=0;i<Q.count;i++){const x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),h=orlo[bi(x,z)],t=Math.min(1,(y-h+0.03)/0.025);if(!(t>0)||h>1)continue;const r=Math.hypot(x,z-cz);if(r<0.05)continue;
      if(y>h-0.005&&SI&&I){let b=-1,bd=9;for(const j of V){const dx=P.getX(j)-x,dy=P.getY(j)-y,dz=P.getZ(j)-z,d=dx*dx+dy*dy+dz*dz;if(d<bd){bd=d;b=j;}}if(b>=0){I.setXYZW(i,SI.getX(b),SI.getY(b),SI.getZ(b),SI.getW(b));W.setXYZW(i,SW.getX(b),SW.getY(b),SW.getZ(b),SW.getW(b));}}
      const q=1-0.012*t/r;Q.setXYZ(i,x*q,y,cz+(z-cz)*q);m++;}try{window.__CPM_VITA1793=(window.__CPM_VITA1793||'')+' '+m+'/'+Q.count;}catch(_eW){}
    Q.needsUpdate=true;if(I){I.needsUpdate=true;W.needsUpdate=true;}}
  return m;}
/* [giro 1799 / PO-2026 «migliora tutti i dettagli 3D»] LA MANICA STRAPPATA. Sui corpi leggeri (lod1, lod2: compagni, avversari e portiere) in cima alla spalla era rimasto un lembo di fodera, fatto di pochi
   triangoli lunghi: le sue corde uscivano dalla stoffa e il confine fra spalla e manica diventava un taglio seghettato, con schegge del colore della maglia dentro la manica. Il lembo (guarda verso il
   braccio, con la stoffa subito dietro, sopra 1,40 m, lontano dall'orlo della manica) non si vede mai: esce dal disegno. Rosso __CPM_NO_G1799 */
function _spalla1799(g){const Q=g.attributes.position,a=g.index&&g.index.array;if(!a||a.length>12000||g.userData.spalla1799||(typeof window!=='undefined'&&window.__CPM_NO_G1799))return 0;g.userData.spalla1799=1;
  const T=a.length/3,P=new Float64Array(a.length*3);for(let k=0;k<a.length;k++){P[3*k]=Q.getX(a[k]);P[3*k+1]=Q.getY(a[k]);P[3*k+2]=Q.getZ(a[k]);}
  const cand=[];for(let t=0;t<T;t++){const o=9*t,x=(P[o]+P[o+3]+P[o+6])/3,y=(P[o+1]+P[o+4]+P[o+7])/3,z=(P[o+2]+P[o+5]+P[o+8])/3;if(Math.abs(x)<0.10||y<1.40)continue;
    const ax=P[o+3]-P[o],ay=P[o+4]-P[o+1],az=P[o+5]-P[o+2],bx=P[o+6]-P[o],by=P[o+7]-P[o+1],bz=P[o+8]-P[o+2];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const h=Math.hypot(nx,ny,nz);if(h<1e-10)continue;nx/=h;ny/=h;nz/=h;
    /* guarda verso l'asse della spalla e del braccio, e dietro (-n) entro 2,5 cm c'e' la stoffa esterna */{const qy=y-1.36+0.55*(Math.abs(x)-0.1),qz=z+0.04;if(ny*qy+nz*qz>-0.3*Math.hypot(qy,qz))continue;}let die=9;
    for(let q=0;q<T;q++){if(q===t)continue;const i=9*q,ex=P[i+3]-P[i],ey=P[i+4]-P[i+1],ez=P[i+5]-P[i+2],fx=P[i+6]-P[i],fy=P[i+7]-P[i+1],fz=P[i+8]-P[i+2],hx=ny*fz-nz*fy,hy=nz*fx-nx*fz,hz=nx*fy-ny*fx,d=ex*hx+ey*hy+ez*hz;if(Math.abs(d)<1e-14)continue;
      const sx=x-P[i],sy=y-P[i+1],sz=z-P[i+2],u=(sx*hx+sy*hy+sz*hz)/d;if(u<0||u>1)continue;const kx=sy*ez-sz*ey,ky=sz*ex-sx*ez,kz=sx*ey-sy*ex,v=(nx*kx+ny*ky+nz*kz)/d;if(v<0||u+v>1)continue;const l=(fx*kx+fy*ky+fz*kz)/d;if(l<-1e-4)die=Math.min(die,-l);}
    if(die<0.025)cand.push(t);}
  /* un pezzo che arriva vicino all'orlo della manica e' la fodera che si vede da sotto: resta */
  const U={},K=i=>Math.round(P[3*i]*1e5)+','+Math.round(P[3*i+1]*1e5)+','+Math.round(P[3*i+2]*1e5),r=k=>{while(U[k]!==undefined&&U[k]!==k)k=U[k];return k;},mx={};
  for(const t of cand){const k=[0,1,2].map(j=>r(K(3*t+j)));U[k[1]]=k[0];U[r(k[2])]=r(k[0]);}for(const t of cand){const k=r(K(3*t));for(let j=0;j<3;j++){const i=9*t+3*j;mx[k]=Math.max(mx[k]===undefined?-9:mx[k],0.86*Math.abs(P[i])-0.51*P[i+1]);}}
  const via=new Set(cand.filter(t=>mx[r(K(3*t))]<-0.42));if(!via.size)return 0;const R=[];for(let t=0;t<T;t++)if(!via.has(t))R.push(a[3*t],a[3*t+1],a[3*t+2]);g.setIndex(new THREE.BufferAttribute(new a.constructor(R),1));
  try{window.__CPM_SPALLA1799=(window.__CPM_SPALLA1799||'')+' '+via.size+'/'+T;}catch(_eW){}return via.size;}
/* [giro 1993 · PO-2220] LA TACCA AL COLLETTO. Attorno al collo i pesi della maglia saltano da un punto all'altro: davanti a destra la clavicola passa da 0,02 a 0,41 in 13 gradi, e appena
   le spalle si muovono il bordo fa un gradino di 6-20 mm. Una volta al caricamento i pesi della fascia attorno alla scollatura diventano la media di quelli vicini (campana di 20 mm
   sulla posizione: punti nello stesso posto prendono gli stessi pesi, niente fessure), pieni sul bordo e sfumati a zero 45 mm piu' in la'. La pelle sotto li eredita (giro 1817, che
   gira dopo). Rosso __CPM_NO_G1993. */
function _pesi1993(g){if(typeof window!=='undefined'&&window.__CPM_NO_G1993)return 0;if(g.userData.pesi1993)return 0;g.userData.pesi1993=1;const P=g.attributes.position,N=g.attributes.normal,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(!N||!I||!W)return 0;
  const G=['getX','getY','getZ','getW'],K=new Map(),A=[],bordo=[];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),r=Math.hypot(x,z+0.03);if(y<1.38||r>0.16)continue;const k=Math.round(x*1e5)+','+Math.round(y*1e5)+','+Math.round(z*1e5);let v=K.get(k);
    if(!v){v={x,y,z,su:-1,n:[],w:new Map()};K.set(k,v);A.push(v);for(const c of G){const p=W[c](i);if(p>0)v.w.set(I[c](i),(v.w.get(I[c](i))||0)+p);}}v.n.push(i);if(r<0.088&&y>1.46)v.su=Math.max(v.su,N.getY(i));}
  for(const v of A)if(v.su>0.75)bordo.push(v);if(bordo.length<8)return 0;const d2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2+(a.z-b.z)**2;let n=0;
  for(const v of A){let m=9;for(const b of bordo)m=Math.min(m,d2(v,b));let q=1-(Math.sqrt(m)-0.012)/0.033;if(q<=0)continue;q=Math.min(1,q);q=q*q*(3-2*q);const S=new Map();let t=0;for(const u of A){const d=d2(u,v);if(d>0.0036)continue;const e=Math.exp(-d/0.0008);t+=e;for(const [o,p] of u.w)S.set(o,(S.get(o)||0)+p*e);}
    const R=new Map();for(const [o,p] of v.w)R.set(o,p*(1-q));for(const [o,p] of S)R.set(o,(R.get(o)||0)+p*q/t);{const E=[...R].sort((a,b)=>b[1]-a[1]||a[0]-b[0]),q5=g.userData.pesi2109&&E[4]?E[4][1]*q:0;/* giro 2109: come in _pesi2109, senza scatto quando due ossa si scambiano di posto */v.r=E.slice(0,4).map(e=>[e[0],e[1]-q5]);}while(v.r.length<4)v.r.push([0,0]);const s=v.r.reduce((a,b)=>a+b[1],0);for(const e of v.r)e[1]/=s;}
  for(const v of A)if(v.r)for(const i of v.n){I.setXYZW(i,v.r[0][0],v.r[1][0],v.r[2][0],v.r[3][0]);W.setXYZW(i,v.r[0][1],v.r[1][1],v.r[2][1],v.r[3][1]);n++;}
  (I.data||I).needsUpdate=true;(W.data||W).needsUpdate=true;return n;}
/* [giro 2109 · PO-2336] IL PETTO A SCATTI. Anche sul petto e sulla schiena i pesi saltano da un punto all'altro (spina, clavicole, braccia): in posa la stoffa si storce a ogni triangolo e righe, cerniera e stemma si
   spezzano. Una volta al caricamento ogni punto del busto prende la media dei vicini (campana di 36 mm sulla posizione, corretta per la densita' dei punti; punti nello stesso posto = stessi pesi, niente fessure),
   sfumata a zero verso l'orlo e verso il giro manica. Rosso __CPM_NO_G2109 */
function* _pesi2109g(g){/* [giro 3447] cede ogni 48 punti */if((typeof window!=='undefined'&&window.__CPM_NO_G2109)||g.userData.pesi2109)return 0;g.userData.pesi2109=1;const P=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(!I||!W)return 0;
  const t0=performance.now(),G=['getX','getY','getZ','getW'],K=new Map(),A=[],C=new Map(),L=0.075,cella=v=>[Math.floor(v.x/L),Math.floor(v.y/L),Math.floor(v.z/L)],sm=(a,b,v)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u);};
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(Math.abs(x)>0.26)continue;const k=Math.round(x*1e5)+','+Math.round(y*1e5)+','+Math.round(z*1e5);let v=K.get(k);
    if(!v){v={x,y,z,n:[],w:new Map(),v:[],q:sm(0.93,1.02,y)*(1-sm(0.15,0.20,Math.abs(x)))};K.set(k,v);A.push(v);for(const c of G){const p=W[c](i);if(p>0)v.w.set(I[c](i),(v.w.get(I[c](i))||0)+p);}const c=cella(v).join();if(!C.has(c))C.set(c,[]);C.get(c).push(v);}v.n.push(i);}
  yield;let z3447=0;for(const v of A){if(++z3447%48===0)yield;const [a,b,c]=cella(v);let t=0;for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++)for(let l=c-1;l<=c+1;l++)for(const u of C.get(i+','+j+','+l)||[]){const d=(u.x-v.x)**2+(u.y-v.y)**2+(u.z-v.z)**2;if(d>0.0056)continue;const e=Math.exp(-d/0.0026);t+=e;if(v.q>0)v.v.push(u,e);}v.a=1/t;}
  let n=0;for(const v of A){if(!(v.q>0))continue;if(++z3447%48===0)yield;const R=new Map();let t=0;for(let i=0;i<v.v.length;i+=2)t+=v.v[i+1]*v.v[i].a;for(const [o,p] of v.w)R.set(o,p*(1-v.q));for(let i=0;i<v.v.length;i+=2){const e=v.v[i+1]*v.v[i].a*v.q/t;for(const [o,p] of v.v[i].w)R.set(o,(R.get(o)||0)+p*e);}
    {const E=[...R].sort((a,b)=>b[1]-a[1]||a[0]-b[0]),q5=E[4]?E[4][1]*v.q:0;/* quattro ossa per punto: si toglie a tutte il peso della quinta, cosi' quando due ossa si scambiano di posto non c'e' scatto */v.r=E.slice(0,4).map(e=>[e[0],e[1]-q5]);}while(v.r.length<4)v.r.push([0,0]);const s=v.r.reduce((a,b)=>a+b[1],0);for(const e of v.r)e[1]/=s;}
  for(const v of A)if(v.r)for(const i of v.n){I.setXYZW(i,v.r[0][0],v.r[1][0],v.r[2][0],v.r[3][0]);W.setXYZW(i,v.r[0][1],v.r[1][1],v.r[2][1],v.r[3][1]);n++;}
  (I.data||I).needsUpdate=true;(W.data||W).needsUpdate=true;try{(window.__CPM_PESI2109=window.__CPM_PESI2109||[]).push([P.count,A.length,n,Math.round(performance.now()-t0)]);}catch(_eW){}return n;}
/* [giro 2088 · PO-2315] GLI STRAPPI SCURI SUL RETRO DEL COLLETTO. Appena sotto il bordo la fodera sta a mezzo millimetro dalla stoffa di fuori (sui corpi leggeri proprio addosso): appena il collo si
   muove, uno spicchio di fodera scura passa davanti. Una volta al caricamento i punti della fodera dietro la nuca (6 cm per lato, sfumando) vanno verso il collo finche' stanno 4 mm dietro la stoffa di fuori; il
   suo bordo si stacca di un millimetro (la stoffa di fuori resta dov'e'). Rosso __CPM_NO_G2088 */
function _fodera2088(g){if(typeof window!=='undefined'&&window.__CPM_NO_G2088)return 0;const Q=g.attributes.position,N=g.attributes.normal,I=g.index;if(!Q||!N||!I||g.userData.fodera2088)return 0;g.userData.fodera2088=1;const cz=-0.03,E=[],V=new Map(),fuori=new Set();
  const dentro=i=>Q.getY(i)>1.455&&Math.hypot(Q.getX(i),Q.getZ(i)-cz)<0.125,rad=i=>{const x=Q.getX(i),z=Q.getZ(i)-cz;return (N.getX(i)*x+N.getZ(i)*z)/(Math.hypot(x,z)||1);};
  for(let i=0;i<Q.count;i++){if(!dentro(i))continue;const x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),k=Math.round(x*2e4)+','+Math.round(y*2e4)+','+Math.round(z*2e4);let v=V.get(k);if(!v)V.set(k,v={x,y,z,n:[],f:0});v.n.push(i);if(rad(i)>0.05||N.getY(i)>0.75)v.f=1;}
  for(let t=0;t<I.count;t+=3){const a=I.getX(t),b=I.getX(t+1),c=I.getX(t+2);if(!(dentro(a)||dentro(b)||dentro(c))||rad(a)+rad(b)+rad(c)+0.6*(N.getY(a)+N.getY(b)+N.getY(c))<0.6)continue;fuori.add(a).add(b).add(c);E.push([a,b,c].map(i=>[Q.getX(i),Q.getY(i),Q.getZ(i)]));}
  let n=0;for(const v of V.values()){const p=v.z<-0.05?Math.min(1,(0.060-Math.abs(v.x))/0.016):0;if(!(p>0))continue;const r=Math.hypot(v.x,v.z-cz)||1,dx=v.x/r,dz=(v.z-cz)/r;if(v.f){for(const i of v.n)if(!fuori.has(i))Q.setXYZ(i,v.x-dx*0.0012*p,v.y-0.0005*p,v.z-dz*0.0012*p);continue;}const ox=v.x-dx*0.02,oz=v.z-dz*0.02;let s=9;
    for(const [A,B,C] of E){const e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],f=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],px=-dz*f[1],py=dz*f[0]-dx*f[2],pz=dx*f[1],d=e[0]*px+e[1]*py+e[2]*pz;if(Math.abs(d)<1e-12)continue;const tx=ox-A[0],ty=v.y-A[1],tz=oz-A[2],u=(tx*px+ty*py+tz*pz)/d;if(u<-0.02||u>1.02)continue;
      const qx=ty*e[2]-tz*e[1],qy=tz*e[0]-tx*e[2],qz=tx*e[1]-ty*e[0],w=(dx*qx+dz*qz)/d;if(w<-0.02||u+w>1.02)continue;const l=(f[0]*qx+f[1]*qy+f[2]*qz)/d;if(l>0.012&&l<s)s=l;}
    const m=(0.024-s)*p;if(!(m>0))continue;for(const i of v.n)Q.setXYZ(i,v.x-dx*m,v.y,v.z-dz*m);n++;}
  if(n)(Q.data||Q).needsUpdate=true;try{(window.__CPM_FODERA2088=window.__CPM_FODERA2088||[]).push([Q.count,V.size,E.length,n]);}catch(_eW){}return n;}
/* [giro 3447 · PO-3674] generatore: cede fra un ritocco e l'altro (stesse istruzioni, stesso ordine). _sotto1740 lo esegue in un colpo */
function _sotto1740(scene){const g=_sotto1740g(scene);let r=g.next();while(!r.done)r=g.next();return r.value;}
function* _sotto1740g(scene){try{if(!scene||!_g1740())return 0;let tolti=0;const M={};scene.traverse(o=>{if(o.isSkinnedMesh&&o.geometry&&o.material&&!Array.isArray(o.material))(M[o.material.name]=M[o.material.name]||[]).push(o.geometry);});
  const S=(M.HyperShirt||[])[0];if(!S)return 0;const taglia=(g,f)=>{if(g.userData.sotto1740)return;const ix=_taglia1740(g,f);g.userData.sotto1740=1;if(!ix)return;tolti+=(g.index.count-ix.length)/3;g.setIndex(new THREE.BufferAttribute(ix,1));};
  /* il colletto: la quota piu' alta della maglia attorno al collo, per angolo */
  const NB=24,cz=-0.03,top=new Float32Array(NB).fill(-1),bi=(x,z)=>Math.min(NB-1,Math.floor((Math.atan2(x,z-cz)+Math.PI)/(2*Math.PI)*NB)),P=S.attributes.position;
  for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);if(Math.hypot(x,z-cz)>0.13)continue;const k=bi(x,z);if(P.getY(i)>top[k])top[k]=P.getY(i);}
  /* prima dell'uscita qui sotto: sul livello piu' leggero la maglia non ha un vertice di colletto per ogni spicchio e il resto si ferma li' */yield;for(const g of M.HyperShirt){yield* _pesi2109g(g);yield;_pesi1993(g);yield;_orlo1793(g);yield;_dentino2162(g);yield;tolti+=_spalla1799(g);yield;_fodera2088(g);yield;}_vita1793(S,M.HyperShorts);yield;
  /* [giro 2023 · PO-2250] sui livelli 1 e 2 (tutti tranne l'eroe) il colletto ha meno vertici che spicchi: qui si usciva, e collo, polsi, cuciture e fodera restavano come nel modello. Lo spicchio vuoto si
     legge lungo gli spigoli della maglia. Rosso __CPM_NO_G2023 */
  if(top.some(v=>v<1.3)&&S.index&&!(typeof window!=='undefined'&&window.__CPM_NO_G2023)){const I=S.index,t2=new Float32Array(NB).fill(-1);for(let t=0;t<I.count;t+=3)for(let k=0;k<3;k++){const a=I.getX(t+k),b=I.getX(t+(k+1)%3);if(P.getY(a)<1.3||P.getY(b)<1.3)continue;
      for(let q=0;q<=10;q++){const x=P.getX(a)+(P.getX(b)-P.getX(a))*q/10,z=P.getZ(a)+(P.getZ(b)-P.getZ(a))*q/10;if(Math.hypot(x,z-cz)>0.13)continue;const y=P.getY(a)+(P.getY(b)-P.getY(a))*q/10,j=bi(x,z);if(y>t2[j])t2[j]=y;}}
    for(let j=0;j<NB;j++)if(top[j]<1.3)top[j]=t2[j];}
  if(top.some(v=>v<1.3))return 0;
  const sc=(x,y,z)=>{const k=bi(x,z);return Math.min(top[k],top[(k+1)%NB],top[(k+NB-1)%NB])-y;};
  yield;_COL1740.sc=sc;for(const g of M['Material.002']||[])tolti+=_collo1740(g);yield;/* sc e collo nello stesso pezzo: _COL1740 e' di tutti i modelli */
  /* il braccio scende di 31 gradi sotto l'orizzontale: l'orlo della manica sta a -0,375 lungo il suo asse */
  for(const g of M['Material.001']||[]){if(g.userData.sotto1740)continue;taglia(g,(x,y)=>0.86*Math.abs(x)-0.51*y<-0.415);const Q=g.attributes.position;_rientra1740(Q,i=>0.51*Q.getY(i)-0.86*Math.abs(Q.getX(i)),0.385,0.41,0.008);}
  /* [giro 1742 PO-1969] la fodera del busto (normali verso dentro, 5 mm dietro) spuntava al centro del petto e sulla schiena curva (il numero restava coperto a meta'): la stoffa fuori li' e' un triangolo lungo e
     piatto, la fodera e' curva, e le scritte si spezzavano. Coperta dalla stoffa da ogni parte, non si vede mai: esce dal disegno. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1742))for(const g of M.HyperShirt){const Q=g.attributes.position,N=g.attributes.normal,a=g.index&&g.index.array;if(!N||!a||g.userData.fodera1742)continue;g.userData.fodera1742=1;yield;const cu=_cuci1742(g);yield;try{window.__CPM_CUCI1742=(window.__CPM_CUCI1742||'')+' '+cu;}catch(_eC){}
    const dentro=i=>{const x=Q.getX(i),z=Q.getZ(i)+0.015;return (x*N.getX(i)+z*N.getZ(i))/(Math.hypot(x,z)||1);};const c=new Uint8Array(Q.count);for(let i=0;i<Q.count;i++)c[i]=dentro(i)<-0.3&&Math.abs(Q.getX(i))<0.165&&Q.getY(i)>0.95&&Q.getY(i)<1.42?1:0;
    const k=[];for(let t=0;t<a.length;t+=3)if(!(c[a[t]]&&c[a[t+1]]&&c[a[t+2]]))k.push(a[t],a[t+1],a[t+2]);tolti+=(a.length-k.length)/3;if(k.length<a.length)g.setIndex(new THREE.BufferAttribute(new a.constructor(k),1));}
  try{window.__CPM_SOTTO1740=(window.__CPM_SOTTO1740|0)+tolti;}catch(_eW){}return tolti;}catch(_e){return 0;}}
/* [giro 1749 PO-1976] sotto i pantaloncini resta un triangolo di coscia lungo 25 cm (dall'orlo all'anca): la sua corda bucava la stoffa sul fianco. I vertici sopra 0,66 scendono lungo il lato verso il loro vicino piu' basso, con i suoi pesi */
function _accorcia1749(c,ix){try{if(typeof window!=='undefined'&&window.__CPM_NO_G1749)return 0;const Q=c.attributes.position,basso=new Map(),ALT=0.66;for(let t=0;t<ix.length;t+=3)for(let k=0;k<3;k++){const i=ix[t+k];if(Q.getY(i)<=ALT)continue;for(let j=0;j<3;j++){const b=ix[t+j];if(Q.getY(b)<ALT&&(!basso.has(i)||Q.getY(b)<Q.getY(basso.get(i))))basso.set(i,b);}}
  if(!basso.size)return 0;const G=['getX','getY','getZ','getW'];for(const n in c.attributes){const A=c.attributes[n],z=A.itemSize,B=new (A.data?A.data.array:A.array).constructor(A.count*z);for(let i=0;i<A.count;i++)for(let k=0;k<z;k++)B[i*z+k]=A[G[k]](i);
    const pesi=/^skin/.test(n);for(const [i,b] of basso){const q=(ALT-Q.getY(b))/(Q.getY(i)-Q.getY(b));for(let k=0;k<z;k++){const v=A[G[k]](b);B[i*z+k]=pesi?v:v+(A[G[k]](i)-v)*q;}}c.setAttribute(n,new THREE.BufferAttribute(B,z,A.normalized));}
  return basso.size;}catch(_e){return 0;}}
function _cosce1740(corpo,intere){try{if(!corpo||(!intere&&!_g1740()))return 0;let n=0;corpo.traverse(o=>{if(!o.isSkinnedMesh||!o.material||Array.isArray(o.material)||!/^HyperLeg(Left|Right)$/.test(o.material.name||''))return;
    const g=o.geometry;if(intere){if(g.userData.intera1740){o.geometry=g.userData.intera1740;n++;}return;}if(g.userData.intera1740||!g.index)return;
    let c=_G1740.get(g);if(!c){const ix=_taglia1740(g,(x,y)=>y>0.635);if(!ix)return;c=new THREE.BufferGeometry();for(const k in g.attributes)c.setAttribute(k,g.attributes[k]);{const Q=g.attributes.position.clone();_accorcia1749(c,ix);{const Q1=c.attributes.position===g.attributes.position?Q:c.attributes.position;_rientra1740(Q1,i=>Q1.getY(i),0.585,0.625,0.01);c.setAttribute('position',Q1);}}c.setIndex(new THREE.BufferAttribute(ix,1));
      c.userData=Object.assign({},g.userData,{intera1740:g});if(g.boundingSphere)c.boundingSphere=g.boundingSphere.clone();if(g.boundingBox)c.boundingBox=g.boundingBox.clone();_G1740.set(g,c);}
    o.geometry=c;n++;});return n;}catch(_e){return 0;}}
/* [giro 1817 · PO-2044] PUNTINI DI PELLE SOTTO IL COLLETTO. La testa del corpo finisce con un lembo di petto (da 1,347 m) che sta sotto la maglia
   per 4-12 cm: pesa sul collo, la maglia sul busto, e quando il capo si china il lembo passa davanti alla stoffa (chiazza rosa sul petto).
   Una volta al caricamento la pelle COPERTA prende i pesi della maglia piu' vicina e sta 14 mm dentro. Coperta = il raggio orizzontale
   dall'asse del collo incontra la maglia a quella quota e fino a 4 cm sopra; sfuma fra 1 e 4 cm. La testa cotta (giro 470) ha una geometria sua,
   una per livello di dettaglio: passa di qui con (corpo, geometria, pezzo che la porta). Quello che si vede non cambia. Rosso __CPM_NO_G1817. */
function _colletto1817(scene,cotta,suo){try{if(!scene||(typeof window!=='undefined'&&window.__CPM_NO_G1817))return 0;scene.updateMatrixWorld(true);let mossi=0;const sh=[],te=[];
  scene.traverse(o=>{if(!o.isSkinnedMesh||!o.geometry||!o.material||Array.isArray(o.material)||!o.skeleton)return;const n=o.material.name||'';if(n==='HyperShirt')sh.push(o);else if(cotta?o===suo:n==='Material.002')te.push(o);});
  for(const P of te){const gp=cotta||P.geometry;if(gp.userData.colletto1817)continue;const S=sh.find(m=>m.skeleton===P.skeleton)||sh.find(m=>m.skeleton.bones.length===P.skeleton.bones.length&&m.skeleton.bones.every((b,i)=>b.name===P.skeleton.bones[i].name));
    if(!S||!S.matrixWorld.elements.every((e,i)=>Math.abs(e-P.matrixWorld.elements[i])<1e-6))continue;
    const mapB=S.skeleton.bones.map(b=>P.skeleton.bones.findIndex(x=>x===b||x.name===b.name));if(mapB.some(j=>j<0))continue;
    const gs=S.geometry,SP=gs.attributes.position,SI=gs.attributes.skinIndex,SW=gs.attributes.skinWeight,PP=gp.attributes.position,PI_=gp.attributes.skinIndex,PW=gp.attributes.skinWeight;if(!SI||!SW||!PI_||!PW)continue;
    const n=SP.count,V=new Float64Array(3*n),_lento=typeof window!=='undefined'&&window.__CPM_NO_G1990,_t0=performance.now();for(let i=0;i<n;i++){V[3*i]=SP.getX(i);V[3*i+1]=SP.getY(i);V[3*i+2]=SP.getZ(i);}const X=i=>V[3*i],Y=i=>V[3*i+1],Z=i=>V[3*i+2],ix=gs.index?gs.index.array:null,nt=(ix?ix.length:n)/3,tr=[];
    let y0=1e9;for(let i=0;i<PP.count;i++)y0=Math.min(y0,PP.getY(i));/* il lembo piu' basso della testa */
    const alto=y0+0.2;for(let q=0;q<nt;q++){const a=ix?ix[3*q]:3*q,b=ix?ix[3*q+1]:3*q+1,c=ix?ix[3*q+2]:3*q+2;if(Math.max(Y(a),Y(b),Y(c))>y0-0.01)tr.push([X(a),Y(a),Z(a),X(b),Y(b),Z(b),X(c),Y(c),Z(c)]);}
    const vs=[];for(let i=0;i<n;i++)if(Y(i)>y0-0.05)vs.push(i);
    let cx=0,cz=0,cn=0;for(let i=0;i<PP.count;i++){const y=PP.getY(i);if(y>y0+0.13&&y<y0+0.17){cx+=PP.getX(i);cz+=PP.getZ(i);cn++;}}if(!cn||!vs.length)continue;cx/=cn;cz/=cn;
    const cas=_lento?null:_spicchi1990(cx,cz,y0,alto+0.05),vicino=_vicino1990(V,vs,_lento);if(cas)for(const t of tr)cas.metti(t,...t);
    /* distanza dall'asse della maglia piu' interna lungo (ux,uz) alla quota y */
    const raggio=(ux,uz,y)=>{let m=1e9;for(const t of(cas?cas.prendi(ux,uz,y):tr)){if((t[1]<y&&t[4]<y&&t[7]<y)||(t[1]>y&&t[4]>y&&t[7]>y))continue;const pt=[];for(let e=0;e<3;e++){const a=3*e,b=3*((e+1)%3);if((t[a+1]<y)!==(t[b+1]<y)){const k=(y-t[a+1])/(t[b+1]-t[a+1]);pt.push(t[a]+(t[b]-t[a])*k-cx,t[a+2]+(t[b+2]-t[a+2])*k-cz);}}
      if(pt.length<4)continue;const dx=pt[2]-pt[0],dz=pt[3]-pt[1],det=ux*dz-uz*dx;if(Math.abs(det)<1e-9)continue;const r=(pt[0]*dz-pt[1]*dx)/det,u=(pt[0]*uz-pt[1]*ux)/det;if(u>=-1e-4&&u<=1.0001&&r>0.02&&r<m)m=r;}return m;};
    gp.userData.colletto1817=1;
    for(let i=0;i<PP.count;i++){let x=PP.getX(i),y=PP.getY(i),z=PP.getZ(i);if(y>alto)continue;const r=Math.hypot(x-cx,z-cz);if(r<1e-4)continue;const ux=(x-cx)/r,uz=(z-cz)/r,r0=raggio(ux,uz,y);if(r0>1e8)continue;
      let d=0;for(const h of [0.01,0.02,0.03,0.04]){if(raggio(ux,uz,y+h)>1e8)break;d=h;}const k=Math.max(0,(d-0.005)/0.035);if(!(k>0))continue;
      const best=vicino(x,y,z);if(best<0)continue;
      const W=new Map(),ag=(o,w)=>{if(w>0)W.set(o,(W.get(o)||0)+w);};for(const g of ['getX','getY','getZ','getW']){ag(PI_[g](i),PW[g](i)*(1-k));ag(mapB[SI[g](best)],SW[g](best)*k);}
      const L=[...W].sort((a,b)=>b[1]-a[1]).slice(0,4);while(L.length<4)L.push([0,0]);const t=L.reduce((a,b)=>a+b[1],0)||1;PI_.setXYZW(i,L[0][0],L[1][0],L[2][0],L[3][0]);PW.setXYZW(i,L[0][1]/t,L[1][1]/t,L[2][1]/t,L[3][1]/t);
      const lim=r0-0.014*k;if(r>lim){const f=Math.max(0.6,lim/r);PP.setXYZ(i,cx+(x-cx)*f,y,cz+(z-cz)*f);}mossi++;}
    PP.needsUpdate=true;PI_.needsUpdate=true;PW.needsUpdate=true;
    if(typeof window!=='undefined'&&window.__CPM_G1990W)_impronta1990('colletto',_t0,[PP,PI_,PW]);}
  try{window.__CPM_COL1817=(window.__CPM_COL1817|0)+mossi;}catch(_eW){}return mossi;}catch(_e){try{window.__CPM_COL1817E=String(_e);}catch(_){}return 0;}}
/* [giro 2977 · PO-3204] L'OMERO ALLA MISURA DI UNA PERSONA (Antonio 26/12: «le braccia sembrano sempre un po' storte in tutte le scene»). MISURATO sul corpo da 1,80 m: spalla-gomito 20,4 cm
   e gomito-polso 24,6; in una persona e' il primo tratto il piu' lungo. Il gomito cadeva all'orlo della manica: ogni piega usciva di traverso dal tubo di stoffa e il braccio sembrava una curva
   senza gomito. Qui, una volta sola sul modello in cache (vale per ogni corpo, scena e partita): l'osso si allunga di K2977 con la carne sotto la manica, la manica resta dov'era (scopre un pezzo
   di braccio sopra il gomito) e si stringe del 12% all'orlo; le clip portano la stessa misura. Nessun costo per fotogramma. Rosso __CPM_NO_G2977. */
const K2977=1.3;
function _omero2977(g){if(!g||!g.scene||g._k2977||(typeof window!=='undefined'&&window.__CPM_NO_G2977))return 0;const T=THREE,B={},LATI=['l','r'];g.scene.traverse(o=>{if(o.name&&!B[o.name])B[o.name]=o;});if(!B.lowerarm_l||!B.lowerarm_r)return 0;g._k2977=1;let mossi=0;
  g.scene.updateMatrixWorld(true);const scheletri=new Set(),forme=new Set(),G4=['getX','getY','getZ','getW'],v=new T.Vector3(),q=new T.Vector3(),lim=x=>Math.max(0,Math.min(1,x));
  g.scene.traverse(m=>{if(!m.isSkinnedMesh)return;const s=m.skeleton,ix=n=>s.bones.findIndex(b=>b.name===n);if(!s._r2977)Object.defineProperty(s,'_r2977',{value:s.boneInverses.map(x=>x.clone().invert())});const P=i=>new T.Vector3().setFromMatrixPosition(s._r2977[i]);
    const Z=[];for(const l of LATI){const iU=ix('upperarm_'+l),iL=ix('lowerarm_'+l);if(iU<0||iL<0)continue;const U=P(iU),a=P(iL).sub(U),L=a.length();a.normalize();
      const su=(typeof window!=='undefined'&&window.__CPM_NO_G2978)?null:new T.Vector3(0,1,0).addScaledVector(a,-a.y).normalize();const tipo=s.bones.map(b=>{if(b.name==='upperarm_'+l||b.name==='upperarm_twist_01_'+l)return 1;for(let o=b;o&&o.isBone;o=o.parent)if(o===s.bones[iL])return 2;return 0;});Z.push({U,a,L,su,tipo,iU,iT:ix('upperarm_twist_01_'+l)});}
    if(!Z.length)return;
    if(!scheletri.has(s)){scheletri.add(s);for(const z of Z){const sposta=(i,d)=>s.boneInverses[i].multiply(new T.Matrix4().makeTranslation(-z.a.x*d,-z.a.y*d,-z.a.z*d));z.tipo.forEach((t,i)=>{if(t===2)sposta(i,(K2977-1)*z.L);});if(z.iT>=0)sposta(z.iT,(K2977-1)*P(z.iT).sub(z.U).length());}}
    const F=m.geometry;if(forme.has(F))return;forme.add(F);const maglia=/Shirt/i.test([].concat(m.material).map(x=>x&&x.name||'').join()),p=F.attributes.position,SI=F.attributes.skinIndex,SW=F.attributes.skinWeight;if(!p||!SI||!SW)return;const inv=m.bindMatrix.clone().invert();
    for(let i=0;i<p.count;i++)for(const z of Z){let w=0,wl=0;for(const f of G4){const t=z.tipo[SI[f](i)];if(t)w+=SW[f](i);if(t===2)wl+=SW[f](i);}if(!(w>0))continue;
      if(maglia&&wl>0)SI.setXYZW(i,...G4.map(f=>{const j=SI[f](i);return z.tipo[j]===2?z.iU:j;}));/* la manica corta segue l'omero, non l'avambraccio */
      v.fromBufferAttribute(p,i).applyMatrix4(m.bindMatrix);const t=q.subVectors(v,z.U).dot(z.a)/z.L;
      if(maglia){const k=lim((t-0.35)/0.5)*w;if(!(k>0))continue;v.addScaledVector(q.addScaledVector(z.a,-t*z.L),-0.12*k);if(z.su){const c=q.normalize().dot(z.su);if(c>0)v.addScaledVector(z.su,-0.017*k*c);}}/* [giro 2978 · PO-3205] sopra il braccio la manica stava alta 2,2 cm (sotto e davanti 1): col braccio alzato restava un tubo vuoto. Ora poggia. Rosso __CPM_NO_G2978 */else v.addScaledVector(z.a,(K2977-1)*z.L*lim((t-0.45)/0.55)*w);
      v.applyMatrix4(inv);p.setXYZ(i,v.x,v.y,v.z);mossi++;}
    p.needsUpdate=true;SI.needsUpdate=true;F.computeBoundingBox();F.computeBoundingSphere();});
  for(const l of LATI)for(const n of ['lowerarm_','upperarm_twist_01_'])if(B[n+l])B[n+l].position.multiplyScalar(K2977);
  for(const c of g.animations||[])for(const t of c.tracks)if(/(lowerarm|upperarm_twist_01)_[lr]\.position$/.test(t.name))t.values=t.values.map(x=>x*K2977);
  return mossi;}
/* [giro 3960 · PO-4187] BRACCIA DA CALCIATORE (Antonio 30/12: «le braccia devono essere più muscolose»). Una volta sola sul modello in cache, dopo l'omero alla sua misura: vale per ogni corpo, scena e partita.
   La carne si allarga attorno all'asse del braccio: spalla, bicipite davanti e tricipite dietro (di lato meno, cosi' si leggono), ventre dell'avambraccio sotto il gomito; al gomito e al polso torna quella di prima.
   La manica aveva aria (un quarto del braccio): si allarga la meta' della carne, resta tesa sul bicipite e la pelle non la buca. Le normali si ricalcolano con la stessa trasformazione. Ossa, clip e pesi intatti, nessun costo per fotogramma.
   Bambini e figure femminili hanno modelli loro: restano com'erano. Rosso __CPM_NO_G3960. */
const _OM3960=[[0.20,0],[0.42,0.03],[0.56,0.10],[0.72,0.26],[0.80,0.27],[0.92,0.20],[1.00,0.08],[1.10,0]]/* sotto la manica la carne non si vede: cresce solo verso l'orlo */,_MA3960=[[-0.05,0],[0.12,0.07],[0.30,0.13],[0.55,0.14],[0.75,0.21],[1.30,0.21]],_AV3960=[[-0.12,0],[0.00,0.05],[0.12,0.17],[0.26,0.25],[0.42,0.19],[0.64,0.07],[0.84,0]];
function _muscoli3960(g){if(!g||!g.scene||g._k3960||(typeof window!=='undefined'&&window.__CPM_NO_G3960))return 0;g._k3960=1;const T=THREE,G4=['getX','getY','getZ','getW'],V=()=>new T.Vector3(),forme=new Set(),L0=[],t0=performance.now();let mossi=0;
  const curva=(R,t)=>{for(let i=1;i<R.length;i++)if(t<R[i][0]){let h=(t-R[i-1][0])/(R[i][0]-R[i-1][0]);if(h<0)return 0;h=h*h*(3-2*h);return R[i-1][1]+(R[i][1]-R[i-1][1])*h;}return 0;};
  g.scene.traverse(m=>{if(!m.isSkinnedMesh||forme.has(m.geometry))return;const F=m.geometry,A=F.attributes;if(!A.position||!A.skinIndex||!A.skinWeight)return;forme.add(F);const s=m.skeleton,P=k=>{const i=s.bones.findIndex(b=>b.name===k);return i<0?null:V().setFromMatrixPosition(new T.Matrix4().copy(s.boneInverses[i]).invert());};
    const bracci=[];for(const l of ['l','r']){const U=P('upperarm_'+l),E=P('lowerarm_'+l),H=P('hand_'+l);if(!U||!E||!H)continue;const f=H.clone().sub(E).normalize(),a=E.clone().sub(U).normalize();f.addScaledVector(a,-f.dot(a)).normalize();
      const re=[new RegExp('^upperarm.*_'+l+'$'),new RegExp('^lowerarm.*_'+l+'$')];bracci.push({tipo:s.bones.map(b=>re[0].test(b.name)?1:re[1].test(b.name)?2:0),f,T:[[U,E],[E,H]].map(([p,q])=>{const d=q.clone().sub(p),L=d.length();return {p,a:d.normalize(),L,c:Array.from({length:12},()=>[0,0,0,0])};})});}
    if(bracci.length)L0.push({m,F,A,bracci,maglia:/Shirt/i.test([].concat(m.material).map(x=>x&&x.name||'').join()),inv:m.bindMatrix.clone().invert(),nm:new T.Matrix3().getNormalMatrix(m.bindMatrix)});});
  const v=V(),q=V(),r=V(),C=V(),pesi=(o,i)=>{const w=[0,0];for(const f of G4){const t=o.tipo[this_.A.skinIndex[f](i)];if(t)w[t-1]+=this_.A.skinWeight[f](i);}return w;};let this_=null;
  /* il centro della carne lungo il braccio, dalla pelle: la manica usa lo stesso, preso dal primo corpo che lo misura */
  const centri=[null,null];for(const M of L0){if(M.maglia)continue;this_=M;for(let i=0;i<M.A.position.count;i++)M.bracci.forEach(o=>{const w=pesi(o,i);if(w[0]+w[1]<0.6)return;v.fromBufferAttribute(M.A.position,i).applyMatrix4(M.m.bindMatrix);const k=w[0]>=w[1]?0:1,S=o.T[k];q.subVectors(v,S.p);const t=q.dot(S.a)/S.L;if(t<0||t>=1)return;q.addScaledVector(S.a,-t*S.L);const c=S.c[Math.floor(t*12)];c[0]+=q.x;c[1]+=q.y;c[2]+=q.z;c[3]++;});}
  L0.forEach(M=>M.bracci.forEach((o,l)=>{if(M.maglia)return;const n=o.T[0].c.reduce((a,c)=>a+c[3],0);if(n>30&&!(centri[l]&&centri[l].n>=n))centri[l]={n,T:o.T.map(S=>{const c=S.c.map(x=>x[3]?[x[0]/x[3],x[1]/x[3],x[2]/x[3]]:null);for(let i=0;i<12;i++)if(!c[i])c[i]=c.slice(i).find(Boolean)||c.slice(0,i).reverse().find(Boolean)||[0,0,0];return c;})};}));
  const centro=(c,t)=>{const x=Math.max(0,Math.min(10.999,t*12-0.5)),i=Math.floor(x),h=x-i;return C.set(c[i][0]+(c[i+1][0]-c[i][0])*h,c[i][1]+(c[i+1][1]-c[i][1])*h,c[i][2]+(c[i+1][2]-c[i][2])*h);};
  const sposta=(M,o,l,w,x)=>{/* x nello spazio del corpo, cambiato sul posto */for(let k=0;k<2;k++){if(!(w[k]>0))continue;const S=o.T[k],c=centri[l]&&centri[l].T[k];if(!c)continue;q.subVectors(x,S.p);const t=q.dot(S.a)/S.L,A=curva(k?_AV3960:M.maglia?_MA3960:_OM3960,t);if(!(A>0))continue;r.copy(q).addScaledVector(S.a,-t*S.L).sub(centro(c,t));const R=r.length();if(R<1e-6)continue;
      const cs=k?0:r.dot(o.f)/R,ang=k||M.maglia?1:0.62+0.55*cs*cs;x.addScaledVector(r,A*ang*Math.min(1,w[k]/(M.maglia?0.7:1)));}return x;};
  const n=V(),t1=V(),t2=V(),a0=V(),a1=V(),a2=V();
  for(const M of L0){this_=M;const p=M.A.position,N=M.A.normal;let qui=0;for(let i=0;i<p.count;i++)for(let l=0;l<M.bracci.length;l++){const o=M.bracci[l],w=pesi(o,i);if(w[0]+w[1]<0.02)continue;v.fromBufferAttribute(p,i).applyMatrix4(M.m.bindMatrix);a0.copy(v);sposta(M,o,l,w,a0);if(a0.distanceToSquared(v)<1e-12)continue;
      if(N){n.fromBufferAttribute(N,i).applyMatrix3(M.nm).normalize();t1.set(Math.abs(n.x)>0.7?0:1,Math.abs(n.x)>0.7?1:0,0).cross(n).normalize();t2.crossVectors(n,t1);const e=0.002;a1.copy(v).addScaledVector(t1,e);a2.copy(v).addScaledVector(t2,e);sposta(M,o,l,w,a1).sub(a0);sposta(M,o,l,w,a2).sub(a0);t1.crossVectors(a1,a2);if(t1.dot(n)<0)t1.negate();if(t1.lengthSq()>0){t1.transformDirection(M.inv);N.setXYZ(i,t1.x,t1.y,t1.z);}}
      a0.applyMatrix4(M.inv);p.setXYZ(i,a0.x,a0.y,a0.z);qui++;}
    if(qui){p.needsUpdate=true;if(N)N.needsUpdate=true;M.F.computeBoundingBox();M.F.computeBoundingSphere();mossi+=qui;}}
  try{if(typeof window!=='undefined')(window.__CPM_G3960W=window.__CPM_G3960W||[]).push({n:mossi,ms:+(performance.now()-t0).toFixed(1)});}catch(_e){}return mossi;}
/* [giro 3427 · PO-3654] IL GRADINO ALL'INTERNO DEL GOMITO. Il corpo e' scolpito col gomito piegato di 35 gradi: a braccio disteso (12 gradi, la posa di chi sta fermo) la carne dell'omero dal lato
   interno sporgeva di 2,5 cm sull'avambraccio in poco piu' di un centimetro, con sotto una piega a denti. Un braccio vero si assottiglia arrivando al gomito: qui, una volta per forma al caricamento, la parte
   davanti e interna rientra poco alla volta (fino a 2 cm, niente a meta' omero e niente sull'avambraccio), normali comprese. Nessun costo per fotogramma. Rosso __CPM_NO_G3427. */
/* LA FODERA DEL BRACCIO. Nei corpi leggeri (lod1 e lod2) ogni braccio ha due pelli: quella vera, dalla manica alle dita, e una fodera piu' stretta di pochi millimetri, da mezzo omero al polso, con pesi diversi.
   A gomito mosso la fodera bucava la pelle: schegge chiare e scure nella piega. Non si vede mai: via (172 triangoli per braccio in meno). Rosso __CPM_NO_G3427. */
function _fodera3427(m){const F=m.geometry,p=F.attributes.position,ix=F.index;if(m.material.name!=='Material.001'||!p||!ix)return 0;F.computeBoundingBox();const T=THREE,q=F.boundingBox.getSize(new T.Vector3()).length()/20000,M=new Map(),id=[],pa=[],fi=x=>{while(pa[x]!==x)x=pa[x]=pa[pa[x]];return x;};
  for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)/q)+','+Math.round(p.getY(i)/q)+','+Math.round(p.getZ(i)/q);if(!M.has(k)){M.set(k,M.size);pa.push(pa.length);}id.push(M.get(k));}
  const I=ix.array,C=new Map();for(let t=0;t<I.length;t+=3){pa[fi(id[I[t]])]=fi(id[I[t+1]]);pa[fi(id[I[t+1]])]=fi(id[I[t+2]]);}for(let t=0;t<I.length;t+=3){const c=fi(id[I[t]]);if(!C.has(c))C.set(c,{L:[],b:new T.Box3()});const e=C.get(c);e.L.push(t);for(let k=0;k<3;k++)e.b.expandByPoint(new T.Vector3().fromBufferAttribute(p,I[t+k]));}
  const G=[...C.values()].sort((x,y)=>y.L.length-x.L.length);if(G.length<2)return 0;const via=new Set(),pelle=G[0].b.clone().expandByScalar(q*40);for(const e of G.slice(1))if(e.L.length>=20&&e.L.length<G[0].L.length*0.45&&pelle.containsBox(e.b))e.L.forEach(t=>via.add(t));if(!via.size)return 0;
  const J=[];for(let t=0;t<I.length;t+=3)if(!via.has(t))J.push(I[t],I[t+1],I[t+2]);F.setIndex(J);return via.size;}
const _RIE3427=[[0.55,0],[0.70,0.022],[0.80,0.046],[0.90,0.070],[0.98,0.076],[1.05,0.050],[1.10,0.018],[1.15,0]];/* quota lungo l'omero -> rientro, in lunghezze d'omero */
function _gomito3427(g){if(!g||!g.scene||g._k3427||(typeof window!=='undefined'&&window.__CPM_NO_G3427))return 0;g._k3427=1;const T=THREE,forme=new Set(),G4=['getX','getY','getZ','getW'],v=new T.Vector3(),n=new T.Vector3();let mossi=0;
  const rie=t=>{const R=_RIE3427;for(let i=1;i<R.length;i++)if(t<R[i][0]){const h=(t-R[i-1][0])/(R[i][0]-R[i-1][0]);return h<0?[0,0]:[R[i-1][1]+(R[i][1]-R[i-1][1])*h,(R[i][1]-R[i-1][1])/(R[i][0]-R[i-1][0])];}return [0,0];};
  g.scene.traverse(m=>{if(!m.isSkinnedMesh||forme.has(m.geometry)||/Shirt/i.test([].concat(m.material).map(x=>x&&x.name||'').join()))return;const s=m.skeleton,F=m.geometry,p=F.attributes.position,N=F.attributes.normal,SI=F.attributes.skinIndex,SW=F.attributes.skinWeight;if(!p||!SI||!SW)return;forme.add(F);if(!Array.isArray(m.material)){const k=_fodera3427(m);if(k)g._fod3427=(g._fod3427||0)+k;}
    const P=k=>{const i=s.bones.findIndex(b=>b.name===k);return i<0?null:new T.Vector3().setFromMatrixPosition(new T.Matrix4().copy(s.boneInverses[i]).invert());},inv=m.bindMatrix.clone().invert(),nm=new T.Matrix3().getNormalMatrix(m.bindMatrix),ni=new T.Matrix3().getNormalMatrix(inv);let qui=0;
    for(const l of ['l','r']){const U=P('upperarm_'+l),E=P('lowerarm_'+l),H=P('hand_'+l);if(!U||!E||!H)continue;const a=E.clone().sub(U),L=a.length();a.normalize();const f=H.sub(E);f.addScaledVector(a,-f.dot(a)).normalize();const d=a.clone().cross(f).multiplyScalar(l==='l'?1:-1)/* verso il corpo */.multiplyScalar(Math.sin(0.44)).addScaledVector(f,Math.cos(0.44));
      const mio=s.bones.map(b=>new RegExp('^(upperarm|lowerarm).*_'+l+'$').test(b.name));
      for(let i=0;i<p.count;i++){let w=0;for(const k of G4)if(mio[SI[k](i)])w+=SW[k](i);if(w<0.5)continue;v.fromBufferAttribute(p,i).applyMatrix4(m.bindMatrix);const q=v.clone().sub(U),t=q.dot(a)/L,[A,dA]=rie(t);if(!(A>0))continue;const e=q.dot(d)/L,k=Math.max(0,(e-0.06)/0.22);if(!(k>0))continue;
        v.addScaledVector(d,-A*k*L).applyMatrix4(inv);p.setXYZ(i,v.x,v.y,v.z);
        if(N){n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();const e0=n.dot(d),e1=e0/Math.max(0.3,1-A/0.22),z1=dA*k*e1;n.addScaledVector(d,e1-e0).addScaledVector(a,z1).normalize().applyMatrix3(ni).normalize();N.setXYZ(i,n.x,n.y,n.z);}qui++;}}
    if(qui){p.needsUpdate=true;if(N)N.needsUpdate=true;mossi+=qui;}});return mossi;}
/* [giro 3311 · PO-3538] IL TRIANGOLO SCURO NELLA PIEGA DEL GOMITO. Nel modello la meta' bassa del braccio e la mano sono costruite a ROVESCIO (triangoli e normali verso dentro, 908 su 1080): il materiale a due
   facce le raddrizza guardando da che parte e' girato il triangolo. Dove il gomito si piega, pero', qualche triangolo si gira davvero, e prendeva la luce al contrario: una macchia scura netta su
   ogni corpo a maniche corte. Qui, una volta al caricamento, ogni vertice impara il suo verso (per pezzo di superficie, dal volume che racchiude) e la luce usa quello. Geometria, normali e
   triangoli intatti. Nessun costo per fotogramma. L'attributo ha due numeri perche' `_mani1747` ne legge almeno due. Rosso __CPM_NO_G3311. */
function _no3311(){return typeof window!=='undefined'&&!!window.__CPM_NO_G3311;}
/* [giro 3312 · PO-3539] IL POLSO SENZA PUNTA DI PELLE. A mano piegata la pelle del polso bucava il polsino e finiva in una punta. Il secondo numero dell'attributo dice dove sta il vertice lungo
   l'avambraccio (0 gomito, 1 polso): chi ha la manica lunga di stoffa (maniche2014) ha la pelle prima del polso del colore della stoffa
   (non bucata: tagliandola si aprivano fessure nere fra mano e polsino). Rosso __CPM_NO_G3312. */
const POLSO3312=1.05;
function _taglia3312(L,hex){if(typeof window!=='undefined'&&window.__CPM_NO_G3312)return;const q=new THREE.Color(hex).convertSRGBToLinear(),c=new THREE.Vector3(q.r,q.g,q.b);for(const m of L||[]){m.userData=Object.assign({},m.userData,{taglia3312:c});m.needsUpdate=true;}}
function _inietta3311(sh,taglia){if(sh.fragmentShader.indexOf('vV3311')>=0||sh.fragmentShader.indexOf('#include <normal_fragment_begin>')<0)return;
  sh.vertexShader='attribute vec2 aV3311;\nvarying float vV3311;\nvarying float vL3312;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvV3311=aV3311.x;vL3312=aV3311.y;');
  sh.fragmentShader='varying float vV3311;\nvarying float vL3312;\n'+sh.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','abs(vV3311)>0.5?sign(vV3311):(gl_FrontFacing?1.0:-1.0)'));if(taglia){sh.uniforms.uT3312={value:taglia};sh.fragmentShader='uniform vec3 uT3312;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(abs(vV3311)>0.5){float w3312=max(fwidth(vL3312),0.0015);diffuseColor.rgb=mix(uT3312,diffuseColor.rgb,smoothstep(-w3312,w3312,vL3312-'+POLSO3312.toFixed(3)+'));}');}}
function _luce3311(m){if(!m||_no3311()||(m.userData&&m.userData.luce3311))return m;const P=THREE.Material.prototype,pre=m.onBeforeCompile,vuoto=!pre||pre===P.onBeforeCompile,pk=m.customProgramCacheKey!==P.customProgramCacheKey?m.customProgramCacheKey():vuoto?'':String(pre);
  const f=function(sh,r){if(!vuoto)pre.call(this,sh,r);_inietta3311(sh,m.userData&&m.userData.taglia3312);};f._g1741=vuoto||!!pre._g1741;m.onBeforeCompile=f;m.customProgramCacheKey=()=>'v3311|'+(m.userData&&m.userData.taglia3312?'T|':'')+pk;m.needsUpdate=true;return m;}
function _verso3311(g){if(!g||!g.scene||_no3311())return 0;let n=0;const T=THREE;g.scene.traverse(o=>{const m=o.isSkinnedMesh&&o.material;if(!m||Array.isArray(m)||m.name!=='Material.001')return;_luce3311(m);const F=o.geometry,p=F.attributes.position,ix=F.index;if(!p||!ix||F.attributes.aV3311)return;
  F.computeBoundingBox();const q=F.boundingBox.getSize(new T.Vector3()).length()/20000,M=new Map(),id=new Int32Array(p.count);for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)/q)+','+Math.round(p.getY(i)/q)+','+Math.round(p.getZ(i)/q);if(!M.has(k))M.set(k,M.size);id[i]=M.get(k);}
  const nT=ix.count/3,E=new Map(),vic=[];for(let t=0;t<nT;t++)for(let k=0;k<3;k++){const a=id[ix.getX(t*3+k)],b=id[ix.getX(t*3+(k+1)%3)];if(a===b)continue;const e=Math.min(a,b)*1e6+Math.max(a,b),L=E.get(e)||[];L.push([t,a<b?1:-1]);E.set(e,L);}
  for(const L of E.values()){if(L.length!==2)continue;const s=L[0][1]===L[1][1]?-1:1;(vic[L[0][0]]=vic[L[0][0]]||[]).push([L[1][0],s]);(vic[L[1][0]]=vic[L[1][0]]||[]).push([L[0][0],s]);}
  const S=new Int8Array(nT),V=new Float32Array(p.count*2),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),me=new T.Vector3();
  for(let t0=0;t0<nT;t0++){if(S[t0])continue;S[t0]=1;const L=[t0];for(let h=0;h<L.length;h++)for(const [u,s] of vic[L[h]]||[])if(!S[u]){S[u]=S[L[h]]*s;L.push(u);}
    if(L.length<20)continue;/* schegge: restano al giudizio della faccia */me.set(0,0,0);for(const t of L)for(let k=0;k<3;k++)me.add(a.fromBufferAttribute(p,ix.getX(t*3+k)));me.multiplyScalar(1/(L.length*3));
    let vol=0;for(const t of L){a.fromBufferAttribute(p,ix.getX(t*3)).sub(me);b.fromBufferAttribute(p,ix.getX(t*3+1)).sub(me);c.fromBufferAttribute(p,ix.getX(t*3+2)).sub(me);vol+=S[t]*a.dot(b.cross(c));}
    for(const t of L)for(let k=0;k<3;k++)V[ix.getX(t*3+k)*2]+=S[t]*(vol<0?-1:1);}
  for(let i=0;i<p.count;i++)V[i*2]=Math.sign(V[i*2]);V.forEach((_,i)=>{if(i&1)V[i]=9;});
  {const s=o.skeleton,P=n=>{const i=s?s.bones.findIndex(x=>x&&x.name===n):-1;return i<0?null:new T.Vector3().setFromMatrixPosition(s.boneInverses[i].clone().invert());};for(const l of ['l','r']){const e=P('lowerarm_'+l),h=P('hand_'+l);if(!e||!h)continue;h.sub(e);const L2=h.lengthSq();
    for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i).applyMatrix4(o.bindMatrix);if(a.x*e.x>0)V[i*2+1]=a.sub(e).dot(h)/L2;}}}
  F.setAttribute('aV3311',new T.BufferAttribute(V,2));n++;});return n;}
/* [giro 3308 · PO-3535] IL GOMITO PIEGATO. MISURATO in infermeria (braccio a 90 gradi): l'anello del gomito ha triangoli lunghi fino a 14 cm e il peso passa dall'omero all'avambraccio di colpo; piegando,
   qualche triangolo si rovescia e resta uno spicchio scuro, che da lontano e' una fila di puntini. Qui, una volta sola sul modello in cache e solo sul corpo delle scene (lod1: il lod0 e' gia' fitto, il lod2 si vede da lontano): entro 9 cm dal gomito
   i lati piu' lunghi di 4,5 cm si dividono a meta', e il peso passa da un osso all'altro in 16 cm lungo la bisettrice del gomito. Punti di prima, mano e manica non cambiano; +584 triangoli per corpo, 4-10 ms una volta sola. Rosso __CPM_NO_G3308. */
function _gomito3308(g){if(!g||!g.scene||g._k3308||(typeof window!=='undefined'&&window.__CPM_NO_G3308))return 0;g._k3308=1;const T=THREE,G4=['getX','getY','getZ','getW'],fatte=new Set();let nuovi=0;g.scene.updateMatrixWorld(true);
  g.scene.traverse(o=>{if(!o.isSkinnedMesh||!o.geometry||!o.geometry.index||[].concat(o.material)[0]?.name!=='Material.001'||fatte.has(o.geometry))return;const G=o.geometry,bs=o.skeleton.bones;if(!G.attributes.skinIndex||!G.attributes.skinWeight)return;fatte.add(G);
    const l=new T.Vector3().fromBufferAttribute(G.attributes.position,0).applyMatrix4(o.bindMatrix).x>0?'l':'r',ix=n=>bs.findIndex(b=>b.name===n+'_'+l),iU=ix('upperarm'),iL=ix('lowerarm'),iH=ix('hand');if(iU<0||iL<0||iH<0)return;
    const P0=i=>new T.Vector3().setFromMatrixPosition(o.skeleton.boneInverses[i].clone().invert()),E=P0(iL),bis=E.clone().sub(P0(iU)).normalize().add(P0(iH).sub(E).normalize()).normalize(),giu=bs.map(b=>{for(let z=b;z&&z.isBone;z=z.parent)if(z===bs[iL])return true;return false;});
    const N=Object.keys(G.attributes),A={};for(const n of N){const a=G.attributes[n];A[n]=[];for(let i=0;i<a.count;i++){const v=[];for(let k=0;k<a.itemSize;k++)v.push(a[G4[k]](i));A[n].push(v);}}
    const H=A.position.map(p=>new T.Vector3(...p).applyMatrix4(o.bindMatrix)),quattro=L=>{L.sort((a,b)=>b[1]-a[1]);L.length=Math.min(4,L.length);while(L.length<4)L.push([0,0]);const t=L.reduce((a,b)=>a+b[1],0)||1;return[L.map(x=>x[0]),L.map(x=>x[1]/t)];};
    let I=Array.from(G.index.array);for(let giro=0;giro<3;giro++){const M=new Map(),med=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(M.has(k))return M.get(k);const c=H[a].clone().lerp(H[b],0.5);if(H[a].distanceTo(H[b])<0.045||c.distanceTo(E)>0.09){M.set(k,-1);return -1;}
        const n=H.length;H.push(c);for(const at of N)if(at!=='skinIndex'&&at!=='skinWeight')A[at].push(A[at][a].map((v,j)=>(v+A[at][b][j])/2));const W=new Map();for(const v of [a,b])A.skinIndex[v].forEach((j,q)=>W.set(j,(W.get(j)||0)+A.skinWeight[v][q]/2));const [si,sw]=quattro([...W]);A.skinIndex.push(si);A.skinWeight.push(sw);M.set(k,n);nuovi++;return n;};
      const J=[];let mossi=0;for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],x=med(a,b),y=med(b,c),z=med(c,a),k=(x>=0)+(y>=0)+(z>=0);if(!k){J.push(a,b,c);continue;}mossi++;if(k===3){J.push(a,x,z,x,b,y,z,y,c,x,y,z);continue;}
        const giroP=[a,x,b,y,c,z].filter(v=>v>=0),s0=giroP.findIndex(v=>v===x||v===y||v===z),p=giroP.slice(s0).concat(giroP.slice(0,s0));for(let j=1;j+1<p.length;j++)J.push(p[0],p[j],p[j+1]);}I=J;if(!mossi)break;}
    H.forEach((h,i)=>{const d=h.clone().sub(E);if(d.length()>0.2)return;let gi=0,su=0;const Z=[];A.skinIndex[i].forEach((j,q)=>{const w=A.skinWeight[i][q];if(!(w>0))return;Z.push([j,w]);if(giu[j])gi+=w;else su+=w;});const t=Math.max(0,Math.min(1,(d.dot(bis)/0.08+1)/2)),n=t*t*(3-2*t);
      const L=Z.map(([j,w])=>[j,giu[j]?n*w/gi:(1-n)*w/su]);if(!(gi>0)&&n>0)L.push([iL,n]);if(!(su>0)&&n<1)L.push([iU,1-n]);const [si,sw]=quattro(L);A.skinIndex[i]=si;A.skinWeight[i]=sw;});
    for(const n of N){const z=G.attributes[n].itemSize;G.setAttribute(n,new T.BufferAttribute(n==='skinIndex'?new Uint16Array(A[n].flat()):new Float32Array(A[n].flat()),z));}G.setIndex(I);});
  return nuovi;}
/* [giro 3553] quanti modelli stanno arrivando adesso e quando e' arrivato l'ultimo: lo legge il velo delle scene (_arrivano3553, src/16) */
const _VOLO3553={n:0,t:0};
function loadGLB(url){
  // [7.8.1 collaudo PO «mai burattini»] NON cachare i FALLIMENTI: prima un errore transitorio (rete mobile
  //   durante il prefetch al boot) restava cachato come promise RIFIUTATA → ogni retry (incluso il caricamento
  //   del match) riceveva lo stesso rifiuto → soldatini per tutta la sessione. Ora il fallimento evince la
  //   cache → il match ri-scarica da zero. I successi restano cachati (il prefetch continua a giovare).
  if(!_glbCache[url]){_VOLO3553.n++;const via=()=>{_VOLO3553.n--;_VOLO3553.t=performance.now();};_glbCache[url]=new Promise((res,rej)=>{
    if(typeof THREE.GLTFLoader==='undefined'){rej(new Error('no GLTFLoader'));return;}
    _carica1552(url,g=>{try{(window.__CPM_FATTI233=window.__CPM_FATTI233||{})[url]=1;}catch(_e233){}/* [ottimizzazione memoria 12/12, rosso __CPM_NO_GLBP] il modello in cache teneva il suo lettore (g.parser) e con lui il file GLB intero

      (KHR_binary_glTF body: misurato ~10 MB con l'istantanea dell'heap, piu' json e cache del lettore). Nessuno lo usa dopo il caricamento: le geometrie hanno copie loro. */try{if(g&&!window.__CPM_NO_GLBP)delete g.parser;}catch(_eP){}_marcaGLTF178(g);/* [giro 1942 · PO-2169] I RITOCCHI DEL CORPO A COMPITI SEPARATI. Sul corpo con la maglia (kit-adapter) saldature, orlo, sotto-maglia e colletto (giri 1586-1817) giravano nello stesso compito del caricamento: misurato a CPU x2 aperta la scheda partita, un compito unico di 1,7 s. Ora ogni ritocco ha il suo compito (setTimeout 0), nello stesso ordine e sulla stessa geometria: il modello in cache esce identico, solo piu' tardi di qualche fotogramma. Rosso __CPM_NO_G1942 = tutti in un colpo. */const _finali3447=[()=>{try{_giunta2285(g);}catch(_e2285){}},()=>{try{if(/cgtrader/i.test(url))_giro1611(g);}catch(_e1611){}},()=>{try{_polsi2375(g);}catch(_e2375){}},()=>{try{if(/kit-adapter/i.test(url))_piede1744(g);}catch(_e1744){}},()=>{try{if(/cgtrader-clip-rohr/i.test(url)){_pugno2021(g);_indice2151(g);_festa3783(g);_polsiFesta2980(g);}if(/cgtrader/i.test(url))_lato3198(g);if(/cgtrader/i.test(url))_idleCalmo1029(g);else if(/regular-anim-idle\.glb/i.test(url)&&!(typeof window!=='undefined'&&window.__CPM_NO_G1345))_idleCalmo1029(g,1);}catch(_e1029){}},()=>{try{const _cg196=/cgtrader/i.test(url)||(!(typeof window!=='undefined'&&window.__CPM_NO_G1200)&&/bimbo-renderhub/i.test(url));/* [giro 1200 provvisorio] il bambino delle mascotte (giro 1109) e' un modello voluto, non un corpo di riserva: senza la marca l'ingresso in campo restava al 95% (rosso __CPM_NO_G1200) */if(g&&g.scene)g.scene.traverse(o=>{if(o.isBone)o.userData.rq196=o.quaternion.toArray();if(_cg196)o.userData.cg196=1;});}catch(_e196){}},/* [giro 196 PO-449] marca d'origine (corpo CGTrader si/no) e rotazione di riposo di ogni osso: la copiano i cloni (userData), e il testimone __CPM_T196W riconosce la T-pose (ossa ferme sulla posa di riposo) e i corpi non CGTrader */()=>{try{if(/cgtrader/i.test(url))_omero2977(g);}catch(_e2977){try{window.__CPM_E2977=String(_e2977);}catch(_){}}},()=>{try{if(/cgtrader/i.test(url))_muscoli3960(g);}catch(_e3960){try{window.__CPM_E3960=String(_e3960);}catch(_){}}},()=>{try{if(/cgtrader/i.test(url))_gomito3427(g);}catch(_e3427){try{window.__CPM_E3427=String(_e3427);}catch(_){}}},()=>{try{if(/cgtrader-review-lod1/i.test(url))_gomito3308(g);}catch(_e3308){try{window.__CPM_E3308=String(_e3308);}catch(_){}}},()=>{try{if(/cgtrader/i.test(url))_verso3311(g);}catch(_e3311){try{window.__CPM_E3311=String(_e3311);}catch(_){}}}];const _fine1942=()=>{for(const f of _finali3447)f();res(g);};const _passi1942=(/kit-adapter/i.test(url)&&g&&g.scene)?[()=>_segna470(g.scene,url),()=>_buchi1745(g.scene),()=>_orlo1586(g.scene),()=>_sotto1740(g.scene),()=>_colletto1817(g.scene)]:[];const _g3447=!(typeof window!=='undefined'&&window.__CPM_NO_G3447);if(typeof window!=='undefined'&&window.__CPM_NO_G1942){try{for(const f of _passi1942)f();}catch(_e1586){}_fine1942();}else{let _i1942=0;const _va1942=()=>{if(_i1942>=_passi1942.length){_fine1942();return;}const f=_passi1942[_i1942++];try{f();}catch(_e1586){_i1942=_passi1942.length;}setTimeout(_va1942,0);};/* [giro 3447 · PO-3674] I RITOCCHI RIMASTI IN BLOCCO. Misurato (sito costruito, CPU x4, nei primi secondi dopo «Continua»): la sotto-maglia 412-427 ms in un compito e i ritocchi finali (polsi, braccia, gomito) 320-328: la Home restava ferma. Ora si lavora a tratti di ~8 ms, stesso ordine e stessa geometria; il modello si consegna quando sono finiti tutti. Rosso __CPM_NO_G3447 = i passi del 1942. */if(_passi1942.length&&_g3447){const L=[..._passi1942,..._finali3447],n1=_passi1942.length;L[3]=()=>_sotto1740g(g.scene);let i=0,it=null;const va=()=>{const t0=performance.now();for(;;){if(!it&&i>=L.length){res(g);return;}try{if(it){if(it.next().done){it=null;i++;}}else{const x=L[i]();if(x&&typeof x.next==='function')it=x;else i++;}}catch(_e3447){it=null;i=i<n1?n1:i+1;}if(performance.now()-t0>8)break;}setTimeout(va,0);};setTimeout(va,0);}else if(_passi1942.length)setTimeout(_va1942,0);else _fine1942();}},e=>{try{if(e&&typeof window!=='undefined')(window.__CPM_GLBP196=window.__CPM_GLBP196||{})[url]=[e.loaded||0,e.total||0];}catch(_e196p){}}/* [giro 196] byte arrivati per file: la barra della schermata d'attesa */,rej);
  }).catch(e=>{try{delete _glbCache[url];}catch(_){}throw e;});_glbCache[url].then(via,via);
    /* [giro 3462] il modello del bambino arriva con le sue teste (assets/bimbi); se non arrivano in 8 s restano quelle di prima */if(/bimbo-renderhub/.test(url)&&typeof _prendi3462==='function'){const p0=_glbCache[url];_glbCache[url]=p0.then(g=>Promise.race([_prendi3462(),new Promise(s=>setTimeout(s,8000))]).then(()=>g,()=>g));}}
  return _glbCache[url];
}
/* [giro 233 · PO-453 «primo avvio leggero»] MISURATO (tests/visual/misura-233.mjs, telefono 375x667, primo avvio): entro 2,5 s dal
   menu partivano da sole 34 richieste per 49,5 MB (corpi CGTrader lod0+lod1+lod2 27,5 MB, capelli PNG 9,9 MB, corpo «regular» x3
   6,3 MB, clip 5,8 MB) senza che il giocatore avesse fatto nulla. E in partita (146 campioni) il livello intermedio non e' mai
   acceso: 1 corpo a lod0 (l'eroe), 22 a lod2, 0 a lod1; nel lod0 12,3 MB su 16,4 sono immagini 2048 px.
   Ora: (1) all'apertura del menu NON si scarica nessun modello; i modelli si chiedono quando il giocatore entra in gioco
   (schermata di creazione → corpo dell'intro e poi corpi del provino; ingresso nella carriera e apertura della partita → corpi
   della partita; cerimonie → al montaggio), cosi' arrivano PRIMA della prima scena 3D (PO-237/PO-241: la prima partita non deve
   pagare il caricamento), sempre
   con un avanzamento VISIBILE (pillola in alto, o schermata d'attesa sopra la scena finche' i corpi non ci sono); (2) su un
   dispositivo leggero (lato corto dello schermo ≤ 500 px, o ≤ 4 GB dichiarati, o «risparmio dati») il livello piu' pesante non si
   scarica: l'eroe usa il lod1 (12.244 triangoli, immagini 1024 px); (3) i capelli sono WebP (9,9 → 0,85 MB, ritaglio alfa identico,
   tools/capelli-233.py); (4) le due varianti di corporatura del corpo «regular» (4,2 MB) non si scaricano nel modo CGTrader, dove
   quel corpo non si vede mai (giro 196). Rosso __CPM_NO_G233 = tutto come nella 7.999.196. Guardiano npm run avvio-233. */
function _g233(){return !(typeof window!=='undefined'&&window.__CPM_NO_G233);}
function leggero233(){try{if(typeof window==='undefined')return false;const f=window.__CPM_DETT233;if(f==='alto')return false;if(f==='leggero')return true;/* solo banco di prova */
  if(!_g233())return false;const s=Math.min((window.screen&&screen.width)||9999,(window.screen&&screen.height)||9999);const c=navigator.connection||{};
  return s<=500||(!!navigator.deviceMemory&&navigator.deviceMemory<=4)||!!c.saveData;}catch(_e){return false;}}
function urlLod233(liv){return './assets/cgtrader-review-'+((liv==='lod0'&&leggero233())?'lod1':liv)+'-kit-adapter.glb';}
/* [giro 1035 · PO-1229 «scene 3D di qualita', badando a prestazioni e memoria»] LE MAPPE DELLA TESTA A 1024. MISURATO (censimento
   delle trame, 412x915, corpi accesi): le quattro mappe testa+capelli CGTrader (KorwardNativeHair_*, viso, collo e capelli nello stesso
   atlante) sono 2048x2048: negli autografi 3 mappe = 12,6 dei 22,1 Mpx di trame della scena, nella parata 4 = 16,8 di 28,1 (con le
   mipmap ~22 MB di scheda grafica l'una). Su un telefono a 412 px un viso in primo piano occupa ~150-200 px: la mappa a 1024 (il viso
   ~256 texel) basta e costa un quarto. Si riduce con createImageBitmap SENZA premoltiplicare l'alfa (una tela 2D premoltiplica e
   annerisce il colore dei texel trasparenti: frange scure sui ricci col ritaglio alfa) e SENZA conversione di colore (three carica le
   immagini con UNPACK_COLORSPACE_CONVERSION a NONE: con la conversione del browser i visi uscivano slavati, foto del primo tentativo). La bitmap si prepara accanto alla decodifica
   (__CPM_TESTE237) e la trama la usa subito; se non e' ancora pronta la trama parte con l'immagine intera e la cambia appena arriva.
   Rosso window.__CPM_NO_G1035C = mappe a 2048 come prima. Guardiano npm run capelli-1035. */
function _g1035c(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G1035C);}catch(_e){return true;}}
const LATO1035=1024;
function rid1035(im){try{if(!_g1035c()||!im||typeof createImageBitmap!=='function')return null;const w=(im.naturalWidth|0)||(im.width|0);if(w<=LATO1035)return null;
  const C=window.__CPM_RID1035=window.__CPM_RID1035||{n:0,pronte:0,ko:0,m:new Map()};let r=C.m.get(im);
  if(!r){r={b:null,p:null};C.m.set(im,r);C.n++;const o1035={resizeWidth:LATO1035,resizeHeight:Math.round(LATO1035*((im.naturalHeight|0)||(im.height|0)||w)/w),resizeQuality:'high',premultiplyAlpha:'none',colorSpaceConversion:'none'};
    /* [giro 1330 · PO-1557 «apertura dell'app»] createImageBitmap su un <img> riduce la trama SUL FILO PRINCIPALE: misurato a processore x4
       quattro compiti da ~450 ms appena compare la Home della carriera (le quattro teste che prepara233('partita') scarica entrando), 2 s
       di tocchi in attesa. Dal file (Blob) il browser decodifica e riduce in un filo a parte: stessi parametri, stessa trama, Home libera.
       Il file e' gia' nella cache del browser (l'<img> lo ha appena scaricato). Se il file non si legge si torna al percorso di prima.
       Rosso window.__CPM_NO_G1330 = riduzione dall'<img>. Guardiano npm run apertura-1330. */
    const _src1330=(typeof window!=='undefined'&&!window.__CPM_NO_G1330&&typeof fetch==='function')?(im.currentSrc||im.src||''):'';
    const _img1330=()=>createImageBitmap(im,o1035);
    r.p=(_src1330?fetch(_src1330,{cache:'force-cache'}).then(x=>{if(!x.ok)throw 0;return x.blob();}).then(bl=>createImageBitmap(bl,o1035)).then(b=>{C.blob1330=(C.blob1330|0)+1;return b;},_img1330):_img1330()).then(b=>{try{b._src1035=im.currentSrc||im.src||'';}catch(_e){}r.b=b;C.pronte++;return b;}).catch(()=>{C.ko++;return null;});}
  return r;}catch(_e){return null;}}
/* la trama della testa a 1024: con la bitmap gia' pronta la usa subito, altrimenti la cambia appena arriva (needsUpdate: three ricarica
   la trama alla nuova misura e la scheda libera la vecchia) */
function mappaTesta1035(tex){try{if(!tex||!tex.image)return tex;const im=tex.image,r=rid1035(im);if(!r)return tex;
  if(r.b){tex.image=r.b;tex.needsUpdate=true;return tex;}
  r.p.then(b=>{try{if(b&&tex.image===im){tex.image=b;tex.needsUpdate=true;}}catch(_e){}});return tex;}catch(_e){return tex;}}
function urlTesta233(k){return _g233()?'./assets/hair-colors/webp/HEAD_hair_'+k+'.webp':'./assets/hair-colors/source-textures/HEAD_hair_'+k+'.png';}
/* avanzamento (0..1) di un elenco di file: byte arrivati su byte attesi (loadGLB li annota in __CPM_GLBP196); un file senza
   dimensione dichiarata conta come la media degli altri */
function avanz233(urls){try{const P=(typeof window!=='undefined'&&window.__CPM_GLBP196)||{},F=(typeof window!=='undefined'&&window.__CPM_FATTI233)||{};let a=0,t=0,n=0,ign=0,fat=0;
  urls.forEach(u=>{const p=P[u];if(F[u]){fat++;if(p&&p[1]>0){a+=p[1];t+=p[1];n++;}else ign++;}else if(p&&p[1]>0){a+=Math.min(p[0],p[1]);t+=p[1];n++;}else ign++;});
  if(!urls.length)return 1;if(!n)return fat/urls.length;const m=t/n;return Math.max(0,Math.min(1,(a+m*urls.filter(u=>F[u]&&!(P[u]&&P[u][1]>0)).length)/(t+m*ign)));}catch(_e){return 0;}}
function _segna233(url,pr){try{pr.then(()=>{(window.__CPM_FATTI233=window.__CPM_FATTI233||{})[url]=1;},()=>{});}catch(_e){}return pr;}
/* pillola in alto «Scarico i giocatori 3D · NN%»: visibile finche' un gruppo e' in volo e nessuna schermata d'attesa la sostituisce */
const _vol233={gruppi:[],iv:0};
/* [giro 302 PO-589, PO 20/11 «Colori del tema» — rosso window.__CPM_NO_G302] LA STRISCIA DI SCARICO PARLA COL TEMA. Prima: fondo
   rgba(5,8,20,.94), riempimento ambra al 38% alto quanto la striscia, testo bianco da 11 px (colori scritti a mano). Ora: fondo =
   superficie scura del tema (TINTE.sup), testo TINTE.testo da 13 px, e la barra e' un filo di 3 px in basso (binario TINTE.tasto) con la
   sfumatura nel colore d'accento del tasto principale (tasto235: il colore del club in carriera, crema fuori; alzato da legCol944 se
   sul fondo scuro non si vedrebbe). Il testo non sta mai sopra la barra: il contrasto e' quello testo/superficie in ogni club. La striscia e' alta 16 px (13 di riga + 3 di
   barra; prima 19): MISURATO, i tasti in alto (Home da PC, «Salva» e «Opzioni» in carriera) cominciano a 16 px, e la striscia da 19
   ne copriva 3 px di riquadro; a 25 px copriva anche la scritta della versione nella Home del telefono. */
function _acc302(){try{const b=tasto235(false).bg;const c=(typeof b==='string'&&b[0]==='#')?legCol944(b,TINTE.sup):TINTE.testo;return (typeof c==='string'&&c)?c:TINTE.testo;}catch(_e){return TINTE.testo;}}
function _sfum302(){const c=_acc302();return /^#[0-9a-f]{6}$/i.test(c)?'linear-gradient(90deg,'+c+'73,'+c+')':c;}
function _pillola233(){try{if(typeof document==='undefined')return;const vivi=_vol233.gruppi.filter(g=>!g.fine);let el=document.getElementById('cpm-avanz233');
  const coperta=!!document.querySelector('[data-cpm="attesa196"],[data-cpm="attesa233"]'+(_g3000(3003)?',[data-scena3000],[data-cpm="provino-cartellino"]':''));/* [giro 3003] sulle schermate dei primi passi la striscia si sovrapponeva alla testata: li' non serve */
  if(!vivi.length){_vol233.max=0;if(el)el.remove();if(_vol233.iv){clearInterval(_vol233.iv);_vol233.iv=0;}return;}
  if(!el){el=document.createElement('div');el.id='cpm-avanz233';el.setAttribute('data-cpm','avanzamento233');el.setAttribute('role','status');
    /* striscia sottile in cima allo schermo (larga tutto, alta 18 px + area sicura): non copre titoli ne' tasti e non prende i tocchi */
    if(_g302()){el.setAttribute('data-tema302','1');el.style.cssText='position:fixed;left:0;right:0;top:0;z-index:9000;pointer-events:none;background:'+TINTE.sup+';color:'+TINTE.testo+';font:700 13px/13px system-ui,sans-serif;text-align:center;padding-top:env(safe-area-inset-top, 0px);padding-bottom:3px;white-space:nowrap;overflow:hidden;';
      el.innerHTML='<span data-binario302 style="position:absolute;left:0;right:0;bottom:0;height:3px;background:'+TINTE.tasto+'"></span><span data-b style="position:absolute;left:0;bottom:0;height:3px;width:0;transition:width .3s linear"></span><span data-t style="position:relative;top:-1px"></span>';/* -1 px: misurato, la gamba della «g» finiva a 14 px, uno dentro la barra (che comincia a 13) */}else{
    el.style.cssText='position:fixed;left:0;right:0;top:0;z-index:9000;pointer-events:none;background:rgba(5,8,20,0.94);color:#fff;font:700 11px/18px system-ui,sans-serif;text-align:center;padding-top:env(safe-area-inset-top, 0px);white-space:nowrap;overflow:hidden;border-bottom:1px solid rgba(245,158,11,0.45);';
    el.innerHTML='<span data-b style="position:absolute;left:0;bottom:0;height:18px;width:0;background:rgba(245,158,11,0.38);transition:width .3s linear"></span><span data-t style="position:relative"></span>';}document.body.appendChild(el);}
  const U=[];vivi.forEach(g=>g.urls.forEach(u=>{if(U.indexOf(u)<0)U.push(u);}));const p=_vol233.max=Math.max(_vol233.max|0,Math.round(avanz233(U)*100));/* mai all'indietro: la dimensione di un file si conosce solo quando comincia ad arrivare */
  el.style.display=coperta?'none':'block';el.setAttribute('data-pct',String(p));el.querySelector('[data-t]').textContent=(window.__CPM_NO_G1365?'Scarico i giocatori 3D · ':'Preparo i giocatori · ')+p+'%'/* [giro 1365] parola tecnica fuori dalla vista del giocatore */;{const _b302=el.querySelector('[data-b]');_b302.style.width=Math.max(2,p)+'%';if(el.hasAttribute('data-tema302'))_b302.style.background=_sfum302();}/* [giro 302] il colore del club puo' arrivare a scarico in corso */
  try{(window.__CPM_G233=window.__CPM_G233||{}).pillola={pct:p,visibile:!coperta,t:Date.now()};}catch(_e){}
  if(!_vol233.iv)_vol233.iv=setInterval(_pillola233,250);}catch(_e){}}
/* chiede un gruppo di modelli (stesse URL esatte delle scene, cosi' _glbCache le riconosce), sei in volo insieme (PO-241) */
function prepara233(gruppo){try{if(typeof window==='undefined'||window.__CPM_GLB===false||!_g233()||window.__CPM_NO_PRE237)return null;
  {const es=_vol233.gruppi.find(g=>g.gruppo===gruppo&&(!g.fine||g.fatti===g.urls.length));if(es)return es;}/* gia' in volo o gia' arrivato: una volta sola */
  if((function(){try{return localStorage.getItem('cpm-glb')==='0'||/[?&]glb=0\b/.test((window.location&&window.location.search)||"");}catch(e){return false;}})())return null;
  const cg=typeof _hyperQ23==='function'&&_hyperQ23()==='cgtrader-highlight-optimized';let L=[];
  if(gruppo==='intro'){if(cg&&!window.__CPM_NO_CGINTRO)L=['./assets/cgtrader-review-lod1-kit-adapter.glb'];}
  else if(gruppo==='partita'){L=['korward-regular-player'].concat(cg?[]:['korward-regular-player-slim','korward-regular-player-stocky']).concat(['idle','jog','kick','penalty','header','tackle','volley','gk-dive','gk-catch','gk-block','receive','throwin','jog-back','strafe-left','strafe-right','pass','dribble','change-direction','missed-chance','walk'].map(n=>'korward-regular-anims/regular-anim-'+n)).map(n=>'./assets/'+n+'.glb');
    if(cg){['lod0','lod1','lod2'].forEach(l=>{const u=urlLod233(l);if(L.indexOf(u)<0)L.push(u);});L=L.concat(['./assets/cgtrader-clip-mixamo.glb','./assets/cgtrader-clip-po.glb','./assets/cgtrader-clip-po2.glb']);
      const T=window.__CPM_TESTE237=window.__CPM_TESTE237||{};['brown','black','blond','auburn'].forEach(k=>{try{if(T[k])return;const im=new Image();im.decoding='async';im.src=urlTesta233(k);const fatto=()=>{T[k]=im;rid1035(im);};if(im.decode)im.decode().then(fatto).catch(()=>{});else im.onload=fatto;}catch(e){}});}}
  if(!L.length)return null;const g={gruppo,urls:L,t0:Date.now(),fine:null,fatti:0};_vol233.gruppi.push(g);
  try{const w=(window.__CPM_G233=window.__CPM_G233||{});(w.gruppi=w.gruppi||[]).push(g);}catch(_e){}
  const agg237=()=>{try{const G=_vol233.gruppi;window.__CPM_PRE237={fatti:G.reduce((s,x)=>s+x.fatti,0),tot:G.reduce((s,x)=>s+x.urls.length,0),t0:G[0].t0,fine:G.every(x=>x.fine)?Date.now()-G[0].t0:null};}catch(_e){}};agg237();/* lo stesso testimone delle sonde di PO-237/PO-241 */
  let prox=0,vivi=Math.min(window.__CPM_NO_ATTESA241?1:6,L.length);const n0=vivi;const pross=()=>{const i=prox++;if(i>=L.length){if(--vivi===0){g.fine=Date.now()-g.t0;agg237();_pillola233();}return;}_segna233(L[i],loadGLB(L[i])).then(()=>{g.fatti++;agg237();},()=>{}).then(pross);};
  if(gruppo==='partita')dopoVolti3003(()=>{for(let k=0;k<n0;k++)pross();});else for(let k=0;k<n0;k++)pross();_pillola233();return g;}catch(_e){return null;}}
/* [giro 1175a · PO 21/12 «la rotella e la schermata nera mentre carica il 3D: piu' carina la schermata di precaricamento»; rosso window.__CPM_NO_G1175a]
   UNA SOLA schermata d'attesa per tutte le scene 3D (intro, presentazione, parata, ritiro, spogliatoio, partita): fondo scuro opaco con un alone nel
   colore del club (_TP235.c, crema fuori carriera), disco col pallone che pulsa, titolo della scena in arrivo, un consiglio, la barra di prima con un
   riflesso che scorre. Nessuna immagine: solo CSS e testo (peso ~0). Barra, percentuale e attributi (data-b, data-p, data-binario302) sono quelli di
   prima: i guardiani 233/302 leggono quelli. Con prefers-reduced-motion niente animazione. Chi aggiunge una scena 3D con attesa passa da qui. */
const _TIT1175a={intro:"Si entra in campo",presentazione:"La presentazione",parata:"La festa",ritiro:"Il ritiro",spogliatoio854:"Lo spogliatoio",partita:"Si va in campo"};
const _TIP1175a=["Nei momenti chiave della partita la scelta è tua: leggi la situazione prima di toccare.","La forma e il morale cambiano da una partita all'altra: guarda la Home prima di scendere in campo.","Ogni stagione ha le sue sfide: le trovi nella scheda Carriera.","Un buon allenamento oggi è un voto in più domani."];
function _g1175a(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1175a);}
function _col1175a(){try{const c=_TP235&&_TP235.c;return(typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c))?c:'#f59e0b';}catch(_e){return '#f59e0b';}}
function _css1175a(){try{if(typeof document==='undefined'||document.getElementById('cpm-att1175a'))return;const st=document.createElement('style');st.id='cpm-att1175a';
  st.textContent='@keyframes cpmAttPal1175a{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}@keyframes cpmAttRif1175a{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}[data-b]{position:relative;overflow:hidden}[data-att1175a] [data-b]::after{content:"";position:absolute;top:0;bottom:0;width:30%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:cpmAttRif1175a 1.4s linear infinite}[data-att1175a] [data-pal1175a]{animation:cpmAttPal1175a 1.6s ease-in-out infinite}@media (prefers-reduced-motion:reduce){[data-att1175a] [data-b]::after,[data-att1175a] [data-pal1175a]{animation:none}}';
  document.head.appendChild(st);}catch(_e){}}
/* [giro 2756 · PO-2983 · Antonio 25/12 21:00 «Nelle scene 3d il caricamento non deve essere con schermata nera»] LO SFONDO DELL'ATTESA E' A COLORI.
   Misurato (film dell'apertura di 19 scene, 384x758): 14 restavano nere da 4 a 15 s sul banco, sotto il velo del giro 1029 coi soli tre puntini; e la
   schermata di caricamento con la barra, col suo fondo quasi nero, sembrava nera anche lei. Ora tutte le attese hanno lo stesso fondo: il cielo nel
   colore del club, due fasci di luce e il prato. Solo sfumature CSS: niente immagini, niente scheda grafica. Un club nero, bianco o grigio prende il
   blu della sera. Rosso __CPM_NO_G2756. */
function _g2756(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G2756);}catch(_e){return true;}}
function _tinta2756(c){let h=218,s=.5;const m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c||'');if(m){const[r,g,b]=m.slice(1).map(v=>parseInt(v,16)/255),M=Math.max(r,g,b),n=Math.min(r,g,b),d=M-n,l=(M+n)/2,q=d?d/(1-Math.abs(2*l-1)):0;
    if(d>.1&&q>.15){h=Math.round(60*(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4));s=Math.min(.68,Math.max(.4,q));}}
  return l=>'hsl('+h+','+Math.round(s*100)+'%,'+l+'%)';}
function _fondo2756(c){const t=_tinta2756(c);return 'conic-gradient(from 148deg at 8% -4%,transparent 0deg,rgba(255,255,255,.17) 9deg,transparent 20deg),conic-gradient(from 192deg at 92% -4%,transparent 0deg,rgba(255,255,255,.17) 11deg,transparent 20deg),'
  +'linear-gradient(180deg,rgba(255,255,255,.30),rgba(255,255,255,0) 14%) 0 100%/100% 21% no-repeat,repeating-linear-gradient(90deg,#2c7a45 0 12.5%,#338a4f 12.5% 25%) 0 100%/100% 21% no-repeat,'
  +'linear-gradient(180deg,'+t(17)+' 0%,'+t(25)+' 45%,'+t(38)+' 79%) '+t(25);}
/* il fondo dei riquadri che contengono una scena 3D: si vede finche' la tela non c'e' (il ritiro costruisce il campo in un colpo solo e lascia vedere solo questo). v = il colore di prima */
function sf2756(v){return _g2756()?_fondo2756(_col2756()):v;}
function _col2756(){return (_TP235&&_TP235.c)||null;}/* il colore del club; fuori dalla carriera il blu della sera */
/* la schermata sotto cui una scena si prepara: disco col pallone e titolo, dentro il riquadro della tela e SOTTO ai testi e a «Salta» della scena */
const _TIT2756={spogliatoio854:"Lo spogliatoio",discorso2588:"La sala del club",pullman1020:"Verso lo stadio",aereo1348:"Si parte",sorteggio1021:"Il sorteggio",gala51:"La notte dei premi",ufficio862:"L'ufficio",firma1019:"La firma",arrivo2560:"La presentazione"};
/* [giro 2797] dove succede la scena in arrivo: il suo luogo disegnato fa da fondo all'attesa */
const _LUO2797={"Lo spogliatoio":"spogliatoio","L'ufficio":"ufficio","La firma":"ufficio","L'infermeria":"campo"};
const _attesa2797=(tit,def,luo,pieno)=>typeof _quadri2797==="function"&&_quadri2797()?(pieno?sfondoPieno3225:sfondo2797)(luo||_LUO2797[tit]||"stadio",(DI2797.player||{}).club,...(pieno===2?[1]:[])):def;
/* [giro 3225 · PO-3452] sul telefono l'attesa di una scena riempie il suo riquadro (da 700 px in su il disegno e' gia' alto quanto il riquadro e si ripete di lato). Rosso window.__CPM_NO_G3225 */
const _g3225=()=>typeof window!=='undefined'&&!window.__CPM_NO_G3225&&window.innerWidth<700;
/* [giro 2797] i sipari sono scritti a mano (innerHTML), fuori da React: la regola «niente emoji nel filo» li' non arriva. Qui il segno nasce gia' disegnato */
function segnoHtml2797(e,d){const k=_F2794()&&(SEGNI2798[e.replace(/\uFE0F/g,"")]||_ALTRI2940[e.replace(/\uFE0F/g,"")]||"marcatori");return k&&ICO2797[k]?'<svg width="'+d+'" height="'+d+'" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICO2797[k]+'"/></svg>':e;}
function _schermo2756(cv){try{const host=cv&&cv.parentElement;if(!host||!_g2756()||!cv.isConnected)return null;const q=cv.getBoundingClientRect();if(q.width<innerWidth*.8||q.height<innerHeight*.25)return null;
  _css1175a();if(getComputedStyle(host).position==='static')host.style.position='relative';let tit='';for(let x=host;x&&!tit;x=x.parentElement)tit=x.getAttribute('data-tit2756')||_TIT2756[x.getAttribute('data-cpm')]||'';
  const k=q.height<420?.72:1,d=document.createElement('div');d.setAttribute('data-att2756','');
  d.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;opacity:.995;pointer-events:none;background:'+_attesa2797(tit,_fondo2756(_col2756()),(host.closest('[data-luo2797]')||{dataset:{}}).dataset.luo2797,_g3225())+';display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:inherit;box-sizing:border-box;padding:0 26px '+Math.round(_g3225()&&typeof _quadri2797==="function"&&_quadri2797()?q.height*.36:70*k)+'px;';/* [giro 3225] pallone e titolo stanno nel cielo del disegno, non sulla folla */
  d.innerHTML='<div data-pal2756 style="width:'+64*k+'px;height:'+64*k+'px;border-radius:50%;border:2px solid rgba(255,255,255,.75);background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-size:'+32*k+'px;margin-bottom:'+12*k+'px;animation:cpmAttPal1175a 1.6s ease-in-out infinite">'+segnoHtml2797('⚽',34*k)+'</div><div style="font-size:'+Math.round(20*k)+'px;font-weight:900;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.35)">'+(tit||'Ci siamo quasi')+'</div>';
  host.appendChild(d);return d;}catch(_e){return null;}}/* .995: un fondo del tutto opaco farebbe saltare la tela che sta sotto al compositore del browser, e la resa che prepara i materiali scivolerebbe a scena aperta (stesso motivo del «nero, non trasparente» del giro 1029) */
function _viaSchermo2756(d,subito){try{if(!d||!d.parentNode)return;if(subito){d.parentNode.removeChild(d);return;}d.style.transition='opacity .35s ease-out';d.style.opacity='0';setTimeout(()=>{try{if(d.parentNode)d.parentNode.removeChild(d);}catch(_e){}},420);}catch(_e){}}
function _dati1175a(nome){const c=_col1175a();const k=Math.floor(Date.now()/4000);return{c,chiaro:_g2756()?"rgba(255,255,255,.75)":null,tit:_TIT1175a[nome]||"Ci siamo quasi",tip:_TIP1175a[k%_TIP1175a.length],fondo:_g2756()?_attesa2797(_TIT1175a[nome],_fondo2756(_col2756()),null,_g3225()&&2):'radial-gradient(circle at 50% 36%,'+c+'38 0%,#050814 68%)'+((typeof window!=='undefined'&&window.__CPM_NO_G1201)?'':',#050814')};}/* [giro 1201 · PO-1427 · prova-sito] lo sfondo dell'attesa e' OPACO (giro 196: «dietro non si vede niente»): il centro del cerchio colorato era trasparente al 78% e sotto si leggeva «Si accendono i riflettori» del velo dell'ingresso (7-8 s con la rete del telefono, foto di Antonio 22/12 00:10). Ora il cerchio sta su un fondo pieno. Rosso __CPM_NO_G1201 */
/* versione React (la partita, src/15): stesse scritte, stessi colori */
function AttesaScena1175a({nome,pct,sotto,marca}){_css1175a();const d=React.useMemo(()=>_dati1175a(nome),[nome]);const p=Math.round((pct||0)*100);
  return<div data-att1175a="" data-cpm={marca} style={{position:"absolute",inset:0,background:d.fondo,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:typeof _quadri2797==="function"&&_quadri2797()?"flex-end":"center",zIndex:42,padding:typeof _quadri2797==="function"&&_quadri2797()?"0 26px 9%":"0 26px",textAlign:"center"}}>
    <div data-pal1175a="" style={{width:64,height:64,borderRadius:"50%",border:"2px solid "+(d.chiaro||d.c),background:d.chiaro?"rgba(255,255,255,.16)":d.c+"22",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:32,marginBottom:14}}>⚽</div>
    <div style={{fontSize:FS.caption,fontWeight:800,color:"rgba(255,255,255,0.62)",letterSpacing:1.6,textTransform:"uppercase",marginBottom:4}}>Caricamento dei giocatori</div>
    <div style={{fontSize:20,fontWeight:900,color:"#fff",marginBottom:8}}>{d.tit}</div>
    <div style={{fontSize:FS.small,color:"rgba(255,255,255,0.78)",lineHeight:1.5,maxWidth:300,marginBottom:14}}>{sotto||d.tip}</div>
    <div style={{width:"min(260px,70%)",height:8,background:"rgba(255,255,255,0.14)",borderRadius:RAD.pill,overflow:"hidden"}}>
      <div data-cpm="attesa196-barra" data-b="" style={{height:"100%",width:Math.max(4,p)+"%",background:"linear-gradient(90deg,"+d.c+"73,"+d.c+")",borderRadius:RAD.pill,transition:"width 0.3s linear"}}/></div>
    <div style={{marginTop:8,fontSize:FS.caption,color:"rgba(255,255,255,0.6)",fontVariantNumeric:"tabular-nums"}}>{p}%</div>
  </div>;}
/* schermata d'attesa SOPRA una scena 3D (intro, cerimonie) finche' i suoi corpi non ci sono: opaca, con barra e percentuale.
   Compare solo se l'attesa supera 250 ms (file gia' in memoria = nessun lampo). Ritorna la funzione che la toglie. */
function copri233(host,urls,pr,nome){try{if(!_g233()||!host||typeof document==='undefined')return ()=>{};let el=null,iv=0,finito=false;const t0=Date.now();
  const reg={nome:nome||'?',t0,vista:false,ms:null,esito:null};try{const w=(window.__CPM_G233=window.__CPM_G233||{});(w.coperture=w.coperture||[]).push(reg);}catch(_e){}
  urls.forEach(u=>{try{if(_glbCache[u])_segna233(u,_glbCache[u]);}catch(_e){}});
  /* [settimo giro bug 31/12, avvio-233 parte 2] la copertura dell'intro nasce gia' sulla schermata di creazione (scena preparata in anticipo,
     ospite ancora nascosto) e il tetto di 20 s partiva da li': con la rete lenta la copertura spariva 4 s dopo l'apertura vera e la scena
     restava SENZA CORPI per altri 9 s (misurato: copertura tolta a 15,8 s dal tocco, corpi a 24,7 s). Ora il tetto conta da quando la
     copertura e' davvero a video; oltre 60 s dalla nascita resta il tetto di sicurezza. Rosso __CPM_NO_GTETTO = tetto dalla nascita. */
  const _gTetto=!(typeof window!=='undefined'&&window.__CPM_NO_GTETTO);let tVis=0;
  let mx=0;const agg=()=>{if(!el)return;if(_gTetto&&!finito){const _r=el.getBoundingClientRect();if(_r.width>0&&_r.height>0&&!tVis)tVis=Date.now();if(tVis&&Date.now()-tVis>=20000&&!(window.__CPM_NO_G1202)){via('tetto');return;}}const p=mx=Math.max(mx,Math.round(avanz233(urls)*100));el.setAttribute('data-pct',String(p));el.querySelector('[data-b]').style.width=Math.max(4,p)+'%';el.querySelector('[data-p]').textContent=p+'%';};
  const tm=setTimeout(()=>{if(finito)return;el=document.createElement('div');el.setAttribute('data-cpm','attesa233');el.setAttribute('data-scena',nome||'');el.setAttribute('role','status');
    if(_g1175a()){_css1175a();const d=_dati1175a(nome);el.setAttribute('data-att1175a','');el.style.cssText='position:absolute;inset:0;z-index:3;background:'+d.fondo+';display:flex;flex-direction:column;align-items:center;'+(typeof _quadri2797==="function"&&_quadri2797()?'justify-content:flex-end;padding:0 26px 9%;':'justify-content:center;padding:0 26px;')+'text-align:center;font-family:inherit;';
      el.innerHTML='<div data-pal1175a style="width:64px;height:64px;border-radius:50%;border:2px solid '+(d.chiaro||d.c)+';background:'+(d.chiaro?'rgba(255,255,255,.16)':d.c+'22')+';display:flex;align-items:center;justify-content:center;font-size:32px;margin-bottom:14px">'+segnoHtml2797('⚽',34)+'</div><div style="font-size:12px;font-weight:800;color:rgba(255,255,255,0.62);letter-spacing:1.6px;text-transform:uppercase;margin-bottom:4px">Caricamento dei giocatori</div><div style="font-size:20px;font-weight:900;color:#fff;margin-bottom:8px">'+d.tit+'</div><div style="font-size:13px;color:rgba(255,255,255,0.78);line-height:1.5;max-width:300px;margin-bottom:14px">'+d.tip+'</div><div data-binario302 style="width:min(260px,70%);height:8px;background:'+(_g302()?TINTE.tasto:'rgba(255,255,255,0.14)')+';border-radius:999px;overflow:hidden"><div data-b style="height:100%;width:4%;background:'+(_g302()?_sfum302():d.c)+';border-radius:999px;transition:width .3s linear"></div></div><div data-p style="margin-top:8px;font-size:12px;color:rgba(255,255,255,0.6);font-variant-numeric:tabular-nums">0%</div>';}else{
    el.style.cssText='position:absolute;inset:0;z-index:3;background:#050814;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 26px;text-align:center;font-family:inherit;';
    el.innerHTML='<div style="font-size:34px;margin-bottom:8px;color:#fff">'+segnoHtml2797('🏟️',34)+'</div><div style="font-size:15px;font-weight:900;color:#f59e0b;letter-spacing:1.6px;text-transform:uppercase;margin-bottom:8px">Caricamento dei giocatori</div><div style="font-size:13px;color:rgba(255,255,255,0.78);line-height:1.5;max-width:320px;margin-bottom:14px">Stiamo scaricando i giocatori 3D. Con una connessione lenta serve qualche secondo.</div><div data-binario302 style="width:min(260px,70%);height:8px;background:'+(_g302()?TINTE.tasto:'rgba(255,255,255,0.14)')+';border-radius:999px;overflow:hidden"><div data-b style="height:100%;width:4%;background:'+(_g302()?_sfum302():'#f59e0b')+';border-radius:999px;transition:width .3s linear"></div></div><div data-p style="margin-top:8px;font-size:12px;color:rgba(255,255,255,0.6);font-variant-numeric:tabular-nums">0%</div>';}
    try{host.appendChild(el);reg.vista=true;}catch(_e){}agg();iv=setInterval(agg,250);_pillola233();},250);
  const via=(esito)=>{if(finito)return;finito=true;clearTimeout(tm);if(iv)clearInterval(iv);reg.ms=Date.now()-t0;reg.esito=esito||'tolta';try{if(el&&el.parentNode)el.parentNode.removeChild(el);}catch(_e){}el=null;_pillola233();};
  Promise.resolve(pr).then(()=>via('pronti'),()=>via('fallito'));
  /* [giro 1202 · PO-1428 · scene-sito-1202] TETTO DI 20 s: un modello che non risponde (rete appesa, file mai arrivato) teneva la schermata
     sopra la scena PER SEMPRE, e la schermata sta sopra anche ai tasti della scena (Avanti/Salta): misurato sulla build del sito, telefono,
     modello appeso: presentazione, parata, ritiro e spogliatoio coperti oltre 30 s, nessuna uscita. Ora dopo 20 s la schermata se ne va
     (esito 'tetto') e la scena va avanti: i corpi entrano quando arrivano, come gia' fa la promessa. Stesso tetto dell'attesa dei corpi in
     partita (giro 1200). Rosso __CPM_NO_G1202 = attesa senza tetto. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1202))setTimeout(()=>{if(!_gTetto)via('tetto');},20000);
  if(_gTetto&&!(typeof window!=='undefined'&&window.__CPM_NO_G1202))setTimeout(()=>via('tetto'),60000);
  return via;}catch(_e){return ()=>{};}}
// [6.95.0 collaudo PO «a volte il CH38 non viene caricato subito, iniziano la partita i soldatini»] PREFETCH
//   al BOOT: i 12 GLB del CH38 partono in download appena il gioco carica (cache _glbCache condivisa col match)
//   → quando arrivi all'ingresso in campo il modello è già pronto. Rispetta la preferenza ?glb=0 / 'cpm-glb'.
if(typeof window!=='undefined'&&window.__CPM_GLB!==false){try{
  const _pg95u=/[?&]glb=([01])\b/.exec((window.location&&window.location.search)||"");
  const _pg95p=(function(){try{return localStorage.getItem('cpm-glb');}catch(e){return null;}})();
  const _pg95on=_pg95u?_pg95u[1]==='1':_pg95p!=='0';
  /* [giro 39 — PO-171 «Via CH38 ovunque (cerimonie, ritratto dei menu, download)»] questo pre-caricamento scaricava a OGNI avvio il
     CH38 vero (footballer.glb + 11 anim-*.glb, 4,47 MB) che nessuna scena usa piu': la partita monta il corpo «regular» e i corpi
     CGTrader (pre-caricamento PO-237 qui sotto), cerimonie e intro i CGTrader, il ritratto dei menu e' una figurina 2D. Misurato con
     tests/visual/via-ch38-171.mjs: 0 richieste footballer/anim- su home, carriera, presentazione e partita. Spento; il rosso
     __CPM_NO_CH38_PREFETCH lo riaccende com'era. */
  if(_pg95on&&window.__CPM_NO_CH38_PREFETCH)setTimeout(function(){['footballer','anim-idle','anim-jog','anim-kick','anim-penalty','anim-header','anim-tackle','anim-volley','anim-gk-dive','anim-gk-catch','anim-gk-block','anim-receive'].forEach(function(n){try{loadGLB('./assets/'+n+'.glb').catch(function(){});}catch(e){}});},900);
}catch(e){}}
/* [PO-237 «La partita, in particolare la prima è un pò scattosa»] PRE-CARICAMENTO DEI CORPI. Misurato (sonda
   tests/visual/prima-partita-237.mjs, stessa pagina, GLB acceso, finestre ancorate alla creazione del renderer della partita):
   nella PRIMA partita si scaricavano e interpretavano a 0,5 s dal via 22 GLB — corpo «regular» + slim/stocky + 19 clip — e poi i
   corpi CGTrader (lod0/1/2 + 3 file di clip) e le teste PNG: 1.549 ms di parsing GLB e 13 blocchi lunghi, contro 0 ms e 10 della
   seconda partita (che li trova in _glbCache). Ora si caricano all'avvio, UNO ALLA VOLTA e nei momenti d'ozio, con le STESSE URL
   della partita; le teste CGTrader si decodificano in anticipo (img.decode()) e la partita le riusa da window.__CPM_TESTE237 senza
   riscaricarle. Dopo: 0 ms di parsing GLB in partita, 6 blocchi lunghi contro 5. Shader e caricamento delle texture in GPU si pagano
   a OGNI partita (contesto WebGL nuovo): non sono un costo della prima e qui non si toccano. Corpi e teste CGTrader solo nel modo
   CGTrader di default; il corpo «regular» in ogni modo GLB. Rosso __CPM_NO_PRE237 (la prima partita torna a pagare tutto). */
if(typeof window!=='undefined'&&window.__CPM_GLB!==false){try{
  const _pre237on=(function(){try{return localStorage.getItem('cpm-glb')!=='0'&&!/[?&]glb=0\b/.test((window.location&&window.location.search)||"");}catch(e){return true;}})();
  if(_pre237on)setTimeout(function(){try{
    if(window.__CPM_NO_PRE237)return;
    if(_g233())return;/* [giro 233 PO-453] niente modelli scaricati all'apertura del menu: li chiede prepara233 quando una scena 3D sta per servire */
    const _cg237=typeof _hyperQ23==='function'&&_hyperQ23()==='cgtrader-highlight-optimized';
    const idle=f=>{try{if(typeof requestIdleCallback==='function')requestIdleCallback(f,{timeout:1500});else setTimeout(f,60);}catch(e){setTimeout(f,60);}};
    const T=window.__CPM_TESTE237=window.__CPM_TESTE237||{};
    if(_cg237)['brown','black','blond','auburn'].forEach(function(k){try{if(T[k])return;const im=new Image();im.decoding='async';im.src='./assets/hair-colors/source-textures/HEAD_hair_'+k+'.png';
      const fatto=function(){T[k]=im;rid1035(im);};if(im.decode)im.decode().then(fatto).catch(function(){});else im.onload=fatto;}catch(e){}});
    /* il corpo «regular» e le sue 19 clip li carica la partita in ogni modo GLB (src/12, _bodyUrl907 e la lista accanto); il
       pre-caricamento 6.95.0 qui sopra scarica footballer.glb/anim-*.glb, che quella lista non contiene. Stesse URL esatte, cosi'
       _glbCache le riconosce. */
    const L=['korward-regular-player','korward-regular-player-slim','korward-regular-player-stocky'].concat(['idle','jog','kick','penalty','header','tackle','volley','gk-dive','gk-catch','gk-block','receive','throwin','jog-back','strafe-left','strafe-right','pass','dribble','change-direction','missed-chance','walk'/* [giro 39 PO-171] la camminata dell'ingresso: la partita la chiedeva a freddo */].map(function(n){return 'korward-regular-anims/regular-anim-'+n;}))
      .concat(_cg237?['cgtrader-review-lod0-kit-adapter','cgtrader-review-lod1-kit-adapter','cgtrader-review-lod2-kit-adapter','cgtrader-clip-mixamo','cgtrader-clip-po','cgtrader-clip-po2']:[]);
    const st=window.__CPM_PRE237={fatti:0,tot:L.length,t0:Date.now(),fine:null};
    /* [giro 20 — PO-241 «il caricamento dei giocatori deve essere piu' furbo»] MISURATO (tests/visual/attesa-241.mjs, rete lenta come
       nella sonda di PO-232: 2-6 s a file): uno alla volta, in 20 s di menu il pre-caricamento arrivava a pochi file e la partita
       ripartiva da capo coi 6 file CGTrader (richieste viste a +5 s dall'apertura), lasciando 15-17 s di attesa dei corpi. Ora
       SEI file in volo insieme (il tetto per host di Chrome in HTTP/1.1; sempre nei momenti d'ozio, stesse URL): la latenza di un file si sovrappone a quella degli
       altri. Rosso __CPM_NO_ATTESA241 = uno alla volta come prima. */
    const _par241=(window.__CPM_NO_ATTESA241?1:6);let _prox241=0,_vivi241=_par241;
    const prossimo=function(){const i=_prox241++;if(i>=L.length){if(--_vivi241===0)st.fine=Date.now()-st.t0;return;}idle(function(){loadGLB('./assets/'+L[i]+'.glb').then(function(){st.fatti++;},function(){}).then(function(){prossimo();});});};
    for(let k=0;k<_par241;k++)prossimo();
  }catch(e){}},2500);
}catch(e){}}
function colorCharGLB(model,jerHex){
  model.traverse(node=>{
    if(!node.isMesh)return;
    const n=(node.name||'').toLowerCase();
    if(n.includes('joint')){node.visible=false;return;}
    node.castShadow=true;node.receiveShadow=true;
    node.material=new THREE.MeshLambertMaterial({color:new THREE.Color(jerHex),skinning:true});
  });
}

/* =====================================================
   PITCH CANVAS — Modern 2D portrait football renderer
   Goals at top/bottom (vertical Sensible Soccer style)
===================================================== */


/* =====================================================
   THREE MATCH VIEW — renderer 3D (drop-in di PitchCanvas)
   Sprint 3D-1: stadio (buildStadium) + campo + 22 giocatori
   + palla, camera portrait fissa. Consuma gli STESSI prop
   di PitchCanvas; la logica HL non cambia.
   Sprint 3D-2: run-cycle + bob, velocità smussata, giocatori
   fermi orientati verso la palla, portieri distinti, sync fluido.
   Sprint 3D-3: camera cinematica — broadcast-follow in gioco,
   stacco ravvicinato sul protagonista negli highlight.
   Sprint 3D-4: atmosfera dinamica — orario (day/dusk/night, notte
   invariata), meteo (pioggia/neve/temporale+flash, nebbia), portiere
   clash-aware sui club colors.
   Sprint 3D-5: walkout cinematico 3D — squadre schierate in fila,
   carrellata che scorre sui giocatori, poi calcio d'inizio (sostituisce
   l'overlay 2D in modalità 3D).
   Sprint 3D-6 (Quick Wins): varietà giocatori (altezza/corporatura/carnagione
   deterministica per indice), idle reale a riposo, lean in avanti in corsa/sprint.
   Sprint 3D-6b: leggibilità azione + eroe — scia palla in dissolvenza negli HL,
   focus camera automatico sulla palla a fine azione (hl_result), marcatore
   diamante sopra il protagonista + rim-light sulla maglia.
   Sprint 3D-7: sync col motore (prop hlType derivato in sola lettura da
   situazione+azione) → animazioni one-shot del protagonista all'esito
   (tiro/colpo di testa/contrasto/dribbling) + camera dedicata su rigore/punizione.
   Sprint 3D-8a: slow-motion cinematografico sull'esito — bullet-time sul tiro
   (0.28x) con ritorno graduale a 1x; rallentano solo le animazioni e la palla
   (aDt/ak), la camera resta in tempo reale per un movimento fluido.
   (Sprint 3D-8b, replay con riavvolgimento: spento dal 6.38 su richiesta PO,
   codice cancellato al giro 739 PO-984.)
===================================================== */
// ATE-3: etichette azione, delay commentary (ms = metà arco), colori tipo-specifici
const ATE3_LABEL={shot:"⚽ TIRO",cross:"↗ CROSS",save:"🧤 PARATA",tackle:"💥 CONTRASTO",pass:"→ PASSAGGIO"};
const ATE3_TYPEMS={shot:520,cross:680,save:550,tackle:350,pass:480}; // durata arco in ms per tipo
const ATE3_ARCMS={attack_goal:260,attack:260,wide_right:340,opp_goal:275,defend_goal:275,retreat:175,midfield:240}; // delay commentary = metà arco
const ATE3_ARCCOL={shot:"#f97316",cross:"#22d3ee",tackle:"#fbbf24",save:"#60a5fa",pass:"#a3e635"};
// ATE-4: zona ring — mappa zone SITUATIONS → posizione 3D (world coords) + posizione palla (game coords)
const HL_ZONE_3D={area:{x:38,z:0},bordo:{x:26,z:0},trequarti:{x:12,z:0},centro:{x:0,z:0},difesa:{x:-20,z:0},propria:{x:-38,z:0},fascia:{x:28,z:16}};
/* [7.194.0 S1] HL_ZONE_BALL rimossa: era il pre-posizionamento della palla verso la zona dell'highlight (ATE-4),
   codice MORTO da diverse release (il valore veniva sovrascritto dall'attach sull'eroe un frame dopo). Il compito
   che tentava di svolgere — dare alla palla un punto di nascita coerente — è ora di hlBallSpot, che lo fa davvero. */
/* [7.194.0 S1] DA DOVE NASCE LA PALLA di un highlight. Funzione PURA (stesso risultato per gioco e probe):
   dalla dichiarazione `ballAt` della situation + la posizione dell'eroe ricava il punto di partenza REALE del
   pallone. Corner: bandierina del lato verso cui l'eroe è schierato, in area d'attacco. Rimessa: linea laterale
   più vicina, un filo dietro l'eroe. Rinvio: piedi del proprio portiere. Compagno: appoggio arretrato sul lato
   opposto al taglio. Ritorna anche `at` così il chiamante sa se serve un BATTITORE. */
/* [7.350.0 collaudo PO ×4 «il pallone inizialmente non deve essere nei piedi dell'eroe» · «la scena deve
   inquadrare il compagno che ha il possesso» · «non attaccato ai piedi»] QUANDO L'AZIONE È UNA RICEZIONE.
   Misurato: 153 situations su 191 nascono col pallone a distanza ZERO dall'eroe, comprese quelle che per
   definizione lo ricevono — un tap-in, una deviazione, un colpo «di prima», un cross da attaccare. Funzione
   pura: struttura (stato-palla aereo = qualcuno l'ha crossata) + override autoriale `tactic.rv`, cosi' un
   domani si dichiara sulla singola situation senza toccare questa logica. */
/* [7.351.0 collaudo PO su gi109 «la palla deve essere nei piedi del compagno all'inizio»] LA RICEZIONE A
   TERRA. Il 7.350.0 sapeva riconoscere una sola ricezione: quella AEREA (chi attacca un cross). Ma «Stop e
   tiro fulmineo», «Ricezione tra le linee», «Assist di prima», «Tap-in», «Smistamento a un tocco» sono
   ricezioni RASOTERRA — il pallone arriva da un compagno e l'eroe lo gioca — e nascevano tutte con la palla
   gia' incollata al piede: 106 situations su 191 restavano fuori dalla consegna. Il vocabolario e' letto UNA
   VOLTA in S() e congelato in `sit.recv` (stesso schema di deriveBallState/deriveSitCine): a runtime non si
   legge testo, e riscrivere una situation non sposta la cinematica. L'override autoriale `tactic.rv` vince
   sempre, cosi' un caso particolare si dichiara sul dato senza toccare questa funzione. */
function deriveReception(sit){
  if(!sit)return false;
  const ov=sit.tactic&&sit.tactic.rv; if(ov===true||ov===false)return ov;
  if(sit.ballAt||sit.offBall)return false;          /* la nascita e' gia' dichiarata: non ci si mette in mezzo */
  if(sit.type==="def")return false;                  /* in difesa la palla e' dell'avversario, gia' gestito */
  /* [7.391.0 collaudo PO #41 «il pallone deve stare nei piedi del compagno che effettua il passaggio
     all'eroe»] «MOVIMENTO BLOCCATO» NON VUOL DIRE «PIAZZATO». L'esclusione qui sopra nasceva per rigori e
     punizioni — dove il pallone e' davvero ai piedi dell'Eroe, e' lui a batterlo, e una consegna sarebbe
     una bugia — ma usava come prova il flag del MOVIMENTO, che una scena puo' alzare per tutt'altra
     ragione: gi41 «Il cross arriva alto — tentazione assoluta in area» blocca i passi perche' stai
     aspettando il cross, non perche' il pallone sia tuo. Risultato: quella scena non era ne' una
     ricezione ne' una off-ball, quindi non riceveva NESSUNA consegna da nessuno dei due rami — misurato
     con i contatori in pagina, il ramo non veniva percorso una sola volta e il pallone restava dov'era,
     a 2,3 unita' da un AVVERSARIO. Ora si esclude cio' che e' davvero un piazzato, e la prova e' l'intento
     dichiarato. Misurato sull'intero pool: delle dieci situazioni col movimento bloccato, NOVE sono
     rigori e punizioni e restano escluse; l'unica che cambia classificazione e' gi41, cioe' proprio quella
     segnalata. */
  if(sit.lockMovement&&/penalty|freekick/.test(String((typeof deriveIntent==="function"?deriveIntent(sit):"")||"")))return false;
  if(hlBallState(sit)==="aerial")return true;        /* aerea = arriva da qualcuno, non e' sua */
  const _t=String(sit.text||"").toLowerCase();
  /* [7.362.0 collaudo PO #53/#63/#101 «il pallone deve essere all'inizio scena nei piedi del compagno e
     non dell'eroe»] MISURATO SU PARTITA VERA (il percorso forzato salta `hl_intro`, cioe' proprio la
     transizione dove la scena si apre): all'ingresso in un highlight con ricezione il pallone si posiziona
     a 14 unita' dall'eroe e poi VIAGGIA fino ai suoi piedi in dieci fotogrammi decelerando (2,5 · 2,5 ·
     1,9 · 1,3 · 1,0 · 0,5) — la consegna funziona; senza ricezione atterra ESATTAMENTE addosso all'eroe,
     distanza 0,0u, e ci resta. Non e' una consegna in ritardo: e' la classificazione.
     Due segnali mancavano, e sono entrambi strutturali piu' che testuali.
     (1) LA GIRATA. «Cambio di direzione a 180°», «virata», «giro e tira» presuppongono di RICEVERE
     spalle alla porta: il vocabolario aveva «spalle alla porta» ma non il gesto che la descrive.
     (2) L'ETICHETTA DELL'AZIONE. Il classificatore leggeva SOLO `sit.text`, ma «di prima», «prima
     intenzione», «a un tocco», «al volo» stanno quasi sempre nell'ETICHETTA — e si puo' giocare di prima
     solo un pallone che sta arrivando. Misurate 33 scene con un'azione di prima, di cui 14 aperte con la
     palla incollata all'eroe. Il segnale vale per la scena INTERA e non per la singola scelta, ed e'
     corretto cosi': l'apertura precede la scelta, e le altre azioni («controlla e tira») sono comunque
     compatibili con un pallone che arriva. */
  if(/virata|180°|cambio di direzione|giro e /.test(_t))return true;
  const _lb=((sit.actions||[]).map(a=>String((a&&a.label)||"")).join(" ")).toLowerCase();
  if(/di prima|prima intenzion|a un tocco|al volo|tap-?in|vol[eé]e/.test(_lb))return true;
  if(/ricezion|ricevi |stop e |tap-?in|deviazion|di prima|a un tocco|prima intenzion|sponda|rimorchio|fai il velo|rimessa|lascia sfuggire|spalle alla porta|di spalle/.test(_t))return true;
  /* [7.366.0 collaudo PO, QUARTA volta la stessa frase: «la palla deve essere nei piedi del compagno che
     effettua il passaggio» — #153 «Bordata da centrocampo», #10 «Pallonetto su portiere in uscita», la
     mischia in area, dopo #53/#63/#101] IL DEFAULT ERA ROVESCIATO. Questo vocabolario l'ho esteso due volte
     (7.351 e 7.362) e due volte sono arrivate scene nuove che non copriva: il difetto non erano le parole
     mancanti, era che la palla NASCE ai piedi dell'eroe e la ricezione e' l'eccezione — 65 scene su 191.
     Ma un highlight e' un MOMENTO DENTRO UN'AZIONE, e un'azione comincia con qualcuno che passa: la palla
     incollata all'eroe e' l'eccezione, non la regola.
     Ora il default e' la ricezione. Le esclusioni forti restano intatte sopra e non si toccano (`ballAt`
     esplicito, off-ball, difensive, piazzati con `lockMovement`); qui si aggiunge la sola famiglia della
     CONDUZIONE, che e' l'unico caso in cui «palla all'eroe» e' la verita' della scena e non una
     scorciatoia: se sta dribblando, il pallone ce l'ha lui. */
  if(sit.intent==="dribble")return false;
  return !/dribbling|conduzion|porta il pallone|palla al piede|finta|step-?over|elastico|sterzat|hocus|contropiede|campo aperto|costruisci|palla a centrocampo/.test(_t);
}
/* lettore puro del campo congelato (fallback: deriva al volo per le sit sintetiche/chained, come hlBallState) */
function isReceptionSit(sit){
  if(sit&&sit.recv!=null)return sit.recv;
  return (typeof deriveReception==="function")?deriveReception(sit):false;
}
/* [7.999.26] origine della scena dichiarata dal brain (cross di un compagno, angolo): il live la scrive quando apre la scena
   dall'occasione del motore, la cancella quando la scena finisce. Finche' vale, il pallone parte da li'. */
var _ORIG26=null;
function hlBallSpot(sit,hx,hy){
  if(_ORIG26&&_ORIG26.active&&sit&&_ORIG26.sit===sit&&!(typeof window!=='undefined'&&window.__CPM_NO_ORIG26))return {at:_ORIG26.at,x:_ORIG26.x,y:_ORIG26.y,orig:1};
  const at=(sit&&sit.ballAt)||((sit&&sit.offBall)?"mate":"hero");
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  if(at==="corner"){const _far1271=!!(sit&&sit.tactic&&sit.tactic.far&&!(typeof window!=='undefined'&&window.__CPM_NO_G1271));const _sd=((hy<50)!==_far1271)?1:-1;/* [giro 1271] tactic.far: la bandierina sta dal lato opposto all'eroe */return {at,x:97,y:_sd>0?2.5:97.5};}
  if(at==="throw"){const _sd=hy<50?1:-1;return {at,x:cl(hx-6,6,94),y:_sd>0?1.5:98.5};}
  if(at==="gk")return {at,x:7,y:50};
  /* il cross parte dalla fascia sullo STESSO lato dell'eroe ma PIÙ ARRETRATO e PIÙ LARGO: metterlo sulla fascia
     opposta (primo tentativo) allontanava crossatore e attaccante di mezzo campo — su schermo verticale uno dei
     due finiva sempre fuori quadro, e il pallone attraversava tutta l'area invece di arrivare dalla corsia. */
  if(at==="wing"){const _fy=hy<50?cl(hy-14,4,32):cl(hy+14,68,96);return {at,x:cl(hx-11,52,90),y:_fy};}
  if(at==="mate"){const _sd=hy<50?1:-1;return {at,x:cl(hx-16,6,Math.max(7,hx-8)),y:cl(hy+_sd*8,8,92)};}
  return {at:"hero",x:hx,y:hy};
}
/* ========================================================================
   [7.371.0 direttiva PO «sistema completo e realistico di ESULTANZE DOPO I GOL»] CELEBRATION SYSTEM.
   Questi due sono i pezzi PURI (nessun DOM, nessun Three.js, nessuno stato): si testano in node e
   sono la ragione per cui il sistema e' estendibile — aggiungere un'esultanza domani vuol dire
   aggiungere una RIGA a CELEBRATIONS, non rimettere le mani nella regia.

   ⚠️ VINCOLO D'ASSET, misurato prima di progettare: in `assets/` non esiste NESSUNA clip di
   esultanza. L'unica animazione riusabile come gesto di gioia e' `anim-throwin.glb`, gia' montata
   col nome `lift` e gia' usata per l'alzata del trofeo nella cerimonia. Tutto il resto del
   vocabolario si costruisce con LOCOMOZIONE e trasformazioni del CORPO INTERO — perche' sotto il
   CH38 (GLB di default) il mesh procedurale e' nascosto e le rotazioni degli arti NON SI VEDONO
   (`animOne`: `if(mesh._glbDriven)return`). E' esattamente il motivo per cui l'esultanza che
   c'era gia' (`celebT`: salto + braccia procedurali) al PO risultava assente: di quelle due cose
   si vedeva solo il saltello, muto e senza braccia.
   Ogni voce dichiara la clip che le serve (`clip`): quando arriveranno nuove animazioni bastera'
   aggiungere righe qui, senza toccare ne' la selezione ne' l'esecuzione.
======================================================================== */

/* Classifica il PESO del gol. Non guarda il minuto da solo: 1-1 all'88' che diventa 2-1 e' un gol
   che decide la partita, 3-0 al 20' che diventa 4-0 non e' niente. Puro e deterministico. */
function goalContext(o){
  const g=o||{};
  const by=(g.by==="own")?"own":((g.by==="hero")?"hero":"mate");
  const min=Math.max(0,Math.min(130,+g.minute||0));
  const us0=Math.max(0,+g.usBefore||0),th0=Math.max(0,+g.themBefore||0);
  /* l'autorete la segna l'ALTRA squadra: il punteggio si muove dall'altra parte */
  const us1=(by==="own")?us0:us0+1,th1=(by==="own")?th0+1:th0;
  const tags=[];
  if(g.setPiece==="penalty")tags.push("penalty");
  else if(g.setPiece==="freekick")tags.push("freekick");
  if(min>=85)tags.push("late");
  if(min>=90)tags.push("last_minute");
  if(g.bigMatch)tags.push("big_match");

  let tier="NORMAL";
  if(by==="own")tier="OWN_GOAL";
  else{
    const wasBehind=us0<th0,wasLevel=us0===th0;
    const nowLevel=us1===th1,nowAhead=us1>th1;
    const margin=us1-th1;
    if(nowLevel&&wasBehind)tier="EQUALIZER";
    else if(nowAhead&&(wasLevel||wasBehind))tier="LEAD";
    /* il peso vero: un gol che mette avanti DI UNO quando il tempo sta finendo decide la partita.
       Un gol che porta da +2 a +3 non decide niente, in nessun minuto. */
    if(nowAhead&&margin===1&&min>=85)tier="MATCH_WINNER";
    else if(nowAhead&&margin===1&&min>=70)tier="DECISIVE";
    else if(nowLevel&&min>=85)tier="DECISIVE";/* pareggio in extremis: pesa quanto un vantaggio */
    else if(margin>=3)tier="NORMAL";/* goleada: nessuna enfasi, sarebbe caricaturale */
  }
  /* intensita' 0..3 — la usano regia e compagni per sapere QUANTO insistere */
  const heat=(tier==="OWN_GOAL")?0
    :(tier==="MATCH_WINNER")?3
    :(tier==="DECISIVE")?2
    :(tier==="EQUALIZER"||tier==="LEAD")?((min>=85)?2:1)
    :((min>=85)?1:0);
  /* [giro 637 PO-820 «le esultanze, soprattutto in partite importanti e gol decisivi, devono essere piu' lunghe e belle»; questionario PO
     05/12: partite importanti = la stessa scala dell'ingresso in campo (tipoIngresso206: finale, Nazionale, derby, coppa europea, peso >= 7)]
     In una partita importante ogni gol che conta pesa un gradino in piu': il vantaggio o il pareggio diventano 2, il gol decisivo nel finale 3.
     Goleada e autorete restano a 0 (nessuna enfasi caricaturale). Rosso __CPM_NO_G637: il peso della partita non conta. */
  const peso=String(g.peso||"normale");
  const imp637=peso!=="normale"&&!(typeof window!=='undefined'&&window.__CPM_NO_G637);
  let heat637=heat;
  if(imp637&&tier!=="OWN_GOAL"&&tier!=="NORMAL")/* NORMAL = gol che non cambia l'esito (2-0, goleada): resta breve */{heat637=Math.min(3,heat+1);if(tags.indexOf("big_match")<0)tags.push("big_match");}
  return {by,tier,tags,heat:heat637,peso:imp637?peso:"normale",usAfter:us1,themAfter:th1,minute:min};
}

/* IL VOCABOLARIO. `clip` = animazione GLB richiesta (null = sola locomozione/corpo).
   `need` = spazio richiesto attorno al marcatore. `heat` = fascia d'intensita' ammessa. */
/* [7.386.0 collaudo PO «la partita non va in pausa e la lettera P non funziona»] NESSUNA SCORCIATOIA
   RUBA I TASTI A CHI STA SCRIVENDO. Il difetto si e' visto negli APPUNTI DI COLLAUDO del PO, e si legge
   a occhio nudo: in ogni nota mancava ogni singola «p» — «comagno con la alla tra i iedi» per «compagno
   con la palla tra i piedi». La scorciatoia della pausa intercetta «p» sul documento, fa
   `preventDefault` e ferma la propagazione: la lettera non arrivava mai alla casella di testo, e in
   piu' ogni «p» digitata invertiva la pausa — due «p» nella stessa parola la rimettevano com'era, che
   e' esattamente «la partita non va in pausa».
   Non e' un difetto della sola pausa: TUTTE le scorciatoie del match (numeri per le azioni, WASD per il
   movimento) hanno la stessa porta aperta. Qui la si chiude in un punto solo — se il fuoco e' dentro un
   campo di testo, la tastiera appartiene a chi scrive. */
function _scrive386(e){if(typeof window!=="undefined"&&window.__CPM_NOGUARD386)return false;try{const t=e&&e.target;if(!t)return false;
  if(t.isContentEditable)return true;
  const g=(t.tagName||"").toUpperCase();
  return g==="INPUT"||g==="TEXTAREA"||g==="SELECT";}catch(_e){return false;}}
if(typeof window!=='undefined')window._scrive386=_scrive386;

const CELEBRATIONS=[
  /* sempre disponibile: e' la clip che esiste davvero */
  {id:"arms_up",      clip:"lift", heat:[0,3], run:0,               desc:"braccia al cielo sul posto"},
  {id:"jump_arms_up", clip:"lift", heat:[1,3], run:0,   jump:1.15,  desc:"salto con le braccia al cielo"},
  /* corse: locomozione pura, quindi visibili sotto CH38 e gia' fisicamente corrette (animOne) */
  {id:"run_to_crowd", clip:"lift", heat:[1,3], run:9,   toward:"crowd", desc:"corsa sotto la curva a braccia alzate"},
  {id:"run_to_mates", clip:null,   heat:[1,3], run:8,   toward:"mates", desc:"corsa incontro ai compagni"},
  {id:"run_wide",     clip:"lift", heat:[2,3], run:12,  toward:"corner",desc:"corsa lunga verso la bandierina"},
  /* corpo intero: la quota e' POSIZIONE, quindi si vede anche col GLB */
  {id:"knee_slide",   clip:null,   heat:[2,3], run:7,   toward:"crowd", slide:1, desc:"scivolata sulle ginocchia"},
  /* [7.372.0 verifica GLB-ON del 7.371] CONTENUTA NON VUOL DIRE INVISIBILE. Questa voce nasceva con
     `clip:null`, e la verifica GLB-ON ha mostrato cosa significhi davvero: 3 gol su 4 la sceglievano e
     sotto CH38 l'eroe non faceva NIENTE — zero gesti campionati su 50 fotogrammi. Cioe' esattamente il
     difetto che questa release doveva chiudere, ripresentato da un'altra porta. Con UNA sola clip di
     gioia disponibile la sobrieta' non puo' passare dall'assenza di gesto: passa dalla DURATA e dal
     fatto che non ci si muove. Braccia al cielo brevi, sul posto: e' un'esultanza sobria, non il nulla. */
  {id:"contained",    clip:"lift", heat:[0,1], run:0,   quiet:1,    desc:"esultanza contenuta, sul posto"},
  {id:"no_celebration",clip:null,  heat:[0,0], run:0,   mute:1,     desc:"non esulta (autorete)"},
  /* [giro 577 PO-757] esultanze FATTE DA NOI (tabelle CHIAVI577 in src/12, base = posa ferma): sul posto, `clip:"lift"` resta il
     canale (le braccia del pacchetto sono la rete se la clip nostra non c'e'), `gesto` dice quale clip nostra suonare. Stemma, orecchie e applauso col saltello
     corto (0,35, come la sobria): senza `jump` il corpo salterebbe 1,2 come le braccia al cielo. Col rosso
     __CPM_NO_G577 queste voci non esistono. */
  {id:"airplane",     clip:"lift", gesto:"aereo577",    heat:[1,3], run:0, desc:"l'aeroplano: braccia larghe e il corpo che vira"},
  {id:"cup_ears",     clip:"lift", gesto:"orecchie577", jump:0.35, heat:[1,3], run:0, desc:"mani alle orecchie: fatemi sentire"},
  {id:"badge_tap",    clip:"lift", gesto:"petto577", jump:0.35,    heat:[0,3], run:0, desc:"batte lo stemma, l'altro braccio al cielo"},
  {id:"applause",     clip:"lift", gesto:"applauso577", jump:0.35, heat:[0,2], run:0, desc:"applaude i tifosi"},
  {id:"fists_roar",   clip:"lift", gesto:"pugni577",    heat:[2,3], run:0, desc:"l'urlo coi pugni chiusi"},
  /* [giro 4063 PO-4290] LE ESULTANZE-SPETTACOLO: rare, fuori dal sorteggio di sempre (`mute`), le sceglie esultanzaRara4063 */
  {id:"bachata",      clip:"lift", gesto:"ballo577", show:"bachata", mute:1, raro:1, heat:[0,3], run:8, toward:"crowd", dur:11.9, desc:"balla la bachata sotto la curva coi compagni"},
  {id:"maglia_testa", clip:"lift", gesto:"ballo577", show:"cappuccio", mute:1, raro:1, heat:[0,3], run:8, toward:"crowd", dur:11.2, desc:"si tira la maglia sulla testa e corre a braccia aperte"},
  {id:"maglia_via",   clip:"lift", gesto:"ballo577", show:"maglia", mute:1, raro:1, heat:[1,3], run:8, toward:"crowd", dur:11.5, desc:"si toglie la maglia, la fa girare in aria e mostra nome e numero"},
  {id:"trenino",      clip:"lift", gesto:"ballo577", show:"treno", mute:1, raro:1, heat:[0,3], run:8, toward:"crowd", dur:14.2, desc:"si mette carponi e fa il trenino coi compagni"},
];
/* [giro 4063 PO-4290] una volta ogni tanto, solo sul gol dell'eroe: piu' il gol pesa, piu' spesso; mai la stessa due volte di fila (`ultima`). Stesso seme, stessa scelta. */
function esultanzaRara4063(ctx,opt){
  const c=ctx||{},o=opt||{};
  if(typeof window!=='undefined'&&(window.__CPM_NO_G4063||window.__CPM_NO_G577))return null;
  if(c.tier==="OWN_GOAL"||c.by!=="hero")return null;
  const heat=Math.max(0,Math.min(3,+c.heat||0)),h=Math.imul((Math.abs(+o.seed||0)|0)^0x5bd1e995,1540483477)>>>0;
  if((h>>>12)%100>=[8,14,26,38][heat])return null;
  const L=CELEBRATIONS.filter(x=>x.raro&&x.id!==o.ultima&&!(x.id==='maglia_testa'&&typeof _lento4065!=='undefined'&&_lento4065)&&heat>=x.heat[0]);
  return L.length?L[(h>>>3)%L.length]:null;
}

/* Sceglie l'esultanza. Deterministica (seed), compatibile con lo SPAZIO reale e con le clip
   davvero montate, e con anti-ripetizione: se l'eroe segna due volte non rifa la stessa cosa. */
function pickCelebration(ctx,opt){
  const c=ctx||{},o=opt||{};
  const have=o.clips||{};
  const space=o.space||{};
  const recent=o.recent||[];
  if(c.tier==="OWN_GOAL")return CELEBRATIONS.find(x=>x.id==="no_celebration");
  const heat=Math.max(0,Math.min(3,+c.heat||0));
  const pool=CELEBRATIONS.filter(x=>{
    if(x.mute)return false;
    if(x.gesto&&typeof window!=='undefined'&&window.__CPM_NO_G577)return false;/* [giro 577] rosso: solo le esultanze di prima */
    if(heat<x.heat[0]||heat>x.heat[1])return false;
    if(x.clip&&have[x.clip]===false)return false;/* clip non montata → la voce non esiste */
    /* SPAZIO: una corsa che finirebbe dentro un palo o fuori dal campo non si sceglie */
    if(x.run>0){
      const room=(x.toward==="mates")?(space.toMates!=null?space.toMates:99)
                :(x.toward==="corner")?(space.toCorner!=null?space.toCorner:99)
                :(space.toCrowd!=null?space.toCrowd:99);
      if(room<x.run)return false;
    }
    if(x.toward==="mates"&&!(space.matesNear>0))return false;
    return true;
  });
  if(!pool.length)return CELEBRATIONS.find(x=>x.id==="arms_up");
  /* anti-ripetizione: si scartano le ultime usate finche' resta qualcosa da scegliere */
  const fresh=pool.filter(x=>recent.indexOf(x.id)<0);
  const use=fresh.length?fresh:pool;
  const seed=Math.abs(Math.floor(+o.seed||0))||1;
  return use[seed%use.length];
}
if(typeof window!=='undefined'){window.goalContext=goalContext;window.pickCelebration=pickCelebration;window.CELEBRATIONS=CELEBRATIONS;window.esultanzaRara4063=esultanzaRara4063;}/* esposti per i guardiani in node */

// CINE-VAR: palette zone-ring per hlType — colori distinti per ogni tipo di azione
const HL_ZONE_COL={shot:0xf97316,penalty:0xef4444,cross:0x22d3ee,freekick:0x22d3ee,tackle:0xfbbf24,save:0x60a5fa,pass:0xa3e635,dribble:0x8b5cf6,header:0xfbbf24,build:0x64748b};
// CINE-COH: stato reale del pallone all'avvio della situation — SORGENTE UNICA per la coerenza HL↔azione.
//  'set_ground' = palla ferma (rigore/punizione)
//  'aerial'     = palla che arriva/è in volo (cross, corner, lancio alto, rimbalzo, rovesciata, stacco, colpo di testa)
//  'feet'       = palla controllata al piede (default)
// L'hlType viene poi derivato in coerenza con questo stato (niente colpi di testa / volée con palla al piede).
// CINE-DECOUPLE (5.15.0): la classificazione palla/cine NON legge più sit.text a RUNTIME.
//   deriveBallState/deriveSitCine derivano i segnali UNA VOLTA (chiamate in S()) e li CONGELANO
//   come campi (sit.ballState/sit.cine). hlBallState/deriveHL leggono i campi. Logica invariata
//   (stesse regex, stessi input) → zero diff / golden invariato. Il parsing del testo è ora
//   isolato in 2 sole funzioni-sorgente: primo taglio per migrare i TESTI a pura intenzione.
function deriveBallState(sit){
  // (b2 5.18.0) NIENTE testo: override esplicito autoriale (tactic.bs) → poi STRUTTURALE dall'intent.
  //   Le 52 situations + 3 chain divergenti dalla struttura portano un tactic.bs esplicito (zero-diff,
  //   verificato). Così riscrivere sit.text non cambia più lo stato palla.
  const ov=sit&&sit.tactic&&sit.tactic.bs; if(ov==="aerial"||ov==="feet"||ov==="set_ground")return ov;
  const it=sit&&sit.intent;
  if((it==="penalty"||it==="freekick")&&sit&&sit.lockMovement)return"set_ground";
  if(it==="insertion"||it==="cross")return"aerial";
  return"feet";
}
// Segnali cinematici derivati dal testo (penalty/freekick/1v1/secondo palo/di-prima) — stesse regex
// che deriveHL leggeva inline da txt/tl. Congelati in sit.cine, così deriveHL non legge più il testo.
function deriveSitCine(sit){
  // (b2 5.18.0) NIENTE testo: base STRUTTURALE dall'intent (penalty/freekick) + override esplicito
  //   tactic.cn per i segnali testuali (1v1/secondo-palo/di-prima), baked sulle situations che li usano.
  const it=sit&&sit.intent;
  const base={penalty:it==="penalty",freekick:it==="freekick",oneOnOne:false,fpCross:false,fpHeader:false,tapIn:false};
  const ov=sit&&sit.tactic&&sit.tactic.cn;
  return ov?Object.assign(base,ov):base;
}
// hlBallState ora è un LETTORE puro del campo precalcolato (fallback: deriva al volo per sit sintetiche/chained).
/* [7.478.0 codice 007] TESTIMONE DELLE RETI DI SGUARDO — e la grandezza e' cambiata DOPO una misura che ha
   detto di no. Il 7.475 ha provato che l'AMPIEZZA dell'oscillazione non e' esprimibile in headless (un
   campione per fotogramma, 8-25 fps, contro 34,7 inversioni/s del dispositivo). La prima ipotesi di questa
   release era che la rete fosse un interruttore acceso-spento a ogni fotogramma, curabile con isteresi:
   MISURATO SULLE CINQUE SITUATIONS CON LA PALLA FUORI QUADRO (gi 6·37·77·79·133, censite dal 7.305), e la
   misura ha detto il CONTRARIO — con l'isteresi gli ingaggi SALGONO (1,32/s contro 0,66/s), perche' senza
   la rete non lampeggia affatto: resta accesa a lungo, e correggendo piu' a fondo l'isteresi la faceva
   rilasciare e riagganciare. Ipotesi caduta, isteresi revocata. Resta lo strumento, con la grandezza che
   descrive davvero un'oscillazione: quante volte la correzione INVERTE IL SEGNO, sui fotogrammi in cui la
   rete corregge. E' un rapporto, non una frequenza: non dipende dai fps, quindi headless e dispositivo
   dicono lo stesso numero. Solo strumenti accesi. */
function _hyBump478(sr,k,cor){try{if(typeof window==='undefined')return;if(!(window.__CPM_REC||window.__CPM_HY478))return;
  const o=(window.__CPM_HY478=window.__CPM_HY478||{t0:performance.now()});
  const f=o[k]||(o[k]={n:0,inv:0,s:0});f.n++;
  const sg=Math.sign(cor||0);if(sg&&f.s&&sg!==f.s)f.inv++;if(sg)f.s=sg;}catch(_e){}}
function hlBallState(sit){
  if(sit&&sit.ballState!=null)return sit.ballState;
  return (typeof deriveBallState==="function")?deriveBallState(sit):"feet";
}
/* [7.214.0] QUOTA DI CONTATTO di una giocata AEREA (metri, mondo Three) — puro, esposto per i test.
   Ritorna null quando il pallone deve stare a terra: fuori dagli highlight, sull'esito (dove comanda l'arco),
   sui piazzati (palla ferma per definizione) e in ogni situazione che il motore non classifica `aerial`.
   Le quote sono quelle del GESTO, non un valore unico: si incorna alla fronte, si va di volée/rovesciata sul
   collo del piede alto, un cross al volo si prende a mezza altezza. */
/* [giro 2698 PO-2925] COLPO DI TESTA SUL CALCIO D'ANGOLO VERO. Sull'angolo che nasce dal motore (_ORIG26.at 'corner') la variante
   «in corsa» (header_diving) faceva arrivare il pallone a 1,31 (quota del tuffo) e l'eroe staccava di 0,08: ma il corpo CGTrader non ha una
   clip di tuffo, colpisce in piedi con la clip 'header', e il pallone gli passava sotto il mento (MISURATO seme 301 h4: pallone 1,48, osso
   della testa 1,68, corpo a 0,08 dal prato). Sull'angolo il colpo in corsa e' uno stacco: quota del colpo di testa e salto balistico vero.
   Rosso __CPM_NO_G2698. */
function _angolo2698(){try{if(typeof window!=='undefined'&&window.__CPM_NO_G2698)return false;if(typeof window==='undefined'||!window.__CPM_NO_G3264)return true;}catch(_e){}/* [giro 3264 PO-3491, rosso __CPM_NO_G3264, guardiano corsa-testa-3264] VALE SU OGNI CROSS, non solo dall'angolo: su un cross in movimento (seme 439 hl 2, «Stacco in corsa potente», gol) il pallone arrivava ancora a 1,33 e l'eroe si alzava di 8 cm con la testa a 1,69 */return !!(_ORIG26&&_ORIG26.active&&_ORIG26.at==='corner');}
function aerialContactY(P,isHL,isResult,preStrike){const _y=_aerialContactY0(P,isHL,isResult,preStrike);if(_y==null)return _y;try{if(typeof window!=='undefined'&&window.__CPM_CGTRADER_HIGHLIGHT_OPTIMIZED&&!window.__CPM_NO_SCALA21)return _y*0.9;}catch(_e){}return _y;}/* [7.999.21] con i corpi CGTrader ridotti del 10% il contatto aereo scende nella stessa misura */
function _aerialContactY0(P,isHL,isResult,preStrike){
  /* [7.220.0 revisione PO «la rovesciata non parte con il pallone a mezz'aria ma va PRIMA a terra»] la quota
     di contatto regge anche nell'ATTESA DEL COLPO: prima l'esclusione di `isResult` faceva cadere il pallone
     sull'erba nell'istante fra la scelta e la partenza dell'arco — cioè esattamente il fotogramma del
     contatto. Il chiamante applica questo ramo solo quando NON c'è arco né post-arco, e `_preStrike` lo
     chiude appena il pallone è stato colpito, così dopo l'azione la palla torna a terra come deve. */
  if(!isHL||!P||P.hlBall!=="aerial"||P.hlSetPiece)return null;
  if(isResult&&!preStrike)return null;
  if(P.hlType==="header")return P.hlVariant==="header_diving"&&!_angolo2698()?1.45:2.15;// tuffo di testa = più basso, in caduta (sull'angolo vero no: giro 2698)
  if(P.hlVariant==="shot_volley")return 1.35;                            // volée · mezza volée · rovesciata
  if(P.hlType==="cross")return 1.85;                                     // traversone di prima su palla che scende
  return 1.75;
}
// CINE-1: motore cinematografico — deriva {type, pattern, variant} da situation+azione.
// `type` resta byte-identico al cascade legacy (zero regressioni); pattern/variant sono il nuovo backbone.
/* [7.999.145 PO-068 «doppio gesto», decisione PO 06/10 — rosso __CPM_NO_DOPPIO148] LA FINTA PRIMA DEL TIRO O DEL CROSS.
   Le azioni «X e tiro» / «X e assist» (Roulette e tiro, Doppio passo e tiro, Step-over e cross, Sterzata… e assist,
   Rientra e tira) dalla 7.798 rendono solo il gesto finale: il dribbling che lo precede non si vedeva, e le sue varianti
   risultavano «mai raggiunte» nel censimento. Qui l'etichetta dichiara il dribbling di PREPARAZIONE; la sequenza dell'azione
   (buildHLTimeline) gli riserva un tratto «feint» e il 3D vi monta la clip: roulette = clip del PO, gli altri = cambio di
   direzione (il «doppio passo» non ha una clip dedicata: si vede il cambio di direzione, dichiarato). */
function hlPreDribble(label){try{if(typeof window!=='undefined'&&window.__CPM_NO_DOPPIO148)return null;}catch(_e){}
  const l=String(label||'').toLowerCase();
  if(/elastic|flip.?flap/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G584))return 'elastico';/* [giro 584 PO-759] l'elastico prima della giocata: clip fatta da noi (elastico584, src/12) */
  if(/tunnel|(tra|fra|in mezzo al)le gambe/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G585))return 'tunnel';/* [giro 585 PO-759] il tunnel prima del tiro: clip fatta da noi (tunnel585, src/12) e pallone fra i piedi del difensore */
  if(/sombrero/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G586))return 'sombrero';/* [giro 586 PO-759] il sombrero prima della giocata: clip fatta da noi (sombrero586, src/12) e pallone sopra il difensore */
  if(/\bvelo\b/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G578))return 'velo';/* [giro 578 PO-759] il velo prima della giocata: clip fatta da noi (velo578, src/12) */
  if(/roulette|ruleta|veronica|marsiglies|giravolta/.test(l))return 'roulette';
  if(/doppio passo|step-?over/.test(l))return 'double_step';
  if(/\brientra e\b|finta a rientrare|rientra sul|rientra col/.test(l))return 'dribble_inside';
  if(/sterzat/.test(l))return 'dribble_outside';
  if(/hocus|pocus/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G588))return 'hocus';/* [giro 588 PO-759] l'hocus pocus prima della giocata: clip fatta da noi (hocus588, src/12) */
  /* [7.999.146 PO-143 #18 «Non era un dribbling», collaudo ereditato da Codex] il doppio gesto vale per ogni etichetta che
     promette un dribbling o una finta prima della giocata («Dribbling netto e assist», «Finta e cross», «Dribbling portiere
     e tiro»): prima mancava, perche' la regola riconosceva solo roulette, doppio passo, rientro e sterzata. Esclusi i «senza
     dribblare». Rosso __CPM_NO_DRIBBLE150 (solo questo ramo). */
  try{if(typeof window!=='undefined'&&window.__CPM_NO_DRIBBLE150)return null;}catch(_e){}
  if(/dribbl|finta|salta l.uomo|serpentin|elastico|sombrero|tunnel/.test(l)&&!/senza dribbl/.test(l))return 'dribble_feint';
  return null;
}
function deriveHL(sit,act){
  const lbl=(act?.label||"").toLowerCase();
  const cn=(sit&&sit.cine)||(typeof deriveSitCine==="function"?deriveSitCine(sit):{});// CINE-DECOUPLE: segnali da campo, non da sit.text
  const st=act?.stat, sitType=sit?.type, z=sit?.zones?.[0], ballState=hlBallState(sit);
  const isCarry=/\bavanza\b|porta palla|porta il pallone|palla al piede|conduci|conduzione|porto palla/.test(lbl)&&!/angolo|gestis|temporeggi|tieni palla/.test(lbl);// 5.43.0 BALL_CARRY: conduzione palla al piede (esclusi i contesti di temporeggiamento all'angolo)
  // ── TYPE — cross e testa riconosciuti PRIMA della classificazione per stat (label ha priorità) ──
  let type=null;
  if(cn.penalty)type="penalty";
  else if(cn.freekick)type="freekick";
  else if(act&&/cross|traversone/.test(lbl)&&!(sitType==="def"&&act.defGesto&&act.defGesto!=="aerial"&&!(typeof window!=="undefined"&&window.__CPM_NO_G845)))type="cross";// CINE-2: cross label prima di stat=passaggio
  /* [giro 845 PO-846] «Blocca il cross con il corpo» (gi136, scena DIFENSIVA, defGesto lunge) finiva qui e diventava un CROSS
     dell'eroe: il gesto di contrasto non partiva (nessuna clip di intervento), il piede restava a 1,5-5 u dal pallone e la scena
     difensiva finiva senza intervento. In una scena difensiva con un gesto di intervento a terra la parola «cross» descrive il
     pallone dell'avversario, non il gesto dell'eroe: la cascata prosegue e arriva a `tackle` (sitType def). Censimento delle 30
     scene difensive: era l'unica azione colpita. Rosso __CPM_NO_G845. */
  else if(act&&(/testa|incornata|stacco/.test(lbl)||(st==="fisico"&&/taglio sul (primo |secondo )?palo/.test(lbl)&&!(typeof window!=="undefined"&&window.__CPM_NO_G1271))))type=(ballState==="aerial")?"header":"shot";/* [giro 1271 PO-1498] «✈️ Taglio sul secondo palo» (gi80, l'unica azione ✈️ senza «testa/stacco» nel nome) diventava shot_power EDGE_SHOT: passaggio corto e tiro da 20 u sul corner. Su palla aerea e' un colpo di testa sul secondo palo */// CINE-COH: colpo di testa SOLO su palla aerea; altrimenti conclusione a terra
  else if(st==="tiro")type="shot";
  else if(st==="passaggio")type="pass";
  else if(st==="dribbling")type="dribble";
  else if(sitType==="def")type="tackle";
  else if(act){
    if(/contrasto|tackle|scivolata|intercett/.test(lbl))type="tackle";
    else if(/dribbl|finta|tunnel|sombrero/.test(lbl))type="dribble";
    else if(/tir(o|a|i|are|ò)|conclu(d|s)|pallonett|cucchiaio|rovesciata|bomba|stoccata/.test(lbl))type="shot";// 5.41.0: riconosce anche le forme VERBALI ("tira/tiri/tirare") e i CHIP ("pallonetto/cucchiaio")/"conclude" → una conclusione etichettata non resta più "build". I passaggi/rigori restano gestiti prima (stat/cn).
    else if(/passaggio|filtrante|imbucata/.test(lbl))type="pass";
  }
  if(!type)type=(z==="area"||z==="bordo")?"shot":(z==="fascia")?"cross":"build";
  if(type==="build"&&isCarry&&act&&act.rew==="goal")type="shot";// 5.43.0: la conduzione palla al piede che porta al gol è un TIRO preceduto dal build-up di CONDUZIONE (BALL_CARRY) — non più un gesto neutro di costruzione
  /* [7.784.0 collaudo PO su SIT #26 «Assist di tacco»: «Il tacco e' una giocata straordinaria non un
     tiro in porta qualunque, non ha senso proprio l'intent»] CHI CONSEGNA IL PALLONE NON STA TIRANDO.
     La cascata dei tipi classifica per `stat`; le stat che non sono tiro/passaggio/dribbling ("tecnica",
     "velocita'", "fisico") non hanno un ramo e cadono nel ripiego di ZONA due righe sopra: in area o al
     bordo -> "shot". Cosi' un tacco per il compagno libero, uno spunto che finisce in appoggio, una
     sventagliata, un lancio a scavalcare la difesa venivano resi come CONCLUSIONI IN PORTA, mentre la
     simulazione diceva assist. E non era solo il gesto: da `type` discende `_di` (src/14 r.6275), la
     lente con cui il Decision Engine sceglie l'esito — e la lente-tiro non ha "assist" fra i suoi esiti
     possibili (goal/saved/blocked/post/wide). Il fallimento di un tacco veniva raccontato come una
     PARATA DEL PORTIERE su un pallone che al portiere non era mai stato indirizzato.
     La regola e' quella della direttiva: la simulazione e' la sorgente di verita'. Se l'esito dichiarato
     e' un ASSIST, il pallone va a un compagno, e il gesto e' una CONSEGNA.
     Restano fuori testa e punizione: li' il gesto e' gia' giusto (si incorna, si batte) e hanno gia'
     le loro varianti di consegna (header_*, freekick_cross_*). Misura: 9 coppie situation x azione
     rese come conclusione con esito assist -> 0. */
  if(act&&act.falloCercato&&!(typeof window!=='undefined'&&window.__CPM_NO_FALLO38))type="dribble";/* [7.999.38] il fallo cercato e' un DRIBBLING che finisce col fallo subito, non una consegna: niente regole 7.784/7.798 */
  else if(type==="shot"&&act&&act.rew==="assist"&&!(typeof window!=="undefined"&&window.__CPM_NO784))type="pass";
  /* ⚠️ [7.798.0 — SE IL PALLONE PARTE, QUALCUNO L'HA COLPITO. Rosso __CPM_NO798]
     Codice 000 «gesto scoordinato», segnalato dal PO QUATTRO volte (SIT #178, #113, #17, #87).
     MISURATO sul catalogo intero: 91 azioni su 573 — UNA SU SEI — finiscono in RETE (51) o in ASSIST
     (40) mentre il gesto reso e' una clip di CONDUZIONE (`dribble`), che il pallone non lo tocca mai.
     Sono tutte di famiglia `dribble` (38) o `build` (53): «Finta e tiro» che segna senza calciare,
     «Dribbling portiere» che segna senza calciare, «Scatto e servi il compagno» che serve senza
     calciare. Il vocabolario delle clip ha sei voci in tutto — kick, volley, header, penalty, dribble,
     tackle — e per un'azione che ne richiederebbe DUE (la finta e poi il tiro) ne viene resa una sola:
     quella sbagliata, perche' e' la prima e non quella che manda via il pallone.
     La regola qui e' la stessa del 7.784, applicata dall'altro lato: il 7.784 impediva che una CONSEGNA
     fosse resa come conclusione; questo impedisce che una CONCLUSIONE — o una consegna — sia resa come
     una conduzione. Il gesto segue l'esito dichiarato, che e' quello che il pallone fa davvero.
     Resta aperto, e dichiarato, il difetto piu' fine: la finta che precede non si vede comunque, perche'
     la clip e' una sola. Renderne due in sequenza e' un lavoro sul vocabolario dei gesti, non su questa
     riga. */
  if(act&&(type==="dribble"||type==="build")&&!(act.falloCercato&&!(typeof window!=='undefined'&&window.__CPM_NO_FALLO38))&&!(typeof window!=="undefined"&&window.__CPM_NO798)){
    if(act.rew==="goal")type="shot";
    else if(act.rew==="assist")type="pass";
  }
  // ── VARIANT (nuovo livello cinematografico) ──
  let variant=null;
  /* [7.386.0 collaudo PO #111 «Non e' rasoterra»] IL PASSAGGIO NON AVEVA VARIANTI. Tiro, cross e colpo
     di testa leggono l'etichetta dell'azione e ne ricavano una variante che decide la traiettoria; il
     passaggio no — «rasoterra», «lancio lungo», «parabola» finivano tutti nella stessa altezza d'arco.
     Misurate tre azioni che promettono «rasoterra» e alzano il pallone fino a 1,80u, fra cui gi111,
     la scena segnalata. Due varianti bastano: una promessa di palla a terra e una di palla alta. */
  if(type==="pass"){
    if(/\btacc(o|hetto)\b/.test(lbl)&&!(typeof window!=='undefined'&&window.__CPM_NO_G578))variant="heel";/* [giro 578 PO-759] il colpo di tacco ha il suo gesto (tacco576) */
    else if(/uno-?due|dai e vai|triangol/.test(lbl))variant="one_two";
    else if(/raso ?terra|rasoterra|raso|a terra|piatto|corto|scarico/.test(lbl))variant="pass_ground";
    else if(/lanci|lungo|parabola|campanil|scavalc|alto|pallonett/.test(lbl))variant="pass_lofted";
  }
  if(type==="cross"){
    // CINE-7: "secondo palo / palo lontano" va riconosciuto anche dalla label (non solo dal testo) → attiva regia FAR_POST
    if(/rabona/.test(lbl)&&!(typeof window!=='undefined'&&window.__CPM_NO_G587))variant="cross_rabona";/* [giro 587 PO-759] la rabona ha il suo gesto (rabona587) */
    else if(/rientr|a rientrare/.test(lbl))variant="cross_cutback";
    else if(/secondo palo|palo lontano|profond|arretrat/.test(lbl)||cn.fpCross)variant="cross_far_post";
    else if(/basso|teso|raso/.test(lbl))variant="cross_low_driven";
    else variant=(act&&hlPreDribble(lbl))?"cross_after_dribble":"cross_near_post";/* [7.999.145 PO-068] il cross dopo la finta (rosso __CPM_NO_DOPPIO148) */
  } else if(type==="header"){
    /* [7.786.0 residuo dichiarato del 7.784] LO SMISTAMENTO DI TESTA NON MIRA AL PALO.
       Il 7.784 ha tolto dalla famiglia «tiro» le consegne rese come conclusione, lasciando fuori i
       colpi di testa: censiti SEI («testa smorzata per il compagno», «spizzata di testa», «colpo di
       testa e smista», «stacco e indirizza il compagno») che dichiarano esito ASSIST e prendevano
       comunque una delle tre varianti d'attacco — tutte con il bersaglio dell'arco su AWAY_GOAL_X, la
       porta avversaria (src/12 r.3058-3060) — e la lente-tiro per l'esito. Il gesto e' giusto (si
       incorna davvero), il DESTINATARIO no: la palla va a un compagno.
       Qui nasce la quarta variante, `header_flick`. Il gesto resta la clip del colpo di testa; cambiano
       il bersaglio (src/12: il compagno piu' avanzato davanti, come per il passaggio, non la porta) e
       la lente d'esito (src/14: onetwo, che ha «assist» fra i suoi esiti, invece del tiro che non ce
       l'ha). Rosso __CPM_NO786. */
    if(act&&act.rew==="assist"&&!(typeof window!=='undefined'&&window.__CPM_NO786))variant="header_flick";
    else if(/tuffo|piombo|in corsa/.test(lbl))variant="header_diving";
    else if(/secondo palo|palo lontano|profond/.test(lbl)||cn.fpHeader)variant="header_far_post";
    else variant="header_near_post";
  } else if(type==="shot"){
    if(/pallonett|cucchiaio|scavin/.test(lbl))variant="shot_chip";// label-chip ha priorità su pattern situazione (es. pallonetto in 1v1)
    else if(cn.oneOnOne)variant="shot_one_on_one";
    else if(ballState==="aerial"&&/rovesciat|sforbiciat/.test(lbl))variant="shot_volley";// CINE-COH: gesti acrobatici alzano sempre la palla → volée · [7.113.0 audit massivo · fix D3] gate su aerial come la riga sotto (no-op sui dati attuali — ogni rovesciata/sforbiciata vive in una sit aerial — ma evita una bicicletta su palla a terra in futuro)
    /* [7.597.0 - LA ROVESCIATA AL CONTRARIO ERA UN ORDINE DI RAMI, non un'imbardata]
       COLLAUDO PO, sesta segnalazione della stessa cosa, e a risolverla e' stato il suo appunto: SIT 167,
       azione Controbalzo secco al volo, nota Rovesciata al contrario. Quell'etichetta contiene DUE
       marcatori. Il ramo qui sotto manda al gesto acrobatico tutto cio' che dice al volo; il ramo dopo
       manda al colpo di prima tutto cio' che dice controbalzo. Vinceva il primo perche' veniva prima, e
       un controbalzo secco veniva reso come una rovesciata. Il commento del ramo giusto lo diceva gia' a
       due righe di distanza: prima intenzione uguale colpo di prima a terra, NON volee aerea. L'intento
       era scritto; l'ordine lo tradiva.
       E spiega perche' si vedeva al contrario: per un controbalzo il giocatore e' girato VERSO la porta,
       giustamente, e il rig acrobatico lo ribalta partendo da li'. Non c'era nessuna imbardata da
       correggere, c'era un gesto che non doveva essere quello. Cinque release passate a raddrizzare una
       rovesciata che non doveva nemmeno esserci.
       CORREGGE una cosa riferita al PO: avevo cercato le rovesciate nel testo della SITUATION e ne avevo
       contate cinque, concludendo che la 167 non fosse una rovesciata. Il gesto si sceglie dalla label
       dell'AZIONE, che e' dinamica: quel censimento guardava la tabella sbagliata.
       DICHIARATO NON DIMOSTRATO. Nel percorso che il laboratorio riesce a percorrere, 191 situations
       aperte una per una, l'etichetta arriva VUOTA in tutte e 174 le conclusioni registrate: i rami sul
       testo non scattano affatto, e il colpo di prima ci arriva dal flag della situazione. Verde e rosso
       davano la stessa ripartizione. Questa correzione non rompe niente ma su quel percorso non si vede
       nemmeno; il percorso con l'etichetta piena, quello che il PO vede sul telefono, non l'ho ancora
       trovato ed e' li' che va verificata. Spedita come coerenza fra intento dichiarato e ordine dei
       rami, NON come segnalazione chiusa.
       IL GATE E' DIVENTATO ROSSO PER QUESTO COMMENTO, e la causa non era quella che sembrava. La suite
       analitica ESTRAE questa funzione dal sorgente con un taglio testuale, e cercava la sua riga di
       chiusura entro CENTOVENTI righe dall'inizio: aggiungendo questa nota la chiusura e' finita oltre la
       finestra e l'estrazione e' fallita con deriveHL is not defined. Ho perso mezz'ora a incolpare i
       caratteri speciali - virgolette caporali, trattini lunghi, la guardia su window - riscrivendo il
       testo tre volte, quando bastava leggere l'estrattore invece di indovinare. La lezione e' la stessa
       di tutta la giornata: si legge lo strumento, non si tira a indovinare cosa non gli piace.
       Il tetto delle 120 righe e' stato tolto (tests/situations-3d-validation.js): non proteggeva da
       nulla, e rendeva il gate ostaggio della lunghezza dei commenti. Qui si puo' scrivere. */
    else if(/prima|deviazion|istintiv|tap-in|controbalz/.test(lbl))variant="shot_first_time";
    else if(ballState==="aerial"&&/al volo|vol[eé]e|volo/.test(lbl))variant="shot_volley";// CINE-COH: volée SOLO con palla aerea (cross/rimbalzo)
    else if(/piazzat|preciso/.test(lbl)&&/bass|raso|terra/.test(lbl))variant="shot_one_on_one";/* [7.222.0] «piazzato basso» e una conclusione RASOTERRA nell angolo: prima cadeva nel tiro a giro (arco alto) e leggeva come un pallonetto */
    else if(/giro|piazzat|angolat/.test(lbl))variant="shot_curled";
    else if(/prima|deviazion|istintiv|tap-in|controbalz/.test(lbl)||cn.tapIn)variant="shot_first_time";// CINE-COH: "di prima"/prima intenzione = colpo di prima a terra, non volée aerea
    else variant="shot_power";
  } else if(type==="penalty"){
    if(/cucchiaio|pallonett/.test(lbl))variant="penalty_panenka";// Panenka → arco alto
  } else if(type==="freekick"&&act){
    /* [7.216.0 revisione PO «sembra un cross basso»] SULLA PUNIZIONE LA SCELTA CONTA. Il ramo `freekick`
       ignorava del tutto l'azione: «Cross alto», «Cross basso teso» e «Giocata corta» producevano la STESSA
       identica traiettoria (quella del tiro diretto in porta), quindi le tre opzioni erano indistinguibili a
       schermo. La distinzione esisteva già nel gameplay — dal 7.8.9 solo la punizione da TIRO DIRETTO apre la
       griglia di mira — ma non arrivava alla cinematica. Discriminante: la stat dell'azione (una CONSEGNA è
       passaggio/tecnica, una conclusione è `tiro`), così «Tiro rasoterra» non viene scambiato per un cross basso.
       Il variant resta null senza azione (fase di lettura) → regia e firma golden invariate. */
    const _dl=(st!=="tiro"&&act.rew!=="goal");
    if(!_dl)variant="freekick_direct";
    else if(/alto|in area|traversone|pennell|incornat|secondo palo/.test(lbl))variant="freekick_cross_high";
    else if(/cross|teso|raso|bass|filtrant|primo palo/.test(lbl))variant="freekick_cross_low";/* il primo palo si serve TESO, non pennellato */
    else variant="freekick_short";
  } else if(type==="dribble"){
    if(/doppio passo|step-?over/.test(lbl))variant="double_step";
    else if(/finta|elastico|sombrero|hocus/.test(lbl))variant="dribble_feint";
    else if(/rientr|interno/.test(lbl))variant="dribble_inside";
    else if(/sterzat|esterno/.test(lbl))variant="dribble_outside";
    else variant="dribble_feint";
  }
  // ── PATTERN (raggruppamento tattico — backbone regia, consumato da CINE-5) ──
  let pattern="BUILDUP";
  /* [giro 3855 PO-4082, rosso __CPM_NO_G3855, guardiano scatto-tira-3855] «SCATTO E TIRO» SCATTA. MISURATO (gi22 «Sprint e tiro», gi47 «Scatta e tira», eroe a 31 m dalla
     porta, passo fisso): l'azione prendeva la regia del tiro dal limite, l'eroe faceva 1 u e calciava da 30 m quasi da fermo; con la conduzione (gi107 «Avanza tu stesso»)
     dallo stesso punto corre 11 u palla al piede e tira da 20 m. Chi promette lo scatto col pallone gia' fra i piedi usa la conduzione. Restano fuori le azioni in cui il
     pallone arriva da un altro (ricevi, ribattuta, triangolo, velo, scarico, rimorchio, taglio sul palo) e le finte, che hanno la loro regia. */
  const _sc3855=type==="shot"&&!!act&&act.rew==="goal"&&ballState==="feet"&&/\bscatt[oa]\b|\bsprint\b|\bacceler/.test(lbl)&&!/ricev|ribatt|triangol|\bvelo\b|scaric|rimorchi|\bpalo\b|finta|step-?over|dribbl|virata|testa/.test(lbl)&&!(typeof window!=='undefined'&&window.__CPM_NO_G3855);/* la regola sta qui dentro: i controlli estraggono deriveHL da solo */
  if(type==="penalty")pattern="PENALTY";
  else if(type==="freekick")pattern="SET_PIECE";
  else if(type==="cross")pattern=variant==="cross_far_post"?"FAR_POST_CROSS":variant==="cross_cutback"?"CUTBACK":"NEAR_POST_CROSS";
  else if(type==="header")pattern="HEADER_ATTACK";
  else if(type==="shot")pattern=cn.oneOnOne?"ONE_ON_ONE":(isCarry||_sc3855)?"BALL_CARRY":((/dribbl|finta|elastico|doppio passo|step-?over|sterzat|serpentin|sombrero|tunnel|rientr/.test(lbl)||(/roulette|ruleta|veronica|marsiglies|giravolta/.test(lbl)&&!(typeof window!=='undefined'&&window.__CPM_NO_FINTA39)))&&!/senza dribbl/.test(lbl))/* [7.999.39] anche la roulette e' un dribbling prima del tiro: prima «Roulette di classe» (#92) era un tiro dal limite senza nessun giro */?"DRIBBLE_SHOT":"EDGE_SHOT";// 5.42.0: un TIRO la cui LABEL descrive un dribbling ("doppio passo/elastico/finta/rientra e tira") usa il build-up DRIBBLE_SHOT (finta+accelerazione poi tiro) invece di EDGE_SHOT → il dribbling non si perde più nella regia. "senza dribblare" resta EDGE_SHOT. pattern da campo cine (1v1) ha priorità.
  else if(type==="dribble")pattern="DRIBBLE_SHOT";
  else if(type==="tackle")pattern="TACKLE";
  else if(type==="pass"){
    /* [7.318.0 collaudo PO «azione scarica e ricevi sul fondo: l'azione e' disegnata male, il pallone fa dei
       giri strani!»] IL PATTERN RISPETTA L'INTENTO DICHIARATO. Il pattern del passaggio si deduceva SOLO dal
       testo dell'azione, e la parola «scarico» bastava a farlo diventare SWITCH — un cambio di gioco
       diagonale verso un compagno largo. Ma «Scarico e RICEVI sul fondo» e' un UNO-DUE (la situation lo
       dichiara: `it:"onetwo"`), non un cambio di fronte: misurato su gi185, la palla partiva dall'eroe a
       (59,33) e finiva a (47,69) — indietro di 11 e attraverso di 36 unita' — per poi strisciare per quattro
       secondi verso il ricevente e ripartire con un altro arco. Esattamente i «giri strani».
       Le situation che DICHIARANO l'intento ora comandano loro (3 conflitti misurati: gi28 · gi180 · gi185);
       la regex sul testo resta solo dove il dato tace. */
    const _itP=sit&&sit.intent;
    pattern=(_itP==="through")?"THROUGH_BALL":(_itP==="switch")?"SWITCH":(_itP==="onetwo")?"COMBINATION"
      :/filtrante|imbucata|profond|scavalc/.test(lbl)?"THROUGH_BALL":(/scarico|cambia campo|allarg|ribalt|fascia|sventagliat/.test(lbl)&&!(/^\W*scarico a \S.* libero$/i.test(String(lbl).trim())&&!(typeof window!=="undefined"&&window.__CPM_NO_G1493)))?"SWITCH"/* [giro 1493 PO-1720] «Scarico a X libero» (opzione del motore, src/04) e' un appoggio al compagno NOMINATO, non un cambio di gioco: era SWITCH per la parola «scarico» e il 3D mandava il pallone al largo sul lato debole a 20 u da X (seme 107). Ora COMBINATION: il ricevente lo dichiara il motore (B4). Rosso __CPM_NO_G1493 */:"COMBINATION";/* [7.784.0] due consegne arrivate qui dalla regola sopra avevano il pattern sbagliato per assenza di parola: «Missile a SCAVALCARE la difesa» e' un lancio in profondita' (THROUGH_BALL), la «SVENTAGLIATA improvvisa» e' un cambio di fronte (SWITCH). Senza queste due parole finivano entrambe su COMBINATION, cioe' un uno-due corto. */
  }// 5.43.3: SWITCH = scarico/cambio gioco → palla diagonale verso un compagno sulla fascia (distinto dal passaggio verticale)
  const pre=(act&&(type==="shot"||type==="pass"||type==="cross"))?hlPreDribble(lbl):null;/* [7.999.145 PO-068] dribbling di preparazione */
  return{type,pattern,variant,pre};
}
// ============================================================================
// CINE-TL (4.97.0) — Motore di TIMELINE per gli highlight. FASE 1: logica + validazione.
//   Un highlight NON è un'animazione unica: è una SEQUENZA di micro-eventi calcistici
//   (chi ha la palla, chi riceve, chi corre, quali difensori intervengono, traiettoria,
//   n° reali di passaggi/tocchi). Il pallone è sempre il protagonista: catena di possesso
//   continua, niente teletrasporti, niente cambi di possesso ingiustificati.
//   Coordinate di gioco 0..100; l'eroe attacca verso x=100. side∈{-1,+1} = lato di sviluppo.
//   La FASE 2 collegherà il render-loop affinché palla/attori seguano fedelmente i beat.
//   Beat = { tag, dur(s), ball:{from,to,kind}, moves:[{who,to:[x,y],run}] }
//     from/to = id attore ('HERO','MATE1','DEF1','GK','OPP'...) oppure {pt:[x,y]}
//     kind ∈ pass|give|carry|through|cross|shot|header|loose|dribble
// ============================================================================
/* [7.775.0 collaudo PO 04/09 «le azioni pericolose non sono azioni di calcio vero con schemi, passaggi sensati, giocate»
   — rosso __CPM_NO775] DUE UOMINI, UN PASSAGGIO. Censite 40 scene con l'esecutore cinematico acceso (il regime in cui
   gioca il PO): beat mediani 3, passaggi mediani 1, uomini che toccano il pallone mediani 2 — e ZERO scene su 40 con tre
   uomini. Il repertorio piu' frequente e' «passaggio, conduzione, tiro» fra le stesse due persone: e' esattamente
   «manca lo schema». Qui entra il TERZO UOMO, e a valle del primo passaggio — mai a monte: anteporre un beat
   sposterebbe l'origine del pallone rispetto a dove la simulazione lo ha messo all'apertura, cioe' il salto chiuso col
   7.770. Serve un compagno di supporto: senza supporto dichiarato la scena resta a due, com'era. */
function buildHLTimeline(hl,o){
  o=o||{};
  const sx=clamp(o.x!=null?o.x:38,6,94), sy=clamp(o.y!=null?o.y:50,8,92);
  const side=o.side||(sy>=50?-1:1);
  const reward=o.reward||null;
  const type=hl.type, pat=hl.pattern, variant=hl.variant;
  const GX=98, GY=50;
  const A={}, beats=[];
  /* [7.775.0] il terzo uomo entra solo se la scena dichiara supporto: senza compagni vicini la giocata resta a due. */
  const _tre775=(function(){try{if(typeof window!=='undefined'&&window.__CPM_NO775)return false;}catch(_e){}const _s=o.support;return (typeof _s==='number')?_s>=1:!!_s;})();
  const set=(id,x,y)=>{A[id]=[clamp(x,2,98),clamp(y,2,98)];};
  /* [giro 364 PO-650 «le azioni sulle fasce»] interruttori: __CPM_NO_G364 (tutto il giro) · A = l'eroe resta largo · R = «rientra e tira» rientra davvero */
  const _no364=(k)=>{try{return typeof window!=='undefined'&&!!(window.__CPM_NO_G364||window['__CPM_NO_G364'+k]);}catch(_e){return false;}};
  const _lat364=Math.abs(sy-50),_sg364=sy>=50?1:-1;let _m364=null;
  /* [7.999.79 taccuino PO SIT #151 «l'eroe entra troppo nella porta, si accavalla con il palo»] MISURATO: le corse del
     build-up spostano l'eroe di +15/+24 limitate solo dalla LINEA DI PORTA (98): da x 92 finiva a 97-98, nello specchio,
     e il pallone rotolava lungo la linea prima di entrare. Chi attacca (eroe e compagni) conclude DENTRO l'area, mai
     oltre x 94 (~4,6u dalla linea); i difensori restano liberi fino a 98. Rosso: __CPM_NO_TIRO94. */
  const _cap94=(id)=>((id==='HERO'||/^MATE/.test(id))&&!(typeof window!=='undefined'&&window.__CPM_NO_TIRO94))?94:98;
  const mv=(id,x,y,run)=>({who:id,to:[clamp(x,2,_cap94(id)),clamp(y,2,98)],run:!!run});
  const B=(tag,dur,ball,moves)=>beats.push({tag,dur,ball,moves:moves||[]});
  const GT=(dy)=>({pt:[GX,clamp(GY+dy,18,82)]});
  const concl=(id,kind)=>B(kind==='header'?'header':'shot',kind==='header'?0.5:0.55,{from:id,to:GT(-side*7),kind:kind||'shot'},[]);
  set('HERO',sx,sy); set('GK',GX+1,GY);
  const headerFinish=(type==='header');
  if(pat==='COMBINATION'){// DAI-E-VAI: 2 passaggi reali (passaggio + restituzione nello spazio)
    set('MATE1',sx+9,clamp(sy+side*9,6,94)); set('DEF1',sx+14,sy);
    B('pass',0.45,{from:'HERO',to:'MATE1',kind:'pass'},[mv('HERO',sx+15,sy,true),mv('DEF1',sx+12,clamp(sy+side*5,6,94))]);
    B('control',0.25,{from:'MATE1',to:'MATE1',kind:'carry'},[mv('DEF1',sx+13,clamp(sy+side*7,6,94))]);
    if(_tre775){/* [7.775.1] il dai-e-vai diventa TRIANGOLO: la restituzione passa da un terzo uomo */
      set('MATE2',sx+13,clamp(sy-side*7,6,94));
      B('scarico',0.34,{from:'MATE1',to:'MATE2',kind:'pass'},[mv('HERO',sx+17,sy,true)]);
      B('give',0.40,{from:'MATE2',to:'HERO',kind:'give'},[]);
    } else B('give',0.40,{from:'MATE1',to:'HERO',kind:'give'},[]);
    B('control',0.20,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+19,sy,true)]);
    concl('HERO','shot');
  } else if(pat==='THROUGH_BALL'){// FILTRANTE: scatto compagno, linea che sale, palla che attraversa, arrivo
    set('MATE1',sx+3,clamp(sy+side*6,6,94)); set('DEF1',sx+12,clamp(sy+side*3,6,94)); set('DEF2',sx+12,clamp(sy-side*3,6,94));
    B('hold',0.40,{from:'HERO',to:'HERO',kind:'carry'},[mv('MATE1',sx+10,clamp(sy+side*8,6,94),true),mv('DEF1',sx+15,clamp(sy+side*4,6,94)),mv('DEF2',sx+15,clamp(sy-side*2,6,94))]);
    if(_tre775){/* [7.775.1] appoggio e ritorno prima del filtrante: il pallone passa da un terzo uomo, la palla resta all'eroe per l'apertura */
      set('MATE2',sx-4,clamp(sy-side*7,6,94));
      B('appoggio',0.32,{from:'HERO',to:'MATE2',kind:'pass'},[]);
      B('back',0.34,{from:'MATE2',to:'HERO',kind:'give'},[mv('MATE1',sx+16,clamp(sy+side*7,6,94),true)]);
    }
    B('through',0.50,{from:'HERO',to:{pt:[sx+26,clamp(sy+side*5,6,94)]},kind:'through'},[mv('MATE1',sx+26,clamp(sy+side*5,6,94),true)]);
    B('control',0.25,{from:{pt:[sx+26,clamp(sy+side*5,6,94)]},to:'MATE1',kind:'carry'},[]);
    concl('MATE1','shot');
  } else if(pat==='DRIBBLE_SHOT'&&hl.pre==='tunnel'&&!(typeof window!=='undefined'&&window.__CPM_NO_G585)){
    /* [giro 585 PO-759 «il pallone deve passare tra le gambe del difensore»] IL TUNNEL. Il difensore aspetta DRITTO davanti all'eroe
       (nessuna finta da cui farsi portare fuori); nel tratto «feint» l'eroe tocca il pallone in avanti e corre ATTORNO all'uomo, il
       pallone va dritto (tipo 'tunnel': a terra, senza gobba) oltre il difensore; nel tratto «raccolta» l'eroe rientra sulla linea e
       lo riprende. Il 3D (src/12, «TUNNEL585 VOLO») fa passare il pallone dal punto fra le caviglie del difensore vero. Rosso __CPM_NO_G585 (torna il dribbling di prima). */
    set('DEF1',sx+8,sy);
    B('slow',0.35,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+4,sy,true),mv('DEF1',sx+7,sy)]);
    B('feint',0.42,{from:'HERO',to:{pt:[sx+10,sy]},kind:'tunnel'},[mv('HERO',sx+7.5,clamp(sy+side*2.6,6,94),true),mv('DEF1',sx+7,sy)]);
    B('raccolta',0.42,{from:{pt:[sx+10,sy]},to:'HERO',kind:'tunnel'},[mv('HERO',sx+11,clamp(sy+side*0.8,6,94),true)]);
    B('burst',0.40,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',sx+17,clamp(sy+side*0.5,6,94),true),mv('DEF1',sx+8,clamp(sy+side*1,6,94))]);
    concl('HERO','shot');
  } else if(pat==='DRIBBLE_SHOT'){// DRIBBLING: rallentamento, finta, difensore sbilanciato, accelerazione, tiro
    set('DEF1',sx+8,sy);
    B('slow',0.35,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+5,sy,true),mv('DEF1',sx+7,sy)]);
    B('feint',0.30,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',sx+6,clamp(sy+side*3,6,94),true),mv('DEF1',sx+8,clamp(sy+side*5,6,94))]);
    /* [giro 364 PO-650, rosso __CPM_NO_G364R] «RIENTRA E TIRA» RIENTRA. MISURATO (misura-364, 4 punti di fascia): l'eroe partiva
       a z 19-23 e tirava da z 19-23 (accentramento 0,2-0,5 u), cioe' dalla linea laterale a 18-28 u dalla porta, quasi senza angolo:
       lo scatto finale andava di 2 verso l'ESTERNO. Da largo (18 o piu' dal centro), se l'azione promette il rientro, lo scatto
       taglia dentro fino a 11 dal centro (dentro la larghezza dell'area piccola piu' un passo) e avanza meno; il marcatore resta
       sull'esterno, saltato. Le altre conduzioni e i dribbling non larghi restano com'erano. */
    /* [giro 586 PO-759] IL SOMBRERO: il pallone sale sopra il difensore e l'eroe gli gira attorno per riprenderlo dietro di lui. Il tratto
       «feint» dura 0,7 s e porta l'eroe OLTRE il difensore (che resta dov'e', vedi src/12 _du226.s586x); poi lo scatto e il tiro. */
    if(hl.pre==='sombrero'&&!(typeof window!=='undefined'&&window.__CPM_NO_G586)){
      beats[beats.length-1]={tag:'feint',dur:0.7,ball:{from:'HERO',to:'HERO',kind:'dribble'},moves:[mv('HERO',sx+11,clamp(sy+side*2,6,94),true),mv('DEF1',sx+7,sy)]};
      B('burst',0.40,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',sx+18,clamp(sy+side*1,6,94),true),mv('DEF1',sx+8,clamp(sy+side*1,6,94))]);
    } else
    if(_lat364>=18&&!_no364('R')&&/rientr|accentr|converg|taglia dentro/i.test(String(o.lbl||''))){
      const _yi=50+_sg364*11,_xb=Math.min(sx+11,90);
      beats[beats.length-1]={tag:'feint',dur:0.30,ball:{from:'HERO',to:'HERO',kind:'dribble'},moves:[mv('HERO',sx+5,clamp(sy-_sg364*4,6,94),true),mv('DEF1',sx+8,clamp(sy+_sg364*2,6,94))]};
      B('burst',0.40,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',_xb,_yi,true),mv('DEF1',sx+7,clamp(sy+_sg364*1,6,94))]);
    } else
    B('burst',0.40,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',sx+16,clamp(sy-side*2,6,94),true),mv('DEF1',sx+7,clamp(sy+side*6,6,94))]);
    concl('HERO','shot');
  } else if(pat==='BALL_CARRY'){// CONDUZIONE PALLA AL PIEDE: l'eroe guida il pallone in avanti, cambia direzione per evitare un avversario in chiusura, poi accelera nello spazio e conclude. La palla resta sui piedi dell'eroe per tutta la conduzione (no teletrasporti).
    // 5.43.9: percorso più FLUIDO — 2 beat monotòni in avanti (x sempre crescente, accelerazione), lieve curva laterale per evitare il difensore (no zigzag) → meno "scattoso"
    set('DEF1',sx+12,clamp(sy-side*2,6,94));
    B('carry',0.46,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+8,clamp(sy+side*2,6,94),true),mv('DEF1',sx+11,clamp(sy,6,94))]);
    B('drive',0.54,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+24,clamp(sy+side*1,6,94),true),mv('DEF1',sx+13,clamp(sy+side*3,6,94))]);
    concl('HERO','shot');
  } else if((pat==='NEAR_POST_CROSS'||pat==='FAR_POST_CROSS'||pat==='CUTBACK')&&_lat364>=18&&!_no364('A')){
    /* [giro 364 PO-650 «si accentra l'eroe», rosso __CPM_NO_G364A] IL CROSS DALLA FASCIA SI FA DALLA FASCIA.
       MISURATO (misura-364, GLB acceso, 33 scene dal motore in 4 punti): in OGNI scena di cross l'eroe si accentrava di 8,4-8,5 u
       prima di crossare (z 23,1 -> 14,7; 19 -> 10,6: dentro la larghezza dell'area), il cross era lungo 2,7-19 u (mediana 9) e i due
       compagni piu' vicini venivano richiamati ACCANTO a lui sulla fascia invece di attaccare l'area. Causa: nel ramo qui sotto
       `side` punta verso il CENTRO (e' -1 con y >= 50), quindi «sy+side*11/12» portava l'eroe 12 unita' dentro il campo; e nel
       motore, all'apertura di una scena di fascia, in area non c'e' nessun compagno 128 volte su 154 (banco node, 300 partite).
       Ora, da largo (18 o piu' dal centro): l'eroe corre LUNGO la fascia e si allarga fino a 32-42 dal centro (fuori dall'area
       disegnata, che e' larga 29,65); mentre lui corre, il rifinitore attacca il suo palo e un secondo uomo l'altro (MATE3), con
       due marcatori che li seguono; la spalla resta in appoggio interno. Niente scambio corto prima del cross: l'azione e'
       conduzione, uno contro uno, cross. Il volo vero lo fa la conclusione (src/12), che parte dal punto raggiunto dal rifinitore. */
    const far=(pat==='FAR_POST_CROSS'),cut=(pat==='CUTBACK');
    const yW=50+_sg364*clamp(_lat364+3,32,42),xC=Math.min(sx+15,93),yIn=(k)=>clamp(yW-_sg364*k,4,96);
    const tgt=far?[GX-6.5,50-_sg364*7.5]:cut?[GX-11,50+_sg364*2.5]:[GX-6.5,50+_sg364*6.5];
    const tg2=far?[GX-7,50+_sg364*6]:[GX-8,50-_sg364*8];
    const fin=far?'MATE2':'MATE1',sp=far?'MATE1':'MATE2';
    const xa=Math.max(sx+3,79);
    set(fin,xa,50+_sg364*(far?-13:14)); set(sp,sx+5,yIn(9)); set('MATE3',xa,50+_sg364*(far?12:-12));
    set('DEF1',GX-13,tgt[1]+_sg364*2); set('DEF2',GX-12,tg2[1]-_sg364*2); set('DEF3',sx+7,yIn(3));
    const mid=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
    const f1=mid(A[fin],tgt,0.45),f2=mid(A[fin],tgt,0.78),s1=mid(A.MATE3,tg2,0.45),s2=mid(A.MATE3,tg2,0.8);
    /* [giro 3203 PO-3430, rosso __CPM_NO_G3203] chi e' gia' vicino al fondo ha poca strada: camminava 2 s per 3 u accanto al pallone prima di crossare. Il tempo segue la strada. */
    const _k3203=(typeof window!=='undefined'&&window.__CPM_NO_G3203)?1:clamp(Math.hypot(xC-sx,(yW-sy)*0.62)/13,0.5,1);
    B('carry',1.15*_k3203,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+9,sy+(yW-sy)*0.6,true),mv('DEF3',sx+11,yIn(2.5)),mv(fin,f1[0],f1[1],true),mv('MATE3',s1[0],s1[1],true),mv(sp,sx+9,yIn(10),true)]);
    B('beat',0.80*_k3203,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',xC,yW,true),mv('DEF3',xC-3,yIn(4)),mv(fin,f2[0],f2[1],true),mv('MATE3',s2[0],s2[1],true),mv(sp,xC-7,yIn(11),true),mv('DEF1',tgt[0]+1,tgt[1]+_sg364*2.5),mv('DEF2',tg2[0]+1,tg2[1]-_sg364*2.5)]);
    B('cross',0.55,{from:'HERO',to:{pt:tgt},kind:'cross'},[mv(fin,tgt[0],tgt[1],true),mv('MATE3',tg2[0],tg2[1],true),mv('DEF1',tgt[0]+1,tgt[1]+_sg364*2),mv('DEF2',tg2[0]+1,tg2[1]-_sg364*2)]);
    B('control',0.18,{from:{pt:tgt},to:fin,kind:'carry'},[]);
    concl(fin,headerFinish?'header':'shot');
    _m364={fin,sp,due:'MATE3',tgt:tgt.slice(),tg2:tg2.slice(),sg:_sg364,yW,xC};
  } else if(pat==='NEAR_POST_CROSS'||pat==='FAR_POST_CROSS'||pat==='CUTBACK'){// CROSS: conduzione, 1v1, cross, inserimenti, marcature, conclusione
    const _n3203=typeof window!=='undefined'&&!!window.__CPM_NO_G3203;
    set('MATE1',sx+6,clamp(sy+side*4,6,94)); set('MATE2',sx+10,clamp(sy-side*8,6,94));
    set('DEF1',sx+12,clamp(sy-side*2,6,94)); set('DEF2',sx+14,clamp(sy-side*6,6,94)); set('DEF3',sx+6,clamp(sy+side*9,6,94));
    B('carry',0.40,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+10,clamp(sy+side*11,6,94),true),mv('DEF3',sx+11,clamp(sy+side*10,6,94))]);
    if(_tre775){/* [7.775.1] scambio corto sulla fascia prima del cross, con il compagno che NON rifinisce: usare il rifinitore lasciava la giocata a due uomini (misurato: cross ancora a 2) */
      const _spalla=(pat==='FAR_POST_CROSS')?'MATE1':'MATE2';
      B('scambio',0.30,{from:'HERO',to:_spalla,kind:'pass'},[mv('HERO',sx+13,clamp(sy+side*12,6,94),true)]);
      B('ritorno',0.30,{from:_spalla,to:'HERO',kind:'give'},_n3203?[]:[mv('HERO',sx+15,clamp(sy+side*12,6,94),true)]);/* [giro 3203] ricevuto il ritorno crossa quasi di prima: restava fermo sul pallone quasi un secondo */
    }
    B('beat',(_tre775&&!_n3203)?0.10:0.30,{from:'HERO',to:'HERO',kind:'dribble'},[mv('HERO',sx+15,clamp(sy+side*12,6,94),true),mv('DEF3',sx+13,clamp(sy+side*9,6,94))]);
    const tgt=pat==='FAR_POST_CROSS'?[GX-9,clamp(GY-side*12,18,82)]:pat==='CUTBACK'?[GX-16,clamp(GY+side*3,18,82)]:[GX-6,clamp(GY+side*6,18,82)];
    const fin=pat==='FAR_POST_CROSS'?'MATE2':'MATE1';
    B('cross',0.55,{from:'HERO',to:{pt:tgt},kind:'cross'},[mv(fin,tgt[0],tgt[1],true),mv('DEF1',tgt[0]+1,tgt[1]+side*2),mv('DEF2',tgt[0]+1,tgt[1]-side*2)]);
    B('control',0.18,{from:{pt:tgt},to:fin,kind:'carry'},[]);
    concl(fin,headerFinish?'header':'shot');
  } else if(pat==='HEADER_ATTACK'){// COLPO DI TESTA: la palla DEVE arrivare da un cross aereo (mai già sulla testa)
    set('MATE1',sx-4,clamp(sy+side*16,6,94)); set('DEF1',sx+2,clamp(sy-side*2,6,94));
    const tgt=[clamp(sx+8,8,96),sy];
    B('run',0.40,{from:'MATE1',to:'MATE1',kind:'carry'},[mv('HERO',sx+6,sy,true),mv('DEF1',sx+5,clamp(sy-side*1,6,94))]);
    if(_tre775){/* [7.775.1] il cross nasce da uno scarico: tre uomini nella costruzione, la palla resta a chi crossa */
      set('MATE2',sx-8,clamp(sy+side*8,6,94));
      B('scarico',0.30,{from:'MATE1',to:'MATE2',kind:'pass'},[]);
      B('rientro',0.32,{from:'MATE2',to:'MATE1',kind:'give'},[mv('MATE1',sx-2,clamp(sy+side*15,6,94),true)]);
    }
    B('cross',0.55,{from:'MATE1',to:{pt:tgt},kind:'cross'},[mv('HERO',tgt[0],tgt[1],true)]);
    B('control',0.15,{from:{pt:tgt},to:'HERO',kind:'carry'},[]);
    concl('HERO','header');
  } else if(pat==='ONE_ON_ONE'){// 1v1: lancio che libera, uscita del portiere, conclusione
    set('MATE1',sx-6,clamp(sy+side*5,6,94));
    B('through',0.45,{from:'MATE1',to:{pt:[sx+8,sy]},kind:'through'},[mv('HERO',sx+8,sy,true)]);
    B('control',0.20,{from:{pt:[sx+8,sy]},to:'HERO',kind:'carry'},[mv('GK',GX-6,GY)]);
    B('carry',0.35,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',GX-10,clamp(sy+side*2,6,94),true),mv('GK',GX-8,clamp(GY+side*1,20,80))]);
    concl('HERO','shot');
  } else if(pat==='TACKLE'){// CONTRASTO: avversario conduce, hero chiude, palla liberata, recupero
    set('OPP',sx+4,sy); set('MATE1',sx-6,clamp(sy+side*6,6,94));
    B('approach',0.35,{from:'OPP',to:'OPP',kind:'carry'},[mv('OPP',sx+1,sy,true),mv('HERO',sx+2,sy,true)]);
    B('tackle',0.30,{from:'OPP',to:{pt:[sx+1,clamp(sy+side*2,6,94)]},kind:'loose'},[]);
    B('win',0.25,{from:{pt:[sx+1,clamp(sy+side*2,6,94)]},to:'HERO',kind:'carry'},[]);
    if(reward==='goal')concl('HERO','shot'); else B('layoff',0.35,{from:'HERO',to:'MATE1',kind:'pass'},[]);
  } else if(pat==='PENALTY'||pat==='SET_PIECE'){// palla ferma battuta dall'eroe (regia dedicata, build-up minimo)
    concl('HERO','shot');
  } else if(pat==='EDGE_SHOT'){// TIRO DAL LIMITE: ricezione, tocco di preparazione, tiro (mai dal nulla)
    set('MATE1',sx-8,clamp(sy+side*6,6,94)); set('DEF1',sx+5,sy);
    B('pass',0.40,{from:'MATE1',to:'HERO',kind:'pass'},[mv('DEF1',sx+4,clamp(sy+side*2,6,94))]);
    if(_tre775){/* [7.775.0] il terzo uomo: scarico e ritorno prima della conclusione */
      set('MATE2',sx+2,clamp(sy-side*9,6,94));
      B('layoff',0.36,{from:'HERO',to:'MATE2',kind:'pass'},[mv('HERO',sx+6,clamp(sy+side*2,6,94),true),mv('DEF1',sx+6,clamp(sy+side*1,6,94))]);
      B('back',0.36,{from:'MATE2',to:'HERO',kind:'give'},[mv('MATE2',sx+6,clamp(sy-side*9,6,94))]);
    }
    {/* [7.999.66 taccuino PO #56 «012 verticalizzazione all'indietro». Rosso __CPM_NO_CTRL67] col terzo uomo il ritorno porta l'eroe a sx+6
        e il tocco di preparazione lo riportava a sx+3: tre unita' ALL'INDIETRO prima del tiro. Il controllo va sempre verso la porta. */
     const _fw67=_tre775&&!(typeof window!=='undefined'&&window.__CPM_NO_CTRL67);
     B('control',0.30,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',_fw67?sx+8:sx+3,sy,true),mv('DEF1',_fw67?sx+9:sx+4,sy)]);}
    concl('HERO',headerFinish?'header':'shot');
  } else if(o.lbl&&_solo3556(type,reward,o.lbl)){
    /* [giro 3556 PO-3783] CHI PORTA PALLA NON LA PASSA. «Porta palla nell'angolo», «Giratone e conduci», «Avanza col pallone e conserva», «Riconquista e conserva», «Stop di petto e
       conserva», «Scatto diagonale» cadevano nel ramo qui sotto: scarico 7 u indietro, terzo uomo, ritorno. MISURATO (gi140, semi 7 e 61): l'eroe correva avanti da solo e il pallone, dietro
       la camera, era sullo schermo in un fotogramma su quattro. Ora resta ai suoi piedi: due tratti di corsa, verso la bandierina se l'azione lo dice, altrimenti in avanti aggirando chi chiude. */
    const _ang=/angolo/i.test(o.lbl),_dy=_ang?_sg364:side,_y1=clamp(sy+_dy*(_ang?7:3),6,94),_y2=clamp(sy+_dy*(_ang?17:4),6,94);
    set('DEF1',sx+9,clamp(sy-_dy*4,6,94));
    B('carry',0.75,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+5,_y1,true),mv('DEF1',sx+7,clamp(_y1-_dy*5,6,94))]);
    B('drive',1.10,{from:'HERO',to:'HERO',kind:'carry'},[mv('HERO',sx+13,_y2,true),mv('DEF1',sx+11,clamp(_y2-_dy*4.5,6,94),true)]);
  } else {// BUILDUP / fallback: scambio breve poi conclusione
    set('MATE1',sx-6,clamp(sy+side*7,6,94));
    B('pass',0.40,{from:'HERO',to:'MATE1',kind:'pass'},[mv('HERO',sx+8,sy,true)]);
    if(_tre775){/* [7.775.0] la palla passa da un terzo uomo prima di tornare: e' lo scambio a tre della costruzione */
      set('MATE2',sx+2,clamp(sy-side*8,6,94));
      B('switch',0.38,{from:'MATE1',to:'MATE2',kind:'pass'},[mv('HERO',sx+11,clamp(sy+side*2,6,94),true)]);
      B('return',0.40,{from:'MATE2',to:'HERO',kind:'give'},[]);
    }
    else B('return',0.40,{from:'MATE1',to:'HERO',kind:'pass'},[]);
    concl('HERO',headerFinish?'header':'shot');
  }
  /* [7.999.145 PO-068 doppio gesto] se l'azione dichiara un dribbling di preparazione e la sequenza non ha gia' il tratto di
     finta (DRIBBLE_SHOT ce l'ha), lo si inserisce prima della prima giocata dell'eroe: pallone ai suoi piedi, nessuno spostamento. */
  if(hl.pre&&!beats.some(b=>b.tag==='feint')&&!(typeof window!=='undefined'&&window.__CPM_NO_DOPPIO148)){
    const _i148=beats.findIndex(b=>b&&b.ball&&b.ball.from==='HERO');
    if(_i148>=0)beats.splice(_i148,0,{tag:'feint',dur:hl.pre==='roulette'?0.9:0.5,ball:{from:'HERO',to:'HERO',kind:'dribble'},moves:[]});
    /* [giro 3633 PO-3860, rosso __CPM_NO_G3633, guardiano sterzata-pallone-3633] LA STERZATA PORTA VIA IL PALLONE. MISURATO (partita vera, seme 554 hl 7, «Sterzata esterna e cross»):
       il tratto di finta non aveva spostamento, l'eroe girava su se' stesso per 0,5 s accanto a un pallone immobile e ripartiva a 0,95 s. Sterzata e rientro sono un tocco: ora in quel
       tratto l'eroe fa gia' i primi 2,6 u della corsa che segue, col pallone al piede. La strada e la durata totali non cambiano. */
    if(_i148>=0&&(hl.pre==='dribble_outside'||hl.pre==='dribble_inside')&&!(typeof window!=='undefined'&&window.__CPM_NO_G3633)){
      const _q=beats.slice(0,_i148).reduce((r,b)=>{b.moves.forEach(m=>{if(m.who==='HERO')r=m.to;});return r;},A.HERO),_n=beats[_i148+1],_m=_n&&_n.ball.to==='HERO'&&(_n.moves||[]).find(m=>m.who==='HERO');
      if(_q&&_m){const _dx=_m.to[0]-_q[0],_dy=_m.to[1]-_q[1],_l=Math.hypot(_dx,_dy*0.68);if(_l>4){const _k=Math.min(0.35,2.6/_l);beats[_i148].moves=[mv('HERO',_q[0]+_dx*_k,_q[1]+_dy*_k,true)];beats[_i148].g33=1;}}}
  }
  /* [giro 2762 PO-2989 · Antonio 25/12 «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali… rivedere un po' le
     distanze». Rosso __CPM_NO_G2762] SI TIRA DAL LIMITE, NON ADDOSSO AL PORTIERE. Misurato (caccia larga, semi 811-818): la costruzione spingeva chi tira di
     +16/+24 u qualunque fosse la partenza, fino al tetto di x 94: «Conduci palla al piede e tira» calciava a 9,4-10,8 u dalla porta e a 5,4-6,9 dal portiere.
     Ora chi conclude di piede si ferma fra 15 e 18 u dalla porta (varia con la scena, in modo ripetibile); tutta la costruzione davanti alla partenza si
     accorcia nella stessa proporzione, cosi' passaggi, difensori saltati e ordine dei fatti restano gli stessi. Chi parte gia' vicino avanza di soli 1,5 u.
     Teste, cross rifiniti sotto porta, rigori e palle ferme restano com'erano. Esiti e probabilita' non leggono questi punti: non cambiano. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2762)&&beats.length&&!/CROSS|CUTBACK|PENALTY|SET_PIECE/.test(String(pat))){
    const _lb=beats[beats.length-1].ball,_id=_lb&&_lb.kind==='shot'&&typeof _lb.from==='string'?_lb.from:null;
    if(_id&&A[_id]){const x0=A.HERO[0];let e=A[_id];beats.forEach(b=>b.moves.forEach(m=>{if(m.who===_id)e=m.to;}));
      /* [giro 3510 PO-3737] conta il punto PIU' VICINO ALLA PORTA di tutta la corsa, non l'ultimo: in gi0 «Solo davanti al portiere!» il filtrante portava l'eroe da x 86 a 94 e la
         conduzione lo riportava a 88; il limite guardava 88 e non scattava, l'eroe calciava a 6,5 u dalla porta. Rosso __CPM_NO_G3510 */
      const _d3510=q=>Math.hypot(98.6-q[0],(q[1]-50)*0.68);if(!(typeof window!=='undefined'&&window.__CPM_NO_G3510))beats.forEach(b=>b.moves.forEach(m=>{if(m.who===_id&&_d3510(m.to)<_d3510(e))e=m.to;}));
      const _h=Math.abs(Math.sin(sx*12.9898+sy*78.233)*43758.5453)%1,_dz=(e[1]-50)*0.68,_R=15+3*_h,_xM=Math.max(98.6-Math.sqrt(Math.max(36,_R*_R-_dz*_dz)),x0+1.5);
      if(e[0]>_xM+0.5){const k=(_xM-x0)/(e[0]-x0),f=(q,w)=>{if(w!=='GK'&&q[0]>x0)q[0]=x0+(q[0]-x0)*k;};
        Object.keys(A).forEach(w=>f(A[w],w));beats.forEach(b=>{b.moves.forEach(m=>f(m.to,m.who));const g=beats.indexOf(b)<beats.length-1;[b.ball.from,b.ball.to].forEach(r=>{if(g&&r&&r.pt){r.pt=r.pt.slice();f(r.pt);}});});}}}
  return{actors:A,beats,meta:{pattern:pat,type,variant,pre:hl.pre||null,...(_m364?{g364:_m364}:{})}};
}
/* [giro 3556 PO-3783, rosso __CPM_NO_G3556] l'eroe tiene il pallone da solo: conduzioni e palloni difesi che non finiscono in tiro ne' in assist */
function _solo3556(type,reward,lbl){return type==='build'&&reward!=='goal'&&reward!=='assist'&&/conserva|conduci|porta palla|esci dal raddoppio/i.test(lbl||'')&&!(typeof window!=='undefined'&&window.__CPM_NO_G3556);}
// Validatore delle INVARIANTI calcistiche (le "regole obbligatorie" come check logici).
// Ritorna un array di violazioni (vuoto = timeline coerente).
function validateHLTimeline(tl,hl){
  const v=[]; if(!tl||!tl.beats||!tl.beats.length){v.push('timeline vuota');return v;}
  const pos={}; Object.keys(tl.actors||{}).forEach(k=>pos[k]=tl.actors[k].slice());
  const team=(id)=>(id==='OPP'||id==='GK')?'away':'home';
  const resolve=(ref)=>ref&&ref.pt?ref.pt.slice():(pos[ref]?pos[ref].slice():null);
  let ballAt=null,passes=0,lastCrossIdx=-99;
  tl.beats.forEach((b,i)=>{
    const from=resolve(b.ball.from);
    (b.moves||[]).forEach(m=>{pos[m.who]=m.to.slice();});
    const to=resolve(b.ball.to);
    if(!from)v.push(`beat${i}(${b.tag}): ball.from non risolvibile`);
    if(!to)v.push(`beat${i}(${b.tag}): ball.to non risolvibile`);
    if(ballAt&&from&&Math.hypot(from[0]-ballAt[0],from[1]-ballAt[1])>3.5)v.push(`beat${i}(${b.tag}): TELETRASPORTO palla`);
    if(i>0){
      const fromId=typeof b.ball.from==='string'?b.ball.from:null;
      const prevToId=typeof tl.beats[i-1].ball.to==='string'?tl.beats[i-1].ball.to:null;
      if(fromId&&prevToId&&team(fromId)!==team(prevToId)&&b.tag!=='tackle'&&b.ball.kind!=='loose')
        v.push(`beat${i}(${b.tag}): cambio di possesso ingiustificato (${prevToId}→${fromId})`);
    }
    if(['pass','give','through','cross'].includes(b.ball.kind))passes++;
    if(b.ball.kind==='cross')lastCrossIdx=i;
    if(b.ball.kind==='header'&&!(lastCrossIdx>=0&&lastCrossIdx<i))v.push(`beat${i}: COLPO DI TESTA senza cross/aereo precedente`);
    ballAt=to;
  });
  const need={COMBINATION:2,THROUGH_BALL:1,NEAR_POST_CROSS:1,FAR_POST_CROSS:1,CUTBACK:1,HEADER_ATTACK:1};
  const req=need[hl&&hl.pattern]; if(req&&passes<req)v.push(`pattern ${hl.pattern}: ${passes} passaggi < ${req} richiesti`);
  return v;
}
// Risolve la timeline in posizioni concrete per beat (coord di gioco 0..100) — consumato dall'executor render-loop.
function resolveTimeline(tl){
  const pos={}; Object.keys(tl.actors||{}).forEach(k=>pos[k]=tl.actors[k].slice());
  const res=(ref)=>ref&&ref.pt?ref.pt.slice():(pos[ref]?pos[ref].slice():null);
  const out=[];
  (tl.beats||[]).forEach(b=>{
    const from=res(b.ball.from);
    const before={}; Object.keys(pos).forEach(k=>before[k]=pos[k].slice());
    (b.moves||[]).forEach(m=>{pos[m.who]=m.to.slice();});
    const after={}; Object.keys(pos).forEach(k=>after[k]=pos[k].slice());
    const to=res(b.ball.to);
    out.push({tag:b.tag,dur:b.dur,kind:b.ball.kind,from,to,before,after,fromId:(typeof b.ball.from==='string')?b.ball.from:null,toId:(typeof b.ball.to==='string')?b.ball.to:null,...(b.g33?{g33:1}:{})});/* [7.227.0 #45] l'ID del portatore sopravvive alla risoluzione: l'executor deve incollare la palla ai piedi di CHI la porta, non dell'eroe per definizione */
  });
  return out;
}
// ============================================================================
// DECISION ENGINE (5.00.0) — keystone dell'architettura "Intent → Decision → Simulation → Animation".
//   Data una INTENZIONE (es. 'cross') e il CONTESTO (attributi, ruolo, piede, posizione, pressione,
//   compagni, modulo, tattica, stanchezza, morale, meteo, contesto partita) + casualità CONTROLLATA
//   (seed), decide COME l'azione viene realmente eseguita (esecuzione) e con quale ESITO.
//   Sostituisce la selezione della variante guidata dalle LABEL delle situation (l'accoppiamento
//   Situation→animazione). Puro e deterministico (seed) → la stessa intent in contesti diversi
//   produce esiti VARI, coerenti e realistici (validato su decine di contesti).
// ============================================================================
function decideExecution(intent, ctx){
  ctx=ctx||{}; const a=ctx.attrs||{};
  const sk=(k,d)=>clamp(a[k]!=null?a[k]:(d==null?60:d),1,99);
  const pressure=clamp(ctx.pressure!=null?ctx.pressure:1,0,5);
  const fatigue=clamp(ctx.fatigue||0,0,100), morale=clamp(ctx.morale||60,0,100);
  const weather=ctx.weather||'clear', x=clamp(ctx.x!=null?ctx.x:50,0,100);
  let s=(Math.abs(ctx.seed!=null?ctx.seed:123456789)>>>0)||1;
  const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  const wpick=(opts)=>{const f=opts.filter(o=>o.w>0);const tot=f.reduce((y,o)=>y+o.w,0)||1;let r=rnd()*tot;for(const o of f){r-=o.w;if(r<=0)return o.k;}return f.length?f[f.length-1].k:null;};
  const qOf=(skillVal)=>clamp((skillVal-pressure*9-fatigue*0.16+(morale-60)*0.12)/100+(rnd()-0.5)*0.28,0.02,0.99);
  const wet=weather==='rain'||weather==='snow'||weather==='drizzle'||weather==='hail', windy=weather==='wind'||weather==='storm'||weather==='hail';/* [7.120.0 audit] includi drizzle/hail (pitchFx rain/snow) e hail nel vento — prima metà dei meteo bagnati/ventosi era ignorata */
  let exec,outcome,q;
  // F8: piede preferito — sulla fascia OPPOSTA al piede forte il cross/tiro è "di piede debole" (qualità ridotta, bias al taglio interno)
  const weakFlank=!!(ctx.side&&ctx.foot&&ctx.side!==ctx.foot);
  if(intent==='cross'){
    const cr=sk('passaggio')*0.55+sk('tecnica')*0.45; q=qOf(cr-(weakFlank?8:0));
    exec=wpick([{k:'cross_far_post',w:(3+cr*0.03)*(weakFlank?0.5:1)},{k:'cross_near_post',w:3+cr*0.025},{k:'cross_low_driven',w:2+sk('tecnica')*0.03+(wet?-0.6:0)},{k:'cross_cutback',w:1+(x>78?2.5:0)+(weakFlank?1.5:0)},{k:'cross_deep',w:1.5*(weakFlank?0.6:1)}]);
    outcome=wpick([{k:'assist',w:q*4.2},{k:'goal',w:q*1.1},{k:'corner',w:1+pressure*0.6},{k:'blocked',w:pressure*1.5},{k:'intercepted',w:pressure*1.1+(1-q)*1.6},{k:'out',w:(1-q)*2+(windy?1.2:0)+fatigue*0.012}]);
  } else if(intent==='shot'){
    const sh=sk('tiro')*0.7+sk('tecnica')*0.3; q=qOf(sh+(weakFlank?2:0)+clamp((x-78)*0.45,-14,7));/* [7.115.0 audit · fix B3] sulla fascia OPPOSTA al piede forte il TIRO è un taglio-interno sul piede FORTE (inverted winger) → leggero BONUS, non più il malus −5 «di piede debole» (che valeva per il cross ma era invertito sul tiro) · [7.58.0 PHASE 3] FATTORE DISTANZA (xG): un tiro dal limite converte meno di uno in area */
    exec=wpick([{k:'shot_power',w:2.5+sk('tiro')*0.03},{k:'shot_curled',w:1.5+sk('tecnica')*0.035},{k:'shot_first_time',w:1.5+(pressure>=2?1.2:0)},{k:'shot_chip',w:0.6+(ctx.gkOut?2:0)},{k:'shot_placed',w:1.5+sk('mentalità')*0.02}]);
    outcome=wpick([{k:'goal',w:q*3.4},{k:'saved',w:1.4+(1-q)*1.6},{k:'blocked',w:pressure*1.3},{k:'post',w:0.5+(q>0.6?0.4:0)},{k:'wide',w:(1-q)*2.2+(windy?0.8:0)}]);
  } else if(intent==='dribble'){
    const dr=sk('dribbling')*0.6+sk('velocità')*0.25+sk('tecnica')*0.15; q=qOf(dr);
    exec=wpick([{k:'dribble_feint',w:2+sk('dribbling')*0.03},{k:'dribble_inside',w:1.5+sk('tecnica')*0.03},{k:'dribble_outside',w:1.5+sk('velocità')*0.03},{k:'dribble_knock',w:1+sk('velocità')*0.04}]);
    outcome=wpick([{k:'beat_man',w:q*3.6},{k:'fouled',w:pressure*1.1+0.5},{k:'dispossessed',w:pressure*1.4+(1-q)*1.8},{k:'shielded_out',w:0.6+(1-q)}]);
  } else if(intent==='through'||intent==='onetwo'){
    const ps=sk('passaggio')*0.7+sk('mentalità')*0.3; q=qOf(ps);
    exec=intent==='onetwo'?wpick([{k:'give_and_go',w:3},{k:'wall_pass',w:2}]):wpick([{k:'through_split',w:2+sk('passaggio')*0.03},{k:'through_lofted',w:1.5},{k:'through_disguised',w:1+sk('tecnica')*0.03}]);
    outcome=wpick([{k:'assist',w:q*3.4},{k:'chance',w:q*2.2},{k:'intercepted',w:pressure*1.4+(1-q)*1.8},{k:'offside',w:0.8+(intent==='through'?0.8:0)},{k:'overhit',w:(1-q)*1.6}]);
  } else if(intent==='progression'||intent==='run'){
    const pr=sk('velocità')*0.5+sk('fisico')*0.25+sk('dribbling')*0.25; q=qOf(pr);
    exec=wpick([{k:'carry_drive',w:2+sk('velocità')*0.03},{k:'burst',w:1.5+sk('fisico')*0.03},{k:'cut_inside',w:1.5+sk('tecnica')*0.03}]);
    outcome=wpick([{k:'advance',w:q*3.4},{k:'win_freekick',w:pressure*0.9},{k:'stopped',w:pressure*1.3+(1-q)*1.6},{k:'lost',w:(1-q)*1.4}]);
  } else if(intent==='intercept'||intent==='recover'||intent==='anticipate'){
    const df=sk('posizionamento')*0.55+sk('mentalità')*0.25+sk('velocità')*0.2; q=qOf(df);
    exec=wpick([{k:'step_in',w:2+sk('posizionamento')*0.03},{k:'slide',w:1.2+sk('fisico')*0.03},{k:'shield_recover',w:1.2}]);
    outcome=wpick([{k:'ball_won',w:q*3.6},{k:'foul',w:(1-q)*1.4+0.4},{k:'missed',w:(1-q)*1.8},{k:'deflected_out',w:0.8}]);
  } else if(intent==='header'){
    const hd=sk('fisico')*0.4+sk('posizionamento')*0.35+sk('tiro')*0.25; q=qOf(hd+clamp((x-82)*0.45,-13,5));/* [7.58.0 PHASE 3] FATTORE DISTANZA: incornare da fuori area rende molto meno di uno stacco sottoporta */
    exec=wpick([{k:'header_near_post',w:2.5+sk('posizionamento')*0.03},{k:'header_far_post',w:2+sk('fisico')*0.03},{k:'header_diving',w:1.2+sk('mentalità')*0.02}]);
    outcome=wpick([{k:'goal',w:q*3.0},{k:'saved',w:1.4+(1-q)*1.6},{k:'blocked',w:pressure*1.2},{k:'wide',w:(1-q)*2.4}]);
  } else if(intent==='penalty'){
    const pk=sk('tiro')*0.5+sk('mentalità')*0.5; q=qOf(pk);
    exec=wpick([{k:'pen_side',w:3+sk('tiro')*0.02},{k:'pen_power',w:2.5+sk('tiro')*0.03},{k:'pen_panenka',w:0.5+sk('tecnica')*0.02+(pressure<=1?0.6:0)}]);
    outcome=wpick([{k:'goal',w:q*4.2},{k:'saved',w:1.0+(1-q)*1.8},{k:'post',w:0.4+(q>0.6?0.3:0)},{k:'wide',w:(1-q)*1.6}]);
  } else if(intent==='freekick'){
    const fk=sk('tiro')*0.5+sk('tecnica')*0.5; q=qOf(fk);
    exec=wpick([{k:'fk_curled',w:2.5+sk('tecnica')*0.035},{k:'fk_power',w:2+sk('tiro')*0.03},{k:'fk_placed',w:1.5+sk('mentalità')*0.02}]);
    outcome=wpick([{k:'goal',w:q*3.0},{k:'saved',w:1.4+(1-q)*1.6},{k:'wall_blocked',w:1.2+pressure*0.6},{k:'wide',w:(1-q)*2.2+(windy?0.8:0)}]);
  } else {
    const g=sk('tecnica')*0.5+sk('mentalità')*0.5; q=qOf(g);
    exec=wpick([{k:'simple',w:3},{k:'safe',w:2}]);
    outcome=wpick([{k:'retain',w:q*3},{k:'lost',w:(1-q)*2},{k:'progress',w:q*1.5}]);
  }
  return {intent,execution:exec,outcome,quality:+q.toFixed(2)};
}
// ============================================================================
// DEFENSIVE OUTCOME ENGINE (5.65.0) — un intervento difensivo NON deve più avere come esito di DEFAULT
//   il rinvio lungo di 70-80m verso la porta avversaria (effetto "ping-pong"). Data la situazione
//   (successo, posizione sul campo, pressione avversaria, attributi tecnici, piede), sceglie in modo
//   DETERMINISTICO (seed) e PESATO uno tra molti esiti realistici, ognuno con un DESCRITTORE di
//   traiettoria in coordinate di gioco (0..100) che il render-loop mappa su posizioni reali/vive.
//   I rinvii lunghi ('safe_clear') restano possibili ma diventano ECCEZIONALI: peso basso, salgono
//   solo sotto forte pressione o con scarsa compostezza, vanno LARGHI sulla fascia (mai verso la porta
//   avversaria) e sono capati ben prima dell'area offensiva. Puro/node-testabile → gate-safe.
//   ctx: {success, x, y, pressure, attrs, foot, seed}. Ritorna {kind, poss, dx, wide, side,
//   seekMate, toTouch, toGoalLine, arcH, arcDur}.
// ============================================================================
function resolveDefensiveOutcome(ctx){
  ctx=ctx||{}; const a=ctx.attrs||{};
  const sk=(k,d)=>clamp(a[k]!=null?a[k]:(d==null?60:d),1,99);
  const x=clamp(ctx.x!=null?ctx.x:35,0,100), y=clamp(ctx.y!=null?ctx.y:50,0,100);
  const pressure=clamp(ctx.pressure!=null?ctx.pressure:1,0,5);
  const success=ctx.success!==false; // default: intervento riuscito
  let s=(Math.abs(ctx.seed!=null?ctx.seed:987654321)>>>0)||1;
  const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  const wpick=(opts)=>{const f=opts.filter(o=>o.w>0);const tot=f.reduce((y,o)=>y+o.w,0)||1;let r=rnd()*tot;for(const o of f){r-=o.w;if(r<=0)return o.k;}return f.length?f[f.length-1].k:'contest_nearby';};
  // compostezza/lucidità nel gestire la palla sotto pressione → più alta = tiene/passa; più bassa = spazza
  const comp=sk('mentalità')*0.45+sk('tecnica')*0.3+sk('passaggio')*0.25;
  const posn=sk('posizionamento'), pas=sk('passaggio'), pace=sk('velocità'), phys=sk('fisico');
  const deep=x<26, mid=x>=26&&x<54, high=x>=54;
  const nearTouch=(y<18||y>82);
  const toward=(y<=50)?-1:1; // fascia più vicina (segno in coord di gioco: <=50 verso 0, altrimenti verso 100)
  const pressHi=pressure>=3, pressMed=pressure===2, pressLo=pressure<=1;
  let kind;
  if(success){
    kind=wpick([
      // possesso mantenuto — favoriti da compostezza/tecnica, bassa pressione, posizione avanzata
      {k:'intercept_keep', w: 2.2 + sk('tecnica')*0.03 + (pressLo?2.2:0) + (high?1.6:(pressMed?0.4:0))},
      {k:'tackle_win',     w: 1.8 + phys*0.025 + posn*0.02 + (pressMed?1.0:0)},
      {k:'pass_start',     w: 1.4 + pas*0.045 + (pressLo?1.4:(pressMed?0.7:0)) + (mid?1.0:0)},
      {k:'counter',        w: 0.8 + pace*0.03 + (pressMed?1.0:0) + ((mid||high)?0.8:0) - (deep&&pressHi?1.5:0)},
      // respinte — corta è la norma; la spazzata lunga è ECCEZIONALE (peso basso, sale solo sotto pressione/scarsa compostezza)
      {k:'short_clear',    w: 1.2 + (pressMed?1.4:0) + (deep?1.2:0) + Math.max(0,60-comp)*0.02},
      {k:'safe_clear',     w: 0.3 + (pressHi?3.2:0) + (deep&&pressHi?1.8:0) + Math.max(0,52-comp)*0.05},
      // palla che esce — rimessa (solo vicino alla linea laterale) / angolo concesso (solo in area, sotto pressione)
      {k:'throw_in',       w: nearTouch?(1.4+(pressMed?0.8:0)+(pressHi?1.4:0)):0},
      {k:'corner_conceded',w: deep?(pressHi?1.4:0.3):0},
    ]);
  } else {
    kind=wpick([
      {k:'beaten',         w: 2.0 + pressure*0.5},        // saltato/superato: l'avversario tiene palla lì vicino
      {k:'loose_second',   w: 1.6 + (pressMed?0.6:0)},    // seconda palla contendibile
      {k:'short_clear',    w: 1.0 + Math.max(0,55-comp)*0.02}, // respinta affrettata ma corta
      {k:'safe_clear',     w: 0.4 + (pressHi?2.0:0)},     // spazzata disperata (eccezionale)
      {k:'throw_in',       w: nearTouch?1.2:0},
      {k:'corner_conceded',w: deep?(pressHi?1.2:0.3):0},
    ]);
  }
  // DESCRITTORE di traiettoria (hint in spazio di gioco; il render-loop risolve le coord VIVE):
  //   dx = avanzamento in game-x (segnato); wide = frazione di spinta verso la fascia più vicina (0..1);
  //   seekMate = 'short'|'forward'|null (aggancia un compagno libero reale); arcH in unità mondo, arcDur in s.
  const D={
    intercept_keep:  {poss:'keep',    dx:+3,  wide:0.12, seekMate:null,      arcH:0.5, arcDur:0.34},
    tackle_win:      {poss:'keep',    dx:+2,  wide:0.10, seekMate:null,      arcH:0.45,arcDur:0.32},
    pass_start:      {poss:'keep',    dx:+8,  wide:0.20, seekMate:'short',   arcH:1.1, arcDur:0.50},
    counter:         {poss:'keep',    dx:+20, wide:0.18, seekMate:'forward', arcH:1.4, arcDur:0.60},
    short_clear:     {poss:'contest', dx:+11, wide:0.32, seekMate:null,      arcH:1.6, arcDur:0.50},
    safe_clear:      {poss:'contest', dx:+22, wide:0.62, seekMate:null,      arcH:2.6+Math.min(pressure,3)*0.4, arcDur:0.60},
    throw_in:        {poss:'lose',    dx:+2,  wide:1.0,  seekMate:null, toTouch:true,    arcH:0.9, arcDur:0.45},
    corner_conceded: {poss:'lose',    dx:-2,  wide:0.70, seekMate:null, toGoalLine:true, arcH:1.4, arcDur:0.50},
    beaten:          {poss:'lose',    dx:-5,  wide:0.15, seekMate:null,      arcH:0.5, arcDur:0.34},
    loose_second:    {poss:'contest', dx:+2,  wide:0.25, seekMate:null,      arcH:0.9, arcDur:0.40},
    contest_nearby:  {poss:'contest', dx:+1,  wide:0.20, seekMate:null,      arcH:0.7, arcDur:0.36},
  };
  return Object.assign({kind,side:toward}, D[kind]||D.contest_nearby);
}
// ENGINE Fase 3 (Intent display): le conclusioni non devono più far SCEGLIERE l'esecuzione (testa/piede/
//   tecnica) — quella la decide il motore (decideExecution) in base alla palla e al contesto. Questo
//   transformer riscrive SOLO l'etichetta mostrata (display), lasciando intatta act.label reale usata da
//   deriveHL e dal gate. Risultato: il giocatore sceglie un INTENTO/stile di rischio, non un'animazione.
function intentLabel(lbl){
  if(!lbl)return lbl; const l=lbl.toLowerCase();
  /* [giro 419 PO-682 «avevo scelto calcio potente ma ha fatto un colpo di testa», codice 003] Il tasto «✈️ Testa di potenza» si
     mostrava «💥 Conclusione potente»: «testa di» non e' «di testa», la regola delle teste non lo prendeva e vinceva quella della
     potenza. Misurato sulle 545 etichette del sorgente: 29 azioni aeree, 4 mostrate come un tiro di piede (Testa di potenza · Testa
     potente angolato → Conclusione potente; Testa piazzata all'angolo → Conclusione precisa; Testa al volo → Conclusione di prima)
     e 5 passaggi o interventi di testa mostrati come «Attacca il pallone». Ora un'azione aerea dice sempre «di testa» (con lo stile),
     e una sponda, un passaggio o un intervento difensivo di testa resta col suo testo. Solo l'etichetta mostrata: act.label, deriveHL
     e il gate non cambiano. Rosso window.__CPM_NO_G419. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G419)&&(/\btesta\b|incornat|\bstacco\b|spizzat/.test(l)||(/taglio sul (primo |secondo )?palo/.test(l)&&!(typeof window!=='undefined'&&window.__CPM_NO_G1490)))){/* [giro 1490 PO-1717, rosso __CPM_NO_G1490] dal giro 1271 «✈️ Taglio sul secondo palo» (corner gi80, fisico) e' un colpo di testa (deriveHL header), ma il tasto e i riquadri lo mostravano senza «di testa» (testa-419 rosso sul treno, corsa 51308380410): ora «✈️ Colpo di testa sul secondo palo». «… e sponda» resta col suo testo (regola sponda qui sotto). */
    if(/compagn|smista|indirizz|sponda|difensiv/.test(l))return lbl;
    if(/profondit/.test(l))return "✈️ Colpo di testa in profondità";
    if(/in corsa|tuffo|piombo/.test(l))return "✈️ Colpo di testa in corsa";/* deriveHL: header_diving. Prima di «potente»: nella stessa scena del motore «Stacco in corsa potente» e «Testa di potenza» diventavano due «Colpo di testa potente» e lo scarto dei doppioni riportava la seconda al testo di prima */
    if(/potenza|potente|dominante|decis/.test(l))return "✈️ Colpo di testa potente";
    if(/piazzat|angolat|mirat|precis|angolo/.test(l))return "🎯 Colpo di testa piazzato";
    if(/al volo/.test(l))return "✈️ Colpo di testa al volo";
    if(/primo palo|palo corto/.test(l))return "✈️ Colpo di testa sul primo palo";
    if(/secondo palo|palo lontano/.test(l))return "✈️ Colpo di testa sul secondo palo";
    return "✈️ Colpo di testa";}
  if(/colpo di testa|stacco di testa|\bdi testa\b|incornata|\bstacco\b|spizzata/.test(l))return "✈️ Attacca il pallone";/* [7.404.0 collaudo PO gi115 «Attacca il pallone non e' una giocata aerea!»] la parola nuda `tacco` — messa per coprire «stacco», che pero' e' gia' coperto da \bstacco\b — catturava anche il TACCO (colpo di classe rasoterra): «Tacco in porta» diventava un'incornata. Il tacco tiene la sua etichetta, che dice gia' tutto. */
  if(/rovesciata|sforbiciata/.test(l))return "🤸 Giocata acrobatica";
  if(/pallonett|cucchiaio|scavetto|scavin|panenka/.test(l))return "🪄 Scavetto sul portiere";
  if(/potenza|potente|botta|collo pieno|bomba|stoccat/.test(l))return "💥 Conclusione potente";
  if(/a giro|a rientrare|curv|incrociat/.test(l)&&/tiro|destro|sinistro|conclus|punizione|piazzat/.test(l))return "🎯 Cerca l'angolo";
  if(/rasoterra|piazzat|angolat|preciso|basso/.test(l)&&/tiro|destro|sinistro|deviaz|conclus|piazzat|angolat/.test(l))return "🎯 Conclusione precisa";
  /* [giro 2419 PO-2646, censimento sulle 191 scene] «⚡ Conclusione di prima» copriva 37 azioni diverse (6,5% di tutte le etichette) e fra queste c'erano
     azioni che NON sono tiri: «Appoggio di prima per il compagno libero», «Appoggio di prima e inserimento», «Uno-due e conclusione al volo» (un passaggio o una
     combinazione mostrata come tiro). Ora l'appoggio/uno-due/compagno resta col suo testo, e le conclusioni si dividono in tre: al volo/volée/controbalzo,
     deviazione, di prima. Rosso __CPM_NO_G2419 = come prima. */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2419)&&/di prima|prima intenzione|al volo|vol[eé]e|deviazione|istintiv|controbalzo|rimbalzo/.test(l)){
    if(/appoggi|compagn|uno-due|inserimento|sponda/.test(l))return lbl;
    if(!/lanci|rilanci|cambio|scarico|scarica|passaggi|filtrant|imbucat|assist|servizio|verticale|cross|traversone|possesso|triangol|controlla|conserva|smist/.test(l)){
      if(/deviazion/.test(l)&&!/di prima/.test(l))return "⚡ Deviazione sotto porta";
      if(/vol[eé]e|al volo|controbalzo|rimbalzo/.test(l))return "⚡ Conclusione al volo";}}
  if((/di prima|prima intenzione|al volo|vol[eé]e|deviazione|istintiv/.test(l))&&!/lanci|rilanci|cambio|scarico|scarica|passaggi|filtrant|imbucat|assist|sponda|servizio|verticale|cross|traversone|possesso|triangol|controlla|conserva|smist/.test(l))return "⚡ Conclusione di prima";// 5.43.17: "di prima" diventa CONCLUSIONE solo per i TIRI — un "Lancio/Cambio/Scarico ... di prima" è un PASSAGGIO, non un tiro. 6.50.0: verbi lancia/rilancia/scarica + controlla/conserva/smista (un "Controlla al volo e lancia" in propria metà NON è un tiro → posizione/azione coerenti)
  return lbl; // passaggi/dribbling/sponde/cross/difensivo restano invariati
}
// ENGINE Fase 3 (Intent nel titolo): l'intro dell'highlight deve dire l'INTENZIONE ("Tentativo di tiro"),
//   non l'esecuzione ("Stop e tiro", "Girata e tiro"). Riscrive SOLO il titolo mostrato quando descrive
//   un'esecuzione; i titoli di scena ("Solo davanti al portiere", "Contropiede") restano. sit.text intatto.
const INTENT_TITLE={penalty:"🎯 Tentativo dal dischetto",freekick:"🎯 Tentativo su punizione",recover:"🛡️ Tentativo di recupero palla",anticipate:"🛡️ Tentativo di anticipo",intercept:"🛡️ Tentativo di intercetto",cross:"↗️ Tentativo di cross",through:"🎯 Tentativo di filtrante",dribble:"🌀 Tentativo di dribbling",onetwo:"🤝 Tentativo di uno-due",insertion:"✈️ Tentativo di inserimento in area",shot:"⚡ Tentativo di tiro",progression:"🏃 Tentativo di progressione",switch:"🔀 Tentativo di cambio gioco"};
// scoreDiff = gol squadra dell'eroe − gol avversari (>0 in vantaggio, <0 sotto). Se assente, niente check stato.
function intentTitle(text,intent,scoreDiff){
  const t=(text||"").toLowerCase();
  const intentT=(intent&&INTENT_TITLE[intent])||"⚡ Tentativo di conclusione";
  // 1) titoli con parole d'ESECUZIONE → intento
  const execy=/tiro|girata|giraton|stop e|colpo di testa|rovesciat|sforbiciat|incornata|\bcross\b|corner|\bteso\b|pallonett|cucchiaio|vol[eé]e|stacco|conclusione|\bdestro\b|\bsinistro\b|esterno|piazzat|rasoterra|a giro|bomba|stoccat|deviazion|\btacco\b|lancio|millimetr|hocus|\bchip\b|filtrante|di prima/.test(t);
  if(execy)return intentT;
  // 2) titoli che ASSUMONO uno STATO PARTITA incoerente col punteggio reale → intento (niente bugie sul risultato)
  if(scoreDiff!=null&&stateIncoherent(t,scoreDiff))return intentT;
  return text; // titoli di scena coerenti restano
}
/* [giro 2418 PO-2645, idea del coordinatore 25/12] IL TITOLO CONOSCE IL MOMENTO. Il titolo generico («Tentativo di tiro»: 76 scene su 191, 40%) era uguale
   in ogni partita. Ora, SOLO quando il titolo e' stato riscritto dall'intento (le scene col titolo proprio restano com'erano), si aggiunge un contesto vero:
   punteggio e minuto (dal 60': «sotto di un gol», «avanti di 2 gol», dal 75' anche «all'85'» e «in parita'»), poi «11 contro 10», poi derby / finale / partita
   pesante. Al massimo due pezzi. E' solo testo: probabilita', opzioni e gol non cambiano. cx = {opp10,derby,final,mw}. Rosso __CPM_NO_G2418. */
function contestoMomento2418(scoreDiff,min,cx){
  const m=Math.max(0,min|0),d=scoreDiff==null?null:scoreDiff,c=cx||{},P=[];
  const gol=(n)=>n===1?"di un gol":"di "+n+" gol";
  const al=(m)=>(m>=80&&m<90?"all'":"al ")+m+"'";/* «all'85'» ma «al 78'» e «al 92'» */
  if(d!=null&&m>=60){
    if(d<0)P.push("sotto "+gol(-d)+(m>=75?" "+al(m):""));
    else if(d>0)P.push("avanti "+gol(d)+(m>=75?" "+al(m):""));
    else if(m>=75)P.push("in parità "+al(m));
  }
  if(c.opp10)P.push("11 contro 10");
  if(c.derby)P.push("derby");else if(c.final)P.push("finale");else if((c.mw|0)>=8)P.push("partita pesante");
  return P.slice(0,2).join(" · ");
}
/* [giro 2418 pezzo 2, richiesta coordinatore 25/12 «il 40% resta Tentativo di X»] titoli da telecronaca PER INTENTO, quattro varianti ciascuno, scelte dal seme
   testo+minuto (stessa scena = stesso titolo). Dicono solo cio' che l'intento garantisce (mai piede, lato, fuorigioco, esito): il titolo non promette nulla che
   il 3D non mostri. Rosso __CPM_NO_G2418B = «Tentativo di X» di prima. */
const TITOLI_TV2418={penalty:["🎯 Rigore: tocca a te dal dischetto","🎯 Sul dischetto: la porta è lì davanti","🎯 Rigore! Calma e mira","🎯 Dagli undici metri: scegli l'angolo"],
  freekick:["🎯 Punizione: palla sul punto","🎯 Palla ferma: punizione a favore","🎯 Si va alla battuta: punizione","🎯 Punizione per i tuoi: tocca a te"],
  recover:["🛡️ Pressione sul portatore: rubi palla?","🛡️ Occasione per riprendersi il pallone","🛡️ Ti stringi sul portatore di palla","🛡️ Duello per il possesso"],
  anticipate:["🛡️ Leggi la linea: anticipi?","🛡️ Occhio al passaggio: si può anticipare","🛡️ Scatto per anticipare l'avversario","🛡️ L'avversario sta per ricevere: anticipo?"],
  intercept:["🛡️ Passaggio in arrivo: puoi intercettarlo","🛡️ La traiettoria passa vicino: intercetto?","🛡️ Linea di passaggio da chiudere","🛡️ Si può tagliare la strada al pallone"],
  cross:["↗️ Spazio per il cross in area","↗️ Cerchi il compagno in area: cross","↗️ Si può crossare: occhio ai compagni","↗️ Traversone in area: la palla è tua"],
  through:["🎯 Spazio tra le linee: il filtrante c'è","🎯 Si apre un corridoio: passaggio filtrante","🎯 Cerchi la profondità: filtrante","🎯 Un varco per il passaggio in verticale"],
  dribble:["🌀 Uno contro uno: palla al piede","🌀 Il difensore ti aspetta: puoi saltarlo","🌀 Duello sull'uomo: provi la finta","🌀 Spazio per puntare l'avversario"],
  onetwo:["🤝 Compagno vicino: scambio veloce","🤝 Si può triangolare: uno-due","🤝 Dai e vai col compagno","🤝 Triangolazione stretta"],
  insertion:["✈️ Ti inserisci in area","✈️ Smarcamento tra i difensori","✈️ Corsa verso l'area: palla in arrivo","✈️ Alle spalle della difesa: inserimento"],
  shot:["⚡ Spazio per la conclusione","⚡ Palla buona per il tiro","⚡ Si apre la porta: tiro?","⚡ Conclusione a portata"],
  progression:["🏃 Palla al piede: provi a salire","🏃 Avanzi con il pallone","🏃 Si può avanzare palla al piede","🏃 Progressione palla al piede"],
  switch:["🔀 Gioco chiuso: cambio di fronte?","🔀 Cambio gioco sul lato opposto","🔀 Ribalti il fronte di gioco","🔀 Pallone lungo dall'altra parte"],
  _:["⚡ Palla buona per la conclusione","⚡ Spazio per concludere","⚡ Conclusione a portata","⚡ Si apre la porta: tiro?"]};
function titoloMomento2418(text,intent,scoreDiff,min,cx){
  let base=intentTitle(text,intent,scoreDiff);
  if(typeof window!=='undefined'&&window.__CPM_NO_G2418)return base;
  if(base===text)return base;/* titolo di scena proprio: resta com'e' */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G2418B)){const L=TITOLI_TV2418[(intent&&TITOLI_TV2418[intent])?intent:"_"];let h=0;const k=String(text||"")+"|"+(min|0);for(let i=0;i<k.length;i++)h=(Math.imul(h,31)+k.charCodeAt(i))>>>0;base=L[h%L.length];}
  const c=contestoMomento2418(scoreDiff,min,cx);
  return c?base+" · "+c:base;
}
/* [giro 2821] il titolo mostrato di una scena: quello in fila del motore, altrimenti la regola di prima. Il momento (punteggio e minuto) resta dove c'era, se ci sta */
function titoloScena2821(sit,scoreDiff,min,cx){
  const t=titoloMomento2418(sit.text,sit.intent,scoreDiff,min,cx);if(!sit.mostra2821)return t;
  const c=(t.indexOf(" · ")>=0&&!(typeof window!=='undefined'&&window.__CPM_NO_G2418))?contestoMomento2418(scoreDiff,min,cx):"";
  return c&&sit.mostra2821.length+c.length<=52?sit.mostra2821+" · "+c:sit.mostra2821;
}
// true se il testo assume uno stato (sotto/rimonta o in vantaggio) che CONTRADDICE il punteggio reale
function stateIncoherent(t,scoreDiff){
  const losing=/sotto|rimonta|speranza|ci crediamo|svantaggio|riaprire|accorci|disperazione|\b0 ?- ?[1-9]\b/.test(t);
  const winning=/in vantaggio|gestisci|amministra|chiude la partita|raddoppia il vantaggio/.test(t);
  return (losing&&scoreDiff>=0)||(winning&&scoreDiff<=0);
}
// intro: vuota se assume uno stato incoerente (così non mostra una narrazione falsa)
function intentIntro(intro,scoreDiff){
  if(!intro)return intro;
  if(scoreDiff!=null&&stateIncoherent((intro||"").toLowerCase(),scoreDiff))return "";
  return intro;
}
/* [giro 419 PO-682] il nome della giocata nei riquadri DOPO la scelta («La giocata», esito, in corso) leggeva l'etichetta dei dati
   («✈️ Testa di potenza»), il tasto quella mostrata: per un colpo di testa le due ora coincidono («✈️ Colpo di testa potente»). Le altre
   azioni restano col testo dei dati, come prima. Rosso window.__CPM_NO_G419. */
function giocataMostrata419(lbl){
  if(!lbl||(typeof window!=='undefined'&&window.__CPM_NO_G419))return lbl;
  const m=intentLabel(lbl);return /di testa/i.test(m)?m:lbl;
}
// FIX azioni duplicate: se il transform produce un'etichetta già usata da un'azione PRECEDENTE della stessa
//   lista, mantieni l'etichetta ORIGINALE (distinta) — niente più due "Conclusione di prima" identiche.
function intentLabelDedup(lbl,idx,arr){
  const l=intentLabel(lbl);
  if(arr)for(let j=0;j<idx;j++){if(arr[j]&&intentLabel(arr[j].label)===l)return lbl;}
  return l;
}
/* [giro 1138 · PO-389, scelta PO 21/12 «Sì, falla»] OGNI OPZIONE DICE RISCHIO E VANTAGGIO. Le etichette mostrate sono poche e generiche
   («Conclusione precisa» per dieci azioni diverse): il giocatore sceglieva senza sapere cosa cambiava. Sotto il nome della giocata ora
   c'e' una riga costruita SOLO da dati veri dell'azione, mai scritta a mano: il rischio dal bonus di difficolta' (`bon`, lo stesso che
   entra in succRate) confrontato con le altre opzioni della stessa scena (piu' sicura · piu' rischiosa), il vantaggio dal premio (`rew`),
   la conseguenza dell'errore da `fail`, e «stanca di piu'» quando costa energia (`nrg` >= 16). Esempio: «Piu' rischiosa · punti al gol ·
   se sbagli: occasione sprecata». Solo testo mostrato: act.label, deriveHL e i guardiani delle etichette non cambiano.
   Rosso window.__CPM_NO_G389 = nessuna riga. Guardiano opzioni-389. */
const _VANT389={goal:"punti al gol",assist:"servi un compagno",recovery:"recuperi palla",save:"chiudi il tiro",possession:"tieni palla"};
const _ERR389={miss_easy:"occasione sprecata",miss:"tiro fuori",intercept:"palla persa",nothing:"niente di grave",foul:"fallo",through:"ti superano",goal_against:"gol subito",loose:"palla vagante"};
/* [giro 2653 · PO-2880] I PRIMI DIECI MINUTI. Giocati da zero con tocchi veri a 384x758: dal titolo al fischio d'inizio i tre passi si
   leggevano tre volte, ogni provino si apriva con due schermate di sfida di fila, l'esito di una giocata ripeteva la stessa frase nel titolo e
   sotto. Regola: una cosa da fare, un tasto, ogni spiegazione una volta sola e quando serve. Rosso __CPM_NO_G2653. */
function _g2653(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G2653);}catch(_e){return true;}}
/* [giro 3592 PO-3819, rosso __CPM_NO_G3592] «Legno!» SOLO SE IL PALLONE HA PRESO IL LEGNO. `woodwork` porta anche "alto" (sopra la traversa): il rigore calciato alto usciva col titolo «Legno!» sopra la riga
   «Alta! La potenza c'era, la mira no». E la riga «Sul legno! Il portiere era battuto» (nessun legno nominato) usciva col titolo «Fallito». */
function _legno3592(o){if(!_g2653())return false;if(typeof window!=="undefined"&&window.__CPM_NO_G3592)return !!o.woodwork;return !o.ok&&(o.woodwork==="post"||o.woodwork==="bar"||(o.outKind==="post"&&o.woodwork!=="alto"));}
/* [giro 2654 · PO-2881] dalla scelta del club alla prima partita in Primavera: quattro schede di guida, tre nuvolette, e tre finestre per aprire
   la stagione dicevano le stesse cose dei tasti. Ora una scheda sola all'arrivo in Home, l'apertura in una schermata, «Come si gioca» al
   calcio d'inizio del primo provino (quando serve) e «Simula» quando c'e' davvero la scelta. La guida intera resta nell'ingranaggio.
   Rosso __CPM_NO_G2654. */
/* [giro 3086 · PO-3313, Antonio 27/12 «L'avvio di stagione completo deve essere il default»] l'apertura di stagione parte subito dai passi uno alla volta;
   «Veloce» resta a un tocco, sotto ogni passo e nella schermata d'arrivo. Rosso __CPM_NO_G3086 = prima la schermata unica. */
function _g3086(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G3086);}catch(_e){return true;}}
function _g2654(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G2654);}catch(_e){return true;}}
/* due testi dicono la stessa cosa? si confrontano solo le lettere: niente emoji, maiuscole, punteggiatura */
function stessaFrase2653(a,b){const f=x=>String(x||"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();const x=f(a);return !!x&&x===f(b);}
function rischioVantaggio389(a,arr){
  if(!a||(typeof window!=='undefined'&&window.__CPM_NO_G389))return "";
  const bons=(arr||[]).map(x=>(x&&typeof x.bon==="number")?x.bon:0),b=(typeof a.bon==="number")?a.bon:0;
  const mx=bons.length?Math.max(...bons):b,mn=bons.length?Math.min(...bons):b;
  let r;
  if(bons.length>=2&&mx-mn>=4)r=b===mx?"Più sicura":b===mn?"Più rischiosa":"Rischio medio";
  else r=b>=8?"Sicura":b<=-4?"Rischiosa":"Rischio medio";
  const _base=(x,rr)=>[rr,_VANT389[x.rew]||"",_ERR389[x.fail]?"se sbagli: "+_ERR389[x.fail]:"",(x.nrg|0)>=16?"stanca di più":""].filter(Boolean).join(" · ");
  const me=_base(a,r);
  /* se un'altra opzione della scena ha gli stessi numeri, si aggiunge cio' che le distingue davvero: la dote che decide l'esito (a.stat) */
  const gemella=(arr||[]).some(x=>{if(!x||x===a)return false;const bx=(typeof x.bon==="number")?x.bon:0;const rx=(bons.length>=2&&mx-mn>=4)?(bx===mx?"Più sicura":bx===mn?"Più rischiosa":"Rischio medio"):(bx>=8?"Sicura":bx<=-4?"Rischiosa":"Rischio medio");return _base(x,rx)===me;});
  return gemella&&a.stat?me+" · conta: "+a.stat:me;
}
// ── [5.77.0 MOT-1] MICRO-SIMULATORE DI SFONDO ────────────────────────────────────
//   La partita ATTORNO all'eroe è simulata, non un roll fisso: per ogni minuto di clock ogni squadra ha
//   una probabilità di GOL derivata da prestigio, OVR dell'eroe, momentum e possesso (finalmente ATTUATORI
//   del gioco, non widget — MOT-2). PURO e SEEDATO per (partita, minuto): stessa partita → stessi eventi.
//   Sostituisce le due voci-gol a peso fisso della cronaca (~0,02 gol/partita: 1 gol BG ogni ~20 match)
//   e il dead-code oppGoalProb. Tarature: ~0,85 gol compagni + ~0,95 gol avversari a prestigio pari su 90'
//   (il resto lo fa l'eroe negli highlight); forte scala col divario di prestigio (±55%) e col momentum (±35%).
function bgMicroTick(ctx){
  const r=seededRng((((ctx.seed>>>0)||1)+ctx.min*2654435761)>>>0);
  const diff=clamp(((ctx.homePrestige||65)-(ctx.oppPrestige||65))/30,-1,1);
  const momF=((ctx.momentum||50)-50)/50, posF=((ctx.possession||50)-50)/50;
  const ovrF=clamp(((ctx.heroOvr||65)-65)/120,-0.15,0.30);
  // [5.93.0 FIX PO «dominanza assoluta»] l'OVR dell'eroe non domina più ENTRAMBE le λ: un bomber
  //   alza i gol dei compagni (0.5→0.35, segna già lui) e soprattutto NON svuota la difesa avversaria
  //   (0.3→0.10); momentum sul lato difensivo 0.35→0.25 e floor gA 0.002→0.0045 (≥~0.4 gol subiti/match
  //   anche nel dominio totale) → niente più stagioni 61-11 con +26 sulla seconda.
  let gH=clamp(0.0082*(1+diff*0.55+momF*0.35+posF*0.20+ovrF*0.35),0.002,0.030);/* [6.83.0] 0.0095→0.0088 · [6.87.0 collaudo PO «ancora di più»] →0.0082: meno gol ambientali, dentro la baseline bg-microsim (0.5–1.3) */
  let gA=clamp(0.0130*(1-diff*0.55-momF*0.25-posF*0.20-ovrF*0.10),0.0045,0.030);/* [6.78.0] 0.0105→0.0112 · [6.83.0] →0.0122 · [6.87.0] →0.0130: gli avversari pungono, dentro la baseline bg-microsim (0.6–1.4) */
  // [6.54.0 collaudo PO «5 a 0 alla Francia, un po' squilibrato»] GESTIONE DEL VANTAGGIO: con un margine ampio
  //   la squadra in netto vantaggio segna MENO (turnover, cali d'intensità, amministrazione) → meno blowout
  //   5-0/6-0. Simmetrico: vale per il lato che è avanti. Retro-compatibile (lead assente ⇒ nessun effetto,
  //   baseline bg-microsim invariata). Damper per il SOLO leader (nessun gonfiaggio artificiale delle rimonte).
  const _lead=ctx.lead||0,_aLead=Math.abs(_lead);
  const _leadDamp=_aLead>=4?0.18:_aLead>=3?0.32:_aLead>=2?0.55:1;/* [6.80.0] · [6.83.0] · [6.87.0 collaudo PO «ancora di più»] →0.55/0.32/0.18: chi è avanti amministra davvero */
  if(_lead>0)gH*=_leadDamp; else if(_lead<0)gA*=_leadDamp;
  const _gHe=ctx.oppRed?gH*1.10:gH,_gAe=ctx.oppRed?gA*0.72:gA;/* [6.0.0 MP-5] l'uomo in meno pesa davvero */
  const roll=r();
  if(roll<_gHe)return{side:"home"};
  if(roll<_gHe+_gAe)return{side:"away"};
  return null;
}
if(typeof window!=='undefined'){try{window.__CPM_PARATA_C=ParataBus3D;}catch(_e469){}window.__CPM_DRAFTNOTE=draftBugNote;/* [7.462.0] il taccuino automatico e' una funzione PURA di uno snapshot: esposta per poterlo far girare da una sonda sulle scene VERE e misurare quanto spesso le sue righe scattano su gioco sano — una soglia si giudica sulla distribuzione, non a naso (il 7.408 l'aveva abbassata a 1,2u su un'ipotesi, e da allora ogni nota del PO nasce con una riga-camera attaccata). */window.buildHLTimeline=buildHLTimeline;window.validateHLTimeline=validateHLTimeline;window.resolveTimeline=resolveTimeline;window.decideExecution=decideExecution;window.resolveDefensiveOutcome=resolveDefensiveOutcome;window.bgMicroTick=bgMicroTick;window.intentLabel=intentLabel;window.deriveIntent=deriveIntent;window.deriveHL=deriveHL;/* [7.1.2] esposto per l'audit massivo situations↔3D */window.__CPM_SITS=SITUATIONS;window.hlBallState=hlBallState;window.filterSitActions=filterSitActions;window.hlOverlay=hlOverlay;/* [7.217.0] esposto per la probe di coerenza legno colpito ⟺ legno detto */window.__CPM_MISS_TX=_MISS_TX;window.__CPM_BAR_TX=_BAR_TX;window.__CPM_BG=BG_MATCH;/* B: cronaca BG per il check bg-coherence del gate */window.generateLocalPressAnalysis=generateLocalPressAnalysis;/* [7.277.0] esposta per la probe di stabilita' della rassegna stampa */window.buildSeasonCarry=buildSeasonCarry;window.leagueGoalsOf=leagueGoalsOf;window.euroSeasonGoalsOf=euroSeasonGoalsOf;window.euroSeasonAssistsOf=euroSeasonAssistsOf;/* [7.538.0] esposti per il guardiano della classifica europea */window.generateSeasonAwards=generateSeasonAwards;/* [7.336.0] esposti per il guardiano primavera-awards-test (travaso per lega + premi europei top-flight) */window.ritiroPlan=ritiroPlan;window.ritiroHierarchyVerdict=ritiroHierarchyVerdict;window.ritiroFriendlies=ritiroFriendlies;/* [7.337.0] esposti per il guardiano ritiro2-test */window.refuseEcho=refuseEcho;/* [7.338.0] esposto per il guardiano refuse-echo-test */window.draftBugNote=draftBugNote;/* [7.339.0] esposto per il guardiano della bozza automatica */window.VITA_EVENTS=VITA_EVENTS;window.pickVitaEvent=pickVitaEvent;window.markVitaEvent=markVitaEvent;/* [7.412.0] esposti per il guardiano della varieta' vita-variety-test */}
// ── LMQP-1 (Phase 2 / M2 — EVENT + TIMELINE LAYER) ──────────────────────────────
//   Bus eventi OSSERVABILE del Live Match: registra la SEQUENZA reale dei beat di un highlight
//   (HighlightForced · ActionResolved · HighlightAdvance · MatchStart …) in un ring buffer leggibile
//   via probe window.__CPM_TIMELINE. È la sorgente di verità per i futuri validator Semantic/Narrative
//   e per il Replay Engine (LIVE_MATCH_QA_SPEC cap. 3.4/3.5). Principio LMQP "Observable System".
//   SICURO/opt-in: solo push su array + try/catch, nessuna mutazione di stato React né del render-loop
//   → impatto ZERO su golden/determinism (gate-safe). Bounded (ring) → nessun leak di memoria.
const MATCH_TL=[]; const MATCH_TL_MAX=500;
function cpmEmit(type,payload){try{const e={t:+performance.now().toFixed(1),type:type};if(payload)for(const k in payload)e[k]=payload[k];MATCH_TL.push(e);if(MATCH_TL.length>MATCH_TL_MAX)MATCH_TL.shift();try{AudioMgr.event(e);}catch(_a){}/* [7.62.0 AUDIO] fan-out non invasivo: ogni evento narrativo (ActionResolved/CoherenceCheck/HighlightForced/GalaCue…) al dispatcher audio (no-op sotto test) */}catch(_e){}}
function cpmTimelineReset(){try{MATCH_TL.length=0;}catch(_e){}}
if(typeof window!=='undefined'){window.__CPM_TIMELINE=function(){try{return MATCH_TL.slice();}catch(_e){return[];}};window.__CPM_TIMELINE_RESET=cpmTimelineReset;}
/* [7.496.0 F1b MATCH EXPERIENCE — IL REGISTRO DEGLI EVENTI, INERTE PER SCELTA]
   L'audit ha misurato che la partita non ha un modello di eventi: ha QUATTRO generatori che raccontano la
   stessa partita senza consultarsi — il roll dei gol (`bgMicroTick`, che restituisce solo {side}), la
   tabella della cronaca (188 righe, di cui 56 portano le STATISTICHE dentro il testo e 188 dichiarano
   dove va il pallone), la griglia oraria degli highlight, e la tabella delle SITUATIONS. E quattro
   rappresentazioni parallele di «cosa e' successo»: `MATCH_TL` (osservatore per i test), `matchEvents`
   (lista del tabellino), il feed della cronaca, `mStats`.
   Questo registro NON e' ancora la sorgente di verita': e' un LIBRO MASTRO che sta accanto e prende nota,
   perche' prima di invertire il verso (F3) serve sapere DI QUANTO le quattro versioni divergono oggi. Un
   rimedio senza il numero di partenza non si puo' ri-misurare.
   Inerte per costruzione: nessuno lo legge dentro il gioco, solo push in un anello dentro try/catch —
   stessa forma di `cpmEmit`, quindi gate-safe (nessun effetto su stato, render, firma golden).
   PROVA DEL ROSSO: `__CPM_NOEV` spegne la registrazione → il guardiano deve diventare CIECO, che e' il
   modo in cui una sonda di misura dimostra di leggere davvero cio' che dice di leggere. */
const MATCH_EV=[]; const MATCH_EV_MAX=400;
/* [giro 2238 · PO-2465] i minuti dei gol della partita (lato home = noi, away = loro), fuori dall'anello da 400 voci che li perde nelle partite
   lunghe: li legge il riepilogo delle scelte per dire «gol subito al 54'» invece di «prima del 74'». Si azzera con cpmEvReset. */
const MATCH_GOL2238=[];
function cpmEv(type,payload){if(type==='goal'&&payload)try{MATCH_GOL2238.push({min:payload.min|0,side:payload.side});}catch(_e){}if(typeof window!=='undefined'&&window.__CPM_NOEV)return;try{const e={ev:type,ts:Date.now()};/* [7.717 strumentazione] il TIMESTAMP su ogni voce del registro: il banco dell'accordo copione<->ombra allineava per minuto (5-8 righe confrontabili a partita) — per timestamp il campione decuplica */if(payload)for(const k in payload)e[k]=payload[k];MATCH_EV.push(e);if(MATCH_EV.length>MATCH_EV_MAX)MATCH_EV.shift();}catch(_e){}}
function cpmEvReset(){try{MATCH_EV.length=0;MATCH_GOL2238.length=0;}catch(_e){}}
if(typeof window!=='undefined'){window.__CPM_EV=function(){try{return MATCH_EV.slice();}catch(_e){return[];}};window.__CPM_EV_RESET=cpmEvReset;}
/* [7.471.0 codice 007] TIMBRO CONDIVISO DELLO STACCO NERO. `setCutFx` e' uno stato di LiveMatch e il
   renderer non lo vede; ma per sapere se un teletrasporto di camera e' MASCHERATO bisogna sapere se un
   nero e' vivo in questo istante. Un solo numero condiviso, scritto dall'effetto che gia' segue `cutFx`
   e letto dal render-loop: nessun prop nuovo su un componente che ne ha gia' quaranta. */
const _CUT471={at:-1e9,dur:0};
if(typeof window!=='undefined'){window.__CPM_CUTLIVE=function(){try{return (performance.now()-_CUT471.at)<Math.max(300,_CUT471.dur||0);}catch(_e){return false;}};}/* [7.504.0] test-only: «c'e' un nero vivo?» — lo stesso criterio con cui il render-loop decide se uno snap e' mascherato (7.471). Serve ai check che misurano salti di camera: un salto DENTRO lo stacco e' regia TV voluta, non un difetto */
