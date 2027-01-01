/* ========================================================================
 * KORWARD ELITE — frammento n° 06  (dei 21, numerati da 00 a 20)
 * src/06-archetipi-agenti-sponsor.jsx
 *
 * ARCHETIPI · ALLENAMENTO · PROCURATORE · SPONSOR
 *
 * ARCHETYPE_STAT_BONUS e la matematica dell’allenamento (TRAIN_BASE_EFF e dintorni),
 * tutto il comparto procuratore (AGENT_ARCHETYPES, AGENT_AMBITIONS, AGENT_NAME_POOL,
 * le battute di intro / check-in / iniziativa / suggerimento), CLUB_SPONSOR_POOL,
 * ARCHETYPES, NPC_PERSONAS e NEWSPAPERS.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 4029-4857   ·   829 righe di 41427
 * La prima riga dopo questa intestazione è la riga 4029 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 4004 del file generato.
 *
 * NON si modifica CARRIER-MANAGER-AV.html: è GENERATO. Si modifica QUESTO file,
 * poi si esegue `node tools/build-src.mjs`. La prova che nulla è cambiato per
 * sbaglio è `node tools/check-src.mjs`: il ricomposto deve essere identico byte
 * per byte. La riga qui sotto chiude l'intestazione — la build taglia tutto fino
 * a essa compresa, ed è per questo che il risultato torna identico.
 * ========================================================================
 */
/* CMAV-SRC-HEADER-END */
// Sprint 107: bonus successo per archetipo sulle stat di elezione
const ARCHETYPE_STAT_BONUS={
  bomber:      {tiro:0.06,fisico:0.04,posizionamento:0.05},
  fantasista:  {tecnica:0.06,dribbling:0.05,passaggio:0.04},
  velocista:   {velocità:0.07,dribbling:0.05,fisico:0.03},
  trequartista:{passaggio:0.07,tecnica:0.05,mentalità:0.04},
  leader:      {mentalità:0.06,fisico:0.05,posizionamento:0.03},
  centravanti: {tiro:0.05,posizionamento:0.05,tecnica:0.04},
  finalizzatore:{tiro:0.06,fisico:0.04,posizionamento:0.05},/* [giro 67 PO-098] i 4 stili: stessi bonus del loro archetipo di riferimento */
  regista:     {passaggio:0.07,tecnica:0.05,mentalità:0.04},
  incursore:   {velocità:0.07,dribbling:0.05,fisico:0.03},
  trascinatore:{mentalità:0.06,fisico:0.05,posizionamento:0.03},
  enfant:      {tecnica:0.03,velocità:0.03,tiro:0.02,dribbling:0.02,mentalità:0.02,passaggio:0.02,fisico:0.01,posizionamento:0.01},
  tuttocampista:{tiro:0.02,tecnica:0.02,velocità:0.02,fisico:0.02,mentalità:0.02,passaggio:0.02,dribbling:0.02,posizionamento:0.02},
};
function succRate(action,stats,playerX,oppPrestige=65,archetypeId=null){
  const sv=stats[action.stat]||60;
  // Stat-driven base: high-skill players feel the difference
  const base=(sv/99)*0.52+0.09+(action.bon||0)*0.006+(playerX-50)/100*0.04;
  // Meaningful difficulty penalty — [6.83.0 collaudo PO «ancora troppo semplice»]: secondo scaglione dopo
  //   il /180→/160 di 6.78 — /160→/145 (a p=90 il malus passa da −21.9% a −24.1%; a p=65 quasi invariato)
  const diffPenalty=Math.max(0,(oppPrestige-55)/135);/* [6.87.0 collaudo PO «ancora di più»] terzo scaglione: /145→/135 (a p=90: −24.1%→−25.9%) */
  // Sprint 107: archetype bonus on matching stat
  const arcBonus=archetypeId?(ARCHETYPE_STAT_BONUS[archetypeId]?.[action.stat]||0):0;
  // Cap 0.84→0.82 [6.78.0] →0.79 [6.83.0] →0.76 [6.87.0]: anche l'élite conserva un margine d'errore reale
  return Math.round(clamp(base-diffPenalty+arcBonus,0.05,0.76)*100);
}
// xG per chance quality: position × action difficulty × stat type
function calcXG(action,playerX){
  if(!["goal","assist"].includes(action.rew||""))return 0;
  const posFactor=Math.pow(Math.max(playerX,30)/100,1.8);
  const statBase=action.stat==="tiro"?0.28:0.16;
  const diffFactor=clamp(1+(action.bon||0)*0.015,0.35,1.25);
  return Math.round(clamp(statBase*posFactor*diffFactor,0.01,0.92)*100)/100;
}
// Adaptive difficulty: returns a 0-1 multiplier that makes opponent harder when player is performing well
// [5.80.0 BIL-2] adaptive SOLO anti-farm (gpg): i malus su OVR alto e MORALE alto sono RIMOSSI —
//   cancellavano la crescita (un 90 prolifico e un 65 mediocre avevano la stessa % di successo: 43.3 vs 43.2)
//   e punivano il giocatore per stare bene. Il vantaggio delle stat ora resta netto.
function adaptiveDifficulty(player){
  /* [7.261.0 audit del batch simulazioni — DECISIONE MISURATA, non svista] l'anti-farm resta sull'AGGREGATO
     di stagione (gare giocate + simulate). Provata e SCARTATA la variante «solo vissuto dal vivo»: sembra più
     corretta in teoria (il farming lo fai dal vivo) ma è più SEVERA in pratica — su un profilo misto (17 gare
     live a 1.1 gpg + 17 simulate) porta la difficoltà da ×1.00 a ×1.21, cioè punisce chi simula proprio mentre
     il proprietario chiedeva meno severità. Con l'aggregato le simulate (gpg più basso del vivo) possono solo
     ABBASSARE il fattore: simulare non rende mai più dure le partite giocate. Asserito dal guardiano. */
  const gpg=(player.goals||0)/Math.max(player.matches||1,1);
  let factor=1.0;
  if(gpg>1.2)factor+=0.34;// [6.78.0] · [6.83.0] · [6.87.0 collaudo PO «ancora di più»] 0.28→0.34/0.17→0.21: i bomber prolifici trovano difese vere
  else if(gpg>0.8)factor+=0.21;
  return clamp(factor,0.85,1.38);
}
// [5.80.0 BIL-1] moltiplicatore d'ETÀ sull'efficacia del training: un 38enne non si allena come un 17enne.
//   È il pezzo che crea la PARABOLA della carriera — prima il training (+~12 stat/anno anche a 88+) sovrastava
//   un decay di fine stagione ≤1.3 e l'OVR non scendeva MAI.
// [5.80.0 BIL-1] damper globale dell'efficacia training (0.40): il piano auto-ottimale sulle 2 stat più
//   deboli restava sempre sul gradino alto della curva _dim → +9/10 OVR a stagione e OVR 90 sistematico alla
//   S5 (22 anni). Validato con simulazione a 60 run: ora 62→~76 a 21, ~84 a 25, picco ~90-92 a 29-31, poi
//   declino dolce — il criterio §10 della spec («crescita credibile, 2-3 stagioni di gavetta») torna vero.
const TRAIN_BASE_EFF=0.40;
function trainAgeMult(age){const a=age||18;return a<=26?1.0:a<=28?0.75:a<=30?0.55:a<=33?0.25:0.06;}
// [5.80.0 MIN-8] Enfant Prodige: crescita ×1.35 fino ai 22 anni. [7.999.49 parte A] la desc diceva «crescita x2»: ora dice il vero
function archGrowthMult(p){return(haTrattoEnfant(p)&&((p&&p.age)||18)<23)?1.35:1;}/* [giro 67 PO-098] Enfant = tratto di crescita (player.tratti.enfant o vecchio archetipo) */
/* [7.999.50 PO «applicarla davvero»] la «Crescita +N» delle offerte era solo mostrata: ora l'offerta accettata scrive
   growthBoost {pct,until} e l'allenamento cresce del N% fino alla stagione `until` compresa. Campo opzionale: salvataggi vecchi = ×1.
   Rosso __CPM_NO_CRESC49. */
function offerGrowthMult(p){const b=p&&p.growthBoost;if(!b||(typeof window!=='undefined'&&window.__CPM_NO_CRESC49))return 1;return((p.season||1)<=(b.until||0))?1+clamp(+b.pct||0,0,30)/100:1;}
// [5.80.0 BIL-10] valore di mercato = f(OVR, età, forma, popolarità), ricalcolato ogni settimana con
//   smoothing 70/30 (gli eventi continuano a dare colore, i fondamentali tirano). Scala legacy (~0.3–5 "M€").
function calcMarketValue(p){
  const ovr=(p&&p.ovr)||60,age=(p&&p.age)||18;
  /* [7.40.1 collaudo PO «il valore di mercato è troppo basso!»] la vecchia curva SATURAVA a ~6M€ (a OVR 90
     dava ~5.5M) e IGNORAVA le prestazioni: un bomber da 36 gol/stagione, 6 volte Giovane dell'Anno, valeva 4.3M.
     Curva RIVISTA su ancore di mercato realistiche (pre-moltiplicatori): 60→~0.9M · 70→~5.6M · 75→~12M ·
     80→~22M · 85→~39M · 90→~62M · 95→~95M; età, forma, popolarità E PRODUZIONE (gol+assist stagionali,
     proiettati su 38 settimane) la modulano — le prestazioni CONTANO (±10%→+50%). Deterministico. */
  const base=0.5+Math.pow(Math.max(0,ovr-50)/10,3.6)*0.42;
  const ageM=age<=21?1.35:age<=24?1.22:age<=27?1.05:age<=30?0.78:age<=33?0.45:0.25;
  const formM=0.92+(((p&&p.form)||60)-60)/250;
  const popM=0.92+((p&&p.popularity)||30)/400;
  const _wk=Math.max(6,(p&&p.week)||38);
  const _ga38=(((p&&p.goals)||0)+0.5*((p&&p.assists)||0))*(38/_wk);
  const prodM=clamp(0.9+_ga38*0.014,0.85,1.5);
  /* [giro 1136 · PO-424] IN PRIMAVERA il valore e' basso e credibile (centinaia di migliaia di euro): la curva dei
     professionisti (OVR 65 a 17 anni = ~3M) non vale per un ragazzo che gioca fra i giovani. Si scala a ~20-35% in base a
     gol+assist stagionali, con un tetto per eta' (16 anni 0,9M · 17 1,2M · 18 1,6M · 19+ 2,0M). Alla promozione il valore
     sale (+0,5M, rinnovato al professionista) e la curva piena riprende da sola. Rosso __CPM_NO_G1136 = curva di prima. */
  const _v=Math.max(0.15,Math.round(base*ageM*formM*popM*prodM*100)/100);
  if(p&&(p.proStatus||"u18")==="u18"&&!(typeof window!=='undefined'&&window.__CPM_NO_G1136))return valorePrimavera1136(p,_v,_ga38);
  return _v;
}
function valorePrimavera1136(p,v,ga38){const age=(p&&p.age)||17;const tetto=age<=16?0.9:age<=17?1.2:age<=18?1.6:2.0;const q=0.2+clamp((ga38||0)*0.006,0,0.15);return Math.max(0.2,Math.min(tetto,Math.round(v*q*100)/100));}
// opponent strength affects goal probability in background events
// [5.77.0 MOT-1] oppGoalProb RIMOSSA: era dead code (mai chiamata) — la sua missione (gol avversari legati
//   alla forza delle squadre) è ora svolta davvero da bgMicroTick (~6311), seedato e attuato nel tick di playing.
// Returns clubs from player's current league (for standings + opponents)
function getLeagueClubs(player){
  const isU18=(player?.proStatus||"u18")==="u18"||(player?.club?.isU18&&!player?.club?.transferType);
  if(isU18||!player?.club){
    if(player?.club?.lg==="Primavera 2")return U18_CLUBS_P2;
    return U18_CLUBS;
  }
  const lg=player.club.lg||player.club.league;
  const ov=player.leagueOverrides||{}; // Sprint 84: respect dynamic promotion/relegation overrides
  if(lg){let lc=CLUBS.filter(c=>ov[c.id]?ov[c.id]===lg:c.lg===lg);
    if(lc.length>18){ // Sprint TC: cap difensivo — override corrotti (save vecchi) non gonfiano la lega oltre 18, club dell'eroe sempre incluso
      const myId=player.club.id;
      const mine=lc.filter(c=>c.id===myId),rest=lc.filter(c=>c.id!==myId).sort((a,b)=>(b.p||0)-(a.p||0));
      lc=[...mine,...rest].slice(0,18);
    }
    if(lc.length>=4)return lc;}
  const nat=player.club.nat;
  if(nat){let nc=CLUBS.filter(c=>c.nat===nat);
    if(nc.length>18){ // [6.28.0] CAP DIFENSIVO: una nazione ha 36 club (Lega A+B) → senza cap la lega esplodeva a 36 squadre mescolando due divisioni. Club dell'eroe sempre incluso, poi i più forti fino a 18.
      const myId=player.club.id;const mine=nc.filter(c=>c.id===myId),rest=nc.filter(c=>c.id!==myId).sort((a,b)=>(b.p||0)-(a.p||0));nc=[...mine,...rest].slice(0,18);}
    if(nc.length>=4)return nc;}
  return CLUBS.slice(0,16);
}
// contextual start position: player spawns inside the situation zone
function getStartPos(sit,rnd){/* [giro 36 PO-262] `rnd` opzionale: un generatore seedato al posto di Math.random (vedi LiveMatch `_spRnd262`) */
  const sz=sit?.startZone||{x:[55,72],y:[30,70]};
  const r=rnd?((a,b)=>Math.floor(rnd()*(b-a+1))+a):rng;
  return{x:r(sz.x[0],sz.x[1]),y:r(sz.y[0],sz.y[1])};
}
// Durata DINAMICA del post-highlight (ms) — funzione pura di esito+azione (deterministica, testabile).
// Garantisce che la palla atterri (archi ≤1.2s) e lo slow-mo (1.6s) si concluda, + tempo di lettura.
// Esposta a window.__CPM_RESULT_DUR in test mode per la validazione della durata.
function postHighlightDuration(outcome,action){
  const k=outcome&&outcome.outKey, lbl=((action&&action.label)||"").toLowerCase();
  // [7.8.24 collaudo tester «l'esito anticipa la simulazione 3D — prendi tempo, non frenetico»] finestre PIÙ AMPIE
  //   così il 3D dell'azione ha tempo di svolgersi PRIMA che l'esito si riveli, e l'esito resta leggibile. Restano
  //   entro il cap [1800,4000] del check post-highlight (dur = questa + min(revealMs*0.5, 950)).
  let d=2550; // base: copre arco breve + slow-mo + lettura
  if(k==="goal")d=3050;                                          // celebrazione gol
  else if(/cucchiaio|pallonetto|chip|panenka|rovesciat|sforbiciat/.test(lbl))d=3000; // conclusioni lente/acrobatiche
  else if(k==="miss_easy"||k==="goal_against")d=2850;            // errore/gol subito: lascia leggere
  else if(k==="assist"||k==="chance"||k==="miss")d=2800;
  else if(k==="recovery"||k==="save"||k==="intercept"||k==="through")d=2550;
  return d;
}
// Transfer credibility score: prevents absurd offers (U18 → elite clubs)
function transferCredibility(playerOvr,playerSeasons,playerMatches,clubPrestige,currentPrestige){
  // Gap between club prestige and player level
  const playerLevel=clamp(playerOvr*0.9+playerSeasons*3+Math.min(playerMatches,50)*0.2,30,99);
  const gap=clubPrestige-playerLevel;
  if(gap>22)return false; // club way too prestigious
  if(clubPrestige>88&&playerOvr<74)return false; // elite clubs don't sign low-OVR players
  if(clubPrestige>92&&playerOvr<79)return false;
  if(clubPrestige>95&&playerOvr<84)return false;
  if(playerSeasons<=1&&clubPrestige>72)return false; // no elite interest in first season
  if(playerSeasons<=2&&clubPrestige>82)return false;
  return true;
}
// Sprint 133: unified wage helpers — annual € from OVR, weekly from OVR+prestige, formatted string
function _ovrToAnnualWage133(ovr){
  const o=clamp(ovr||60,50,99);
  if(o<=55)return 60000;
  if(o<60)return 60000+(o-55)*12000;    // 60k–120k
  if(o<65)return 120000+(o-60)*26000;   // 120k–250k
  if(o<70)return 250000+(o-65)*90000;   // 250k–700k
  if(o<75)return 700000+(o-70)*260000;  // 700k–2M
  if(o<80)return 2000000+(o-75)*600000; // 2M–5M
  if(o<85)return 5000000+(o-80)*1000000;// 5M–10M
  if(o<90)return 10000000+(o-85)*1000000;// 10M–15M
  if(o<95)return 15000000+(o-90)*1000000;// 15M–20M
  return 20000000;
}
function _ovrToWageWeekly133(ovr,prestige){
  const annual=_ovrToAnnualWage133(ovr||60);
  const p=prestige||60;
  const pm=p>=90?1.4:p>=80?1.2:p>=70?1.0:p>=60?0.85:p>=50?0.70:0.55;
  return Math.round(clamp(annual*pm,0,20000000)/52);
}
/* [giro 155 B2, collaudo 177: «Contratto in scadenza e stipendio sotto il mercato» con 263k di stipendio e 238k di stima] la stima
   mostrata dal procuratore usa il prestigio del club (_ovrToWageWeekly133), il giudizio «sottopagato» usava la tabella senza
   prestigio (_ovrToAnnualWage133 x0,80): due misure diverse sulla stessa riga. Ora il giudizio usa la STESSA stima che si legge
   (sottopagato = sotto l'80% della stima mostrata). Rosso __CPM_NO_G155_B2. */
function sottopagato155(p){const w=(p&&p.contract&&p.contract.wage)||577,o=(p&&p.ovr)||65;
  if(_g155("B2"))return (w*52)<(_ovrToAnnualWage133(o)*0.80);
  return w<_ovrToWageWeekly133(o,(p&&p.club&&p.club.p)||60)*0.80;}
/* [giro 155 D9, collaudo 177: controfferta «€19,3 mln», firmato €22,2 mln] la firma moltiplica per il procuratore (x1,15) e per il
   bonus «Prepara rinnovo» (max +30%), ma la controfferta mostrava solo la cifra del club. Una sola formula per la firma e per cio'
   che si mostra prima di firmare. */
/* [giro 159 · B4, decisione PO 11/11] LA DURATA FIRMATA E LA SCADENZA DETTA SONO LA STESSA COSA. Al cambio stagione il gioco scala
   `duration` di uno e a zero il contratto e' scaduto: `duration` conta le stagioni che restano COMPRESA quella in corso, quindi la
   scadenza vera e' stagione + duration - 1. Prima la scadenza si scriveva stagione + anni firmati con duration = anni firmati: nel
   passaggio pro «1 stagione» diceva «scade a fine stagione S+1» e scadeva a fine S; nel trasferimento di gennaio diceva S+1 e
   scadeva a fine S, cioe' sei mesi. Decisione PO: firmato a meta' stagione vale fino a fine della PROSSIMA stagione (la stagione in
   corso in piu'); firmato a inizio stagione (passaggio pro, finestra estiva W1-5) scadenza = stagione + durata - 1.
   Rosso __CPM_NO_G159_B4 (le due scritture di prima). */
function contrattoFirma159(season,anni,metaStagione){const s=season||1,d=Math.max(1,anni||1);
  if(_g159("B4"))return{duration:d,expiresAtSeason:s+d};
  return metaStagione?{duration:d+1,expiresAtSeason:s+d}:{duration:d,expiresAtSeason:s+d-1};}
/* [giro 159b, decisioni PO 11/11 sera] (1) «Stessa regola» anche per il RINNOVO: la durata dopo un rinnovo conta le stagioni che
   restano compresa quella in corso (PO-270: max(residua,1)+anni firmati), ma la scadenza si scriveva stagione + durata, cioe' una
   stagione piu' in la' di quella vera (firma in stagione 2, durata 3: diceva «fine stagione 5», valeva fino a fine 4). Ora la
   scadenza e' stagione + durata - 1, la stessa del B4: cio' che si legge e' cio' che succede. La durata NON cambia.
   (2) Finestra estiva W1-5 = inizio stagione (confermata dal PO): un «1 stagione» firmato li' scade a fine della stagione in corso.
   Rosso __CPM_NO_G159B: rinnovi con stagione + durata, firma nella finestra estiva con stagione + anni (la 7.999.190). */
function _g159b(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G159B;}catch(_e){return false;}}
function scadenzaRinnovo159b(season,duration){const s=season||1,d=Math.max(1,duration||1);return _g159b()?s+d:s+d-1;}
/* [giro 159 · D9, decisione PO 11/11 «media fra stagione scorsa e stagione in corso, sempre»] la proposta di rinnovo guardava solo i
   gol della stagione in corso: a inizio stagione erano 0 e la proposta era sempre -3%. Ora la base e' la media dei gol della stagione
   scorsa (history, stessa stagione-1) e di quella in corso; senza una stagione scorsa nello storico resta la stagione in corso.
   Rosso __CPM_NO_G159_D9 (solo stagione in corso). */
function golRinnovo159(p){const cur=(p&&p.goals)||0;if(_g159("D9"))return cur;const s=(p&&p.season)||1;
  const h=((p&&p.history)||[]).filter(x=>x&&x.season===s-1);if(!h.length)return cur;const last=h.reduce((a,x)=>a+(x.goals||0),0);return (last+cur)/2;}
function nettoFirma155(p,wage){const a=(p&&p.hasAgent)?1.15:1.0,b=Math.min((p&&p.agentRenewalBonus)||0,0.30);return Math.round((wage||0)*a*(1+b));}
/* sulla controfferta: il netto alla firma, se diverso dalla cifra del club; null = niente riga (o rosso __CPM_NO_G155_D9) */
function nettoMostrato155(p,wage){if(_g155("D9"))return null;const n=nettoFirma155(p,wage);return n!==Math.round(wage||0)?n:null;}
/* [giro 155 B13, collaudo 177: partite europee in matchHistory senza season] la voce scritta dalla partita europea DAL VIVO non aveva la
   stagione (le simulate si'). Rosso __CPM_NO_G155_B13. */
function stagioneVoce155(p){return _g155("B13")?{}:{season:(p&&p.season)||1};}
function _fmtWageY133(weeklyWage){
  const a=(weeklyWage||0)*52;
  /* [7.999.49 parte A, glossario] «€11,4 mln», «€450 mila»: prima «€11.4M»/«€450k», col punto decimale e le sigle inglesi */
  return a>=1000000?`€${(Math.round(a/100000)/10).toLocaleString('it-IT')} mln`:a>=1000?`€${Math.round(a/1000).toLocaleString('it-IT')} mila`:`€${Math.round(a)}`;
}
// [7.131.0 collaudo PO «gestire gli sponsor sulla maglia… aumentare i ricavi della squadra → grandi acquisti/investimenti»]
//   SPONSOR DI MAGLIA del club (economia completa): accordo PLURIENNALE che versa l'annuale nel budget del club
//   (clubEvo.budget), scala con prestigio + divisione, premia i traguardi. Deterministico (seed club + stagione d'inizio).
/* ========================================================================
   [7.374.0 direttiva PO «evoluzione completa del sistema Procuratore»] R1 — LA RELAZIONE.
   Regola #1 del PO: nessuna regressione. Percio' qui non si tocca NIENTE di cio' che gia'
   funziona — `hasAgent` resta la sorgente di verita' per tutta la logica esistente (commissione,
   `agentPlanFor`, `agentTask`, `agentMult`, i sei eventi settimanali condizionati). Questo blocco
   aggiunge, ACCANTO, cio' che mancava davvero: chi e' il procuratore, che rapporto avete, e cosa
   si ricorda di te. Se `player.agent` non c'e' — salvataggi vecchi — ogni funzione qui degrada a
   un valore neutro e il gioco si comporta esattamente come prima.
   Tutto puro e testabile in node, come `goalContext`/`pickCelebration`: e' cio' che permettera'
   di aggiungere procuratori e consigli senza rimettere le mani nell'UI.
======================================================================== */

/* Gli archetipi (§18). La personalita' NON e' una statistica da mostrare: e' un insieme di
   inclinazioni che piu' avanti piegheranno consigli e opportunita'. `req` e' la soglia di
   carriera a cui quel procuratore ti prende in considerazione (§20). */
const AGENT_ARCHETYPES=[
  {id:"prudente",     nome:"Prudente",      desc:"Prima la continuità: minuti, fiducia, un posto sicuro.",
   forte:"stabilita' e minuti",        req:{pop:0,  val:0},    bias:{mercato:-0.35,soldi:-0.10,sponsor:-0.15,restare:0.40}},
  {id:"economico",    nome:"Economico",     desc:"Il contratto prima di tutto: se vali di più, devi guadagnare di più.",
   forte:"contratti e stipendio",      req:{pop:12, val:1.5},  bias:{mercato:0.10, soldi:0.45, sponsor:0.05, restare:0.05}},
  {id:"commerciale",  nome:"Commerciale",   desc:"La tua immagine è un patrimonio: sa a chi farla vedere.",
   forte:"sponsor e immagine",         req:{pop:25, val:2.5},  bias:{mercato:0.05, soldi:0.20, sponsor:0.50, restare:0.05}},
  {id:"ambizioso",    nome:"Ambizioso",     desc:"Punta in alto e ha fretta: i grandi club, adesso.",
   forte:"grandi club",                req:{pop:35, val:6},    bias:{mercato:0.45, soldi:0.15, sponsor:0.10, restare:-0.30}},
  {id:"internazionale",nome:"Internazionale",desc:"Conosce l'estero meglio di casa propria.",
   forte:"mercato estero",             req:{pop:45, val:10},   bias:{mercato:0.35, soldi:0.20, sponsor:0.20, restare:-0.15}},
];
const AGENT_ARCH_BY_ID=(id)=>AGENT_ARCHETYPES.find(a=>a.id===id)||null;

/* Le ambizioni che l'Eroe puo' dichiarare (§9). Sono le CHIAVI della memoria: il procuratore non
   ricorda le frasi, ricorda cosa conta per te. */
const AGENT_AMBITIONS=[
  {id:"trofei",   label:"Vincere qualcosa di importante"},
  {id:"champions",label:t1665("Arrivare in Champions Cup","Arrivare in Champions")},
  {id:"soldi",    label:"Guadagnare il più possibile"},
  {id:"titolare", label:"Giocare sempre, ovunque"},
  {id:"crescita", label:"Crescere come giocatore"},
  {id:"fama",     label:"Diventare un nome che tutti conoscono"},
  {id:"nazionale",label:"Vestire la maglia della Nazionale"},
  {id:"estero",   label:"Provare un campionato straniero"},
  {id:"fedelta",  label:"Restare legato a questo club"},
];

/* [7.375.0 Procuratore R2 §2 «quando raggiunge per la prima volta il denaro necessario, il gioco
   DEVE ricordarglielo»] IL COSTO ESISTE GIA': `max(500€, stipendio settimanale)` sul saldo, la
   stessa formula della card d'ingaggio. Qui non nasce nessuna valuta e nessun costo nuovo — si
   rende ATTIVA una condizione che il gioco gia' calcolava e teneva per se'.
   Puro: nessun effetto, nessuno stato. Chi chiama decide cosa farne. */
/* [7.375.0 R2] IL POOL DEI NOMI, in un posto solo. Era duplicato: dichiarato dentro il render del
   tab Procuratore e ricopiato nella migration. Ora e' qui e lo leggono entrambi — cambiare un nome
   in futuro non deve poter far cambiare procuratore a chi ce l'ha gia'. */
const AGENT_NAME_POOL=["Marco Gestini","Luigi Pastore","Gianni Ferretti","Roberto Manconi","Fabio Lanzi","Sergio Donato","Andrea Turati","Claudio Venturi"];
function agentNameFor(p){try{return AGENT_NAME_POOL[Math.abs(hashStr((p&&p.name)||"x"))%AGENT_NAME_POOL.length];}catch(_e){return AGENT_NAME_POOL[0];}}
/* [giro 4098 · PO-4325, Antonio 01/01 «Vedo sempre lo stesso quasi per tutte le carriere, il famoso Lanzi. Può esserci anche un procuratore donna»]
   MISURATO: il procuratore dipendeva SOLO dal nome del giocatore (hash del nome su 8 nomi, tutti uomini, e il volto su 6 ritratti):
   chi ricomincia col suo nome ritrova sempre la stessa persona. Ora ogni carriera NUOVA sorteggia una volta (e salva) una persona vera
   del gioco: nome, uomo o donna, Paese, volto fisso e modo di parlare; quasi sempre del Paese dell'eroe, a volte di fuori (e
   l'«Internazionale» del catalogo viene da fuori). Le carriere in corso tengono chi hanno: il campo `agent` salvato non si riscrive.
   Nomi inventati. Nessun effetto economico: archetipo, onorario e commissione restano quelli di prima. Rosso __CPM_NO_G4098. */
const AGENTI4098=[
  {n:"Ettore Bandinelli",s:"m",naz:"Italia",vo:7,voce:"diretta"},{n:"Sandro Moltrasi",s:"m",naz:"Italia",vo:173,voce:"formale"},
  {n:"Dario Scalzotto",s:"m",naz:"Italia",vo:73,voce:"ironica"},{n:"Giada Ferraris",s:"f",naz:"Italia",vo:44,voce:"calorosa"},
  {n:"Lucia Vantaggiato",s:"f",naz:"Italia",vo:316,voce:"diretta"},{n:"Rossana Pieroni",s:"f",naz:"Italia",vo:216,voce:"formale"},
  {n:"Carla Mezzadri",s:"f",naz:"Italia",vo:430,voce:"ironica"},
  {n:"Íñigo Larrazábal",s:"m",naz:"Spagna",vo:287,voce:"calorosa"},{n:"Nuria Castellví",s:"f",naz:"Spagna",vo:716,voce:"diretta"},
  {n:"Tomás Albendea",s:"m",naz:"Spagna",vo:7,voce:"formale"},{n:"Marta Ezquerra",s:"f",naz:"Spagna",vo:830,voce:"ironica"},
  {n:"Maryse Lacombe",s:"f",naz:"Francia",vo:616,voce:"formale"},{n:"Karim Belhadi",s:"m",naz:"Francia",vo:201,voce:"diretta"},
  {n:"Antoine Perrichon",s:"m",naz:"Francia",vo:173,voce:"ironica"},{n:"Nadia Ouazzani",s:"f",naz:"Francia",vo:116,voce:"calorosa"},
  {n:"Jutta Vogelsang",s:"f",naz:"Germania",vo:44,voce:"formale"},{n:"Henrik Wassermeyer",s:"m",naz:"Germania",vo:173,voce:"diretta"},
  {n:"Birte Haldenwang",s:"f",naz:"Germania",vo:830,voce:"calorosa"},{n:"Lukas Brandhorst",s:"m",naz:"Germania",vo:73,voce:"ironica"},
  {n:"Fiona Ashcombe",s:"f",naz:"Inghilterra",vo:830,voce:"ironica"},{n:"Gareth Pembley",s:"m",naz:"Inghilterra",vo:7,voce:"calorosa"},
  {n:"Nadine Okafor-Lewis",s:"f",naz:"Inghilterra",vo:116,voce:"diretta"},{n:"Darren Whitlow",s:"m",naz:"Inghilterra",vo:359,voce:"formale"},
  {n:"Inês Valadares",s:"f",naz:"Portogallo",vo:316,voce:"calorosa"},{n:"Rui Tavira",s:"m",naz:"Portogallo",vo:73,voce:"diretta"},
  {n:"Filipa Casqueiro",s:"f",naz:"Portogallo",vo:716,voce:"formale"},
  {n:"Cleide Amorim",s:"f",naz:"Brasile",vo:116,voce:"calorosa"},{n:"Jefferson Maciel",s:"m",naz:"Brasile",vo:359,voce:"ironica"},
  {n:"Luciana Bittencourt",s:"f",naz:"Brasile",vo:430,voce:"formale"},{n:"Wagner Tolentino",s:"m",naz:"Brasile",vo:201,voce:"diretta"},
  {n:"Verónica Iturralde",s:"f",naz:"Argentina",vo:430,voce:"diretta"},{n:"Gustavo Arrieta",s:"m",naz:"Argentina",vo:287,voce:"ironica"},
  {n:"Silvina Echagüe",s:"f",naz:"Argentina",vo:216,voce:"calorosa"},
  {n:"Marloes Verhagen",s:"f",naz:"Olanda",vo:44,voce:"diretta"},{n:"Joost Hendriksma",s:"m",naz:"Olanda",vo:173,voce:"calorosa"},
  {n:"Femke Oosterwijk",s:"f",naz:"Olanda",vo:830,voce:"formale"},
  {n:"Sofie Vanderhaeghen",s:"f",naz:"Belgio",vo:216,voce:"ironica"},{n:"Olivier Lambrechts",s:"m",naz:"Belgio",vo:7,voce:"formale"},
  {n:"Yasmina Bouzidi",s:"f",naz:"Belgio",vo:116,voce:"calorosa"},
];
/* il modo di parlare: frasi d'apertura senza accordi di genere (valgono per lei e per lui) */
const VOCI4098={
  diretta:["Vado dritto al punto.","Due parole, chiare.","Senza giri di parole."],
  calorosa:["Come stai? Prima di tutto questo.","Ti seguo sempre, lo sai.","Ci tengo a te, e si vede."],
  formale:["Ho preparato un quadro preciso della situazione.","Metto in ordine i fatti, come sempre.","Ti riassumo la situazione con calma."],
  ironica:["Il telefono ce l'ho io, tu pensa a segnare.","Ti porto buone notizie e un caffè.","Io tratto, tu giochi: funziona così."],
};
function _g4098(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G4098);}catch(_e){return true;}}
function _mix4098(s){let h=hashStr(String(s))|0;h=Math.imul(h^(h>>>16),0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);return (h^(h>>>16))>>>0;}
function agente4098(nome){if(!nome)return null;for(const a of AGENTI4098)if(a.n===nome)return a;return null;}
/* il sorteggio di chi ti segue dal primo giorno: una volta per carriera (poi e' salvato). Sul banco il seme e' il nome
   (riproducibile) o window.__CPM_SORTE4098; nel gioco vero un numero a caso, cosi' lo stesso nome non ritrova la stessa persona. */
function scegliAgente4098(p){
  const _p=p||{},W=typeof window!=='undefined'?window:{};
  const sorte=W.__CPM_SORTE4098!=null?W.__CPM_SORTE4098:((typeof _CPM_TEST!=='undefined'&&_CPM_TEST)?0:Math.floor(Math.random()*1e9));
  const h=_mix4098((_p.name||"x")+"|"+(_p.nation||"")+"|"+sorte);
  const casa=AGENTI4098.filter(a=>a.naz===(_p.nation||"Italia")),fuori=AGENTI4098.filter(a=>a.naz!==(_p.nation||"Italia"));
  const L=(casa.length&&(h%100)>=12)||!fuori.length?casa:fuori;/* circa una volta su otto arriva qualcuno da fuori */
  return L[(h>>>8)%L.length];
}
function femArch4098(n){return n==="Economico"?"Economica":n==="Ambizioso"?"Ambiziosa":n;}
function voceAgente4098(ag,k){const a=ag||{};const V=VOCI4098[a.voce]||null;if(!V)return "";return V[Math.abs(k|0)%V.length];}
/* gli accordi al femminile dei testi che parlano del TUO procuratore (li applica lo strato di src/19 a cio' che va a schermo,
   solo quando chi ti segue e' una donna). «un procuratore», «nessun procuratore» e il plurale restano generici. */
function femProc4098(s){
  if(typeof window!=='undefined'&&window.__CPM_LANG==='en')return s;/* [giro 3411] in inglese «your agent» non ha genere, e il dizionario conosce solo la forma di partenza */
  if(typeof s!=='string'||(s.indexOf('rocurat')<0&&s.indexOf('ROCURAT')<0&&s.indexOf('ispondigli')<0&&s.indexOf('icenziandolo')<0&&s.indexOf('starei tranquillo')<0))return s;
  const ART={il:"la",al:"alla",del:"della",dal:"dalla",nel:"nella",sul:"sulla"};
  const cap=(a,x)=>a[0]===a[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x;
  let t=s;
  t=t.replace(/\b([Ii]l|[Aa]l|[Dd]el|[Dd]al|[Nn]el|[Ss]ul) (tuo|mio) ([Pp])rocuratore\b/g,(m,a,b,P)=>cap(a,ART[a.toLowerCase()])+" "+(b==="tuo"?"tua":"mia")+" "+P+"rocuratrice");
  t=t.replace(/\b([Cc]ol|[Cc]on il) (tuo|mio) ([Pp])rocuratore\b/g,(m,a,b,P)=>cap(a,"con")+" la "+(b==="tuo"?"tua":"mia")+" "+P+"rocuratrice");
  t=t.replace(/\b([Ii]l|[Aa]l|[Dd]el|[Dd]al|[Nn]el|[Ss]ul) ([Pp])rocuratore\b/g,(m,a,P)=>cap(a,ART[a.toLowerCase()])+" "+P+"rocuratrice");
  t=t.replace(/\b([Cc]ol|[Cc]on il) ([Pp])rocuratore\b/g,(m,a,P)=>cap(a,"con")+" la "+P+"rocuratrice");
  t=t.replace(/\b(tuo|mio|Tuo|Mio) ([Pp])rocuratore\b/g,(m,a,P)=>({tuo:"tua",mio:"mia",Tuo:"Tua",Mio:"Mia"}[a])+" "+P+"rocuratrice");
  t=t.replace(/\brispondigli\b/g,"rispondile").replace(/\bLicenziandolo\b/g,"Licenziandola").replace(/\bIo starei tranquillo\b/g,"Io starei tranquilla");
  /* cio' che resta al singolare e' il ruolo del tuo (Cambia procuratore, Procuratore): tranne dopo «un»/«nessun» */
  t=t.replace(/([Pp])rocuratore\b/g,(m,P,o,str)=>/\b([Uu]n|[Nn]essun) $/.test(str.slice(Math.max(0,o-8),o))?m:P+"rocuratrice");
  return t.replace(/PROCURATORE\b/g,"PROCURATRICE");
}
if(typeof window!=='undefined'){window.AGENTI4098=AGENTI4098;window.scegliAgente4098=scegliAgente4098;window.femProc4098=femProc4098;window.agente4098=agente4098;window.voceAgente4098=voceAgente4098;}

/* L'INGAGGIO, in una funzione sola. Prima viveva inline dentro il bottone della card: da quando il
   reminder (§2) offre un secondo punto d'ingresso, avere due copie della stessa logica economica
   sarebbe il modo piu' rapido per farle divergere. Qui non cambia NIENTE di cio' che faceva —
   stesso onorario, stesso scalo dal saldo, stesso piano stagionale scritto subito — si aggiunge
   solo la RELAZIONE introdotta in R1 e si spegne il reminder. */
function agentHirePatch(p,fee,amb,archId,nomeSc){
  const _f=fee!=null?fee:agentHireFee(p);
  const _np={...p,hasAgent:true,bankBalance:Math.max(0,(p.bankBalance||0)-_f),
    agentHint:{...(p.agentHint||{}),due:null}};
  const _ar=archId||(p.agentStyle==="global"?"commerciale":"prudente");/* [7.379.0 R6] col catalogo l'archetipo lo sceglie l'Eroe; senza, resta la deduzione dello stile */
  /* [7.376.0 R3] l'ambizione dichiarata all'incontro entra SUBITO nella memoria: e' il primo
     ricordo della relazione, e da li' in avanti piega i consigli (R1 `agentAdvice`). */
  /* [giro 4098] chi arriva: il candidato scelto (oggetto o nome) o, il primo giorno, una persona sorteggiata e salvata */
  const _pers4098=_g4098()?(nomeSc&&typeof nomeSc==="object"?nomeSc:(nomeSc?agente4098(nomeSc):scegliAgente4098(p))):null;
  const _nomeSc=nomeSc&&typeof nomeSc==="object"?(nomeSc.n||nomeSc.name):nomeSc;
  const _ag=(typeof agentInit==="function")?agentInit({id:_ar,arch:_ar,name:(_pers4098&&_pers4098.n)||_nomeSc||agentNameFor(p),season:p.season||1,week:p.week||1}):null;
  if(_ag&&_pers4098){_ag.sesso=_pers4098.s;_ag.naz=_pers4098.naz;_ag.voce=_pers4098.voce;}
  if(_ag&&amb&&typeof agentRemember==="function")_ag.memory=agentRemember(_ag.memory,{k:"ambizione",v:amb});
  return{..._np,
    agent:_ag||undefined,
    agentPlan:pianoAgente673(_np,p.season||1)};
}
/* [giro 673 PO-819] IL PIANO DEL PROCURATORE SI SCRIVE ALL'INGAGGIO. `agentPlanFor` vive DENTRO CareerApp:
   da qui `typeof agentPlanFor` era sempre "undefined" e ogni ingaggio (anche il cambio dal catalogo) lasciava
   `agentPlan:null`; la scheda allora ricalcolava il piano dal valore di OGGI a ogni apertura e mostrava sempre
   «+€0». Questa e' l'unica formula (CareerApp vi delega); solo per i pro, come la migration: l'U18 resta com'era.
   Rosso `__CPM_NO_G673` = comportamento di prima (piano nullo). */
function pianoAgente673(p,s){
  if(typeof window!=='undefined'&&window.__CPM_NO_G673)return null;
  if(!p||(p.proStatus||"u18")!=="pro")return null;
  return calcPianoAgente673(p,s);
}
function calcPianoAgente673(p,s){const v=Math.max(0.1,p.value||0.5);const age=p.age||20;
  const mult=age<=23?1.35:age<=27?1.2:age<=30?1.08:1.0;
  return{season:s||p.season||1,base:Math.round(v*100)/100,target:Math.round(v*mult*100)/100,hold:mult===1.0};}
function agentHireFee(p){return Math.max(500,Math.round((p&&p.contract&&p.contract.wage)||0));}

/* Il reminder, con l'anti-spam della §12 dentro la regola invece che nell'UI: la prima volta si
   parla sempre, dopo un «non ora» si torna SOLO in un momento che lo giustifica (mercato aperto,
   contratto in scadenza, un club che si e' mosso, il primo sponsor arrivato), mai prima di dieci
   settimane e mai piu' di quattro volte in tutta la carriera. Un procuratore che te lo chiede ogni
   settimana non e' presente, e' molesto. */
/* [giro 772 · PO-1026] IL CONTRATTO IN SCADENZA SI LEGGE DAL CONTRATTO VERO. I tre lettori del procuratore (promemoria, iniziativa,
   consiglio) chiedevano `contract.years`, che nessun contratto del gioco scrive ({duration, wage, expiresAtSeason}): il tema
   «scadenza» non si e' mai acceso (misurato: scheda, iniziativa e promemoria muti con il contratto all'ultima stagione). In scadenza
   = e' l'ultima stagione del contratto (expiresAtSeason = stagione in corso, come «è l'ultima stagione» della scheda Contratto) e non
   e' gia' scaduto; il vecchio `years` resta letto solo dove manca la scadenza. Rosso __CPM_NO_G772 (lettura di prima). */
function _g772(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G772;}catch(_e){return false;}}
function contrattoInScadenza772(p){const _p=p||{},c=_p.contract;if(!c)return false;
  const y=+c.years||0;if(_g772())return y>0&&y<=1;
  if(c.expiresAtSeason!=null)return !_p.contractExpired&&(+c.expiresAtSeason)===(+_p.season||1);
  return y>0&&y<=1;}
function agentHintCheck(p){
  const _p=p||{};
  if(_p.hasAgent)return{due:null,fee:0};
  if((_p.proStatus||"u18")!=="pro")return{due:null,fee:0};
  const fee=agentHireFee(_p);
  if((+_p.bankBalance||0)<fee)return{due:null,fee};
  const h=_p.agentHint||{n:0,s:0,w:0};
  const s0=+_p.season||1,w0=+_p.week||1;
  if(!h.n)return{due:"first",fee};
  if(h.n>=4)return{due:null,fee};
  const dw=(s0-(+h.s||0))*38+(w0-(+h.w||0));
  if(dw<10)return{due:null,fee};
  const w=w0;
  if((w>=1&&w<=5)||(w>=19&&w<=23))return{due:"mercato",fee};
  if(contrattoInScadenza772(_p))return{due:"rinnovo",fee};/* [giro 772] */
  if(_p.transferListed)return{due:"interesse",fee};/* [7.378.0] correzione: in R2 qui si leggeva `transferOffer`, che e' stato di React e NON vive in `player` — il motivo «interesse» era codice morto e non si e' mai attivato. `transferListed` e' il segnale persistito che dice davvero «il mercato si sta muovendo per te». */
  if(Array.isArray(_p.sponsors)&&_p.sponsors.length>0&&!h.spSeen)return{due:"sponsor",fee};
  return{due:null,fee};
}
/* [7.376.0 Procuratore R3 §3 «l'ingaggio deve essere un piccolo evento narrativo, non click →
   pagamento → attivo»] LE QUATTRO STRADE CHE GLI PUOI DIRE.
   Le ambizioni sono nove (R1) ma proporle tutte trasformerebbe l'incontro in un questionario — che
   e' esattamente cio' che la direttiva vieta. Se ne offrono QUATTRO, scelte sul contesto reale
   dell'Eroe: a un ventenne in un club piccolo ha senso parlare di crescita e di posto da titolare,
   a un venticinquenne in una big di trofei e di Champions. Puro e deterministico: stesso giocatore,
   stesse strade — se ricarichi la partita non ti cambiano le opzioni sotto il naso. */
function agentIntroOptions(p){
  const _p=p||{};const eta=+_p.age||20,pres=(_p.club&&+_p.club.p)||60,pop=+_p.popularity||0;
  const byId=(id)=>AGENT_AMBITIONS.find(a=>a.id===id);
  const out=[];
  const push=(id)=>{const a=byId(id);if(a&&out.indexOf(a)<0)out.push(a);};
  /* una che parla di CAMPO, una di SOLDI, una di IDENTITA', una legata a dove sei ora:
     quattro direzioni diverse, non quattro sfumature della stessa. */
  if(pres>=78)push("champions");else if(pres>=68)push("trofei");else push("titolare");
  push("soldi");
  if(eta<=22)push("crescita");else if(pop>=35)push("fama");else push("nazionale");
  if(pres>=75)push("fedelta");else push("estero");
  while(out.length<4){const a=AGENT_AMBITIONS.find(x=>out.indexOf(x)<0);if(!a)break;out.push(a);}
  return out.slice(0,4);
}

/* La risposta del procuratore. Non e' un ringraziamento generico: cita la strada che hai scelto —
   ed e' la PRIMA prova, dentro la scena stessa, che quello che dici viene registrato (§5). */
const AGENT_INTRO_REPLY={
  champions:"Allora sappiamo dove stiamo andando. Per arrivarci ti serve la vetrina giusta, e quella la scelgo io con te.",
  trofei:"Vincere. Bene: è l'unica cosa che alla fine resta scritta. Terrò d'occhio i club che lottano davvero per qualcosa.",
  titolare:"Giocare. È la richiesta più onesta che un giocatore possa farmi: senza campo non esiste il resto. Su questo non transigo.",
  soldi:"Chiaro, e non c'è niente di male a dirlo. Il mio lavoro è che tu venga pagato per quello che vali, non un euro di meno.",
  crescita:"Diventare più forte. Allora certe offerte le rifiuteremo insieme, anche quando faranno gola.",
  fama:"Vuoi che il tuo nome pesi. Si costruisce dentro e fuori dal campo: della parte fuori mi occupo io.",
  nazionale:"La Nazionale. Si passa dalle prestazioni, ma anche dall'essere nel posto in cui ti guardano. Me lo segno.",
  estero:"Cambiare aria. Ho i contatti giusti: quando sarà il momento, sapremo dove guardare.",
  fedelta:"Restare. Se è questo che vuoi, allora il mio lavoro è farti stare qui alle condizioni che meriti.",
};
function agentIntroLine(p,name,ambId){
  const _n=name||"Il tuo procuratore";
  return{
    saluto:`Finalmente ci conosciamo. Ho seguito quello che hai fatto negli ultimi mesi e credo che ci sia molto margine per costruire qualcosa di importante.`,
    ruolo:`Da oggi mi occupo io di proteggere i tuoi interessi e di aiutarti a scegliere le opportunità migliori.`,
    domanda:`Prima di iniziare, però, voglio capire una cosa: che cosa vuoi davvero dalla tua carriera?`,
    risposta:AGENT_INTRO_REPLY[ambId]||"Me lo segno. Da qui in avanti ragioniamo insieme.",
    nome:_n,
  };
}
if(typeof window!=='undefined'){window.agentIntroOptions=agentIntroOptions;window.agentIntroLine=agentIntroLine;window.AGENT_INTRO_REPLY=AGENT_INTRO_REPLY;}

/* [7.377.0 Procuratore R4 §4 «ogni circa 4-5 mesi deve proporre spontaneamente un CHECK-IN, con
   una certa variabilita' per evitare che sembri un evento meccanico»] IL CONFRONTO.
   Quattro-cinque mesi su una stagione da 38 settimane sono ~16-20 settimane. La variabilita' NON e'
   casuale — sarebbe irriproducibile e romperebbe il determinismo su cui gira tutto il resto: e'
   derivata dal giocatore e da quanti confronti avete gia' avuto, cosi' due carriere diverse hanno
   ritmi diversi ma la STESSA carriera si comporta sempre allo stesso modo.
   E non si parla mai appena firmato: dopo l'incontro d'ingaggio servono almeno otto settimane
   prima che «come stai?» abbia senso. */
/* [giro 409 · PO-675, parole del PO 26/11 «Dopo che mi sono trasferito in un club, la gente non può chiedermi se sto bene in
   quel club, è troppo prematuro»] IL GRADIMENTO SI CHIEDE SOLO A CHI NEL CLUB CI HA VISSUTO. Misurato prima (dopo-trasferimento-409,
   braccio rosso): con un procuratore che non ti sentiva da mesi «Dimmi sinceramente: sei felice qui?» arrivava UNA settimana dopo la
   firma, e «Come ti trovi a {club}?» / «Ti mancano i vecchi tempi? — Sì, ma sono felice qui» erano in palio dalla settimana stessa.
   Regola: nessuna domanda sul gradimento del club prima di 10 settimane nel club nuovo E 6 partite giocate con lui (circa meta' del
   girone d'andata: 13-14 giornate in 19 settimane); a 16 settimane (quattro mesi, la cadenza minima del confronto) si sblocca comunque,
   perche' un infortunio lungo non deve spegnere il procuratore per sempre. L'arrivo e' `clubArrivo409` {id,s,w}, timbrato da
   CareerApp quando cambia `club.id` (un solo punto per tutti i percorsi: offerta, prestito e rientro, passaggio pro). Campo opzionale
   e additivo: nessun SAVE bump; un salvataggio senza timbro e' «arrivo sconosciuto» = nessun freno, salvo che lo storico dica che il
   club e' cambiato in questa stagione (ultima riga di `history` con un altro club: arrivo a settimana 1, il limite piu' indulgente).
   Rosso __CPM_NO_G409: la regola non frena niente (comportamento di prima). */
const GRAD409={sett:10,partite:6,tetto:16};
function _no409(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G409;}catch(_e){return false;}}
function arrivoClub409(p){const _p=p||{};const c=_p.club;if(!c||!c.id)return null;
  const a=_p.clubArrivo409;if(a&&a.id===c.id)return(+a.s>0)?{s:+a.s,w:+a.w||1}:null;
  return null;}
function timbroArrivo409(p){/* cosa scrivere quando club.id non coincide col timbro (null = niente da scrivere) */
  const _p=p||{};const c=_p.club;if(!c||!c.id)return null;const a=_p.clubArrivo409;if(a&&a.id===c.id)return null;
  const S=+_p.season||1,W=+_p.week||1;
  if(a)return{id:c.id,s:S,w:W};/* cambio di club visto dal vivo */
  const h=_p.history||[];const u=h[h.length-1];/* salvataggio senza timbro: lo storico basta a dire «e' cambiato in questa stagione»? */
  if(u&&u.clubId&&u.clubId!==c.id&&(+u.season||0)>=S-1)return{id:c.id,s:S,w:1};
  return{id:c.id,s:0,w:0};/* arrivo sconosciuto: nessun freno */}
function gradimento409(p){const _p=p||{};const a=arrivoClub409(_p);
  if(!a)return{ok:true,sett:null,partite:null};
  const S=+_p.season||1,W=+_p.week||1;const sett=(S-a.s)*38+(W-a.w);
  const partite=(_p.matchHistory||[]).filter(m=>m&&m.rating!=null&&((+m.season||0)-a.s)*38+((+m.week||0)-a.w)>0).length;
  const ok=_no409()||sett>=GRAD409.tetto||(sett>=GRAD409.sett&&partite>=GRAD409.partite);
  return{ok,sett,partite};}
function gradimentoOk409(p){try{return gradimento409(p).ok;}catch(_e){return true;}}
if(typeof window!=='undefined'){window.gradimento409=gradimento409;window.timbroArrivo409=timbroArrivo409;window.GRAD409=GRAD409;
  window.__CPM_Q409=()=>({iv:INTERVIEW_QS,ev:WEEKLY_IMPULSES});/* sola lettura e pigra (le tabelle nascono piu' avanti), per il guardiano dopo-trasferimento-409 */}

function agentCheckinDue(p){
  const _p=p||{};const ag=_p.agent;
  if(!_p.hasAgent||!ag)return{due:false,att:0};
  if(!gradimentoOk409(_p))return{due:false,att:0,attesa409:true};/* [giro 409] troppo presto nel club nuovo */
  if((_p.proStatus||"u18")!=="pro")return{due:false,att:0};
  const s0=+_p.season||1,w0=+_p.week||1;
  const lc=ag.lastCheckin||ag.since||{s:s0,w:w0};
  const dw=(s0-(+lc.s||s0))*38+(w0-(+lc.w||w0));
  const since=(s0-(+((ag.since||{}).s)||s0))*38+(w0-(+((ag.since||{}).w)||w0));
  if(since<8)return{due:false,att:dw};/* appena firmato non si chiede «come stai» */
  let att=16;
  try{att=16+(Math.abs(hashStr((_p.name||"x")+"|ci|"+((ag.memory&&ag.memory.note&&ag.memory.note.length)||0)))%5);}catch(_e){att=18;}
  /* [7.438.0 collaudo PO «il tempismo e' corretto? me lo chiede quasi sempre a mercato chiuso»]
     la domanda «sei felice qui? / guardiamoci intorno» ha senso quando il mercato la può
     RACCOGLIERE: maturata la cadenza, il colloquio si tiene fino alla prima finestra utile
     (W1-5 estiva · W19-23 invernale — le stesse del giornalista di mercato). E a un giocatore
     che ha ANNUNCIATO il ritiro il procuratore non propone piu' trasferimenti. */
  const _mw438=(w0<=5)||(w0>=19&&w0<=23);
  if(_p.retireAnnounced===s0)return{due:false,att,dw};
  return{due:dw>=att&&(_mw438||dw>=att+8),att,dw};/* si aspetta la finestra, ma mai piu' di 8 settimane: il colloquio non e' SOLO mercato */
}

/* Le quattro risposte, e soprattutto CIO' CHE FANNO. La direttiva chiede conseguenze reali: qui
   non nascono meccaniche nuove — si accendono quelle che il gioco ha gia'. `cerca_offerte` e'
   l'incarico che esiste dal 7.29 e che alza del 15% la probabilita' d'offerta; `transferListed` e'
   il flag che il mercato gia' legge. Il procuratore non inventa un mercato suo: usa quello vero. */
const AGENT_CHECKIN_OPTS=[
  {id:"felice", label:"Sto benissimo qui.",                       eff:{morale:4,rapport:5,nota:"restare"}},
  {id:"ruolo",  label:"Sto bene, ma vorrei sentirmi più importante.", eff:{rapport:4,nota:"ruolo"}},
  {id:"guardo", label:"Credo sia il momento di guardarci intorno.",    eff:{rapport:2,nota:"esplora",task:"cerca_offerte"}},
  {id:"via",    label:"Voglio cambiare completamente aria.",           eff:{rapport:1,morale:-2,nota:"partire",task:"cerca_offerte",listed:true}},
];
/* [giro 2057 · PO-2284, coordinatore 24/12 «eventi e dialoghi fuori dal campo su tre stagioni»] MISURATO (carriera vera di 3 stagioni,
   misura-racconti-1480 + misura-ripetizioni-1981): il confronto col procuratore torna 5 volte e le quattro risposte (e le sue
   repliche) erano identiche ogni volta. Ora ruotano con l'apertura del giro 1981 (stesso indice), stesso senso e stessi effetti:
   la scelta resta la stessa, cambia come la dici. La prima forma della risposta «felice» comincia sempre con «Sto benissimo qui.».
   Rosso __CPM_NO_G2057. */
const ALT_OPTS2057={
  felice:["Sto benissimo qui.","Sto benissimo qui. Non cambierei niente.","Sto benissimo qui. Mi sento a casa.","Sto benissimo qui. Per me si resta."],
  ruolo:["Sto bene, ma vorrei sentirmi più importante.","Mi trovo bene, però voglio contare di più.","Qui sto bene, ma mi manca un ruolo più centrale.","Va bene così, ma vorrei pesare di più in squadra."],
  guardo:["Credo sia il momento di guardarci intorno.","Forse è ora di sentire cosa c'è in giro.","Non chiudo nessuna porta: guardiamoci intorno.","Vediamo chi si fa avanti, senza fretta."],
  via:["Voglio cambiare completamente aria.","Ho bisogno di andare via, di ripartire altrove.","È ora di cambiare squadra, senza dubbi.","Voglio una piazza nuova, il prima possibile."],
};
const ALT_REPLY2057={
  felice:["Mi fa piacere sentirlo. Allora non ho fretta di muovermi: si costruisce da qui.","Bene così. Teniamo la barra dritta e facciamo crescere il tuo valore qui.","È la risposta che speravo. Resto vigile, ma niente telefonate per ora.","Allora si lavora qui. Se cambia qualcosa, me lo dici tu per primo."],
  ruolo:["Questo è un discorso che posso fare io, e lo farò. Il campo devi guadagnartelo, ma qualcuno deve anche ricordarglielo.","Ne parlo io con la società. Tu continua a dare tutto in allenamento: il resto lo porto io sul tavolo.","Lo farò presente, con i modi giusti. Lo spazio si conquista, ma va anche chiesto.","Ci penso io a farlo sapere. Tu fatti trovare pronto quando arriva l'occasione."],
  guardo:["Va bene. Giro il tuo nome con discrezione e vediamo chi si muove — senza forzare niente.","D'accordo. Qualche telefonata discreta e vediamo che aria tira.","Ricevuto. Ascolto il mercato in silenzio e ti porto solo cose serie.","Va bene: comincio a sondare, senza far rumore."],
  via:["Ricevuto. Da adesso lavoro perché tu abbia una scelta vera davanti, non la prima che capita.","Chiaro. Mi muovo da subito, ma voglio portarti una destinazione giusta, non una qualsiasi.","Capito. Da oggi cerco la strada per farti partire, e bene.","D'accordo. Lavoro per portarti via, ma alle condizioni giuste."],
};
function agentReply2057(id,p,ag){try{if(typeof window!=="undefined"&&window.__CPM_NO_G2057)return AGENT_CHECKIN_REPLY[id];const q=agentCheckinAsk(p,ag);const L=ALT_REPLY2057[id];return (L&&L[(q.n2057|0)%L.length])||AGENT_CHECKIN_REPLY[id];}catch(_e){return AGENT_CHECKIN_REPLY[id];}}
const AGENT_CHECKIN_REPLY={
  felice:"Mi fa piacere sentirlo. Allora non ho fretta di muovermi: si costruisce da qui.",
  ruolo:"Questo è un discorso che posso fare io, e lo farò. Il campo devi guadagnartelo, ma qualcuno deve anche ricordarglielo.",
  guardo:"Va bene. Giro il tuo nome con discrezione e vediamo chi si muove — senza forzare niente.",
  via:"Ricevuto. Da adesso lavoro perché tu abbia una scelta vera davanti, non la prima che capita.",
};

/* La domanda non e' mai generica: parte da cio' che il procuratore VEDE (i temi di `agentAdvice`,
   che leggono minuti, fiducia del mister, morale, contratto) e, se l'Eroe gli ha detto qualcosa,
   glielo ricorda (§5). E' li' che «mi conosce» smette di essere una promessa. */
function agentCheckinAsk(p,ag){
  const _p=p||{};const a=ag||_p.agent||null;
  const adv=(typeof agentAdvice==="function")?agentAdvice(_p,a):{temi:[],amb:[]};
  const amb=(adv.amb&&adv.amb[0])||null;
  const AMB_TXT={champions:t1665("vincere la Champions Cup","vincere la Champions"),trofei:"vincere qualcosa di importante",soldi:"guadagnare il più possibile",
    titolare:"giocare sempre",crescita:"diventare più forte",fama:"farti un nome",nazionale:"vestire la maglia della Nazionale",
    estero:"provare un campionato straniero",fedelta:"restare legato a questo club"};
  const ricordo=amb?`Mi avevi detto che quello che volevi era ${AMB_TXT[amb]||"qualcosa di importante"}.`:null;
  let lettura="Ti seguo da un po' e volevo sentire la tua, prima di muovermi.";
  /* [giro 1917 · PO-2144] da infortunato il procuratore diceva «Ti vedo bene, e la squadra gira» (carriera vera, stop di 14 settimane,
     6 ancora da fare): fermo, prima viene il rientro. Rosso window.__CPM_NO_G1917. */
  const _inf1917=!!(_p.injured||(_p.injury&&(_p.injury.weeksRemaining|0)>0))&&!(typeof window!=="undefined"&&window.__CPM_NO_G1917);
  if(_inf1917)lettura="Prima pensiamo a rimetterti in piedi: del mercato parliamo quando sei di nuovo in campo.";
  else   if(adv.temi.indexOf("spazio")>=0)lettura="Secondo me il problema non è il tuo rendimento: è che non stai ricevendo lo spazio che meriti.";
  else if(adv.temi.indexOf("rendimento")>=0)lettura="I numeri non stanno arrivando come speravamo. Non è un dramma, ma va detto.";
  else if(adv.temi.indexOf("scadenza")>=0)lettura="Il tuo contratto si avvicina alla fine, e queste sono le settimane in cui si decide.";
  else if(adv.temi.indexOf("stipendio")>=0)lettura="Il tuo contratto non rispecchia più il giocatore che sei diventato.";
  else if(adv.temi.indexOf("morale")>=0)lettura="Ti vedo giù. Prima di parlare di mercato voglio capire da cosa dipende.";
  else if(adv.verso==="restare"&&fatica3095(_p))lettura="La squadra fa fatica, tu no. Non avrei fretta di muovermi.";
  else if(adv.verso==="restare")lettura="Ti vedo bene, e la squadra gira. Non avrei fretta di muovermi.";
  /* [giro 1981 · PO-2208, coordinatore 24/12 «ripetizioni»] il confronto col procuratore torna ogni ~18 settimane e apriva sempre con le
     stesse due frasi (3 carriere x 3 stagioni: 15 volte identiche). Ora apertura e domanda girano su quattro varianti nello stesso tono,
     una diversa a ogni confronto (la settimana del confronto cambia gruppo di 13). Risposte, effetti e lettura invariati. Rosso __CPM_NO_G1981. */
  const _n1981=(typeof window!=="undefined"&&window.__CPM_NO_G1981)?0:(((_p.season||1)-1)*3+Math.floor((_p.week||1)/13)+((typeof hashStr==="function")?Math.abs(hashStr(String((a&&a.name)||"ag"))):0))%4;
  const _AP1981=["Abbiamo fatto parecchia strada negli ultimi mesi.","Volevo fare il punto con te, con calma.","Ci sentiamo spesso, ma oggi voglio parlarti per bene.","Prima di fare qualsiasi telefonata voglio sentire te."];
  const _DO1981=["Dimmi sinceramente: sei felice qui?","Parliamoci chiaro: qui stai bene?","Te lo chiedo senza giri di parole: sei contento qui?","Una domanda sola, e voglio la verità: qui ti trovi bene?"];
  /* [giro 2057] anche la lettura del procuratore ha piu' forme per lo stesso tema (stipendio: 4 volte identica in 3 stagioni) */
  if(!(typeof window!=="undefined"&&window.__CPM_NO_G2057)){const LT={
    "Il tuo contratto non rispecchia più il giocatore che sei diventato.":["Il tuo contratto non rispecchia più il giocatore che sei diventato.","Guadagni come il giocatore di due anni fa: non sei più quello.","Il tuo ingaggio è rimasto indietro rispetto a quello che dai in campo.","Sul contratto sei sottovalutato, e lo sanno tutti."],
    "Ti vedo bene, e la squadra gira. Non avrei fretta di muovermi.":["Ti vedo bene, e la squadra gira. Non avrei fretta di muovermi.","Le cose vanno bene, a te e alla squadra: non c'è motivo di correre.","Stai facendo bene e il gruppo ti segue. Io starei tranquillo.","Il momento è buono, per te e per il club. Nessuna fretta."],
    "Ti seguo da un po' e volevo sentire la tua, prima di muovermi.":["Ti seguo da un po' e volevo sentire la tua, prima di muovermi.","Prima di qualsiasi mossa voglio capire cosa pensi tu.","Non faccio niente senza sentirti: dimmi tu come la vedi.","Ho delle idee, ma prima voglio la tua opinione."]};
    const _L=LT[lettura];if(_L)lettura=_L[_n1981%_L.length];}
  return{apertura:_AP1981[_n1981],ricordo,lettura,
    domanda:_DO1981[_n1981],opzioni:(typeof window!=="undefined"&&window.__CPM_NO_G2057)?AGENT_CHECKIN_OPTS:AGENT_CHECKIN_OPTS.map(o=>({...o,label:(ALT_OPTS2057[o.id]||[o.label])[_n1981%((ALT_OPTS2057[o.id]||[1]).length)]||o.label})),n2057:_n1981,temi:adv.temi};
}

/* L'esito, puro: dalla scelta ai campi da scrivere. Chi chiama applica — cosi' la regola e'
   testabile in node e l'UI non contiene logica di gioco. */
function agentCheckinApply(p,optId){
  const _p=p||{};const o=AGENT_CHECKIN_OPTS.find(x=>x.id===optId);
  if(!o||!_p.agent)return{};
  const e=o.eff||{};
  const ag={..._p.agent,rapport:Math.max(0,Math.min(100,(+_p.agent.rapport||50)+(e.rapport||0))),
    lastCheckin:{s:_p.season||1,w:_p.week||1}};
  if(typeof agentRemember==="function"&&e.nota)ag.memory=agentRemember(_p.agent.memory,{k:"decisione",v:e.nota,s:_p.season||1,w:_p.week||1});
  const out={agent:ag};
  if(e.morale)out.morale=Math.max(0,Math.min(100,(+_p.morale||70)+e.morale));
  if(e.task)out.agentTask=e.task;/* incarico ESISTENTE: alza del 15% la probabilita' d'offerta */
  if(e.listed)out.transferListed=true;/* flag ESISTENTE letto dal mercato */
  return out;
}
if(typeof window!=='undefined'){window.agentCheckinDue=agentCheckinDue;window.agentCheckinAsk=agentCheckinAsk;
  window.agentCheckinApply=agentCheckinApply;window.AGENT_CHECKIN_OPTS=AGENT_CHECKIN_OPTS;window.AGENT_CHECKIN_REPLY=AGENT_CHECKIN_REPLY;window.agentReply2057=agentReply2057;}

/* [Voce nuova · richiesta PO 14/12 «All'agente devo poter chiedere se fattibile di andare a giocare nella squadra del cuore» + 11/12
   «potrebbe essere interessante anche mettere voglio fare un'esperienza all'estero, se sì dove, prova a cercarmi qualche squadra»]
   CHIEDI AL PROCURATORE. Due domande che parti TU (il confronto 7.377 lo apre lui ogni 4-5 mesi): la squadra del cuore e l'estero.
   Niente secondo mercato: il procuratore VALUTA con le regole che il mercato usa gia' (transferCredibility: livello, stagioni,
   presenze contro prestigio del club) piu' una stima delle casse del club contro il tuo valore di mercato, e quando dice «si'»
   l'offerta nasce da generateTransferOffer (stesso stipendio, tipo e minuti delle offerte di sempre) con la pista `forza` sul club
   scelto. Il contatto si fa solo a mercato aperto e una volta per finestra (windowOfferUsed, come «Fai girare il nome»); a mercato
   chiuso resta una PISTA (`pistaAgente` {tipo,id,lg,s,w}) e il tasto «Avvia il contatto» compare quando la finestra apre.
   La squadra del cuore la da' `cuore2280` (giro 2280): `cuoreClub` (id di CLUBS) e' quella che hai cambiato tu. Campi opzionali e additivi:
   nessun SAVE bump. Rosso window.__CPM_NO_GCUORE: niente domande, niente pista forzata (comportamento di prima). */
function _noCuore(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_GCUORE;}catch(_e){return false;}}
function mercatoApertoAg(p){const w=(p&&p.week)||1;return(w>=1&&w<=5)||(w>=19&&w<=23);}
function prossimaFinestraAg(p){const w=(p&&p.week)||1;if(mercatoApertoAg(p)&&!(p&&p.windowOfferUsed))return"adesso";
  return(w<19)?"a gennaio, quando apre il mercato invernale (settimana 19)":"in estate, all'apertura del mercato della prossima stagione";}
/* casse del club, stima in milioni: 90 → ~137 · 75 → ~65 · 60 → ~23 · 45 → ~4 (stessa scala di calcMarketValue: OVR 75 ≈ 12M, 85 ≈ 39M) */
function cassaClubAg(c){const pp=Math.max(30,(c&&c.p)||60);return Math.round(Math.pow((pp-30)/10,2.6)*1.3*10)/10;}
function _scadeAg(p){const c=(p&&p.contract)||{};if(p&&p.contractExpired)return true;
  if(c.expiresAtSeason!=null)return c.expiresAtSeason-((p.season)||1)<=0;return c.duration!=null?(+c.duration<=1):false;}
/* [giro 2387 · PO-2614] UNA PAROLA SOLA. Misurato giocando estate e inverno con tutte le novita' insieme (prova-2387): firmavi «a vita» e la
   settimana dopo il procuratore diceva «se non giochi, andiamo via», quella dopo «vuoi giocare nella squadra del cuore?»; la pista e la
   ricerca di offerte aperte prima restavano aperte; dopo «Resto e mi gioco il posto» arrivava lo stesso la domanda sul cuore.
   Ora: chi ha detto al procuratore o al mister di voler restare (volonta769) non riceve da lui proposte di andarsene; un no a un club
   qualunque non e' un no alla squadra del cuore. Nella stagione della firma il procuratore non avvia contatti neanche se glieli chiedi
   tu; dalla stagione dopo si'. Rosso window.__CPM_NO_G2387. */
function _no2387(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2387;}catch(_e){return false;}}
function vuoleRestare2387(p){if(_no2387())return false;const v=volonta769(p);
  return!!v&&v.v==="restare"&&(v.f==="vita"||v.f==="agente"||v.f==="procuratore"||v.f==="wi_prestito_inverno"||/^mister/.test(v.f||""));}
function firmaFresca2387(p){const v=p&&p.vita2384;return!_no2387()&&!!v&&!!p.club&&v.id===p.club.id&&v.s===(p.season||1);}
/* [giro 2280 · PO-2507, Antonio 26/12 «L'agente deve già conoscere la mia squadra del cuore»] UNA SOLA FONTE, e nessuno te la chiede piu'.
   Il «Club dei sogni» della creazione (`dreamClub`) esisteva gia', ma il procuratore non lo guardava e chiedeva da capo. Ordine:
   1) `cuoreClub`, cambiata da te nel profilo o parlandone col procuratore; 2) `dreamClub`, scelta alla creazione; 3) il club del padre, nella
   carriera del figlio (giro 850); 4) il club dove sei cresciuto (prima riga della storia, altrimenti quello di oggi). Pura, niente di
   nuovo nel salvataggio. fonte: "tua" (1-2) | "padre" | "cresciuto". Rosso window.__CPM_NO_G2280: conosce solo `cuoreClub`, com'era. */
function cuore2280(p){
  if(typeof CLUBS==="undefined")return null;const _p=p||{};
  const trova=(id,n)=>(id||n)?CLUBS.find(c=>!c.isU18&&(c.id===id||(!id&&c.n===n)))||null:null;
  const di=(club,fonte)=>club?{club,fonte}:null;
  const tua=di(trova(_p.cuoreClub),"tua");
  if(tua||(typeof window!=="undefined"&&window.__CPM_NO_G2280))return tua;
  const d=_p.dreamClub||{},f=(_p.famiglia&&_p.famiglia.padre)||{},h=(_p.history||[]).find(x=>x&&x.clubId)||{};
  return di(trova(d.id,d.n),"tua")||di(trova((f.ultimoClub&&f.ultimoClub.id)||f.vivaioId),"padre")||di(trova(h.clubId)||trova(_p.club&&_p.club.id),"cresciuto");}
/* cambiarla: una scrittura sola, cosi' procuratore, profilo, offerte e notizie dicono lo stesso club. Il «no» e la pista
   valevano per quella di prima */
function cambiaCuore2280(p,id){const c=CLUBS.find(x=>x.id===id);if(!c)return p;const q=cuore2280(p),altra=!q||q.club.id!==c.id;
  return{...p,cuoreClub:c.id,dreamClub:c,...(altra?{cuoreChiesto:null,...(p.pistaAgente&&p.pistaAgente.tipo==="cuore"?{pistaAgente:null}:{})}:{})};}
const LEGAME2280={tua:"la squadra che tifavi da bambino",padre:"la squadra di tuo padre",cresciuto:"la squadra dove sei cresciuto"};
function valutaClubAgente(p,clubId){
  const _p=p||{};const club=(typeof CLUBS!=="undefined")?CLUBS.find(c=>c.id===clubId):null;
  if(!club)return{esito:"no",testo:"Non conosco questo club."};
  const cur=_p.club||{};const curP=+cur.p||60;const ovr=+_p.ovr||60;const S=+_p.season||1;const M=+_p.totalMatches||0;
  const out={club,esito:"no",testo:"",ovrServe:null};
  if(cur.id===club.id){out.esito="gia";out.testo=`Ci giochi già, ${artClub1426(club.n,"in")}. Goditela: è una cosa che capita a pochi.`;return out;}
  if(firmaFresca2387(_p)){out.testo=`Hai appena firmato per restare ${artClub1426(cur.n||"questo club","in")} a vita. Quest'anno non chiamo nessuno: la parola vale più di un'offerta.`;return out;}
  if((_p.proStatus||"u18")!=="pro"){out.testo="Prima devi diventare professionista. In Primavera il mercato lo decide il campo, non io.";return out;}
  if(_p.loan){out.testo="Sei in prestito: finché non rientri al club madre non posso trattare con nessuno.";return out;}
  if(_p.retireAnnounced===S){out.testo="Hai annunciato il ritiro: nessun club ingaggia chi a fine stagione appende gli scarpini.";return out;}
  try{if(typeof statoPausa913==="function"&&statoPausa913(_p)==="ferma"){out.testo="Quest'anno hai scelto di fermarti: se ne riparla alla prossima stagione.";return out;}}catch(_e){}
  const cred=transferCredibility(ovr,S,M,club.p,curP);
  if(!cred){
    let o2=null;for(let o=ovr+1;o<=99;o++){if(transferCredibility(o,S,M,club.p,curP)){o2=o;break;}}
    out.esito="nonora";out.ovrServe=o2;
    out.testo=o2?`Oggi ${artClub1426(club.n,"")} non ti prende: è un club di prestigio ${club.p} e cerca giocatori più pronti. Quando arrivi intorno a ${o2} di valutazione, la chiamata la faccio io.`
      :`Oggi ${artClub1426(club.n,"")} non ti prende: vogliono vederti ancora qualche stagione tra i professionisti. Continua così e ci riproviamo.`;
    return out;}
  const val=+_p.value||0,cassa=cassaClubAg(club);
  if(!_scadeAg(_p)&&val>cassa){
    out.esito="nonora";out.costo=true;
    out.testo=`Il livello ce l'hai, ma il tuo cartellino (circa ${val.toFixed(1)} milioni) è troppo per le casse ${artClub1426(club.n,"di")} (circa ${cassa} milioni). Diventa possibile quando il contratto va in scadenza: a parametro zero ti prendono volentieri.`;
    return out;}
  out.esito="si";
  const giu=club.p<=curP-8;const quando=prossimaFinestraAg(_p);
  out.ora=quando==="adesso";
  out.testo=`Si può fare. ${cap1426(artClub1426(club.n,""))} ha il livello giusto per te${giu?": è un passo indietro sportivo, ma se è quello che vuoi ha senso":""}.`
    +(out.ora?" Il mercato è aperto: li chiamo adesso.":` Li chiamo ${quando}.`);
  return out;}
/* i campionati esteri: le prime divisioni con una bandiera diversa da quella del tuo club (le seconde restano il ripiego delle proposte) */
function legheEsteroAg(p){
  if(typeof CLUBS==="undefined")return[];const nat=(p&&p.club&&p.club.nat)||null;
  const sec=new Set((typeof LEAGUE_PAIRS!=="undefined"?LEAGUE_PAIRS:[]).map(x=>x[1]));
  const by={};CLUBS.forEach(c=>{if(!c||!c.lg||c.isU18||sec.has(c.lg))return;(by[c.lg]=by[c.lg]||{lg:c.lg,nat:c.nat,n:0,pt:0});by[c.lg].n++;by[c.lg].pt+=(+c.p||60);});
  return Object.values(by).filter(l=>l.nat!==nat).map(l=>({lg:l.lg,nat:l.nat,n:l.n,pMedio:Math.round(l.pt/l.n)})).sort((a,b)=>b.pMedio-a.pMedio);}
function proposteEsteroAg(p,lg,max){
  const N=max||3;if(typeof CLUBS==="undefined")return[];const curP=+((p&&p.club&&p.club.p)||60);
  const pair=(typeof LEAGUE_PAIRS!=="undefined"?LEAGUE_PAIRS:[]).find(x=>x[0]===lg);
  const voto=(c)=>{const v=valutaClubAgente(p,c.id);return{club:c,v,ord:(v.esito==="si"?0:1)*1000+Math.abs((+c.p||60)-(curP+3))};};
  const top=CLUBS.filter(c=>c.lg===lg&&!c.isU18&&c.id!==((p&&p.club&&p.club.id)||"")).map(voto).sort((a,b)=>a.ord-b.ord);
  let r=top.slice(0,N);
  if(pair&&!r.some(x=>x.v.esito==="si")){const sec=CLUBS.filter(c=>c.lg===pair[1]&&!c.isU18).map(voto).filter(x=>x.v.esito==="si").sort((a,b)=>a.ord-b.ord);
    if(sec.length)r=sec.slice(0,N);}
  return r.map(x=>({club:x.club,esito:x.v.esito,testo:x.v.testo}));}
/* [giro 1007 · PO-1165, «Quella + le idee piu' semplici»] DUE IDEE DEL RAPPORTO agente-cuore, le piu' semplici, sulle stesse regole.
   1) «Voglio giocare le coppe europee»: club che oggi stanno in zona Europa nel loro campionato. Il tuo campionato si legge dalla
      classifica VERA (p.standings, appena c'e' una giornata giocata); gli altri campionati il gioco non li simula giornata per giornata,
      quindi il procuratore li ordina per prestigio del club (con lo spostamento di prestigio della carriera, clubPrestigeShifts) — e lo
      DICE («di solito», non «sono qualificati»). Quanti posti: postiEuropa530 (la regola unica del rollover); che coppa: coppaPerPosto763.
   2) «Torno a casa»: dai 30 anni, se la squadra del cuore e' un'altra, il procuratore la propone lui (riga nel riquadro + tasto che apre la
      stessa valutazione). Quale sia lo sa gia' (cuore2280). Niente contratto nuovo: il contatto e' quello di sempre.
   Rosso window.__CPM_NO_G1007: niente terzo tasto, niente proposta di ritorno (com'era). */
function _no1007(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1007;}catch(_e){return false;}}
function zonaEuropaAg(p,lg){
  if(typeof CLUBS==="undefined")return[];const n=(typeof postiEuropa530==="function")?postiEuropa530(lg):0;if(!n)return[];
  const sh=(p&&p.clubPrestigeShifts)||{};const ov=(p&&p.leagueOverrides)||{};
  const della=CLUBS.filter(c=>c&&!c.isU18&&((ov[c.id]||c.lg)===lg));
  const mia=p&&p.club&&(ov[p.club.id]||p.club.lg)===lg;const st=(p&&p.standings)||[];
  let ord=null,vera=false;
  if(mia&&st.some(r=>r&&(r.played|0)>0)){
    const ids=ordinaClassifica259(st.slice(),(a,b)=>(b.pts-a.pts)||((b.gf-b.ga)-(a.gf-a.ga))||((b.gf|0)-(a.gf|0)))/* [giro 1207 · classifica-259] la funzione unica della classifica */.map(r=>r.id||r.n);
    ord=ids.map(id=>della.find(c=>c.id===id||c.n===id)).filter(Boolean);vera=ord.length>=n;}
  if(!vera)ord=della.slice().sort((a,b)=>((+b.p||60)+(sh[b.id]||0))-((+a.p||60)+(sh[a.id]||0))||a.n.localeCompare(b.n));
  return ord.slice(0,n).map((c,i)=>({club:c,pos:i+1,coppa:(typeof coppaPerPosto763==="function")?coppaPerPosto763(lg,i):"UCL",vera}));}
function proposteEuropaAg(p,max){
  if(_no1007()||typeof CLUBS==="undefined")return[];const N=max||3;const curP=+((p&&p.club&&p.club.p)||60);const cid=(p&&p.club&&p.club.id)||"";
  const lgs=[...new Set(CLUBS.filter(c=>c&&!c.isU18&&c.lg).map(c=>c.lg))];
  const tutti=[];lgs.forEach(lg=>zonaEuropaAg(p,lg).forEach(z=>{if(z.club.id!==cid)tutti.push(z);}));
  const vot=tutti.map(z=>{const v=valutaClubAgente(p,z.club.id);return{...z,esito:v.esito,testo:v.testo,ord:(v.esito==="si"?0:1)*1000+(z.coppa==="UCL"?0:z.coppa==="UEL"?1:2)*4+Math.abs((+z.club.p||60)-(curP+3))/10};});
  vot.sort((a,b)=>a.ord-b.ord||a.club.n.localeCompare(b.club.n));
  return vot.slice(0,N).map(z=>({club:z.club,esito:z.esito,testo:z.testo,coppa:z.coppa,pos:z.pos,vera:z.vera}));}
function ritornoAg(p){
  if(_no1007()||_noCuore())return null;const _p=p||{};
  if((_p.proStatus||"u18")!=="pro"||(+_p.age||0)<30||_p.loan||!_p.hasAgent)return null;
  const q=cuore2280(_p),cuore=q&&q.club;
  if(!cuore||(_p.club&&_p.club.id===cuore.id))return null;
  return{tipo:"cuore",club:cuore,testo:`Hai ${_p.age} anni. Se un giorno vuoi chiudere ${artClub1426(cuore.n,"in")}, ${LEGAME2280[q.fonte]}, è il momento di parlarne.`};}
/* [giro 2383 · PO-2610] «FAMMI GIOCARE DI PIU'». Chi e' riserva (o fuori rosa) chiede al procuratore un prestito in un club dove sarebbe
   titolare. Il prestito per giocare esisteva solo come opportunita' che arriva a caso (wi_prestito_inverno, cm_lotta_prestito_giocare).
   Nessun mercato nuovo: l'offerta nasce da generateTransferOffer (tipo prestito, minuti da titolare, stipendio e bonus del giro 351), una
   per finestra (windowOfferUsed); a mercato chiuso resta la pista di sempre (`pistaAgente.tipo`="prestito"). «Titolare» non e' una parola:
   si chiede a calcCoachDecision, la regola che sceglie davvero la formazione, quante gare di una stagione partiresti dall'inizio in quel
   club col ruolo che l'offerta ti da' (fiducia 74, giro 94). Il cartellino non conta: e' un prestito. Chi e' in rotazione o titolare non
   va in prestito (regola del giro 351). Rosso window.__CPM_NO_G2383: niente tasto e niente prestito mirato. */
function _no2383(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2383;}catch(_e){return false;}}
function ruoloGioca2383(p){const r=(p&&p.squadRole)||"rotazione";return(r==="riserva"||r==="primavera")?"riserva":r==="rotazione"?"rotazione":"titolare";}
function quotaTitolare2383(p,club){
  const q={...p,club,coachTrust:74,squadRole:"titolare",matchHistory:[],calendar:[],form:70,fatigue:25};let n=0;
  for(let w=1;w<=38;w++)if(calcCoachDecision({...q,week:w},5,()=>0.5).status==="starter")n++;
  return n/38;}
function valutaPrestitoAg2383(p,clubId){
  const _p=p||{},v=valutaClubAgente(_p,clubId);if(!v.club||v.esito==="no"||v.esito==="gia")return v;
  const club=v.club,out={club,esito:"no",testo:"",ovrServe:null},ruolo=ruoloGioca2383(_p);
  if(_p.contractExpired){out.testo="Sei svincolato: un prestito non si può fare, ci serve un contratto vero.";return out;}
  if(ruolo==="titolare"){out.testo="Qui giochi già titolare: un prestito ti farebbe fare un passo indietro.";return out;}
  if(ruolo==="rotazione"){out.testo="Qui giochi già a rotazione, e un club non presta chi gli serve. Il posto te lo prendi in campo, oppure chiediamo la cessione.";return out;}
  if(_p.injured||(_p.injury&&(_p.injury.weeksRemaining|0)>0)){out.testo="Prima torna in campo: nessuno prende in prestito un giocatore infortunato.";return out;}
  if(_scadeAg(_p)){out.testo="Il tuo contratto è in scadenza: per un prestito il club vuole prima il rinnovo. Sistemiamo quello e poi si parte.";return out;}
  if((+club.p||60)>((_p.club&&+_p.club.p)||60)-3||quotaTitolare2383(_p,club)<0.6){out.esito="nonora";
    out.testo=`${cap1426(artClub1426(club.n,"in"))} oggi non ti posso garantire il posto: rischieresti un'altra panchina.`;return out;}
  out.esito="si";const quando=prossimaFinestraAg(_p);out.ora=quando==="adesso";
  out.quota=quotaTitolare2383(_p,club);
  out.testo=`${cap1426(artClub1426(club.n,"in"))} parti titolare. Vai in prestito fino a fine stagione, poi torni ${artClub1426((_p.club&&_p.club.n)||"nel tuo club","a")}.`
    +(out.ora?" Il mercato è aperto: li chiamo adesso.":` Li chiamo ${quando}.`);
  return out;}
/* i club piu' forti dove partiresti titolare, prima quelli del tuo Paese; lo sparpaglio cambia di stagione, non a ogni apertura */
function propostePrestitoAg2383(p,max){
  if(_no2383()||typeof CLUBS==="undefined"||ruoloGioca2383(p)!=="riserva")return[];
  const cur=(p&&p.club)||{},ov=(p&&p.leagueOverrides)||{},S=(p&&p.season)||1;
  return CLUBS.filter(c=>c&&!c.isU18&&c.lg&&c.id!==cur.id&&(+c.p||60)>=35&&(+c.p||60)<=(+cur.p||60)-3)
    .map(c=>({club:c,lg:ov[c.id]||c.lg,ord:(+c.p||60)+(c.nat===cur.nat?14:0)+Math.abs(hashStr("prest2383|"+((p&&p.name)||"")+"|"+S+"|"+c.id))%7}))
    .sort((a,b)=>b.ord-a.ord||a.club.n.localeCompare(b.club.n)).slice(0,40)
    .map(x=>({...x,v:valutaPrestitoAg2383(p,x.club.id)})).filter(x=>x.v.esito==="si").slice(0,max||3)
    .map(x=>({club:x.club,lg:x.lg,esito:"si",testo:x.v.testo,quota:x.v.quota}));}
/* [giro 2385 · PO-2612] DUE STAGIONI SENZA GIOCARE. Misurato con gli handler veri (misura-2385): un professionista di 19 anni in un
   grande club con fiducia 30 fa 7 e 6 presenze in due stagioni di fila (12 e 9 in un'altra corsa) e nessuno gli propone un'uscita.
   Ora si fa avanti il procuratore: a mercato aperto, dopo due stagioni chiuse nello stesso club con al massimo 12 presenze l'una (una gara su tre), se sei
   ancora riserva o fuori rosa. Propone il prestito (gli stessi club del giro 2383) o la cessione (la lista e il giro di telefonate di
   sempre). E' il confronto col procuratore con un altro tema (`agentCheckin.tema`="panchina"), una volta per stagione. Le stagioni in
   Primavera non contano. `panchina2385` {s,r}: campo opzionale, nessun SAVE bump. Rosso window.__CPM_NO_G2385. */
const PANCHINA2385=12;
function panchinaAgente2385(p){
  if(_no2383()||(typeof window!=="undefined"&&window.__CPM_NO_G2385))return null;
  const _p=p||{},S=+_p.season||1,cid=_p.club&&_p.club.id;
  if((_p.proStatus||"u18")!=="pro"||!_p.hasAgent||!_p.agent||!cid||S<3||ruoloGioca2383(_p)!=="riserva")return null;
  if(_p.loan||_p.contractExpired||_p.injured||(_p.injury&&(_p.injury.weeksRemaining|0)>0)||_p.retireAnnounced===S||_p.transferListed)return null;
  try{if(typeof statoPausa913==="function"&&statoPausa913(_p)==="ferma")return null;}catch(_e){}
  try{if(typeof addio1514==="function"&&addio1514(_p))return null;}catch(_e){}
  if(!mercatoApertoAg(_p)||_p.windowOfferUsed||_p.offerta201)return null;
  if(_p.transferSaga&&!_p.transferSaga.delivered&&_p.transferSaga.season===S)return null;
  if(_p.panchina2385&&_p.panchina2385.s===S)return null;
  if(domandaMinuti2501(_p,"agente"))return null;/* [giro 2501] gliel'hanno gia' chiesto da poco */
  if(vuoleRestare2387(_p)||firmaFresca2387(_p))return null;
  const st=(s)=>(_p.history||[]).filter(h=>h&&+h.season===s);
  let tot=0;for(const s of [S-1,S-2]){const L=st(s);
    if(L.length!==1||L[0].clubId!==cid||/primavera/i.test(L[0].league||"")||(+L[0].matches||0)>PANCHINA2385)return null;tot+=+L[0].matches||0;}
  return{tot,prestiti:propostePrestitoAg2383(_p,3)};}
function panchinaRisposta2385(p,r){
  const _p=p||{},S=_p.season||1,W=_p.week||1;
  return{agentCheckin:{due:false,s:S,w:W},panchina2385:{s:S,r:r||"resto",a:absW154(_p)},...((r||"resto")==="resto"&&!_no2387()?{dich769:{v:"restare",a:absW154(_p),f:"agente"}}:{}),
    ...(_p.agent?{agent:{..._p.agent,rapport:Math.max(0,Math.min(100,(+_p.agent.rapport||50)+3)),lastCheckin:{s:S,w:W}}}:{}),
    ...(r==="cessione"?{transferListed:true,agentTask:"cerca_offerte",windowOfferUsed:true}:{})};}
if(typeof window!=='undefined'){window.panchinaAgente2385=panchinaAgente2385;window.panchinaRisposta2385=panchinaRisposta2385;}
/* [giro 2384 · PO-2611] «VOGLIO RESTARE QUI A VITA». Il contratto simbolo esisteva solo come momento raro proposto dal presidente
   (cm_bandiera_rinnovo_simbolo), e il rinnovo chiesto da te si apre solo nell'ultimo anno. Ora puoi chiederlo tu al procuratore, con la
   regola approvata per PO-433: dai 28 anni o dalla quinta stagione nel club (e almeno due stagioni li': «a vita» non si dice appena
   arrivati), durata 1-3 anni in piu' (durata438: 2 dai 32, 1 dai 34). La cifra e' quella del rinnovo di sempre (propostaRinnovo2384,
   una formula sola, usata anche dalla trattativa), senza rilanci; il club dice di no con le stesse regole del rinnovo. Bonus di
   popolarita' solo la prima volta in quel club; la fiducia del mister no, la decidono i risultati (giro 2099). `vita2384` {id,s}: campo opzionale. Rosso window.__CPM_NO_G2384: niente tasto. */
function _no2384(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2384;}catch(_e){return false;}}
function propostaRinnovo2384(p){
  const role=(typeof calcSquadRole==="function")?calcSquadRole(p):null,trust=p.coachTrust||60;
  const sog=sogliaRifiuto1008(p);/* [giro 1008] coi rapporti molto tesi col presidente il club non tratta gia' sotto 48 */
  const tiepida=role==="riserva"&&trust<52;
  if(trust<sog||tiepida)return{rifiuta:true,pres1008:trust>=40&&sog>40&&!tiepida,baseWage:(p.contract&&p.contract.wage)||0};
  const g=golRinnovo159(p);/* [giro 159 D9] media stagione scorsa + in corso */
  const raw=Math.round(((p.contract&&p.contract.wage)||577)*(g>12?1.18:g>6?1.08:0.97));
  const stima=_ovrToWageWeekly133(p.ovr||65,(p.club&&p.club.p)||60),cap=stima*1.25;
  const min1518=(typeof window!=='undefined'&&window.__CPM_NO_G1518R)?0:Math.round(stima*0.60);/* [giro 1518, scelta Antonio 23/12 «Almeno il 60% della stima»] chi resta nel club rinnova almeno al 60% della stima del procuratore (prima: +3/18% sull'ingaggio, a fine carriera l'8-13% della stima). Tetto (125% della stima) invariato. Rosso __CPM_NO_G1518R */
  return{rifiuta:false,baseWage:Math.round(clamp(Math.max(raw,min1518),500,cap)*stipendio1008(p))};}/* [giro 1008] ±8% dal rapporto col presidente, dichiarato nel riquadro */
function stagioniClub2384(p){const cid=p&&p.club&&(p.club.id||p.club.n);return(((p&&p.fanLegend)||[]).find(f=>f&&f.clubId===cid)||{}).seasons||0;}
function vitaAperta2384(p){
  if(_no2384()||_noCuore()||!p||!p.club||(p.proStatus||"u18")!=="pro"||!p.hasAgent||p.loan||p.retired||p.contractExpired)return false;
  const n=stagioniClub2384(p);return n>=5||((+p.age||0)>=28&&n>=2);}
function valutaVita2384(p){
  const out={esito:"no",testo:""},S=(p&&p.season)||1,club=(p&&p.club)||{};if(!vitaAperta2384(p))return out;
  if(p.retireAnnounced===S){out.testo="Hai già annunciato il ritiro: chiudi qui, da uno di loro. Non serve un'altra firma.";return out;}
  try{if(typeof statoPausa913==="function"&&statoPausa913(p)==="ferma"){out.testo="Quest'anno hai scelto di fermarti: se ne riparla alla prossima stagione.";return out;}}catch(_e){}
  if((p.renewalSeason||0)===S){out.testo="Il contratto l'hai firmato in questa stagione. Lasciamolo respirare, ne riparliamo l'anno prossimo.";return out;}
  const d=(p.contract&&+p.contract.duration)||1;
  if(d>2){out.testo=`Hai ancora ${d} stagioni di contratto: il club non ha fretta. Quando ne restano due, vado io dal presidente.`;return out;}
  const r=propostaRinnovo2384(p);
  if(r.rifiuta){out.testo=r.pres1008?"Il presidente oggi non vuole sentirne parlare: con lui i rapporti sono pessimi. Prima ricuci, poi firmi.":"Il club oggi non è convinto: la fiducia del mister è troppo bassa. Riconquista il posto e torno a bussare.";return out;}
  out.esito="si";out.anni=durata438(p,3);out.wage=r.baseWage;out.netto=nettoFirma155(p,r.baseWage);out.totale=Math.max(1,d)+out.anni;out.prima=!(p.vita2384&&p.vita2384.id===club.id);
  const _g2566=crescita2566(p);/* [giro 2566] chi ha fatto crescere il club ha una ragione vera per restare */
  out.testo=_g2566?`Quando sei arrivato questo club valeva ${_g2566.da} di prestigio, oggi ${_g2566.ora}. Se resti si sale ancora, se vai si ferma. Il presidente lo sa: ${out.anni===1?"una stagione":out.anni+" stagioni"} in più, senza tirare sul prezzo.`:`Era ora che me lo chiedessi. Il presidente ci sta: ${out.anni===1?"una stagione":out.anni+" stagioni"} in più, senza tirare sul prezzo. Loro hanno la tua parola, tu hai la loro.`;
  return out;}
/* i campi oltre al contratto (quello lo scrive la firma del rinnovo di sempre) */
function firmaVita2384(p){
  const id=(p.club&&p.club.id)||null,n=(p.club&&p.club.n)||"il club",prima=!(p.vita2384&&p.vita2384.id===id),S=p.season||1,W=p.week||1;
  const out={vita2384:_no2387()?{id,s:S}:{id,s:S,a:absW154(p)},...(_no2387()?{}:{pistaAgente:null,offerta201:null,...(p.agentTask==="cerca_offerte"?{agentTask:null}:{}),...(p.transferSaga&&!p.transferSaga.delivered?{transferSaga:null}:{})}),...((typeof window!=="undefined"&&window.__CPM_NO_G769)?{}:{dich769:{v:"restare",a:absW154(p),f:"vita"}})};
  if(prima){out.popularity=clamp((p.popularity||20)+popGain(p,8),0,100);
    out.worldMemory=[...(p.worldMemory||[]),{type:"career_moment",label:`Chiedesti tu di restare ${artClub1426(n,"in")} a vita.`,season:S,week:W}].slice(-WORLD_MEM_CAP);}
  return out;}
/* il contatto: l'offerta vera, dal generatore di sempre, sul club della pista (null se oggi non si puo') */
function contattoClubAgente(p,clubId){
  if(_noCuore())return null;const _pr2383=!!(p&&p.pistaAgente&&p.pistaAgente.tipo==="prestito")&&!_no2383();
  const v=_pr2383?valutaPrestitoAg2383(p,clubId):valutaClubAgente(p,clubId);if(v.esito!=="si")return null;
  const o=generateTransferOffer(p,{mode:"club",clubId,forza:true,...(_pr2383?{prestito2383:true}:{})});
  return(o&&o.club&&o.club.id===clubId)?{...o,pista:(p.pistaAgente&&p.pistaAgente.tipo)||"cuore"}:null;}
/* [giro 2278 · PO-2505, Antonio 25/12 «L'agente chiede se vuoi giocare nella squadra del cuore, o viceversa l'eroe può chiederlo»]
   LA DOMANDA DELL'AGENTE. Il lato dell'eroe c'era (tasto nel tab Agente), quello dell'agente no. Non e' una finestra in piu': quando il
   confronto periodico e' maturo e le condizioni ci sono, quel confronto parla della squadra del cuore invece di chiedere «sei felice
   qui?» (`agentCheckin.tema`="cuore", deciso nel chokepoint settimanale). Quindi stessa cadenza e stesse fermate di «Vai al prossimo
   momento». Condizioni: professionista sotto contratto, non in prestito, non infortunato ne' in ritiro, mercato aperto con la ricerca
   ancora da usare, nessuna trattativa in corso, almeno un confronto gia' fatto. [giro 2280] Quale sia non lo chiede: lo
   sa (cuore2280), e propone solo quando valutaClubAgente dice «si'». `cuoreChiesto` {r,s,w,n}: «no» e «fatto» (contatto avviato) = mai piu'; «attesa» =
   torna una sola volta, quando diventa possibile. Campi opzionali e additivi: nessun SAVE bump. Rosso window.__CPM_NO_G2278. */
function cuoreAgente2278(p){
  if(_noCuore()||(typeof window!=="undefined"&&window.__CPM_NO_G2278)||typeof CLUBS==="undefined")return null;
  const _p=p||{},S=+_p.season||1,ag=_p.agent,q=_p.cuoreChiesto||null;
  if((_p.proStatus||"u18")!=="pro"||!_p.hasAgent||!ag||!ag.lastCheckin||!_p.club)return null;
  const _sn=ag.since||{};if(+ag.lastCheckin.s===+_sn.s&&+ag.lastCheckin.w===+_sn.w)return null;/* l'ingaggio timbra lastCheckin: il primo confronto resta quello di sempre */
  if(_p.loan||_p.contractExpired||_p.injured||(_p.injury&&(_p.injury.weeksRemaining|0)>0)||_p.retireAnnounced===S)return null;
  try{if(typeof statoPausa913==="function"&&statoPausa913(_p)==="ferma")return null;}catch(_e){}
  try{if(typeof addio1514==="function"&&addio1514(_p))return null;}catch(_e){}
  if(!mercatoApertoAg(_p)||_p.windowOfferUsed||_p.offerta201)return null;
  if(_p.transferSaga&&!_p.transferSaga.delivered&&_p.transferSaga.season===S)return null;
  if(_p.pistaAgente&&_p.pistaAgente.tipo!=="cuore")return null;
  if(q&&(q.r==="no"||q.r==="fatto"||(+q.n||0)>=2))return null;
  if(vuoleRestare2387(_p))return null;
  const c2=cuore2280(_p),club=c2&&c2.club;
  if(!club||club.id===_p.club.id||valutaClubAgente(_p,club.id).esito!=="si")return null;
  if(c2.fonte!=="tua"&&(+club.p||60)<=(+_p.club.p||60)-8)return null;/* un passo indietro lo propone solo per una squadra scelta da te; per le altre c'e' «Tornare a casa» dai 30 anni */
  return{tipo:"cuore",club,apertura:(q||_p.pistaAgente)?`Ti ricordi quando abbiamo parlato ${artClub1426(club.n,"di")}?`:`So quanto tieni ${artClub1426(club.n,"a")}: è ${LEGAME2280[c2.fonte]}.`,
    lettura:`Ho guardato il tuo livello e i loro conti: oggi non è più solo un sogno.`,
    domanda:`Provo a sentirli?`,si:"Sì, è quello che ho sempre voluto.",no:"No, sto bene dove sono."};}
/* l'esito, puro. r: "no" | "attesa" | "fatto"; cuore = id scelto; pista = true lascia la pista aperta sul club del cuore */
function cuoreRisposta2278(p,{r,cuore,pista}={}){
  const _p=p||{};const S=_p.season||1,W=_p.week||1,_c=cuore2280(_p),id=cuore||(_c&&_c.club.id)||null;
  const out={agentCheckin:{due:false,s:S,w:W},cuoreChiesto:{r:r||"no",s:S,w:W,n:((_p.cuoreChiesto&&+_p.cuoreChiesto.n)||0)+1}};
  if(id&&!(_c&&_c.club.id===id))out.cuoreClub=id;
  if(_p.agent){out.agent={..._p.agent,rapport:Math.max(0,Math.min(100,(+_p.agent.rapport||50)+3)),lastCheckin:{s:S,w:W}};
    if(pista&&typeof agentRemember==="function")out.agent.memory=agentRemember(_p.agent.memory,{k:"decisione",v:"esplora",s:S,w:W});}
  if(pista&&id){const c=CLUBS.find(x=>x.id===id);out.pistaAgente={tipo:"cuore",id,lg:(c&&c.lg)||null,s:S,w:W};}
  else if(_p.pistaAgente&&_p.pistaAgente.tipo==="cuore")out.pistaAgente=null;
  return out;}
if(typeof window!=='undefined'){window.cuore2280=cuore2280;window.cambiaCuore2280=cambiaCuore2280;window.cuoreAgente2278=cuoreAgente2278;window.cuoreRisposta2278=cuoreRisposta2278;window.valutaClubAgente=valutaClubAgente;window.legheEsteroAg=legheEsteroAg;window.proposteEsteroAg=proposteEsteroAg;
  window.contattoClubAgente=contattoClubAgente;window.cassaClubAg=cassaClubAg;window.mercatoApertoAg=mercatoApertoAg;
  window.zonaEuropaAg=zonaEuropaAg;window.proposteEuropaAg=proposteEuropaAg;window.ritornoAg=ritornoAg;
  window.valutaPrestitoAg2383=valutaPrestitoAg2383;window.propostePrestitoAg2383=propostePrestitoAg2383;window.quotaTitolare2383=quotaTitolare2383;
  window.valutaVita2384=valutaVita2384;window.vuoleRestare2387=vuoleRestare2387;window.firmaVita2384=firmaVita2384;window.vitaAperta2384=vitaAperta2384;window.propostaRinnovo2384=propostaRinnovo2384;}

/* [7.378.0 Procuratore R5 §6 «il procuratore NON deve aspettare che il giocatore lo interroghi» +
   §8 «ponte narrativo verso il mercato, con progressione»] L'INIZIATIVA.
   Il rischio di questa parte non e' che il procuratore taccia: e' che il gioco finisca con DUE
   mercati, uno vero e uno suo. Percio' qui non nasce nessuna decisione di mercato — nessuna
   offerta, nessun club, nessuna probabilita'. Questa funzione LEGGE segnali che il gioco gia'
   persiste (`transferListed`, `agentTask`, anni di contratto, valore contro stipendio, popolarita'
   contro sponsor firmati) e decide UNA cosa sola: di cosa ha senso che il procuratore ti parli
   questa settimana. Le offerte continuano a nascere da dove nascevano.
   E per lo stesso motivo non promette mai un'offerta che non esiste: racconta l'avvicinamento
   («si stanno informando» → «l'interesse e' concreto»), non l'esito. Quando l'offerta vera arriva,
   arriva dal sistema di sempre — e ti trova preparato invece che sorpreso. */
const AGENT_INIT_KINDS=["contratto","sponsor","mercato2","mercato1"];/* ordine = priorita' */
/* [7.378.0] SOTTOPAGATO, con le unita' giuste. In R1 la condizione era `(value*1000/52) > wage*1.8`:
   trattava `value` come se fosse una cifra annua, mentre nel gioco e' in MILIONI (agentPlanFor lo
   formatta come «4.2M»). Con un valore da 30M e 5.000€ a settimana dava 577 contro 9.000 → falso
   sempre: il tema «il tuo contratto non rispecchia piu' il giocatore che sei diventato» non si e'
   MAI attivato da quando esiste. L'ha trovato il guardiano di R5, non io.
   Regola nuova, leggibile: un giocatore che vale X milioni ci si aspetta guadagni ~X mila a
   settimana; sotto il 55% di quella cifra il procuratore ha qualcosa da dire. */
function _sottopagato378(val,wage){return wage>0&&val>0&&(val*1000*0.55)>wage;}
function agentInitiative(p){
  const _p=p||{};const ag=_p.agent;
  if(!_p.hasAgent||!ag)return null;
  if((_p.proStatus||"u18")!=="pro")return null;
  const s0=+_p.season||1,w0=+_p.week||1;
  const st=_p.agentInit||{k:null,s:0,w:0};
  const dw=(s0-(+st.s||0))*38+(w0-(+st.w||0));
  if(st.k&&dw<6)return null;/* §12: non si bussa due volte in un mese e mezzo */
  const inWindow=(w0>=1&&w0<=5)||(w0>=19&&w0<=23);
  const wage=(_p.contract&&+_p.contract.wage)||0;
  const val=+_p.value||0,pop=+_p.popularity||0;
  const nSp=Array.isArray(_p.sponsors)?_p.sponsors.length:0;
  const arch=(typeof AGENT_ARCH_BY_ID==="function")?AGENT_ARCH_BY_ID(ag.arch||ag.id):null;
  const bias=(arch&&arch.bias)||{};
  const cand=[];
  /* CONTRATTO: scadenza vicina, oppure vali molto piu' di quanto guadagni */
  /* [giro 2797] in prestito non c'e' niente da firmare: «il tuo contratto si avvicina alla scadenza» mandava a cercare una firma che non esiste */
  if(_p.loan){}
  else if(contrattoInScadenza772(_p))cand.push({k:"contratto",why:"scadenza"});/* [giro 772] */
  else if(_sottopagato378(val,wage))cand.push({k:"contratto",why:"stipendio"});
  /* SPONSOR: la tua immagine vale e non la sta sfruttando nessuno */
  if(pop>=(30-(bias.sponsor||0)*20)&&nSp<Math.min(3,1+Math.floor(pop/30)))cand.push({k:"sponsor",why:"immagine"});
  /* MERCATO: due fasi di AVVICINAMENTO, mai un'offerta promessa */
  if(inWindow&&(_p.transferListed||_p.agentTask==="cerca_offerte")){
    cand.push({k:(st.k==="mercato1"?"mercato2":"mercato1"),why:"finestra"});
  }
  if(!cand.length)return null;
  /* si sceglie il piu' urgente, e MAI la stessa cosa due volte di fila */
  const ord=cand.slice().sort((a,b)=>AGENT_INIT_KINDS.indexOf(a.k)-AGENT_INIT_KINDS.indexOf(b.k));
  const pick=ord.find(c=>c.k!==st.k)||null;
  return pick?{...pick,tab:(pick.k==="sponsor"?"agente":pick.k==="contratto"?"club":"agente")}:null;
}
const AGENT_INIT_TXT={
  contratto:{scadenza:"Il tuo contratto si avvicina alla scadenza. Prima che lo facciano loro, voglio sapere cosa vuoi fare.",
             stipendio:"Il tuo contratto non rispecchia più il giocatore che sei diventato. Secondo me è il momento di parlarne."},
  sponsor:{immagine:"Ho parlato con uno sponsor che secondo me è perfetto per te: la tua immagine sta iniziando a valere davvero."},
  mercato1:{finestra:"Ti avviso: qualcuno si sta informando su di te. Niente di concreto per ora, ma volevo che lo sapessi da me."},
  mercato2:{finestra:"Ho risentito chi si era mosso: l'interesse è concreto. Non c'è ancora niente sul tavolo, ma ci siamo vicini."},
};
function agentInitLine(kind,why){const g=AGENT_INIT_TXT[kind]||{};return g[why]||g[Object.keys(g)[0]]||"";}
if(typeof window!=='undefined'){window.agentInitiative=agentInitiative;window.agentInitLine=agentInitLine;window.AGENT_INIT_TXT=AGENT_INIT_TXT;}

/* [7.379.0 Procuratore R6 §10 «se l'Eroe non si trova bene DEVE poter cambiare» + §9 rapporto]
   IL CATALOGO E LA ROTTURA.

   I candidati sono al massimo tre — «non mostrare una lista infinita» — e sono quelli che a questo
   punto della carriera ti prenderebbero davvero (`agentRosterFor`, R1: la disponibilita' cresce con
   popolarita' e valutazione). Il nome e' deterministico dall'archetipo e dal giocatore, cosi' due
   carriere diverse incontrano persone diverse ma la stessa carriera ritrova sempre le stesse. */
function agentCandidates(p,escludi){
  const _p=p||{};const ex=escludi||((_p.agent&&_p.agent.arch)||null);
  const pool=(typeof agentRosterFor==="function")?agentRosterFor(_p):[];
  const out=[];
  for(let i=0;i<pool.length&&out.length<3;i++){
    const a=pool[i];if(a.id===ex)continue;
    let nm=AGENT_NAME_POOL[0];
    try{nm=AGENT_NAME_POOL[Math.abs(hashStr((_p.name||"x")+"|"+a.id))%AGENT_NAME_POOL.length];}catch(_e){}
    /* [giro 4098] i candidati sono persone del gruppo: del tuo Paese, tranne l'«Internazionale» che viene da fuori; mai chi hai
       adesso, mai due con lo stesso volto, la stessa carriera ritrova le stesse persone */
    if(_g4098()){const naz=_p.nation||"Italia",ora=(_p.agent&&_p.agent.name)||null;
      const usati=new Set(out.map(o=>o.pers4098&&o.pers4098.vo));const ag0=agente4098(ora);if(ag0)usati.add(ag0.vo);
      const L=AGENTI4098.filter(x=>(a.id==="internazionale"?x.naz!==naz:x.naz===naz)&&x.n!==ora&&!usati.has(x.vo)&&!out.some(o=>o.name===x.n));
      const L2=L.length?L:AGENTI4098.filter(x=>x.n!==ora&&!usati.has(x.vo)&&!out.some(o=>o.name===x.n));
      if(L2.length){const x=L2[_mix4098((_p.name||"x")+"|"+a.id+"|"+(_p.season||1))%L2.length];
        out.push({arch:a.id,nome:a.nome,desc:a.desc,forte:a.forte,name:x.n,sesso:x.s,naz4098:x.naz!==naz?x.naz:null,pers4098:x});continue;}}
    out.push({arch:a.id,nome:a.nome,desc:a.desc,forte:a.forte,name:nm});
  }
  return out;
}

/* LA ROTTURA. §26: la memoria PERSONALE appartiene alla relazione che finisce — il successore non
   puo' sapere cosa hai confidato a un altro. Cio' che resta e' lo STORICO: chi e' stato il tuo
   procuratore, da quando a quando, con che rapporto avete chiuso. Sono dati oggettivi di carriera,
   e quelli il nuovo li puo' sapere come li saprebbe chiunque legga la tua scheda.
   Nessuna penale: §24 dice di non inventare costi che non esistono, e una struttura contrattuale
   del procuratore in questo gioco non c'e'. */
function agentPartPatch(p){
  const _p=p||{};const ag=_p.agent;
  const st=Array.isArray(_p.agentHistory)?_p.agentHistory.slice():[];
  if(ag)st.unshift({name:ag.name||null,arch:ag.arch||ag.id||null,
    da:ag.since||null,a:{s:_p.season||1,w:_p.week||1},rapport:+ag.rapport||0});
  return{hasAgent:false,agent:null,agentTask:null,agentPlan:null,
    agentHistory:st.slice(0,6),/* lo storico e' breve: e' una carriera, non un archivio */
    agentInit:{k:null,s:0,w:0,open:false},agentCheckin:{due:false},
    agentHint:{...(_p.agentHint||{}),due:null,n:Math.max(2,((_p.agentHint&&+_p.agentHint.n)||0))}};
    /* il reminder non riparte da zero dopo una rottura: hai gia' saputo cosa fa un procuratore */
}

/* IL LOGORIO (§9/§22). Un rapporto non si rovina perche' passa il tempo: si rovina quando le due
   persone non la pensano allo stesso modo. Qui l'attrito nasce da due cose misurabili — le
   iniziative che l'Eroe lascia caere senza guardarle, e la distanza fra cio' che il procuratore
   SPINGE (l'inclinazione del suo archetipo) e cio' che l'Eroe ha DICHIARATO di volere.
   Un ambizioso che ti spinge sul mercato mentre tu gli hai detto «voglio restare» ti logora; lo
   stesso ambizioso, con un Eroe che sogna la Champions, no. */
function agentRapportDrift(p){
  const _p=p||{};const ag=_p.agent;if(!_p.hasAgent||!ag)return 0;
  const arch=(typeof AGENT_ARCH_BY_ID==="function")?AGENT_ARCH_BY_ID(ag.arch||ag.id):null;
  const bias=(arch&&arch.bias)||{};
  const amb=(ag.memory&&Array.isArray(ag.memory.amb))?ag.memory.amb:[];
  let d=0;
  if(amb.indexOf("fedelta")>=0&&(bias.mercato||0)>0.2)d-=1;
  if(amb.indexOf("titolare")>=0&&(bias.mercato||0)>0.3)d-=1;
  if(amb.indexOf("soldi")>=0&&(bias.soldi||0)<0)d-=1;
  if(amb.indexOf("champions")>=0&&(bias.restare||0)>0.2)d-=1;
  if(amb.length&&!d)d+=1;/* sintonia: vi capite, e il rapporto cresce piano */
  const ign=+ag.ignorate||0;
  if(ign>=3)d-=1;
  return d;
}
/* Quando il rapporto e' rotto il gioco lo DICE, ma non cambia niente da solo (§22). */
function agentRapportAdvice(p){
  const _p=p||{};const ag=_p.agent;if(!_p.hasAgent||!ag)return null;
  const t=(typeof agentRapportTier==="function")?agentRapportTier(ag.rapport):null;
  if(t!=="conflittuale")return null;
  return{tier:t,txt:"Continuo a dirti come la penso, ma vedo che non la pensiamo allo stesso modo. Se credi che sia arrivato il momento di cambiare, lo capisco."};
}
if(typeof window!=='undefined'){window.agentCandidates=agentCandidates;window.agentPartPatch=agentPartPatch;
  window.agentRapportDrift=agentRapportDrift;window.agentRapportAdvice=agentRapportAdvice;}

const AGENT_HINT_TXT={
  first:{t:"💼 Hai fatto un altro passo avanti.",b:"Ora puoi permetterti un Procuratore personale. Potrà aiutarti con mercato, contratti, sponsor e carriera."},
  mercato:{t:"💼 Si è aperto il mercato.",b:"Te ne avevo già parlato: con le trattative in corso, un procuratore al tuo fianco cambia molto."},
  rinnovo:{t:"💼 Il tuo contratto sta per scadere.",b:"È il momento in cui avere qualcuno che tratti per te vale di più."},
  interesse:{t:"💼 Qualcuno si sta muovendo per te.",b:"Ora che arrivano interessamenti, secondo me potrebbe essere il momento giusto."},
  sponsor:{t:"💼 La tua immagine inizia a valere.",b:"Con un procuratore quelle porte si aprono prima, e si aprono meglio."},
};
if(typeof window!=='undefined'){window.agentHireFee=agentHireFee;window.agentHirePatch=agentHirePatch;window.agentNameFor=agentNameFor;window.agentHintCheck=agentHintCheck;window.AGENT_HINT_TXT=AGENT_HINT_TXT;}

/* Chi ti prenderebbe, adesso (§20). La disponibilita' non dipende solo dai soldi ma da dove sei
   arrivato: popolarita' e valutazione, i due indicatori di carriera che il gioco gia' tiene. */
function agentRosterFor(p){
  const _p=p||{};const pop=+_p.popularity||0,val=+_p.value||0;
  return AGENT_ARCHETYPES.filter(a=>pop>=a.req.pop&&val>=a.req.val);
}

/* Le fasce del rapporto (§17). Numero interno 0..100, lette come stato umano. */
function agentRapportTier(r){
  const v=Math.max(0,Math.min(100,+r||0));
  if(v<20)return"conflittuale";
  if(v<45)return"professionale";
  if(v<65)return"positivo";
  if(v<85)return"confidenziale";
  return"strettissimo";
}

/* La memoria (§10). NON si salva ogni frase: si salvano le cose che cambiano i consigli futuri —
   ambizioni, decisioni, orientamento. Tetto basso di proposito: una memoria che ricorda tutto non
   e' una memoria, e' un registro. */
function agentRemember(mem,voce){
  const m=mem&&typeof mem==="object"?mem:{amb:[],note:[]};
  const amb=Array.isArray(m.amb)?m.amb.slice():[];
  const note=Array.isArray(m.note)?m.note.slice():[];
  if(!voce||!voce.k)return{amb,note};
  if(voce.k==="ambizione"){const i=amb.indexOf(voce.v);if(i>=0)amb.splice(i,1);amb.unshift(voce.v);
    return{amb:amb.slice(0,3),note};}
  note.unshift({k:voce.k,v:voce.v,s:voce.s||null,w:voce.w||null});
  return{amb,note:note.slice(0,8)};
}

/* Lo stato di partenza della relazione, alla firma. */
function agentInit(o){
  const _o=o||{};
  return{id:_o.id||"prudente",name:_o.name||"Procuratore",arch:_o.arch||_o.id||"prudente",
    since:{s:+_o.season||1,w:+_o.week||1},rapport:50,memory:{amb:[],note:[]},lastCheckin:{s:+_o.season||1,w:+_o.week||1}};
}

/* Il CONSIGLIO, puro: legge il contesto che il gioco gia' tiene (minuti, morale, fiducia del
   mister, contratto, valutazione) e lo traduce in una lettura. Qui non decide NIENTE — la §28 dice
   che il procuratore consiglia e l'Eroe decide — e infatti torna un giudizio, non un'azione. */
/* [giro 3095 · PO-3322] «la squadra gira» detto con la squadra ultima e senza vittorie: vero se dopo cinque giornate sei nel terzo basso */
function fatica3095(p){try{if(typeof window!=="undefined"&&window.__CPM_NO_G3095)return false;const st=(p&&p.standings)||[],n=st.length,c=p&&p.club;if(n<6||!c)return false;
  const o=ordinaClassifica259([...st],(a,b)=>(b.pts||0)-(a.pts||0)||((b.gf||0)-(b.ga||0))-((a.gf||0)-(a.ga||0))||(b.gf||0)-(a.gf||0)),i=o.findIndex(r=>r&&(r.id===c.id||r.isPlayer));
  return i>=0&&(o[i].played||0)>=5&&i+1>n*2/3;}catch(_e){return false;}}
function agentAdvice(p,ag){
  const _p=p||{};const a=ag||_p.agent||null;
  const arch=a?AGENT_ARCH_BY_ID(a.arch||a.id):null;
  const bias=(arch&&arch.bias)||{mercato:0,soldi:0,sponsor:0,restare:0};
  const m=+_p.matches||0,g=+_p.goals||0,as=+_p.assists||0;
  const mor=+_p.morale||50,trust=+_p.coachTrust||50,pop=+_p.popularity||0;
  const wage=(_p.contract&&+_p.contract.wage)||0,val=+_p.value||0;
  /* «gioca poco ma rende bene» (§11): il rendimento si giudica sui contributi PER PARTITA, non
     sul totale — altrimenti chi gioca poco sembra sempre scarso. */
  const rendi=m>0?((g+as*0.7)/m):0;
  const poco=m>0&&trust<45&&(m>=4||(typeof window!=='undefined'&&window.__CPM_NO_G3095));/* [giro 3095 · PO-3322] «non stai ricevendo lo spazio che meriti» dopo la prima giornata, giocata per intero: di spazio si parla da quattro partite in poi */
  const bene=rendi>=0.35;
  const temi=[];
  if(poco&&bene)temi.push("spazio");            /* non e' il rendimento, e' il minutaggio */
  else if(!bene&&m>=5)temi.push("rendimento");
  if(contrattoInScadenza772(_p))temi.push("scadenza");/* [giro 772] */
  if(_sottopagato378(val,wage))temi.push("stipendio");/* [7.378.0] unita' corrette: vedi _sottopagato378 */
  if(mor<40)temi.push("morale");
  if(pop>=30&&!(Array.isArray(_p.sponsors)&&_p.sponsors.length))temi.push("sponsor");
  /* propensione a muoversi: contesto + inclinazione del procuratore + cosa l'Eroe ha detto */
  let muovi=0;
  if(temi.indexOf("spazio")>=0)muovi+=0.35;
  if(temi.indexOf("morale")>=0)muovi+=0.15;
  if(temi.indexOf("stipendio")>=0)muovi+=0.20;
  if(temi.indexOf("scadenza")>=0)muovi+=0.15;
  muovi+=(bias.mercato||0)-(bias.restare||0);
  const amb=(a&&a.memory&&Array.isArray(a.memory.amb))?a.memory.amb:[];
  if(amb.indexOf("fedelta")>=0)muovi-=0.35;
  if(amb.indexOf("titolare")>=0&&temi.indexOf("spazio")>=0)muovi+=0.20;
  if(amb.indexOf("champions")>=0||amb.indexOf("trofei")>=0)muovi+=0.10;
  muovi=Math.max(-1,Math.min(1,muovi));
  return{temi,muovi:+muovi.toFixed(2),
    verso:muovi>0.35?"cambiare":muovi<-0.15?"restare":"aspettare",
    rapporto:a?agentRapportTier(a.rapport):null,amb};
}
if(typeof window!=='undefined'){window.AGENT_ARCHETYPES=AGENT_ARCHETYPES;window.AGENT_AMBITIONS=AGENT_AMBITIONS;
  window.agentRosterFor=agentRosterFor;window.agentRapportTier=agentRapportTier;window.agentRemember=agentRemember;
  window.agentInit=agentInit;window.agentAdvice=agentAdvice;}/* esposti per i guardiani in node */

/* [giro 1970 / PO-2197] i nomi di prima che ricordavano marchi veri (Kappa, Nexon, Banca Adria, Volt, Pixel Plus, Rapido, Quadrifoglio): la migrazione li porta qui */
const MARCHI_RINOMINATI1970={"Kappa Ridge":"Crinale Sport","Nexon Worldwide":"Orizzalba Worldwide","Lumera Worldwide":"Orizzalba Worldwide","Banca Adria":"Banca Vallaurea","Volt Energy":"Ventara Energia","PIXEL+":"VIVISCHERMO","RAPIDO":"LESTOVIA","QUADRIFOGLIO":"ROSAVENTO","TESSELLA":"VIVISCHERMO"};/* [giro 1971] Lumera e Tessella sono marchi registrati (schermi, software): secondo giro di nomi */
const CLUB_SPONSOR_POOL=["VOLTARA","SKYLINEA","FORTEZZA","VIVISCHERMO","LESTOVIA","NORDIK","TITANIO","METEORA","PONTE","ROSAVENTO","SIRENA","CRISTALLA","ORAFICIO","VELATOUR"];
function genClubSponsor(club,season,prestigeEff){
  const cid=(club&&(club.id||club.n))||"x";const sd=Math.abs(hashStr("clubsponsor|"+cid+"|"+season));
  const is2nd=(typeof LEAGUE_PAIRS!=="undefined")&&LEAGUE_PAIRS.some(pr=>pr[1]===(club&&club.lg));
  const p=clamp(prestigeEff||(club&&club.p)||60,30,99);
  const annual=Math.max(150000,Math.round((p*p*0.9+300)*(is2nd?0.5:1))*1000);// prestigio 60→~3.5M · 90→~7.6M · 2ª div ×0.5
  const dur=2+(sd%3);// 2-4 stagioni
  return {name:CLUB_SPONSOR_POOL[sd%CLUB_SPONSOR_POOL.length],annual,since:season,until:season+dur,clubId:cid};
}
/* [giro 1090 · «valuta gli sponsor sulla maglia», 20/12] IL MARCHIO DELLO SPONSOR SUL PETTO. Lo sponsor di maglia del club (genClubSponsor)
   era solo economia e testo nella scheda Club: in campo non si vedeva mai. Questo e' il nome da scrivere sul petto: per il club dell'eroe
   quello VERO firmato (player.clubSponsor, pubblicato da CareerApp in window.__CPM_EROE23.sponsor), per gli altri club quello che
   genClubSponsor darebbe a quella stagione. Primavera (isU18) senza marchio. Rosso window.__CPM_NO_G1090 = maglia pulita come prima. */
/* [giro 1091 · PO-1321 «gestire gli sponsor sulla maglia», scelta fra due offerte] Lo sponsor di maglia non si rinnovava mai: dopo l'ultima stagione del
   contratto il club continuava a incassare per sempre la stessa cifra. Ora, al rollover in cui il contratto e' scaduto (stesso club), il Club propone DUE
   offerte: «Sicuro» (annuo -10%, 4 stagioni) e «Ricco» (annuo +25%, 2 stagioni, altro marchio). Si sceglie dalla scheda «Sponsor di maglia» del tab Club;
   se la stagione passa senza scegliere, entra il «Sicuro». Campi additivi del giocatore (clubSponsorOffers), nessun bump SAVE. Rosso window.__CPM_NO_G1091 =
   come prima (nessun rinnovo). Funzioni pure, testabili in node. */
function sponsorOfferte1091(club,season,prestigeEff){
  const b=genClubSponsor(club,season,prestigeEff);const ix=CLUB_SPONSOR_POOL.indexOf(b.name);
  const sic={name:b.name,annual:Math.round(b.annual*0.9/1000)*1000,since:season,until:season+4,clubId:b.clubId,kind:"sicuro"};
  const ric={name:CLUB_SPONSOR_POOL[(ix+5)%CLUB_SPONSOR_POOL.length],annual:Math.round(b.annual*1.25/1000)*1000,since:season,until:season+2,clubId:b.clubId,kind:"ricco"};
  return [sic,ric];}
function sponsorRinnovo1091(p,newSeason,clubNew){try{
  if(typeof window!=='undefined'&&window.__CPM_NO_G1091)return {};
  if(!p||(p.proStatus||"u18")!=="pro"||!p.clubSponsor||!clubNew)return {};
  const cid=clubNew.id||clubNew.n;const cs=p.clubSponsor;if(cs.clubId!==cid)return {};
  const pend=p.clubSponsorOffers;
  if(pend&&pend.clubId===cid&&Array.isArray(pend.offers)&&pend.offers[0]){const a={...pend.offers[0],since:newSeason,until:newSeason+4};return {clubSponsor:a,clubSponsorOffers:null,_sponsorLog1091:"🤝 Nessuna scelta sullo sponsor di maglia: il club firma l'offerta sicura con "+a.name+"."};}
  if(newSeason>(cs.until||0)){/* [giro 1091 rivisto, Antonio 21/12] lo sponsor del club lo sceglie il CLUB, l'eroe non ha voce in capitolo: rinnovo diretto, senza scelta */const a=sponsorOfferte1091(clubNew,newSeason,(clubNew.p||60))[0];return {clubSponsor:a,clubSponsorOffers:null,_sponsorLog1091:"🤝 Il club rinnova lo sponsor di maglia: "+a.name+", fino a fine stagione "+a.until+"."};}
  return {};}catch(_e){return {};}}
function sponsorMaglia1090(club,stagione){try{
  if(typeof window!=='undefined'&&window.__CPM_NO_G1090)return null;
  if(!club||club.isU18)return null;
  /* [giro 1588 · PO-1815] la NAZIONALE non porta sponsor di club: le squadre nazionali (id «-nt», lega «Nazionale») passavano di qui come un club
     qualunque e genClubSponsor dava loro un marchio. Rosso window.__CPM_NO_G1588N (come prima). */
  if(!(typeof window!=='undefined'&&window.__CPM_NO_G1588N)&&(/(^|-)nt$/.test(String(club.id||''))||club.lg==='Nazionale'||club.isNat))return null;
  const cid=club.id||club.n;const E=(typeof window!=='undefined'&&window.__CPM_EROE23)||null;
  if(E&&E.sponsor&&E.sponsor.clubId===cid&&E.sponsor.name)return String(E.sponsor.name);
  return genClubSponsor(club,stagione||(E&&E.stagione)||1,club.p).name;
}catch(_e){return null;}}
/* [giro 913 · PO-466 «terza strada dello svincolato: fermati un anno» — rosso window.__CPM_NO_G913] Lo svincolato puo' scegliere
   di restare senza squadra per la stagione in corso (scelta nelle settimane 1-5, una volta per carriera, campo additivo
   player.pausa913={s,w}, nessun bump SAVE). Stato «ferma» (stessa stagione, ancora senza contratto): nessuna offerta (guardia qui,
   al chokepoint unico come prestito e ritiro), crescita dell'allenamento a meta' e forma che scivola verso 55 (dentro
   weeklyGrowthFields, quindi su tutti i path della settimana). Stato «dopo» (stagioni successive, finche' non firmi): le offerte
   escono da generateTransferOffer con un taglio dichiarato (stipendio x0,75, fascia di prestigio dei club 8 punti piu' in basso)
   e portano taglio913 per dirlo nella schermata. Firmare chiude tutto (contractExpired false). */
const PAUSA913={stip:0.75,prest:8,crescita:0.5,formaVerso:55,formaPasso:0.15,ultimaSett:5};
function statoPausa913(p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G913)return null;const x=p&&p.pausa913;
  if(!x||!p.contractExpired||(p.proStatus||"u18")!=="pro")return null;const s=p.season||1;return s===x.s?"ferma":s>x.s?"dopo":null;}catch(_e){return null;}}
function puoFermarsi913(p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G913)return false;
  return !!(p&&p.contractExpired&&(p.proStatus||"u18")==="pro"&&!p.loan&&!p.retired&&!p.pausa913&&(p.week||1)<=PAUSA913.ultimaSett);}catch(_e){return false;}}
if(typeof window!=='undefined'){window.PAUSA913=PAUSA913;window.statoPausa913=statoPausa913;window.puoFermarsi913=puoFermarsi913;}
// generate transfer offer based on player OVR and prestige match
/* [PO-438 · decisione di Antonio 21/12 09:10, «Sì, falla»] L'ULTIMO CONTRATTO. Dai 32 anni le offerte si accorciano (al massimo 2 anni, dai 34 uno
   solo: rinnovo e mercato, al chokepoint generateTransferOffer e in openNegoModal). Con l'ultimo anno di contratto (dalla 28ª settimana) o da
   svincolato, la card «L'ultimo contratto» offre tre strade con un club VERO dietro ciascuna: chiudere nel club del cuore (quello delle tue
   stagioni piu' lunghe), un'avventura all'estero (un club di un altro paese, stipendio piu' alto), tornare a casa (un club della tua nazione,
   il primo da professionista se e' li'). Da svincolato l'offerta arriva subito; sotto contratto la scelta resta e l'offerta arriva quando il
   contratto scade. Nella stagione d'addio (retireAnnounced) arriva l'offerta per il DOPO: allenatore delle giovanili, dirigente, opinionista
   TV; la scelta scrive la pagina «Un anno dopo» del fine carriera. Salvato: p.ultimo438={s,strada,club,attesa}, p.dopo438={ruolo,dove,s}
   (facoltativi). Rosso window.__CPM_NO_G438: durate, card e pagina di prima. */
function _no438(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G438;}catch(_e){return false;}}
/* [giro 1559] la controproposta del procuratore su un PRESTITO non allunga la durata: il prestito finisce comunque a fine stagione
   (untilSeason = stagione+1 in acceptTransfer), quindi «Durata: 2 stagioni» era una promessa che il gioco non manteneva. Sul prestito
   la controproposta tocca solo lo stipendio. Rosso __CPM_NO_G1559 = durata +1 anche sul prestito, come prima. */
/* [giro 1559] i milioni nei testi si scrivono con la virgola («€10,7M», non «€10.7M»): rosso __CPM_NO_G1559 = punto come prima */
function virgola1559(x){const t=String(x);return (typeof window!=="undefined"&&window.__CPM_NO_G1559)?t:t.replace(".",",");}
/* [giro 1600] la riga del registro per un'offerta «grande» (src/18, _bigMove): su un PRESTITO non si dice «hai superato il livello del tuo club»
   (spesso e' un prestito da riserva), si dice il vantaggio vero: i minuti stimati e l'esperienza nel club che ti chiede. Rosso __CPM_NO_G1600. */
function logOfferta1600(o){const n=(o&&o.club&&o.club.n)||"Un grande club";
  if((typeof window!=="undefined"&&window.__CPM_NO_G1600)||!/prest/.test((o&&o.type)||""))return `📩 ${n} presenta un'offerta ufficiale: hai superato il livello del tuo club.`;
  const m=+(o.minutaggio)||0;const min=m>=65?`minuti veri, circa il ${m}% delle partite`:m>=45?`spazio a rotazione, circa il ${m}% delle partite`:`pochi minuti, circa il ${m}% delle partite, ma un'esperienza in un club più grande`;
  return `📩 ${n} ti chiede in prestito: ${min}.`;}
function durataContro1559(p,o){const d=(o&&o.duration)||2;if(!(typeof window!=="undefined"&&window.__CPM_NO_G1559)&&/prest/.test((o&&o.type)||""))return d;return durata438(p,d+1);}
function durata438(p,d){if(_no438()||!p||(p.proStatus||"u18")!=="pro")return d;const a=p.age||18;if(a>=34)return 1;if(a>=32)return Math.min(d,2);return d;}
function ultimo438Aperto(p){try{if(_no438()||!p||(p.proStatus||"u18")!=="pro"||(p.age||18)<32||p.loan||p.retired||p.retireAnnounced===(p.season||1))return false;
  const u=p.ultimo438;if(u&&u.s===(p.season||1)&&!u.attesa)return false;
  return !!p.contractExpired||(((p.contract&&p.contract.duration)||2)<=1&&(p.week||1)>=28);}catch(_e){return false;}}
function _clubV438(c){return c&&!c.isU18&&!/-nt$/.test(String(c.id||""))&&c.id;}
function strade438(p){
  const sn=p.season||1,cur=p.club||{},cp=cur.p||65,nome=p.name||"x";
  const f0=(typeof NAT_CLUB_DATA!=="undefined"&&NAT_CLUB_DATA[p.nation]&&NAT_CLUB_DATA[p.nation].nat)||null;
  const by={};(p.history||[]).forEach(h=>{if(!h||!h.clubId||/Primavera|U18/i.test(String(h.league||"")+String(h.club||"")))return;by[h.clubId]=by[h.clubId]||{n:0,g:0};by[h.clubId].n++;by[h.clubId].g+=(h.goals||0);});
  if(_clubV438(cur)){by[cur.id]=by[cur.id]||{n:0,g:0};by[cur.id].n++;}
  const cuoreId=Object.keys(by).sort((a,b)=>(by[b].n-by[a].n)||(by[b].g-by[a].g)||(a<b?-1:1))[0];
  const cuore=CLUBS.find(c=>c.id===cuoreId)||(_clubV438(cur)?cur:null);
  const scegli=(L,k)=>L.length?L[_mix871(hashStr(nome+"|438|"+k+"|"+sn))%L.length]:null;
  const vic=(L,lo,hi)=>{const a=L.filter(c=>(c.p||60)>=lo&&(c.p||60)<=hi);return a.length?a:L;};
  const estL=CLUBS.filter(c=>_clubV438(c)&&c.nat&&c.nat!==f0&&c.nat!==cur.nat&&c.id!==(cuore&&cuore.id));
  const estero=scegli(vic(estL,cp-12,cp+3),"estero");
  const casaL=CLUBS.filter(c=>_clubV438(c)&&f0&&c.nat===f0&&c.id!==(cuore&&cuore.id)&&c.id!==cur.id);
  const primo=(p.history||[]).find(h=>h&&h.clubId&&!/Primavera|U18/i.test(String(h.league||"")+String(h.club||"")));
  const primoC=primo&&casaL.find(c=>c.id===primo.clubId);
  const casa=primoC||scegli(vic(casaL,cp-10,cp+2),"casa");
  return[
    {id:"cuore",e:"❤️",t:"Chiudere nel club del cuore",club:cuore,d:cuore?(cuore.id===cur.id?"Resti nel club dove hai giocato più stagioni: un rinnovo breve per chiudere lì.":"Torni dove hai lasciato il cuore: lì ti aspettano da anni."):"Non hai ancora un club del cuore."},
    {id:"estero",e:"✈️",t:"Un'avventura all'estero",club:estero,d:estero?("Un campionato nuovo, una lingua nuova: "+artClub1426(estero.n,"")+" ti offre un ingaggio più alto."):"Nessun club all'estero ti cerca."},
    {id:"casa",e:"🏠",t:"Tornare a casa",club:casa,d:casa?(primoC?"Il club dove hai cominciato da professionista ti rivuole.":"Un club del tuo paese, vicino alla famiglia: "+artClub1426(casa.n,"")+"."):"Nessun club del tuo paese ti cerca."}];
}
/* l'offerta della strada scelta (null se la strada e' il rinnovo col club attuale: lo gestisce la trattativa) */
function offerta438(p,strada){try{const S=strade438(p).find(x=>x.id===strada);if(!S||!S.club)return null;
  if(strada==="cuore"&&p.club&&S.club.id===p.club.id)return null;/* il club attuale: rinnovo, non trasferimento */
  const o=generateTransferOffer({...p,retireAnnounced:null},{mode:"club",clubId:S.club.id,forza:true});if(!o)return null;
  const m=strada==="estero"?1.2:strada==="casa"?0.9:1;
  return{...o,type:"trasferimento definitivo",wage:Math.round((o.wage||1000)*m),duration:durata438(p,strada==="estero"?2:1),minutaggio:Math.max(o.minutaggio||60,65),strada438:strada};}catch(_e){return null;}}
const DOPO438=[
  {id:"giovanili",e:"🧢",t:"Allenatore delle giovanili",dove:p=>{const S=strade438(p)[0];return (S.club&&S.club.n)||((p.club&&p.club.n)||"il tuo club");},
   pagina:(d,p)=>"Un anno dopo sei in panchina con i ragazzi del "+d.dove+". Al primo allenamento ti chiedono di rifare il tuo gol più bello: lo rifai, e capisci che il calcio non è finito."},
  {id:"dirigente",e:"🏛️",t:"Dirigente del club",dove:p=>(p.club&&p.club.n)||"il tuo club",
   pagina:(d,p)=>"Un anno dopo hai un ufficio al "+d.dove+" e una scrivania piena di contratti. Il primo che firmi è quello di un ragazzo che gioca nel tuo vecchio ruolo."},
  {id:"tv",e:"🎙️",t:"Opinionista TV",dove:p=>{try{const L=(typeof TELECRONISTI!=="undefined"&&TELECRONISTI)||[];return L.length?L[Math.abs(hashStr(String(p.name||"x")+"|tv438"))%L.length].em:"Korward Sport";}catch(_e){return "Korward Sport";}},
   pagina:(d,p)=>"Un anno dopo sei in studio a "+d.dove+" ogni domenica sera. I tuoi ex compagni ti scrivono dopo ogni puntata: qualcuno ride, qualcuno non è d'accordo."}];
function dopo438Aperto(p){return !_no438()&&!!p&&(p.proStatus||"u18")==="pro"&&p.retireAnnounced===(p.season||1)&&(p.week||1)>=8&&!p.dopo438&&!p.retired;}
function paginaDopo438(p){try{if(_no438()||!p||!p.dopo438)return null;const D=DOPO438.find(x=>x.id===p.dopo438.ruolo);return D?{e:D.e,t:D.t,dove:p.dopo438.dove,testo:D.pagina(p.dopo438,p)}:null;}catch(_e){return null;}}
function CardUltimo438({player,onScegli}){
  if(!ultimo438Aperto(player))return null;const S=strade438(player);const att=player.ultimo438&&player.ultimo438.attesa&&player.ultimo438.s===(player.season||1)?player.ultimo438:null;
  return(<Card data-cpm="ultimo-438" style={{padding:"12px 14px",marginBottom:8}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>L'ultimo contratto</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:8,lineHeight:1.4}}>{player.age} anni{player.contractExpired?" · sei svincolato":" · ultimo anno di contratto"}. Ogni offerta adesso dura al massimo {(player.age||18)>=34?"un anno":"due anni"}: scegli come vuoi chiudere.</div>
    {S.map(x=>(<button key={x.id} data-strada438={x.id} data-club438={x.club?x.club.n:""} disabled={!x.club} onClick={()=>x.club&&onScegli(x.id)} className={x.club?"cpm-press":""}
      style={{display:"block",width:"100%",textAlign:"left",padding:"10px 12px",marginTop:6,borderRadius:RAD.md,border:"1px solid "+(att&&att.strada===x.id?TH.primary:TH.cardBorder),background:att&&att.strada===x.id?TH.primaryTint:TH.surface2,color:TH.text,cursor:x.club?"pointer":"not-allowed",opacity:x.club?1:0.55}}>
      <div style={{fontSize:FS.small,fontWeight:FW.bold}}>{x.e} {x.t}{x.club?<span style={{fontWeight:FW.medium,color:TH.muted}}>{" · "+x.club.n}</span>:null}</div>
      <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2,lineHeight:1.35}}>{x.d}</div></button>))}
    {att&&<div data-cpm="attesa438" style={{fontSize:FS.caption,color:TH.faint,marginTop:8}}>Hai scelto: a fine contratto parlerai solo con il {att.club}.</div>}
  </Card>);}
function CardDopo438({player,onScegli}){
  if(!dopo438Aperto(player))return null;
  return(<Card data-cpm="dopo-438" style={{padding:"12px 14px",marginBottom:8}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>Il dopo</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:8,lineHeight:1.4}}>Hai annunciato l'addio e il telefono non smette di suonare: tre proposte per quando appenderai le scarpe.</div>
    {DOPO438.map(x=>(<button key={x.id} data-dopo438={x.id} onClick={()=>onScegli(x.id,x.dove(player))} className="cpm-press"
      style={{display:"block",width:"100%",textAlign:"left",padding:"10px 12px",marginTop:6,borderRadius:RAD.md,border:"1px solid "+TH.cardBorder,background:TH.surface2,color:TH.text,cursor:"pointer"}}>
      <div style={{fontSize:FS.small,fontWeight:FW.bold}}>{x.e} {x.t}</div>
      <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2}}>{x.dove(player)}</div></button>))}
  </Card>);}
/* [PO-439 · decisione di Antonio 21/12 09:10, «Sì, falla»] LA TUA STAGIONE FISICA. Dai 30 anni, nelle prime 4 settimane, la card in Home chiede come
   preparare la stagione. Effetti dichiarati sul tasto e applicati nei due punti che gia' decidono corpo e infortuni (nessun nuovo sorteggio):
   · preparazione intensa: calo fisico settimanale x0,55, rischio d'infortunio x1,35;
   · gestione dei minuti: calo x0,85, rischio x0,65, 4 di stanchezza in meno a settimana;
   · lavoro sulla tecnica: calo invariato ma solo su velocita'/fisico (la tecnica non scende) e a volte +1 su tecnica o passaggio; rischio x1.
   Moltiplica la probabilita' del calo di weeklyGrowthFields (31+) e il fattore _fx24 dei due rischi d'infortunio dell'eroe (simulata e dal
   vivo); i compagni (passoRosa914) non ne sono toccati. Salvato p.fisico439={s,piano} (facoltativo). Rosso window.__CPM_NO_G439. */
function _no439(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G439;}catch(_e){return false;}}
const PIANI439=[
  {id:"intensa",e:"🏋️",t:"Preparazione intensa",d:"Il corpo regge meglio: calo fisico quasi dimezzato. Più carichi, più rischio d'infortunio (+35%).",decl:0.55,inf:1.35,fat:0},
  {id:"minuti",e:"⏱️",t:"Gestione dei minuti",d:"Riposo e turnover: infortuni −35%, recuperi più veloci. Il calo fisico rallenta poco.",decl:0.85,inf:0.65,fat:-4},
  {id:"tecnica",e:"🎯",t:"Lavoro sulla tecnica",d:"Le gambe calano come sempre, ma tecnica e tiro restano: ogni tanto +1 su tecnica o passaggio.",decl:1,inf:1,fat:0,soloFisico:true,piu:0.08},
  /* [giro 2438 · PO-2665, scelta di Antonio 25/12 09:29 «Sì, leggero, dai 33 anni»: «ogni estate scegli come gestirlo, per esempio meno minuti
     o un ruolo più arretrato»] Il ruolo arretrato e' SOLO una scelta del giocatore e non cambia la posizione scritta (resti attaccante in
     partita: scene e highlight non cambiano): calo un quarto piu' lento, ma tocca le armi dell'attaccante (tiro, dribbling, velocita') e
     risparmia fisico, visione e posizione; ogni tanto +1 su posizionamento o passaggio. */
  {id:"arretrato",e:"🧭",t:"Qualche metro più indietro",d:"Giochi più lontano dalla porta: calo più lento (−25%), ma a calare sono tiro, dribbling e corsa. Ogni tanto +1 su posizione o passaggio.",decl:0.75,inf:0.9,fat:-2,colpisce:["tiro","dribbling","velocità"],piu:0.08,piuK:["posizionamento","passaggio"]}];
/* [giro 2438 · PO-2665] IL CALO DAI 33 ANNI. Prima: probabilita' settimanale di perdere un punto 0,30 a 33-34 anni e 0,35 dai 35 (giro 69,
   PO-156) → misurato (eta-2438, 40 carriere) l'OVR scendeva di ~1,5 a stagione: 93 a 31, 80 a 39, «quasi non invecchia». Ora 0,48 · 0,58 ·
   0,68 (37+): ~2,5-3 punti a stagione, leggero ma visibile. Sotto i 33 anni nulla cambia. E' una probabilita' per settimana: una carriera
   gia' iniziata non ha nessun salto al caricamento, cala solo un po' piu' in fretta da li' in poi. Rosso window.__CPM_NO_G2438 (curva di prima). */
function caloEta2438(age){try{if(typeof window!=='undefined'&&window.__CPM_NO_G2438)return null;}catch(_e){}const a=age||18;return a>=37?0.68:a>=35?0.58:a>=33?0.48:null;}
function fisico439(p){const N={decl:1,inf:1,fat:0,soloFisico:false,piu:0,id:null};try{if(_no439()||!p||(p.age||18)<30)return N;const f=p.fisico439;if(!f||f.s!==(p.season||1))return N;
  const P=PIANI439.find(x=>x.id===f.piano);return P?{...N,...P}:N;}catch(_e){return N;}}
function fisico439Aperto(p){return !_no439()&&!!p&&(p.proStatus||"u18")==="pro"&&(p.age||18)>=30&&(p.week||1)<=4&&!p.retired&&!(p.fisico439&&p.fisico439.s===(p.season||1));}
function CardFisico439({player,onScegli}){
  if(!fisico439Aperto(player))return null;
  return(<Card data-cpm="fisico-439" style={{padding:"12px 14px",marginBottom:8}}>
    <div style={{fontSize:FS.caption,color:TH.muted,textTransform:"uppercase",letterSpacing:1.5,marginBottom:2,fontWeight:_W1380}}>La tua stagione fisica</div>
    <div style={{fontSize:FS.small,color:TH.muted,marginBottom:8,lineHeight:1.4}}>{player.age} anni. {caloEta2438(player.age)!=null?"Il corpo comincia a chiedere il conto: senza un piano il calo è più veloce. ":""}Lo staff ti chiede come preparare la stagione: la scelta vale fino all'estate.</div>
    {PIANI439.map(x=>(<button key={x.id} data-piano439={x.id} onClick={()=>onScegli(x.id)} className="cpm-press"
      style={{display:"block",width:"100%",textAlign:"left",padding:"10px 12px",marginTop:6,borderRadius:RAD.md,border:"1px solid "+TH.cardBorder,background:TH.surface2,color:TH.text,cursor:"pointer"}}>
      <div style={{fontSize:FS.small,fontWeight:FW.bold}}>{x.e} {x.t}</div>
      <div style={{fontSize:FS.caption,color:TH.muted,marginTop:2,lineHeight:1.35}}>{x.d}</div></button>))}
  </Card>);}
function generateTransferOffer(player,pref){
  // [6.34.0 STAB-9] niente offerte di trasferimento mentre sei in PRESTITO — guardia al CHOKEPOINT unico
  //   (prima solo 1 dei 3 call-site controllava !p.loan: il mercato invernale e il bottone «genera offerta»
  //   dell'agente la bypassavano → un giocatore in prestito poteva firmare altrove ignorando il club madre).
  /* [7.436.0 consolidamento collaudo PO] NIENTE OFFERTE A CHI HA ANNUNCIATO IL RITIRO: la stagione
     d'addio (7.432) e' un impegno pubblico — nessun club ingaggia chi appende gli scarpini a maggio.
     Stessa classe della guardia sul prestito: al CHOKEPOINT unico, cosi' nessun call-site la scavalca. */
  if(player&&player.retireAnnounced===(player.season||1))return null;
  if(player&&player.loan)return null;
  const _st913=statoPausa913(player);if(_st913==="ferma")return null;/* [giro 913] l'anno fermo: nessun club ti cerca */
  const pOvr=player.ovr||60;
  const seasons=player.season||1;
  const matches=player.totalMatches||0;
  const currentP=player.club?.p||60;

  // OVR-based prestige range
  let minP,maxP;
  if(pOvr<65){minP=40;maxP=65;}
  else if(pOvr<70){minP=50;maxP=72;}
  else if(pOvr<74){minP=58;maxP=80;}
  else if(pOvr<78){minP=65;maxP=86;}
  else if(pOvr<82){minP=72;maxP=92;}
  else if(pOvr<86){minP=80;maxP=97;}
  else{minP=88;maxP=99;}

  // Season cap: early career blocks elite clubs
  if(seasons<=1)maxP=Math.min(maxP,70);
  else if(seasons<=2)maxP=Math.min(maxP,80);
  else if(seasons<=3)maxP=Math.min(maxP,88);
  if(_st913==="dopo"){minP=Math.max(35,minP-PAUSA913.prest);maxP=Math.max(minP+5,maxP-PAUSA913.prest);}/* [giro 913] dopo l'anno fermo: club un gradino sotto */

  let candidates=CLUBS.filter(c=>{
    if(c.id===player.club?.id||c.n===player.club?.n)return false;
    if(c.p<minP||c.p>maxP)return false;
    return transferCredibility(pOvr,seasons,matches,c.p,currentP);
  });

  /* [Voce nuova · squadra del cuore / estero] la pista del procuratore: il club l'ha gia' valutato valutaClubAgente (rosso __CPM_NO_GCUORE) */
  if(pref&&pref.mode==="club"&&pref.forza&&pref.clubId&&!_noCuore()){const _t=CLUBS.find(c=>c.id===pref.clubId);if(_t&&_t.id!==player.club?.id)candidates=[_t];}
  if(!candidates.length){
    // Fallback: find any reasonable club
    candidates=CLUBS.filter(c=>c.id!==player.club?.id&&c.p>=40&&c.p<=clamp(pOvr+10,50,78));
  }
  if(!candidates.length)return null;

  // E-2: preference filter (backward-compat — pref=null/undefined → unchanged)
  if(pref&&pref.mode&&pref.mode!=="any"){
    if(pref.mode==="prestige"&&pref.prestigeTarget){
      const prefC=candidates.filter(c=>Math.abs((c.p||60)-(pref.prestigeTarget||70))<=15);
      if(prefC.length)candidates=prefC;
    }else if(pref.mode==="club"&&pref.clubId){
      const prefC=candidates.filter(c=>c.id===pref.clubId||c.n===pref.clubId);
      if(prefC.length)candidates=prefC;
    }
  }

  const club=pick(candidates);
  // E-3: 4 transfer types with realistic loan sub-types
  const _types4=["prestito","prestito con opzione","prestito con obbligo","trasferimento definitivo"];
  const _noLoan28=player.contractExpired||(player.proStatus||"u18")==="u18";/* [7.8.28 QA, stessa ratio STAB-10] uno SVINCOLATO non può andare «in prestito» (il club madre sarebbe quello che l'ha scaricato, col contratto SCADUTO come parentContract → a fine stagione rientro d'ufficio con contratto fantasma); un U18 idem (parentClub U18 → al rientro un PRO tornava nel pool Primavera bypassando ProTransitionScreen) */
  let type=_noLoan28?"trasferimento definitivo":pOvr<63?"prestito":pOvr<70?pick(_types4.slice(0,2)):pOvr<75?pick(_types4.slice(0,3)):pick(_types4);
  /* [giro 351, PO-607 «queste offerte sono ridicole» — rosso window.__CPM_NO_G351] UN'OFFERTA E' UN PASSO AVANTI O LATERALE PER
     QUALCOSA. Misurato (tests/visual/offerte-351.mjs, 8.064 offerte): il 19% erano «assurde» (club piu' debole di 5+ punti che offre
     a chi gioca un prestito o un ruolo peggiore), il 46% non miglioravano niente (ne' prestigio, ne' ruolo, ne' stipendio, ne' durata),
     il 43% mostravano morale/crescita alti senza un guadagno vero (erano dadi rng(5,20)/rng(5,15)). Regole, per un professionista
     sotto contratto (svincolati e Primavera restano come prima):
       · club PIU' FORTE (+5): ambizione — tipo e minuti come prima, stipendio non sotto quello di oggi (prestito: non sotto il 90%);
       · club ALLA PARI (±4): almeno lo stesso ruolo (chi e' riserva sale), e se il ruolo non sale lo stipendio cresce del 10-25%;
       · club PIU' DEBOLE (-5): a chi e' in rotazione o titolare solo trasferimento definitivo, da titolare, con +15-35% di stipendio;
         a una riserva anche un prestito, ma da giocatore in rotazione o titolare.
     Morale e crescita si calcolano da cio' che l'offerta e' davvero (prestigio, ruolo, stipendio), non piu' a caso. */
  const _g351=!(typeof window!=='undefined'&&window.__CPM_NO_G351)&&!_noLoan28&&!!player.club&&player.club.p!=null;
  const _rv351={primavera:0,riserva:1,rotazione:2,titolare:3,leader:3};/* il minutaggio arriva fino a «Titolare»: un leader che resta titolare non scende */
  const _rNow351=_rv351[player.squadRole]!=null?_rv351[player.squadRole]:2;
  const _dp351=club.p-currentP,_verso351=_dp351>=5?"su":_dp351<=-5?"giu":"pari";
  if(_g351&&_verso351==="giu"&&_rNow351>=2)type="trasferimento definitivo";
  const _pr2383=!!(pref&&pref.prestito2383)&&!_no2383()&&!_noLoan28&&_rNow351<2;if(_pr2383)type="prestito";/* [giro 2383] il prestito per giocare chiesto al procuratore: secco, da titolare */
  if(pref&&pref.cessione2385)type="trasferimento definitivo";/* [giro 2385] ha chiesto la cessione: sotto 70 il mercato proponeva solo prestiti */
  const isPrestito=type.includes("prest");
  const isLoanOpt=type==="prestito con opzione";
  const isLoanObl=type==="prestito con obbligo";
  // E-3: buyClause for loan-with-option/obligation
  const _buyClause=(isLoanOpt||isLoanObl)?Math.round((pOvr*35000+club.p*20000)*(player.hasAgent?1.12:1.0)/100)*100:null;
  const _minMatches=isLoanObl?10:null;
  const _baseWage=_ovrToWageWeekly133(pOvr,club.p);
  let wage=Math.round(_baseWage*(1+rngF(-0.1,0.1))*(player.hasAgent?1.15:1.0));
  const duration=isPrestito?1:durata438(player,rng(2,4));/* [PO-438] dai 32 anni al massimo 2, dai 34 uno */
  let minutaggio=isPrestito?rng(30,70):rng(50,90),moralBonus=rng(5,20),growthBonus=rng(5,15);
  if(_g351){/* [giro 351] vedi sopra */
    const _fl=_verso351==="su"?30:_verso351==="pari"?(_rNow351>=2?70:45):(_rNow351>=3?75:_rNow351===2?70:_pr2383?72:45);
    if(minutaggio<_fl)minutaggio=rng(_fl,Math.max(_fl,90));
    const _rNew=minutaggio>=70?3:minutaggio>=45?2:1;
    const _curW=Math.max(1,(player.contract&&player.contract.wage)||_ovrToWageWeekly133(pOvr,currentP));
    const _wMin=_verso351==="giu"?_curW*rngF(1.15,1.35):_verso351==="pari"?(_rNew>_rNow351?_curW:_curW*rngF(1.10,1.25)):_curW*(isPrestito?0.9:1.0);
    wage=Math.round(Math.max(wage,_wMin));
    const _gp=Math.max(0,_dp351),_lp=Math.max(0,-_dp351),_wr=wage/_curW;
    moralBonus=clamp(Math.round(2+_gp*0.5+Math.max(0,_rNew-_rNow351)*4+Math.max(0,_wr-1)*15-Math.max(0,_rNow351-_rNew)*3-_lp*0.15),1,20);
    growthBonus=clamp(Math.round(3+_gp*0.3+(_rNew-_rNow351)*2+(club.p>=80?2:0)),1,15);
  }
  if(_st913==="dopo")wage=Math.round(wage*PAUSA913.stip);/* [giro 913] dopo l'anno fermo: stipendio tagliato */
  const _o448={...(_st913==="dopo"?{taglio913:{stip:PAUSA913.stip,prest:PAUSA913.prest}}:{}),club,type,minutaggio,moralBonus,growthBonus,prestigeRatio:club.p/Math.max(1,currentP),wage,duration,...((isLoanOpt||isLoanObl)?{buyClause:_buyClause,minMatches:_minMatches}:{})};
  /* [giro 448, PO-652 — dubbio 4 del giro 351] REGISTRO DELLE OFFERTE, INERTE come il libro mastro del 7.496: solo un push dentro
     try/catch, il gioco non lo legge mai. Ogni offerta generata (finestra estiva, inverno, lista trasferimenti, saga, agente) lascia
     una riga `cpmEv("offerta")` con il giocatore di oggi e i termini proposti: la sonda offerte-448 la raccoglie su carriere simulate
     per contare quanto spesso capita ogni tipo e se le regole del giro 351 reggono su carriere vere. `n448` numera le offerte della
     pagina (il registro e' un anello da 400 voci e si svuota a ogni partita dal vivo: la sonda lo legge a ogni settimana). */
  try{if(typeof cpmEv==="function"&&!(typeof window!=="undefined"&&window.__CPM_NO_G448)){/* rosso __CPM_NO_G448: registro spento, il guardiano offerte-448 deve dichiararsi CIECO */generateTransferOffer._n448=(generateTransferOffer._n448||0)+1;
    cpmEv("offerta",{n448:generateTransferOffer._n448,s:player.season||1,w:player.week||1,ovr:pOvr,eta:player.age||null,ruolo:player.squadRole||null,
      pro:(player.proStatus||"u18"),svinc:!!player.contractExpired,da:(player.club&&player.club.id)||null,daP:currentP,daLg:(player.club&&player.club.lg)||null,
      a:club.id||null,aN:club.n||null,aP:club.p,aLg:club.lg||null,tipo:type,min:minutaggio,mor:moralBonus,cre:growthBonus,stip:wage,
      stipOggi:(player.contract&&player.contract.wage)||null,durOggi:(player.contract&&player.contract.duration)||null,dur:duration,g351:_g351,pref:(pref&&pref.mode)||null});}}catch(_e448){}
  return _o448;
}
/* [giro 4050 · PO-4277] IN PRIMAVERA SI STA UN ANNO SOLO.
   A fine stagione si diventa sempre professionisti: chi ha convinto firma col suo club (o piu' in alto), a tutti arriva una proposta vera di un
   club della seconda serie del suo Paese, con un posto da titolare promesso (ruoloPromesso94: vale per tutta la stagione della firma). Per chi
   non e' ancora pronto per la prima squadra quella e' la proposta principale. Chi in un salvataggio e' gia' al secondo anno lo finisce e poi
   passa. Restano firme definitive, mai prestiti (scelta del PO, STAB-10). Rosso __CPM_NO_G4050. */
function _g4050(){return !(typeof window!=="undefined"&&window.__CPM_NO_G4050);}
/* com'e' andato l'anno: "prima" (la prima squadra ti vuole) | "seconda" (si parte dalla seconda serie) — titolo e riga della schermata delle offerte */
function esito4050(offers){const pro=(offers||[]).find(o=>o.id==="same_pro"&&o.isMain),b=(offers||[]).find(o=>o.serieB4050);
  const n=o=>(o&&o.club&&(o.club.n||o.club.name))||"il club";
  return pro?{k:"prima",t:"La prima squadra ti vuole",s:`Un anno di Primavera ti è bastato: ${artClub1426(n(pro),"")} ti offre il primo contratto. Puoi firmare o partire da un'altra parte: da oggi sei un professionista.`}
    :{k:"seconda",t:"Si comincia a fare sul serio",s:`Il primo contratto è qui. ${cap1426(artClub1426(n(b),""))} ti vuole titolare in ${(b&&b.club&&b.club.lg)||"Lega B"}: un anno intero in campo fra i grandi vale più di dieci panchine.`};}
// Generate pro contract offers at end of U18 career
function generateProContracts(player){
  /* [7.262.0 collaudo PO «cambiano le squadre, prima carica alcune squadre e poi ne mostra altre! bug grave!»]
     Le offerte nascevano da _pk()/_rf() NON seedati ed erano calcolate nel corpo del render di
     ProTransitionScreen: bastava un qualunque re-render del contenitore (una notifica, l'autosave, un timer)
     perche' club e stipendi venissero riestratti sotto gli occhi del giocatore. Ora l'intera generazione usa
     uno stream SEEDATO sull'identita' del giocatore (nome+nazione+stagione+club+u18Seasons): le stesse
     offerte a ogni render E dopo un reload, per costruzione. `_pk`/`_rf`/`_ri` sostituiscono pick/rngF/rng
     SOLO dentro questa funzione. */
  const _prg=(typeof seededRng==="function")?seededRng((hashStr("prooff|"+(player.name||"?")+"|"+(player.nation||"")+"|"+(player.club?.id||"")+"|"+(player.season||1)+"|"+(player.u18Seasons||0))>>>0)||1):Math.random;
  const _pk=a=>(a&&a.length)?a[Math.floor(_prg()*a.length)%a.length]:undefined;
  const _rf=(a,b)=>a+_prg()*(b-a);
  const _ri=(a,b)=>a+Math.floor(_prg()*(b-a+1));
  const ovr=player.ovr||60;
  const u18S=player.u18Seasons||0;
  const _uno4050=_g4050();
  const forced=_uno4050||u18S>=2; // [giro 4050] un anno solo (prima: max 2 stagioni)
  const perf=Math.min(10,(player.goals||0)*0.35+(player.matches||0)*0.12+(ovr-50)/6);
  const agentMult=player.hasAgent?1.15:1.0; // Sprint 26B: agent negotiation bonus
  // Sprint D1: gerarchia → leva sull'ingaggio del contratto principale
  const roleWageBonus=player.squadRole==='leader'?1.12:player.squadRole==='titolare'?1.06:1.0;
  const offers=[];
  // 1. Same club first pro contract — conditional on performance (Sprint 105)
  const parentName=((player.club?.n||player.club?.name||"?")+"").replace(/\s+(Primavera|U18)\s*$/i,"").trim();
  // [6.28.0 collaudo PO «primavera 2 con 36 squadre, il calendario inizia contro l'Inter»] FIX CRITICO:
  //   il club "senior" del primo contratto ereditava per spread la lega U18 (lg:"Primavera 1/2"), che NON esiste
  //   tra i club senior → getLeagueClubs cadeva sul fallback per NAZIONALITÀ (36 club = Lega A+B mescolate: "Modena
  //   con l'Inter"). Ora la lega senior si RISOLVE dall'id del club (U18_CLUBS_P2 deriva da Lega B → "serie B").
  const _seniorC=CLUBS.find(c=>c.id===(player.club?.id));
  const _seniorLg=(_seniorC&&_seniorC.lg)||(player.club?.lg==="Primavera 1"?"Lega A":player.club?.lg==="Primavera 2"?"Lega B":(player.club?.lg&&CLUBS.some(c=>c.lg===player.club.lg)?player.club.lg:"Lega B"));
  const parentClub={...(player.club||{}),n:parentName,name:parentName,isU18:false,p:(player.club?.p||55)+12,lg:_seniorLg};
  // Sprint 133: use unified wage helper (weekly €)
  const _wageWeek133=_ovrToWageWeekly133(ovr,parentClub.p||55);
  // Sprint 105: First Team offer requires minimum performance threshold
  const _promessa910=(typeof giugnoGarantito910==="function")&&giugnoGarantito910(player);/* [giro 910 · PO-625] sei rimasto a gennaio e l'Indice e' >= 75: il club madre mantiene la promessa */
  const _esordio912=!_promessa910&&(typeof primoContratto912==="function")&&primoContratto912(player)&&!(ovr>=64&&perf>=3.5);/* [giro 912 · D13] una presenza in prima squadra sblocca il primo contratto da OVR 62 */
  const _qualifiesFirstTeam105=(ovr>=64&&perf>=3.5)||_promessa910||_esordio912;
  if(_qualifiesFirstTeam105){
    offers.push({..._promessa910?{promessa910:true}:{},..._esordio912?{esordio912:true}:{},id:"same_pro",club:parentClub,contractType:"Primo contratto professionistico",wage:Math.round(clamp(_wageWeek133*(1+_rf(-0.10,0.10)),500,500000)*agentMult*roleWageBonus),duration:_ri(1,3),role:ovr>=72?"Titolare giovane":ovr>=65?"Giovane promessa":"Aggregato alla rosa",moralBonus:14,growthBonus:perf>5?20:10,isMain:true});
  }else if(!_uno4050){
    // Non confermato in prima squadra: proposta ridotta o solo prestito
    offers.push({id:"same_pro",club:parentClub,contractType:ovr>=60?"Aggregato alla rosa (prestito interno)":"Non confermato — svincolo",wage:Math.round(clamp(_wageWeek133*0.65*(1+_rf(-0.08,0.08)),300,200000)*agentMult),duration:1,role:"Riserva giovane",moralBonus:-4,growthBonus:6,isMain:false,isNonConfirmed:true});
  }
  /* [giro 4050] la proposta della seconda serie: fra i sei club piu' vicini al livello del ragazzo (uno in cui da titolare ci sta davvero) */
  const _serieB4050=(LEAGUE_PAIRS.find(x=>x.indexOf(_seniorLg)>=0)||LEAGUE_PAIRS[0])[1];
  if(_uno4050){
    const _mira=ovr-10,_vic=CLUBS.filter(c=>c.lg===_serieB4050&&c.id!==parentClub.id).sort((a,b)=>Math.abs(a.p-_mira)-Math.abs(b.p-_mira)||String(a.id).localeCompare(String(b.id))).slice(0,6),cB=_pk(_vic);
    if(cB)offers.push({id:"serie_b",serieB4050:true,club:cB,contractType:"Primo contratto professionistico",wage:Math.round(clamp(_ovrToWageWeekly133(ovr,cB.p)*(1+_rf(-0.05,0.12)),300,80000)*agentMult),duration:2,role:"Titolare",promesso4050:"titolare",moralBonus:_qualifiesFirstTeam105?6:10,growthBonus:15,isMain:!_qualifiesFirstTeam105});
    if(!_qualifiesFirstTeam105)offers.push({id:"same_pro",club:parentClub,contractType:"Aggregato alla prima squadra",wage:Math.round(clamp(_wageWeek133*0.65*(1+_rf(-0.08,0.08)),300,200000)*agentMult),duration:1,role:"Riserva giovane",moralBonus:2,growthBonus:6,isMain:false,riserva4050:true});
  }
  // 2. External club (credibility-filtered)
  if(perf>2||forced){
    // OVR < 65 → only lower-tier clubs; OVR 65-72 → mid; OVR 73+ → higher
    const extMaxP=ovr>=73?clamp(ovr+8,70,86):ovr>=65?clamp(ovr+5,62,78):clamp(ovr+2,50,68);
    const extMinP=ovr>=73?65:ovr>=65?52:40;
    /* [giro 4050] chi non e' ancora da prima squadra non riceve la prima serie di un altro Paese: li' la proposta e' di una seconda serie estera */
    const _due4050=LEAGUE_PAIRS.map(x=>x[1]).filter(l=>l!==_serieB4050);
    const extPool=CLUBS.filter(c=>c.p>=extMinP&&c.p<=extMaxP&&c.id!==parentClub.id&&(!_uno4050||(_qualifiesFirstTeam105?c.lg!==_serieB4050:_due4050.indexOf(c.lg)>=0)));
    if(extPool.length){
      const ext=_pk(extPool);
      const _extWage133=Math.round(clamp(_ovrToWageWeekly133(ovr,ext.p)*(1+_rf(-0.10,0.15)),400,500000)*agentMult);
      // [6.37.0 STAB-10] al PRIMO contratto pro non esiste un club madre senior → un'offerta di «prestito» era
      //   fuorviante (viene comunque eseguita come trasferimento definitivo). Per scelta PO: sempre FIRMA
      //   DEFINITIVA (etichetta coerente), niente più «Prestito annuale».
      offers.push({id:"external",club:ext,contractType:ovr>=65?"Trasferimento definitivo":"Contratto professionistico",wage:_extWage133,duration:ovr>=65?_ri(2,3):1,role:ovr>=70?"Titolare":"Titolare garantito",moralBonus:8,growthBonus:15});
    }
  }
  // 3. Contratto con un club minore (fallback garantito) — [6.37.0 STAB-10] era etichettato «Prestito»
  //    (semantica indefinita al 1° pro): firma DEFINITIVA con un club di categoria inferiore, minutaggio garantito.
  if(!_uno4050){
  const loanPool=CLUBS.filter(c=>c.p<68&&c.id!==parentClub.id);
  const loanClub=_pk(loanPool.length?loanPool:CLUBS);
  offers.push({id:"loan_small",club:loanClub,contractType:"Contratto con un club minore",wage:Math.round(clamp(_ovrToWageWeekly133(ovr,loanClub?.p||45)*(1+_rf(-0.10,0.10)),300,80000)*agentMult),duration:1,role:"Minutaggio garantito",moralBonus:4,growthBonus:10});
  }
  // 4. Stay another year in U18 (ONLY if under limit)
  if(!forced){
    const isLast=u18S>=1;
    offers.push({id:"stay_u18",club:player.club,contractType:(_g236()?"Resta in Primavera":"Resta in Under 18"),wage:player.contract?.wage||200,duration:1,role:(_g236()?"Protagonista in Primavera":"Protagonista U18"),/* [giro 236 PO-430 punto 6] */moralBonus:-6,growthBonus:4,isStayU18:true,isLastChance:isLast});
  }
  return{offers,forced,perf:Math.round(perf*10)/10};
}
function generateSeasonObjectives(player){
  const ovr=player.ovr||60;
  const arcId=archLetturaDi(player.archetype);/* [giro 67 PO-098] lo stile parla col suo archetipo di riferimento */
  const p=player.club?.p||50;
  const standT=p>=80?3:p>=65?6:p>=50?9:12;
  // Sprint 107: goal target modulated by archetype
  const baseT=clamp(Math.floor(ovr/5),5,18);
  const goalT=["bomber","centravanti"].includes(arcId)?Math.min(baseT+3,22):arcId==="enfant"?Math.max(baseT-2,3):baseT;
  const objs=[{type:"goals",target:goalT,label:`Segna ${goalT} gol`,bonus:{morale:15,coachTrust:10,value:0.2}}];
  objs.push({type:"standing",target:standT,label:`Finisci nei primi ${standT}`,bonus:{popularity:15,value:0.25}});
  // Sprint 107: 3rd objective by archetype
  if(["trequartista","fantasista"].includes(arcId)){
    const aT=clamp(Math.floor(ovr/7),4,14);objs.push({type:"assists",target:aT,label:`Fornisci ${aT} assist`/* [7.209.0 collaudo PO «Dai 11 assist è sgrammaticato»] «Dai N assist» suona storto accanto agli altri obiettivi («Segna 20 gol», «Finisci nei primi 12»): il verbo giusto per l'assist in italiano calcistico è FORNIRE/servire */,bonus:{coachTrust:10,morale:12,value:0.15}});
  }else if(arcId==="leader"){
    const mT=clamp(Math.floor(ovr/4)+3,18,34);objs.push({type:"matches",target:mT,label:`Gioca ${mT} partite da leader`,bonus:{coachTrust:15,morale:10,popularity:8}});
  }else if(arcId==="velocista"){
    const mT=clamp(Math.floor(ovr/4)+6,20,34);objs.push({type:"matches",target:mT,label:`Gioca ${mT} partite`,bonus:{coachTrust:10,morale:8}});
  }else if(arcId==="enfant"){
    const aT=clamp(Math.floor(ovr/9),2,8);objs.push({type:"assists",target:aT,label:`Fornisci ${aT} assist`,bonus:{coachTrust:8,morale:15,value:0.2}});
  }else if(ovr>=75){
    const aT=clamp(Math.floor(ovr/8),3,12);objs.push({type:"assists",target:aT,label:`Fornisci ${aT} assist`,bonus:{coachTrust:8,morale:10}});
  }else{
    const mT=clamp(Math.floor(ovr/4)+5,15,30);objs.push({type:"matches",target:mT,label:`Gioca ${mT} partite`,bonus:{coachTrust:10,morale:8}});
  }
  return objs;
}
/* ── S12: Player archetypes ── [giro 67 PO-098] gli 8 di prima restano qui come ARCHETYPES_8: servono alla migrazione dei salvataggi
   e alle letture dei vecchi id; la creazione offre i 4 STILI (ARCHETYPES qui sotto). */
const ARCHETYPES_8=[
  {id:"bomber",       e:"💪", name:"Bomber",           desc:"Potenza e istinto del gol",        bonus:{tiro:+8,fisico:+5,posizionamento:+6,velocità:-2,passaggio:-3},    favored:["tiro","posizionamento","fisico"]},
  {id:"fantasista",   e:"🪄", name:"Fantasista",        desc:"Tecnica sopraffina e imprevedibile",bonus:{tecnica:+8,dribbling:+7,passaggio:+4,fisico:-4,tiro:-2},          favored:["tecnica","dribbling","passaggio"]},
  {id:"velocista",    e:"⚡", name:"Velocista",         desc:"Rapidità devastante sulla fascia",  bonus:{velocità:+10,dribbling:+5,fisico:+3,tiro:-4,mentalità:-2},         favored:["velocità","dribbling","fisico"]},
  {id:"trequartista", e:"🎨", name:"Trequartista",      desc:"Visione e assist al top",           bonus:{passaggio:+9,tecnica:+6,mentalità:+5,fisico:-3,tiro:-3},           favored:["passaggio","tecnica","mentalità"]},
  {id:"leader",       e:"🦁", name:"Leader",            desc:"Trascinatore mentale e fisico",     bonus:{mentalità:+9,fisico:+6,posizionamento:+4,velocità:-2,dribbling:-2}, favored:["mentalità","fisico","posizionamento"]},
  {id:"centravanti",  e:"🎯", name:"Centravanti",       desc:"Equilibrio perfetto in area",       bonus:{tiro:+5,posizionamento:+6,tecnica:+4,passaggio:+2,velocità:-2},    favored:["tiro","posizionamento","tecnica"]},
  {id:"enfant",       e:"✨", name:"Enfant Prodige",    desc:"Cresce più in fretta fino ai 22 anni",bonus:{tecnica:+4,velocità:+4,tiro:+3,dribbling:+3,mentalità:+2},        favored:["tecnica","velocità","tiro","dribbling","mentalità","passaggio","fisico","posizionamento"]},
  {id:"tuttocampista",e:"⚖️",name:"Tuttocampista",     desc:"Nessun punto debole, nessun picco", bonus:{tiro:+2,tecnica:+2,velocità:+2,fisico:+2,mentalità:+2,passaggio:+2,dribbling:+2,posizionamento:+2}, favored:["tiro","tecnica","velocità","fisico","mentalità","passaggio","dribbling","posizionamento"]},
];
/* [giro 67 PO-098, decisione PO 16/10 «Misura, poi motore»] QUATTRO STILI CHE CAMBIANO IL GIOCO. Prima l'archetipo non entrava nel
   motore della partita (l'eroe del motore aveva solo ovr/fiducia/forma, src/15 creaMotorePossesso) e nelle scene il successo lo decide
   probEroe dalle statistiche: l'archetipo pesava solo sulle statistiche di partenza e sulle sim. Ora ogni stile porta tre leve nel motore,
   tutte DETERMINISTICHE (nessun sorteggio in piu': il replay resta riproducibile):
   - zona: quanto i compagni cercano l'eroe secondo dove si trova (area · limite · trequarti · meta' campo), src/14 scegliRicevente;
   - scena: quali opzioni gli offre la scena (peso per esito/statistica), src/04 _pesoStile;
   - squadra: il Trascinatore alza la forza della sua squadra quando e' in campo (src/14).
   Numeri miei, dichiarati nel rapporto del giro 67 (da tarare col PO). Rosso __CPM_NO_STILI: il motore ignora lo stile. */
const ARCHETYPES=[
  {id:"finalizzatore",e:"🎯",name:"Finalizzatore",desc:"Vive in area: i compagni lo cercano per il tiro",bonus:{tiro:+8,posizionamento:+6,fisico:+3,velocità:-2,passaggio:-3},favored:["tiro","posizionamento","fisico"],
    motore:{zona:{area:1.7,limite:1.3,trequarti:0.8,meta:0.5},scena:{goal:1.35,assist:0.75,dribbling:0.9},squadra:0}},
  {id:"regista",      e:"🎨",name:"Regista",      desc:"Riceve dietro le punte e fa giocare la squadra",bonus:{passaggio:+9,tecnica:+6,mentalità:+3,fisico:-3,tiro:-3},favored:["passaggio","tecnica","mentalità"],
    motore:{zona:{area:0.7,limite:0.9,trequarti:1.5,meta:1.6},scena:{goal:0.85,assist:1.9,dribbling:1.0},squadra:0}},
  {id:"incursore",    e:"⚡",name:"Incursore",    desc:"Attacca lo spazio palla al piede, salta l'uomo",bonus:{velocità:+9,dribbling:+7,fisico:+2,tiro:-2,mentalità:-2},favored:["velocità","dribbling","fisico"],
    motore:{zona:{area:1.1,limite:1.3,trequarti:1.4,meta:0.7},scena:{goal:1.0,assist:0.9,dribbling:1.8},squadra:0}},
  {id:"trascinatore", e:"🦁",name:"Trascinatore", desc:"Gioca per la squadra: con lui in campo tutti rendono di più",bonus:{mentalità:+9,fisico:+5,posizionamento:+3,velocità:-2,dribbling:-1},favored:["mentalità","fisico","posizionamento"],
    motore:{zona:{area:1.0,limite:1.0,trequarti:1.0,meta:1.0},scena:{goal:1.0,assist:1.0,dribbling:1.0},squadra:5}},
];
/* vecchio archetipo → stile. L'Enfant non e' uno stile: diventa il tratto di crescita (player.tratti.enfant) e prende lo stile delle sue
   statistiche migliori (vedi stileDi). Fantasista → Regista (tecnica e passaggio), Tuttocampista → Trascinatore (nessun picco). */
const STILE_DA_ARCH8={bomber:"finalizzatore",centravanti:"finalizzatore",trequartista:"regista",fantasista:"regista",velocista:"incursore",leader:"trascinatore",tuttocampista:"trascinatore"};
/* id dello stile per leggere i vecchi rami (obiettivi, sim): ogni stile parla con l'id del suo archetipo di riferimento */
const ARCH8_DI_STILE={finalizzatore:"bomber",regista:"trequartista",incursore:"velocista",trascinatore:"leader"};
function stileDi(a,stats){const id=(a&&a.id)||a||"";if(ARCHETYPES.some(x=>x.id===id))return id;if(STILE_DA_ARCH8[id])return STILE_DA_ARCH8[id];
  if(id==="enfant"&&stats){let best="finalizzatore",bv=-1;for(const st of ARCHETYPES){const v=st.favored.reduce((s,k)=>s+(+stats[k]||0),0)/st.favored.length;if(v>bv){bv=v;best=st.id;}}return best;}
  return "finalizzatore";}
/* l'id «di lettura» per i rami scritti sugli 8 (obiettivi stagionali, _pSimStats): un vecchio id resta se stesso, uno stile parla col suo riferimento */
function archLetturaDi(a){const id=(a&&a.id)||a||"";return ARCH8_DI_STILE[id]||id;}
/* le tre leve dello stile per il motore (null = neutro). Rosso __CPM_NO_STILI */
function stileMotore(player){try{if(typeof window!=='undefined'&&window.__CPM_NO_STILI)return null;if(neutro287())return null;/* [giro 82 PO-287] eroe neutro: nessuna leva di stile nel motore */const id=stileDi(player&&player.archetype,player&&player.stats);const st=ARCHETYPES.find(x=>x.id===id);return st?{id,...st.motore}:null;}catch(_e){return null;}}
/* Enfant come tratto: nuovo campo player.tratti.enfant; un salvataggio con l'archetipo «enfant» lo conserva (migrazione additiva) */
/* lookup su 4 stili e 8 archetipi: i salvataggi non migrati e le carriere sintetiche delle sonde restano leggibili */
function archDi(a){const id=(a&&a.id)||a||"";return ARCHETYPES.find(x=>x.id===id)||ARCHETYPES_8.find(x=>x.id===id)||null;}
/* [giro 75, decisione PO 19/10 «togliamolo, rimane praticamente solo il Finalizzatore» · «togli anche enfant»] STILE UNICO: alla
   creazione non si sceglie piu' lo stile (l'eroe e' Finalizzatore per tutti) e il tratto Enfant non esiste piu' (niente crescita x1,35,
   niente costo -2). I salvataggi passano a Finalizzatore in migratePlayer (src/17), lo stile e l'Enfant di prima restano registrati in
   stilePrima75 / enfantPrima75. Il motore conosce ancora i 4 stili (stileMotore). Rosso __CPM_NO_STILEUNICO75 = comportamento 7.999.174. */
/* [giro 82, PO-287, decisione PO «elimina finalizzatore» · questionario «Tutto: eroe neutro»] EROE NEUTRO: niente stile di gioco da nessuna parte.
   L'eroe non ha piu' archetipo (player.archetype=null): niente bonus/malus dello stile sulle statistiche di partenza, niente crescita
   favorita, niente leve nel motore (stileMotore=null), niente bonus di successo per archetipo (succRate), niente obiettivi/testi per stile.
   I salvataggi passano a neutro in migratePlayer (src/17): lo stile di prima resta in stilePrima287. Rosso __CPM_NO_NEUTRO287 = 7.999.176. */
function neutro287(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_NEUTRO287);}catch(_e){return true;}}
function stileUnico75(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_STILEUNICO75);}catch(_e){return true;}}
function haTrattoEnfant(p){if(stileUnico75())return false;return !!(p&&((p.tratti&&p.tratti.enfant)||((p.archetype&&p.archetype.id)||p.archetype)==="enfant"));}
try{if(typeof window!=='undefined')window.__CPM_STILI={ARCHETYPES,ARCHETYPES_8,stileDi,stileMotore,archLetturaDi,haTrattoEnfant,stileUnico75,neutro287};}catch(_e){}
/* ── S12: NPC Club Personas (deterministic from club id hash) ── */
const NPC_PERSONAS=[
  {id:"dominatore",  e:"👑", name:"Dominatore",  desc:"Possesso e pressione costante", lambdaMod:+0.15, trustMod:+3},
  {id:"contropiede", e:"🗡️", name:"Contropiede", desc:"Efficiente e letale in ripartenza",lambdaMod:-0.10, trustMod:-2},
  {id:"pressing",    e:"🔥", name:"Pressing",    desc:"Alta intensità, ritmo forsennato", lambdaMod:+0.05, trustMod:+1},
  {id:"fantasioso",  e:"🎭", name:"Fantasioso",  desc:"Imprevedibile e creativo",         lambdaMod:+0.08, trustMod:+2},
];
function getClubPersona(club){const h=hashStr((club?.id||club?.n||"x"));return NPC_PERSONAS[Math.abs(h)%NPC_PERSONAS.length];}
// 5.49.3 — DE-BRANDING giornali (roadmap 1.5): testate di FANTASIA (niente nomi di media reali), id inclusi.
const NEWSPAPERS=[
  {id:"sprint",   name:"Sprint Sportivo",   short:"Sprint",     color:"#e8000d",e:"📰",tone:"epico"},
  {id:"cronaca",  name:"Cronaca di Sport",  short:"Cronaca",    color:"#003da5",e:"📋",tone:"critico"},
  {id:"totale",   name:"Zona Mista",     short:"Zona Mista",color:"#7c3aed",e:"📄",tone:"drammatico"},
  {id:"rete",     name:"Sport in Rete",        short:"Sport in Rete", color:"#16a34a",e:"🗞️",tone:"analitico"},
  {id:"direttatv",name:"Diretta Sport TV",  short:"Diretta TV", color:"#0099d6",e:"📡",tone:"diretto"},
];
// Sprint 74: seeded NPC jersey number assignment per club/season
const _genNpcJerseyNums=(club,season)=>{
  let s=Math.abs(hashStr((club?.id||"x")+"_jrs_"+(season||1)))||7919;
  const used=new Set();const out=[];
  while(out.length<10){s=((s*1664525)+1013904223)>>>0;const n=(s%99)+1;if(!used.has(n)){used.add(n);out.push(n);}}
  return out;
};
const _getAvailNums=(club,season,trust,fanLegend,heroNum)=>{
  /* [giro 639 PO-823] i numeri presi sono quelli VERI dei compagni (maglie600, col numero dell'eroe riservato): cio' che la scheda Club e
     le formazioni mostrano. Rosso __CPM_NO_G639: i dieci numeri sorteggiati di prima (Sprint 74). */
  const _m600=(typeof maglie600==="function")?maglie600(club,season,heroNum||0):null;
  const npc=new Set(_m600||_genNpcJerseyNums(club,season));
  const free=[...Array(99)].map((_,i)=>i+1).filter(n=>!npc.has(n));
  const sac=(fanLegend||[]).filter(f=>f.clubId===club?.id).reduce((m,f)=>Math.max(m,f.seasons||0),0);
  const pri=Math.min(100,(trust||50)*0.5+sac*10);
  if(pri>=70)return free;
  if(pri>=40)return free.filter(n=>n>=10);
  return free.filter(n=>n>=20);
};
