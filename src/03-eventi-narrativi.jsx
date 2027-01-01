/* ========================================================================
 * KORWARD ELITE — frammento n° 03  (dei 21, numerati da 00 a 20)
 * src/03-eventi-narrativi.jsx
 *
 * EVENTI NARRATIVI · SPOGLIATOIO · ACHIEVEMENT
 *
 * Tutte le tabelle di testo della carriera fuori dal campo: WEEKLY_EVENTS,
 * WEEKLY_RANDOM_EVENTS, TEAMMATE_ARCHETYPES, SPOGLIATOIO_MOMENTS, WEEKLY_IMPULSES,
 * JOURNALIST_POOL, LEAGUE_NEWS_TEMPLATES, VITA_EVENTS, CAREER_MOMENTS, gli ultras,
 * CAPTAIN_TEAM_TALKS, gli infortuni (INJURY_TYPES_META / INJURY_REHAB), i dialoghi e
 * le promesse dell’allenatore, i finali di stagione e ACHIEVEMENTS.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 1326-2752   ·   1427 righe di 41427
 * La prima riga dopo questa intestazione è la riga 1326 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 1300 del file generato.
 *
 * NON si modifica CARRIER-MANAGER-AV.html: è GENERATO. Si modifica QUESTO file,
 * poi si esegue `node tools/build-src.mjs`. La prova che nulla è cambiato per
 * sbaglio è `node tools/check-src.mjs`: il ricomposto deve essere identico byte
 * per byte. La riga qui sotto chiude l'intestazione — la build taglia tutto fino
 * a essa compresa, ed è per questo che il risultato torna identico.
 * ========================================================================
 */
/* CMAV-SRC-HEADER-END */
/* [giro 352 · PO-613, foto PO «Fuori luogo per l'età dell'eroe, ha oltre 30 anni!»] L'ETA' E GLI ANNI NEL CLUB DELL'EROE.
   Lo scherzo del veterano al giovane usciva a un trentatreenne, che nello spogliatoio e' lui il veterano: 13 eventi
   settimanali presupponevano un'eta' o un'anzianita' senza guardarla (misura del guardiano eta-352: 154 estrazioni
   vere di vita su 2.032 fuori eta' in 16 carriere). Ora ognuno e' legato a queste regole condivise, e dove serve c'e'
   la variante dal lato del veterano. anniClub352 = stagioni CHIUSE di fila nel club attuale (lo storico ha clubId;
   la Primavera dello stesso club conta). Rosso: window.__CPM_NO_G352 = condizioni e testi di prima. */
const no352=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G352;}catch(_e){return false;}};
const eta352=(p)=>(p&&p.age)||18;
const anniClub352=(p)=>{try{const c=p&&p.club;if(!c)return 0;const h=(p.history)||[];let n=0;
  for(let i=h.length-1;i>=0;i--){const x=h[i];if(x&&((x.clubId!=null)?x.clubId===c.id:(x.club&&(x.club===c.n||x.club===c.name))))n++;else break;}return n;}catch(_e){return 0;}};
const giovane352=(p)=>eta352(p)<=25;
const veterano352=(p)=>eta352(p)>=30;
const nuovo352=(p)=>anniClub352(p)===0;
/* [giro 1601] un ingaggio vero: in Primavera (u18) il club non paga nessuno stipendio (weeklyEconomyFields src/18 esce subito), e
   il ragazzo leggeva «la prima busta paga vera della tua vita» alla seconda settimana e un orologio che «costa quanto un mese
   del tuo ingaggio» con 0 € sul conto. Rosso __CPM_NO_G1601 = condizioni di prima. */
const no1601=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1601;}catch(_e){return false;}};
/* il mare si fa a inizio o fine stagione (settimana 6 = ottobre, 18 = dicembre: vedi i mesi del Giocatore del mese, src/18) */
const caldo1601=(p)=>{const w=p.week||1;return w<=6||w>=33;};
const ingaggio1601=(p)=>!!p&&(p.proStatus||"u18")==="pro"&&!p.contractExpired&&(((p.contract&&p.contract.wage)||0)>0);
/* [giro 1602] I RACCONTI DELL'ARRIVO SI RACCONTANO ALL'ARRIVO. Misurato su tre carriere nuove (Primavera → pro): la firma del primo
   contratto («tre copie da firmare») usciva alla 10ª, 4ª e 18ª settimana, quando il contratto si firma prima della stagione; l'armadietto
   alla 15ª, 13ª e 12ª, la prima busta paga alla 7ª e alla 19ª (lo stipendio arriva dalla prima settimana), il battesimo dello spogliatoio
   e le regole del veterano oltre la 10ª. Ora ciascuno ha la sua finestra nelle prime settimane. La vacanza in una citta' lontana usciva
   alla 4ª settimana, in pieno campionato: ora solo nella sosta di Natale (settimana 19). Rosso __CPM_NO_G1602 = condizioni di prima. */
const no1602=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1602;}catch(_e){return false;}};
const arrivo1602=(p,max)=>no1602()||(p.week||1)<=max;
const natale1602=(p)=>no1602()||(p.week||1)===19;
const no1606=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1606;}catch(_e){return false;}};
const no1603=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1603;}catch(_e){return false;}};
const primiAnni352=(p)=>{try{if((p.proStatus||"u18")==="pro"&&typeof p.proSeason==="number")return ((p.season||1)-p.proSeason)<=1;return eta352(p)<=21;}catch(_e){return false;}};
/* [giro 1395 · PO-1622, testi contro fatti] cinque eventi casuali della settimana (WEEKLY_RANDOM_EVENTS) affermavano un fatto senza controllarlo: «un tuo gol va virale»
   a stagione senza gol, «il capitano elogia il tuo impegno» all'eroe capitano, «sei in testa per diverse categorie» con media voto
   qualunque, «il tuo agente chiama» senza procuratore, «il club ti considera intoccabile» con l'eroe in lista trasferimenti. Ora
   hanno la condizione del loro fatto. Rosso __CPM_NO_G1395. */
function _no1395(){return typeof window!=='undefined'&&!!window.__CPM_NO_G1395;}
function media1395(p){try{const sn=(p&&p.season)||1;const r=((p&&p.matchHistory)||[]).filter(m=>m&&!m.national&&(m.season||1)===sn&&typeof m.rating==="number"&&isFinite(m.rating)).map(m=>m.rating);
  return r.length?r.reduce((a,b)=>a+b,0)/r.length:0;}catch(_e){return 0;}}
const WEEKLY_EVENTS=[
  // ── TRAINING — POSITIVE ──────────────────────────────────────────────────
  {w:12,txt:"💪 Allenamento eccellente! Il mister ti nota.",ef:{morale:10,form:6,coachTrust:8,fatigue:-6}},
  {w:10,txt:"👏 Elogio pubblico del mister in conferenza.",ef:{morale:13,popularity:6,coachTrust:7}},
  {w:8,txt:"🎯 Sessione tecnica perfetta. Tecnica e velocità migliorano.",ef:{tecnica:1,velocità:1,morale:5}},
  {w:7,txt:"💊 Recupero fisico sorprendente. Energia al top.",ef:{fatigue:-22,morale:7,form:9}},
  {w:7,txt:"⭐ Partitella straordinaria. Tutti ti guardano.",ef:{morale:10,coachTrust:7,form:7}},
  {w:6,txt:"🏃 Lavoro specifico sulla velocità col preparatore.",ef:{velocità:1,fatigue:8}},
  {w:6,txt:"⚽ Extra tiri in porta. Conclusioni migliorate.",ef:{tiro:1,fatigue:5}},
  {w:5,txt:"🎯 Lavoro sui passaggi. Visione di gioco in crescita.",ef:{passaggio:1,morale:4}},
  {w:5,txt:"💪 Palestra intensiva. Fisico più forte.",ef:{fisico:1,fatigue:14}},
  {w:5,txt:"🧠 Sessione tattica intensa. Posizionamento migliorato.",ef:{posizionamento:1,mentalità:1}},
  {w:7,txt:"🌀 Dribbling drill col preparatore tecnico. Piedi magici.",ef:{dribbling:1,tecnica:1,fatigue:8}},
  {w:6,txt:"🧘 Sessione mindfulness pre-allenamento. Concentrazione alle stelle.",ef:{mentalità:1,morale:6,fatigue:-5}},
  {w:6,txt:"🏋️ Recupero fisico stellare. Corpo come nuovo.",ef:{fatigue:-20,form:7,morale:6}},
  {w:5,txt:"🎯 Lavoro specifico sui calci piazzati col vice-allenatore.",ef:{tiro:1,passaggio:1,morale:4}},
  {w:5,txt:"🔬 Test atletico eccellente. Il preparatore è entusiasta.",ef:{form:8,morale:7,coachTrust:5}},
  {w:5,txt:"🏆 MVP settimana in allenamento. Il gruppo ti rispetta.",ef:{morale:11,coachTrust:8,popularity:4}},
  {w:5,txt:"🧤 Il portiere amico ti aiuta a migliorare il tiro.",ef:{tiro:1,morale:5}},
  {w:4,txt:"🥗 Piano nutrizionale rivisto. Energia e forma al top.",ef:{fatigue:-14,form:6,morale:4}},
  {w:4,txt:"🧠 Studio video avversario. Visione tattica rivoluzionaria.",ef:{mentalità:1,posizionamento:1,morale:3},studio392:true},/* [PO-392] */
  {w:4,txt:"🎶 Playlist motivazionale pre-allenamento. Sprint record.",ef:{velocità:1,morale:8,form:5}},
  {w:4,txt:"💥 Colpo di testa al limite in partitella. Il mister sorride.",ef:{fisico:1,morale:7,coachTrust:4}},
  {w:4,txt:"📊 Report tecnico positivo del direttore sportivo.",ef:{coachTrust:6,morale:8,value:0.1}},
  {w:3,txt:"🌱 Crescita silenziosa ma costante. Il lavoro paga.",ef:{morale:6,form:5,mentalità:1}},
  {w:3,txt:"🏖️ Weekend libero concesso dal mister. Torni carico.",ef:{fatigue:-25,morale:10,form:5}},
  // ── SOCIAL & MEDIA — POSITIVE ────────────────────────────────────────────
  {w:8,txt:"📺 Intervista sui media: ottima impressione.",ef:{popularity:9,morale:6,value:0.1}},
  {w:7,txt:"📈 Il tuo valore sale grazie alle prestazioni.",ef:{value:0.2,popularity:4,morale:5}},
  {w:7,txt:"🌟 Un grande club ti osserva! La voce si diffonde.",ef:{popularity:10,morale:8,value:0.3},cond:p=>p.ovr>=65&&p.proStatus==="pro"},
  {w:6,txt:"💬 Supporto caloroso dei tifosi dopo la gara.",ef:{morale:9,popularity:7}},
  {w:6,cond:p=>(p.form||70)>=68/* [7.161.0 BASSA] «momento di grazia» non a forma 35 */,txt:"🔥 Sei in un momento di grazia. Tutto funziona.",ef:{form:12,morale:8,fatigue:-8}},
  {w:5,txt:"🤝 Grande sintonia con un compagno. Spirito di squadra alto.",ef:{morale:8,coachTrust:3}},
  {w:5,txt:"📱 Un tuo video va virale: mezzo milione di views.",ef:{popularity:14,morale:7,value:0.15}},
  {w:4,txt:"🎙️ Intervista esclusiva. Il pubblico ti segue ovunque.",ef:{popularity:11,morale:6,value:0.1}},
  {w:4,txt:"🌍 Feature su un magazine europeo. Interesse internazionale.",ef:{popularity:12,morale:8,value:0.2}},
  {w:4,txt:"🎖️ Premio miglior giovane del mese assegnato dal club.",ef:{popularity:10,morale:12,value:0.15},cond:p=>(p.age||18)<=23/* [7.161.0 A5] */},
  {w:4,txt:"📺 Ospite in TV: ottima impressione, popolarità alle stelle.",ef:{popularity:13,morale:9,value:0.1}},
  {w:3,txt:"🤩 Un tuo fan ti ferma per strada. Ti senti una star.",ef:{morale:9,popularity:5}},
  {w:3,txt:"🏆 Citato in una top list di giovani europei.",ef:{popularity:12,value:0.2,morale:9},cond:p=>(p.age||18)<=23/* [7.161.0 A5] */},
  // ── TEAM / CLUB — POSITIVE ───────────────────────────────────────────────
  {w:5,txt:"🍽️ Cena col presidente. Ti promette un futuro da titolare.",pres873:"titolare"/* [giro 873] diventa un impegno con scadenza */,ef:{morale:12,coachTrust:6,popularity:5},cond:p=>promette1008(p)/* [giro 1008] rapporti tesi = nessuna promessa */&&(p.squadRole||"rotazione")!=="titolare"&&(no1606()||p.squadRole!=="leader")/* [giro 1606] nemmeno al leader, che per la verifica e' gia' titolare */&&!p.isCaptain/* [7.161.0 M1] non «prometti la titolarità» al titolare/capitano */&&(no352()||eta352(p)<=27)/* [giro 352] il «futuro» si promette a chi ce l'ha davanti */},
  {w:4,txt:"💬 Il capitano ti porta in giro per la città. Amicizia solida.",ef:{morale:10,coachTrust:5},cond:p=>no352()||(nuovo352(p)&&!p.isCaptain)/* [giro 352] la citta' si mostra a chi e' appena arrivato */},
  {w:4,txt:"🌄 Ritiro pre-campionato fantastico. Gruppo unito come mai.",ef:{morale:11,form:7,fatigue:-8},cond:p=>(p.week||1)<=3},
  {w:4,txt:"🏠 Ambiente familiare sereno. Testa libera, gambe leggere.",ef:{morale:9,fatigue:-10,form:6}},
  {w:3,txt:"⭐ Il club annuncia bonus se raggiungi 10 gol. Motivazione!",ef:{morale:14,form:8},cond:p=>(p.goals||0)<10},
  {w:3,txt:"🎮 Gaming session con i compagni. Legame fortissimo.",ef:{morale:8,coachTrust:3}},
  // ── NEGATIVE — FATIGUE / PHYSICAL ────────────────────────────────────────
  {w:11,txt:"😓 Piccolo affaticamento muscolare. Serve riposo.",ef:{fatigue:16,form:-5,morale:-4}},
  {w:7,txt:"🩹 Fastidio muscolare. Devi ridurre i carichi.",ef:{fatigue:22,form:-8,morale:-6}},
  {w:6,txt:"😔 Momento di black-out. Tutto sembra più difficile.",ef:{form:-10,morale:-10,fatigue:8}},
  {w:5,txt:"🌧️ Settimana di carichi pesanti. Corpo al limite.",ef:{fatigue:26,form:-6,morale:-5}},
  {w:4,txt:"🤒 Piccolo problema di salute. Recupero necessario.",ef:{fatigue:32,form:-13,morale:-8}},
  {w:6,txt:"❄️ Clima rigido agli allenamenti. Dolori muscolari.",ef:{fatigue:18,form:-5,morale:-4}},
  {w:5,txt:"🏥 Controllo medico: affaticamento notato. Carichi ridotti.",ef:{fatigue:20,form:-7,morale:-5}},
  {w:5,txt:"🧳 Trasferta lunga e snervante. Jet-lag alle stelle.",ef:{fatigue:24,morale:-7,form:-5}},
  {w:4,txt:"🔋 Riserve energetiche al minimo. Serve riposo assoluto.",ef:{fatigue:28,form:-9,morale:-7}},
  {w:3,txt:"🌡️ Caldo eccessivo. Allenamento ridotto per precauzione.",ef:{fatigue:15,form:-4}},
  {w:3,txt:"🤒 Raffreddore leggero. Non ti ferma ma rallenta tutto.",ef:{fatigue:20,form:-8,morale:-5}},
  // ── NEGATIVE — TEAM / SOCIAL ─────────────────────────────────────────────
  {w:9,txt:"😤 Discussione in spogliatoio. Tensione alta.",ef:{morale:-11,coachTrust:-5}},
  {w:8,txt:"🗣️ Richiamo dell'allenatore. Non sei al massimo.",ef:{morale:-12,coachTrust:-7,form:-5}},
  {w:7,cond:p=>{try{const h=(p.matchHistory||[]);const m=h[h.length-1];return !!(m&&(m.won===false||(parseFloat(m.rating)||6.5)<=6.0));}catch(e){return false;}}/* [7.161.0 BASSA] i media criticano dopo un fatto negativo REALE (classe 7.35.2) */,txt:"📰 Critica pesante dai media. Pressione psicologica.",ef:{morale:-9,fatigue:5}},
  {w:5,txt:"⚠️ Escluso dai titolari. Situazione difficile.",ef:{morale:-16,coachTrust:-9},cond:p=>p.coachTrust<50},
  {w:5,txt:"🔄 Un nuovo acquisto minaccia il tuo posto.",ef:{morale:-11,coachTrust:-5,form:-4},cond:p=>p.coachTrust<65},
  {w:5,txt:"😡 Discussione con il vice-allenatore. Atmosfera tesa.",ef:{morale:-10,coachTrust:-6}},
  {w:5,txt:"🔄 Cambio di modulo: perdi il ruolo ideale.",ef:{morale:-9,coachTrust:-4,form:-5},cond:p=>p.coachTrust<65},
  {w:4,txt:"⚔️ Rivalità accesa con un compagno per il posto.",ef:{morale:-10,coachTrust:-4}},
  {w:4,txt:"🎙️ Dichiarazione fraintesa dalla stampa. Piccola polemica.",ef:{morale:-8,popularity:-5}},
  {w:4,txt:"⚠️ Richiamo per ritardo agli allenamenti. Situazione delicata.",ef:{morale:-10,coachTrust:-8}},
  {w:4,txt:"🤦 Errore grossolano in partitella. Imbarazzo nello spogliatoio.",ef:{morale:-9,coachTrust:-5,form:-4}},
  {w:3,txt:"👎 Fischi in partitella. I compagni ti criticano.",ef:{morale:-12,form:-6}},
  {w:3,txt:"📉 Periodo down. Il mister ti parla in privato.",ef:{morale:-11,coachTrust:-5,form:-7}},
  {w:3,txt:"📵 Il club limita i social per una settimana. Frustrazione.",ef:{morale:-6,popularity:-3}},
  {w:3,txt:"🏗️ Lavori al centro sportivo. Allenamenti disturbati.",ef:{fatigue:12,morale:-5,form:-4}},
  {w:3,txt:"😤 Incomprensione tattica con il centrocampista titolare.",ef:{morale:-8,coachTrust:-3}},
  {w:2,txt:"😶 Il club acquista un attaccante nel tuo ruolo. Paura.",ef:{morale:-14,coachTrust:-6,form:-5},cond:p=>p.coachTrust<55},
  // Sprint 40 — nuovi eventi settimanali
  {w:5,txt:"⚔️ Settimana del {DERBY} contro {RIVAL}! Tensione altissima al centro sportivo: è la partita che la città aspetta.",ef:{morale:6,fatigue:8,form:4},cond:p=>{const md=(p.calendar||[]).find(m=>m.week===(p.week||1)&&!m.played);return !!(md&&typeof isDerby==="function"&&isDerby(p.club?.id,md.opponentId));}},/* [7.8.5 collaudo PO «la settimana pre-derby è finta»] fire SOLO se la gara della settimana è un DERBY REALE (isDerby) + nome del derby e del rivale */
  {w:4,cond:p=>(p.goals||0)>=1/* [7.161.0 A5] un gol virale richiede un gol */,txt:"📱 Un tuo gol è diventato virale sui social. I tifosi ti contattano in massa.",ef:{popularity:12,morale:8,value:0.04}},
  {w:4,cond:_mktOk,txt:"📰 I media parlano di interesse dall'estero per te. Voci di mercato.",ef:{popularity:8,morale:5,value:0.05}},
  {w:3,txt:"🎉 Un gruppo di tifosi ha fondato un fan club ufficiale a tuo nome.",ef:{popularity:14,morale:10}},
  {w:4,txt:"🌍 Voci di un osservatore della nazionale in tribuna per osservarti.",ef:{morale:8,form:5,popularity:6}},
  {w:6,txt:"🎙️ Un veterano dello spogliatoio ti svela segreti del mestiere. Lezione preziosa.",ef:{form:5,coachTrust:6,morale:7},cond:p=>no352()||giovane352(p)/* [giro 352] */},
  {w:6,txt:"🎙️ Un ragazzo dello spogliatoio ti chiede i segreti del mestiere. Glieli racconti come li avevano raccontati a te.",ef:{form:2,coachTrust:6,morale:7},cond:p=>!no352()&&veterano352(p)/* [giro 352 PO-613] la stessa scena dal lato del veterano */},
  {w:5,cond:p=>{try{const h=(p.matchHistory||[]);const m=h[h.length-1];return !!(m&&(m.won===false||(parseFloat(m.rating)||6.5)<=5.8));}catch(e){return false;}}/* [7.161.0 A5] «brutta partita» = sconfitta o voto basso REALI (classe 7.35.2) */,txt:"💚 Settimana di recupero mentale dopo una brutta partita. Il mister ti supporta.",ef:{morale:9,form:4,coachTrust:5}},
  {w:5,txt:"🩹 Fastidio muscolare in allenamento. Nulla di grave — ma un campanello d'allarme.",ef:{fatigue:10,form:-4,morale:-3}},
  // ── MERCATO & TRASFERIMENTI ──────────────────────────────────────────────
  {w:6,cond:p=>!!p.hasAgent&&_mktOk(p)/* [7.161.0 M1] */,txt:"💼 Il tuo agente annuncia pubblicamente che valuterà offerte a fine stagione.",ef:{popularity:8,morale:5,value:0.15}},
  {w:5,txt:"🔄 Notizia bomba: un grande club segue da settimane i tuoi allenamenti.",ef:{morale:9,popularity:10,value:0.2},cond:p=>!addioEv1514(p)},
  {w:5,txt:"📋 Il direttore sportivo ti convoca: vuole rinnovarti prima della finestra invernale.",ef:{morale:7,coachTrust:6},cond:p=>p.proStatus==="pro"&&p.coachTrust>=50&&!addioEv1514(p)},
  {w:4,txt:"✈️ Osservatori stranieri in tribuna. Il club li vede e inizia a preoccuparsi.",ef:{value:0.25,popularity:9,morale:8},cond:p=>p.ovr>=68&&p.proStatus==="pro"&&!addioEv1514(p)},
  {w:4,txt:"💰 Rumors: una proposta da 15M€ respinta dalla dirigenza. Il tuo valore esplode.",ef:{value:0.3,popularity:12,morale:7},cond:p=>p.ovr>=72&&(p.value||0)>=5&&p.proStatus==="pro"&&!addioEv1514(p)},
  {w:4,cond:p=>!!p.hasAgent&&_mktOk(p)/* [7.161.0 M1] */,txt:"🤝 L'agente negozia con discrezione. Possibile addio a fine anno.",ef:{morale:6,popularity:7,value:0.2}},
  {w:3,txt:"🚨 Flash di mercato: il tuo nome accostato a una big europea. Spogliatoio in subbuglio.",ef:{morale:4,coachTrust:-3,popularity:15,value:0.35},cond:p=>p.ovr>=75&&p.proStatus==="pro"&&_mktOk(p)},
  {w:3,cond:_mktOk,txt:"🔒 Il club blocca qualsiasi cessione. 'È incedibile' — dichiarano in conferenza.",ef:{morale:10,coachTrust:5,popularity:6}},
  // ── NOTIZIE DI CLUB ───────────────────────────────────────────────────────
  {w:6,txt:"📢 Il club annuncia un nuovo sponsor di maglia. Grande campagna pubblicitaria con te in primo piano.",ef:{popularity:10,value:0.1,morale:6}},
  {w:5,txt:"🏗️ Il club inaugura un nuovo centro sportivo ultramoderno. Allenamenti al top.",ef:{form:6,fatigue:-8,morale:8}},
  {w:5,txt:"🤝 Il club firma un accordo con un brand globale. Bonus per tutti i giocatori.",ef:{morale:11,popularity:5}},
  {w:4,txt:"👔 Cambia il direttore sportivo. Nuova gestione, nuove priorità: senti pressione.",ef:{coachTrust:-4,morale:-6,form:-3}},
  {w:4,txt:"💸 Il club acquista un big internazionale: i tifosi esplodono di gioia, tu ti senti in competizione.",ef:{morale:-5,form:3,coachTrust:-2}},
  {w:3,txt:"🏆 Il presidente promette un mercato di gennaio ambizioso. Clima eccitante.",pres873:"mercato"/* [giro 873] diventa un impegno con scadenza */,ef:{morale:10,form:5},cond:p=>promette1008(p)/* [giro 1008] rapporti tesi = nessuna promessa */&&(p.week||1)>=15&&(p.week||1)<=22&&(p.proStatus||"u18")==="pro"},
  // ── NAZIONALE & PALCOSCENICO INTERNAZIONALE ───────────────────────────────
  {w:6,txt:"🌍 Il ct della nazionale ti segue da vicino: sei nella lista dei pre-convocati.",ef:{morale:12,popularity:11,form:6},cond:p=>p.proStatus==="pro"&&p.ovr>=70},
  {w:5,txt:"📺 Il tuo nome appare per la prima volta in una lista ufficiale della nazionale.",ef:{popularity:14,morale:11,value:0.2},cond:p=>p.proStatus==="pro"&&p.ovr>=68&&(no352()||(p.nationalCaps||0)===0)/* [giro 352] «per la prima volta»: solo a chi non ha ancora presenze in Nazionale */},
  {w:4,cond:p=>(p.age||18)<=23/* [7.161.0 A5] claim d'età esplicito */,txt:"🌐 Feature su un portale europeo: 'Uno dei migliori under-23 del continente'.",ef:{popularity:15,value:0.25,morale:9}},
  {w:4,txt:"🥇 Candidato al premio miglior giovane della lega. Vota il pubblico.",ef:{popularity:13,morale:10,value:0.15},cond:p=>(p.season||1)<=4&&p.ovr>=65},
  {w:3,txt:"🏅 La federazione ti invita a un evento con le leggende del calcio nazionale.",ef:{morale:14,popularity:12,coachTrust:4}},
  // ── VITA DA CALCIATORE ────────────────────────────────────────────────────
  {w:5,txt:"🏠 Trovi casa vicino al centro sportivo. Meno stress, più sonno: forma in crescita.",ef:{fatigue:-15,form:7,morale:8},cond:p=>no352()||nuovo352(p)/* [giro 352] la casa la cerca chi e' appena arrivato */},
  {w:5,txt:"👨‍👩‍👦 Visita della famiglia allo stadio. Ispirazione pura: vuoi stupirli.",ef:{morale:14,form:8}},
  {w:4,txt:"📚 Inizi a studiare la lingua locale. I compagni apprezzano: integrazione perfetta.",ef:{morale:9,coachTrust:5,popularity:5},cond:p=>no352()||nuovo352(p)/* [giro 352] «inizi»: il primo anno nel club */},
  {w:4,cond:p=>(p.proStatus||"u18")==="pro"&&(p.age||18)<=23/* [7.161.0 M1] «primo contratto serio» = giovane pro, non un U18 né un veterano milionario */,txt:"🚗 Nuova auto acquistata dopo il primo contratto serio. Senso di realizzazione.",ef:{morale:13,fatigue:-6}},
  {w:3,txt:"🎬 Invitato a un evento di gala in città. Sei ufficialmente un personaggio pubblico.",ef:{popularity:14,morale:8}},
  {w:3,txt:"🤝 Collaborazione con un'associazione benefica. Immagine pubblica alle stelle.",ef:{popularity:12,morale:11}},
  // ── PSICOLOGICI / MENTALI ─────────────────────────────────────────────────
  {w:6,txt:"🧠 Lavoro con lo psicologo sportivo: sblocchi i limiti mentali. Tutto più fluido.",ef:{mentalità:1,form:7,morale:8,fatigue:-5}},
  {w:5,txt:"🔥 Settimana di fuoco: vuoi dimostrare al mister che meriti il posto.",ef:{form:9,fatigue:10,coachTrust:6}},
  {w:4,txt:"💭 Notte insonne prima di una partita importante. L'ansia è alta.",ef:{fatigue:12,form:-5,morale:-4}},
  {w:4,txt:"🌊 Momento di dubbio: stai vivendo la carriera che desideri?",ef:{morale:-7,form:-4,mentalità:1}},
  {w:3,txt:"⚡ Scintilla: un momento in allenamento ti ricorda perché ami questo sport.",ef:{morale:14,form:9,fatigue:-8}},
  // Template events — {CLUB}/{OVR}/{GOALS}/{SEASON} resolved at runtime
  {w:3,txt:"🏟️ Settimana speciale al {CLUB}: il mister convoca tutti per un discorso motivazionale.",ef:{morale:11,coachTrust:5,form:5}},
  {w:2,txt:"🌟 Stagione {SEASON}: il tuo percorso al {CLUB} è sempre più convincente. OVR {OVR} — e in crescita.",ef:{morale:8,coachTrust:5,popularity:6},cond:p=>(p.season||1)>=2},
  {w:2,txt:"⚽ Stai dominando questa stagione al {CLUB}: {GOALS} gol e un OVR di {OVR}. I media non parlano d'altro.",ef:{popularity:12,morale:9,value:0.15},cond:p=>(p.goals||0)>=5&&p.ovr>=65},
];
// Sprint B — resolve template placeholders {CLUB}/{OVR}/{GOALS}/{SEASON} in event text
function resolveEvText(txt,p){
  return txt
    .replace(/\{CLUB\}/g,p.club?.n||p.club?.name||"il club")
    .replace(/\{OVR\}/g,String(p.ovr||60))
    .replace(/\{GOALS\}/g,String(p.goals||0))
    .replace(/\{SEASON\}/g,String(p.season||1))
    .replace(/\{INJWK\}/g,String(p.injuryWeeks||0))
    .replace(/\{AGE\}/g,String(p.age||18))/* [7.159.0] età per i momenti «astro» */
    .replace(/\{RIVGAP\}/g,String(Math.max(1,((p.rival&&p.rival.totalGoals)||0)-(p.totalGoals||0))))/* [7.161.0 M4] gap gol REALE col rivale */
    .replace(/\{DERBY\}/g,(()=>{try{const md=(p.calendar||[]).find(m=>m.week===(p.week||1)&&!m.played);const d=md&&typeof isDerby==="function"&&isDerby(p.club?.id,md.opponentId);return d?d.name:"derby";}catch(e){return "derby";}})())/* [7.8.5] nome del derby REALE della settimana */
    .replace(/\{RIVAL\}/g,(()=>{try{const md=(p.calendar||[]).find(m=>m.week===(p.week||1)&&!m.played);return (md&&(md.opponentName||"i rivali"))||"i rivali";}catch(e){return "i rivali";}})());
}
// [7.159.0 C — anti-ripetizione a LUNGO termine] bucket dei «più freschi»: fra gli impulsi ELEGGIBILI (fuori
//   dalla finestra ravvicinata `recent` + `cond` rispettata) ritorna quelli MENO visti in tutta la carriera
//   (contatore `seen`). Il picker pesca a caso da questo bucket → prima di rivedere un impulso il gioco esaurisce
//   il pool. Puro/testabile (usato dal gioco E dalla probe career-moments-test).
function impulseFreshBucket(pool,recent,seen,condOk){
  const _r=recent||[],_s=seen||{},_ok0=condOk||(()=>true);
  /* [7.430.0 collaudo PO «conseguenza gia' vista nella carriera!» (l'orologio della squadra, di nuovo,
     a S.21)] GLI IMPULSI UNA-TANTUM NON TORNANO MAI. L'anti-ripetizione ravvicinata (ultimi 40) e il
     bucket dei meno visti fanno il loro lavoro, ma su una carriera ventennale il pool CICLA per
     costruzione — e rivivere «compri l'orologio della squadra» quando l'orologio lo possiedi da
     quindici stagioni e' incoerente. Gli eventi che producono un fatto permanente (l'orologio, la
     biografia, il murale, la donazione scoperta...) portano `once:true`: visti una volta
     (contatore a vita `impulseSeen`, 7.159), spariscono per sempre dal pescaggio. */
  const _ok=im=>_ok0(im)&&!(im.once&&_s[im.id]);
  let p=pool.filter(im=>!_r.includes(im.id)&&_ok(im));
  if(p.length<6)p=pool.filter(im=>!_r.slice(-6).includes(im.id)&&_ok(im));
  if(!p.length)return pool.filter(_ok);
  const _min=Math.min(...p.map(im=>(_s[im.id]||0)));
  const _fresh=p.filter(im=>(_s[im.id]||0)<=_min);
  return _fresh.length?_fresh:p;
}

/* ========================================
   WEEKLY RANDOM EVENTS — life events (10 pool)
   Fire during doAdvanceWeek when weekLived=false (25% chance)
======================================== */
let _lastWRE=-1,_lastImpulseId=null;/* [5.98.0 D1] anti-ripetizione consecutiva (memoria di sessione) */
function cashAgente85(p){try{if(typeof window!=="undefined"&&window.__CPM_NO_AGENTE85)return 0;
  const own=(p.sponsors||[]).reduce((a,x)=>a+((x&&x.weekly)||0),0);
  let base=own;if(!base){const sv=typeof sponsorView==="function"?sponsorView(p):null;base=sv?sv.weekly:400;}
  return Math.round(4*base/10)*10;}catch(_e){return 0;}}
/* [giro 1514] stagione d'addio annunciata: niente voci di club che ti seguono, osservatori, offerte respinte o rinnovi (misurato:
   35 anni, addio annunciato, «Notizia bomba: un grande club segue da settimane i tuoi allenamenti»). Rosso __CPM_NO_G1514. */
function addioEv1514(p){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G1514)&&!!p&&p.retireAnnounced===(p.season||1)&&!p.retired;}catch(_e){return false;}}
const WEEKLY_RANDOM_EVENTS=[
  {cond:(p)=>_no1395()||((p)=>!!(p.hasAgent&&p.agent))(p),/* [giro 1395] */txt:"🤝 Il tuo agente chiama: interesse concreto da un club importante. Sei motivato!",ef:{morale:9,popularity:6}},
  {txt:"🎽 Il club presenta la nuova maglia. Sei in prima fila per la foto. Grande hype!",ef:{popularity:8,morale:5},cond:p=>(p.week||1)<=5/* [7.161.0 BASSA] la maglia si presenta a inizio stagione, non a W25 */},
  {txt:"🌧️ Settimana di carichi pesanti. Lo spogliatoio è stanco ma unito.",ef:{fatigue:10,morale:-3}},
  {txt:"🎂 Compleanno di un compagno. Cena di squadra: il gruppo si compatta.",ef:{morale:9,fatigue:-4}},
  {cond:(p)=>_no1395()||((p)=>(p.goals||0)>0)(p),/* [giro 1395] */txt:"📱 Un tuo gol va virale sui social. La popolarità cresce di molto.",ef:{popularity:13,morale:6}},
  {txt:"🧑‍⚕️ Visita medica di routine: risultati ottimi. Sei in piena forma.",ef:{fatigue:-12,morale:5,form:4}},
  {txt:"😤 Tensione negli allenamenti dopo una brutta settimana. Serve concentrazione.",ef:{morale:-7,fatigue:5}},
  {txt:"🌟 Uno scout europeo ti osserva nell'allenamento aperto. La voce si diffonde.",ef:{morale:11,popularity:9,value:0.1}},
  {txt:"📰 Un grande quotidiano sportivo ti dedica un articolo. La notorietà cresce.",ef:{popularity:10,morale:5,value:0.05}},
  {cond:(p)=>_no1395()||((p)=>!p.isCaptain)(p),/* [giro 1395] */txt:"💬 Il capitano elogia il tuo impegno davanti a tutto il gruppo. Il mister annuisce.",ef:{morale:10,coachTrust:6}},
  {txt:"🏆 Nomina a sorpresa: sei in lista per il premio mensile del club!",ef:{morale:12,popularity:8,value:0.1}},
  {txt:"🎙️ Intervista flash post-allenamento. Rispondi con classe. I tifosi ti amano di più.",ef:{popularity:9,morale:6}},
  {txt:"🍕 Pizza e relax col gruppo. La settimana finisce bene.",ef:{morale:8,fatigue:-8}},
  {txt:"🔑 Ti viene affidata una fascia da capitano in una partitella. Responsabilità e orgoglio.",ef:{morale:13,mentalità:1,coachTrust:5},cond:p=>!p.isCaptain/* [7.161.0 BASSA] sei GIÀ il capitano: la fascia in partitella è ovvia, non un evento */},
  {txt:"📊 Analisi video individuale col mister. Esce un piano di crescita su misura.",ef:{coachTrust:8,form:5,morale:6}},
  {txt:"🎁 Il club regala gadget personalizzati. Piccola sorpresa, grande morale.",ef:{morale:7,popularity:4}},
  {txt:"🚂 Viaggio in treno con la squadra. Legame umano fortissimo.",ef:{morale:8,coachTrust:4,fatigue:-5}},
  {txt:"📸 Servizio fotografico per il sito del club. Ti senti una star.",ef:{popularity:8,morale:6}},
  {cond:_mktOk,txt:"⚠️ Qualcuno diffonde voci su un tuo possibile trasferimento. Distrazione.",ef:{morale:-6,fatigue:6}},
  {txt:"🌩️ Temporale annulla l'allenamento. Giornata libera inaspettata.",ef:{fatigue:-15,morale:5}},
  {txt:"😰 Pressione esterna per i prossimi risultati. Caricarsi o crollare.",ef:{morale:-8,fatigue:7}},
  {txt:"🎤 Compagno famoso fa una battuta su di te in conferenza. Ti scuoti.",ef:{morale:-5,popularity:5}},
  {txt:"🏟️ Visita allo stadio da solo la sera. Ispirazione e brividi.",ef:{morale:11,mentalità:1}},
  {txt:"🧊 Bagni di ghiaccio post-allenamento. Recupero accelerato.",ef:{fatigue:-18,form:7}},
  {txt:t1665("🔥 Mini-torneo tra reparti. Il tuo reparto vince. Euforia totale.","🔥 Mini-torneo tra reparti. Il tuo team vince. Euforia totale."),ef:{morale:12,form:8,coachTrust:3}},
  // Sprint 33 C8 — gossip, press, sponsor
  {txt:"🗣️ Si vocifera di tensioni tra tecnico e dirigenza. L'ambiente è carico.",ef:{morale:-5,fatigue:5}},
  {cond:_mktOk,txt:"📲 Il tuo nome rimbalza online in chiave mercato. Interesse concreto.",ef:{popularity:12,morale:7,value:0.08}},
  {cond:(p)=>_no1395()||((p)=>!p.transferListed)(p),/* [giro 1395] */txt:"🤫 Il ds ti confida: il club ti considera intoccabile. Euforia totale.",ef:{morale:12,coachTrust:7,value:0.06}},
  {txt:"🎭 Clima pesante dopo voci su un big che vuole andarsene. Unità a rischio.",ef:{morale:-6,coachTrust:-2}},
  {txt:"🎤 Conferenza stampa: il mister ti elogia davanti ai giornalisti. Visibilità.",ef:{popularity:10,morale:8,coachTrust:3}},
  {txt:"📡 Diretta TV ti dedica uno speciale. I tuoi numeri vengono analizzati in diretta.",ef:{popularity:11,value:0.07,morale:6}},
  {txt:"📰 Un giornalista ti critica pesantemente sull'edizione cartacea. Fastidio.",ef:{morale:-9,popularity:-3}},
  {txt:"🎙️ Sei ospite in un podcast calcistico. La community esplode di commenti.",ef:{popularity:10,morale:5}},
  {txt:"💼 Contatto con uno sponsor sportivo. Proposta di endorsement personale.",ef:{morale:9,popularity:8,value:0.10}},
  {txt:"👟 Un brand ti manda materiale tecnico personalizzato. Ti senti una star.",ef:{morale:7,popularity:6}},
  /* [PO-289 · giro 85] PROMETTEVA «Entrate extra» e non pagava nulla (misurato: ef = morale +8, popolarita' +5, valore +0,08; bankBalance invariato). Ora paga davvero: 4 settimane degli sponsor che hai (o, senza sponsor, dell'offerta del Procuratore, o della fascia locale) e il testo mostra la cifra. Esce solo da professionista con un agente. Rosso window.__CPM_NO_AGENTE85 = come prima. */
  {txt:"🤝 Il tuo agente finalizza un accordo commerciale secondario. Entrate extra.",ef:{morale:8,popularity:5,value:0.08},cash85:true,cond:p=>!(typeof window!=="undefined"&&window.__CPM_NO_AGENTE85)?((p.proStatus||"u18")==="pro"&&!!(p.hasAgent||p.agent)):true},
  {txt:"📦 Gadget ufficiali dallo sponsor del club distribuiti in spogliatoio. Squadra felice.",ef:{morale:7,fatigue:-5}},
  {txt:"🏅 Il club annuncia uno sponsor che include il tuo nome sul kit.",ef:{popularity:9,morale:6,value:0.05}},
  {txt:"🌐 Interview online con un media internazionale. La tua storia fa il giro del mondo.",ef:{popularity:14,morale:8,value:0.06}},
  {txt:"👁️ Uno scout tedesco ti segue da tre settimane. Lo staff ne parla.",ef:{morale:10,popularity:6,value:0.09}},
  // Sprint 111 — nuovi eventi tematici
  {txt:"⚖️ Protesta per un rigore negato. Il club presenta ricorso. Ambiente teso ma unito.",ef:{morale:-4,coachTrust:5}},
  {cond:(p)=>_no1395()||((p)=>media1395(p)>=7&&(p.matches||0)>=6)(p),/* [giro 1395] */txt:"📊 Il club pubblica le statistiche stagionali: sei in testa per diverse categorie. Orgoglio.",ef:{morale:11,popularity:8,value:0.06}},
  {txt:"🔥 Virale su Twitter/X: un tuo dribbling viene visto 3 milioni di volte in 24 ore.",ef:{popularity:14,morale:8,value:0.07}},
  {txt:"🌅 Mercato estivo: trattativa sfumata per un big. Lo spogliatoio si concentra sul campo.",ef:{morale:-3,coachTrust:4},cond:p=>(p.week||1)<=6&&(p.proStatus||"u18")==="pro"},
  {txt:"📈 Record storico del club in vista: mancano pochissimo per raggiungerlo.",ef:{morale:12,form:7}},
  {txt:"🗺️ Ritiro tattico in montagna. Il mister presenta il nuovo modulo: eccitazione e curiosità.",ef:{coachTrust:7,mentalità:1,fatigue:8}},
  {txt:"🎙️ Intervista a un media internazionale: sei definito 'il talento del momento'. Brividi.",ef:{popularity:12,morale:9,value:0.05},cond:p=>no352()||eta352(p)<=26/* [giro 352] «talento» si dice di un giovane */},
  {txt:"🏟️ Un tifoso ti riconosce per strada e scoppia in lacrime. L'impatto del calcio sulla gente.",ef:{morale:13,popularity:7}},
  {txt:"🏕️ Training camp pre-stagionale intensissimo. Ne esci più forte e con la testa giusta.",ef:{fisico:1,mentalità:1,fatigue:14},cond:p=>(p.week||1)<=3},
  {txt:"🎂 Il club festeggia il centenario. Atmosfera storica, responsabilità enorme.",ef:{morale:10,popularity:8,coachTrust:3}},
  {txt:"🏗️ Inaugurazione della nuova ala dello stadio. Il club cresce — e tu ne fai parte.",ef:{morale:8,popularity:6,value:0.05}},
  {txt:"🤜 Piccolo scontro in allenamento con un compagno. Il mister risolve tutto prima di sera.",ef:{morale:-5,coachTrust:3,fatigue:5}},
];

/* ========================================
   SPRINT 24 — A: LO SPOGLIATOIO
======================================== */
const TEAMMATE_ARCHETYPES=[
  {id:"capitano",name:"Il Capitano",icon:"🤝",desc:"Leader silenzioso. Ti difende sempre nello spogliatoio.",bond_bonus:{coachTrust:4,morale:5}},
  {id:"mentore",name:"Il Mentore",icon:"🧠",desc:"Veterano in declino. Ti insegna più di qualsiasi allenamento.",bond_bonus:{form:4}},
  {id:"amico",name:"L'Amico",icon:"😄",desc:"Stesso sogno, stessa generazione. Ridete e soffrite insieme.",bond_bonus:{morale:7,fatigue:-6}},
  {id:"conflittuale",name:"Il Rivale Interno",icon:"😤",desc:"Compete per il tuo posto. Vi sprondate a vicenda senza dirlo.",bond_bonus:{form:6,morale:-2}},
  {id:"ex_capitano",name:"L'Ex Capitano",icon:"🎖️",desc:"Ti ha ceduto la fascia dopo anni da leader. La sua esperienza resta preziosa.",bond_bonus:{coachTrust:3,morale:4}},// [7.5.0] ruolo assunto dal vecchio capitano quando l'eroe eredita la fascia (niente due capitani)
];
const SPOGLIATOIO_MOMENTS=[
  {id:"sm_derby",cond:p=>{const md=(p.calendar||[]).find(m=>m.week===(p.week||1)&&!m.played);return !!(md&&(md.type||(typeof isDerby==="function"&&isDerby(p.club?.id,md.opponentId))));},/* [6.90.0] «non è una partita normale» ⇒ coppa/europa/nazionale o derby in settimana */txt:'{nome} ti mette la mano sulla spalla: «Oggi non è una partita normale.»',alt:['{nome} ti aspetta sulla porta dello spogliatoio: «Questa la giochiamo per tutti quelli fuori.»','{nome} gira per lo spogliatoio e si ferma da te: «Stavolta si parla solo sul campo.»']/* [giro 2264] */,archetype:"capitano",choices:[
    {txt:'«Lo so. Sono pronto.»',ef:{morale:7,coachTrust:3},bond:6},
    {txt:'«Ci penserò durante il riscaldamento.»',ef:{morale:2},bond:2},
  ]},
  {id:"sm_mentor_advice",txt:'{nome} ti ferma in sala video: «Hai visto come si muove il loro terzino? Aspettalo così.»',alt:['{nome} ti prende da parte dopo la rifinitura: «Quando il loro centrale sale, attacca lo spazio alle sue spalle.»','{nome} ti mostra un video sul telefono: «Guarda dove si apre lo spazio quando il loro centrocampo si stringe.»'],/* [giro 1983] varianti dello stesso momento: si alternano, le scelte e gli effetti restano */archetype:"mentore",choices:[
    {txt:'«Ottima osservazione. Ci lavoro.»',ef:{form:5,coachTrust:4},bond:7},
    {txt:'«Ci penso io, grazie.»',ef:{form:1},bond:1},
  ]},
  {id:"sm_friend_joke",txt:'{nome} ti scrive alle 23: «Domani vinciamo. Ho sognato il tuo gol.»',alt:['{nome} ti manda un vocale a mezzanotte: «Questa settimana tocca a te. Me lo sento.»','{nome} ti scrive tardi: «Ho già pronta l\'esultanza per il tuo gol.»'],/* [giro 1983] varianti dello stesso momento: si alternano, le scelte e gli effetti restano */archetype:"amico",choices:[
    {txt:'«Perfetto, ci conto sul serio.»',ef:{morale:9,fatigue:-4},bond:8},
    {txt:'«Dormi. Ci vediamo domani.»',ef:{morale:3},bond:3},
  ]},
  {id:"sm_rival_tension",txt:'{nome} si allena un\'ora in più dopo la sessione. Ti fissa prima di andarsene.',alt:['{nome} resta in campo a tirare in porta quando gli altri sono già sotto la doccia. Ogni tanto si gira a guardarti.','A fine allenamento {nome} chiede al preparatore altri scatti. Lo dice ad alta voce, guardando verso di te.','{nome} arriva al campo mezz\'ora prima di tutti. Quando entri sta già calciando e non saluta.','In partitella {nome} ti entra duro due volte. A fine seduta resta sul campo, da solo, a lavorare.','{nome} chiede al mister di rifare l\'esercizio che ti è riuscito meglio. Poi resta a provarlo ancora.'],/* [giro 1983] varianti dello stesso momento: si alternano, le scelte e gli effetti restano */archetype:"conflittuale",choices:[
    {txt:'Resti anche tu. Mezzo giro extra.',ef:{form:7,fatigue:8},bond:5},
    {txt:'Sorridi e torni negli spogliatoi.',ef:{morale:3,fatigue:-4},bond:1},
  ]},
  {id:"sm_bad_result",cond:p=>{const r=(p.matchHistory||[]).slice(-1)[0];return !!(r&&!r.won&&!r.drew);},/* [6.90.0 collaudo PO] SOLO dopo una vera sconfitta */txt:'Dopo la sconfitta, {nome} rompe il silenzio: «Non possiamo permetterci di perdere così ancora.»',alt:['{nome} chiude la porta dello spogliatoio: «L\'ultima non era sfortuna. Diciamocelo.»','Si parla ancora della sconfitta. {nome} guarda tutti, poi te: «Così non andiamo da nessuna parte.»','{nome} spegne la musica: «Chi ha voglia di ridere dopo l\'ultima partita, esca.» Poi ti chiede cosa ne pensi.','{nome} si siede accanto a te mentre ti cambi: «Abbiamo perso in troppi modi diversi. Qualcosa non va.»']/* [giro 2264] */,archetype:null,choices:[
    {txt:'«Hai ragione. Da lunedì si cambia.»',ef:{coachTrust:5,morale:4},bond:4},
    {txt:'«È colpa del sistema di gioco.»',ef:{coachTrust:-3,morale:-2},bond:-2},
  ]},
  {id:"sm_celebration",cond:p=>{const r=(p.matchHistory||[]).slice(-1)[0];return !!(r&&(r.goals||0)>0);},/* [6.90.0] serve un TUO gol nell\'ultima gara */txt:'Dopo un gol importante, {nome} ti abbraccia forte: «Sei il più forte che abbia mai visto qui.»',alt:['{nome} ha appeso al tuo armadietto la foto del tuo ultimo gol: «Così te la ricordi quando piove.»','{nome} rifà il tuo ultimo gol con una bottiglietta, in mezzo allo spogliatoio. Ridono tutti: «Uguale, no?»','{nome} ti passa accanto e ti dà una pacca: «Quel pallone l\'ho visto entrare prima che calciassi.»','{nome} racconta il tuo ultimo gol a chi quel giorno guardava altrove: ogni volta il tiro parte da più lontano.']/* [giro 2264] */,archetype:null,choices:[
    {txt:'«Facciamolo ancora insieme.»',ef:{morale:10,popularity:6},bond:8},
    {txt:'Sorridi senza dire nulla.',ef:{morale:5},bond:3},
  ]},
  {id:"sm_crisis",cond:p=>{const r=(p.matchHistory||[]).slice(-1)[0];return !!(r&&!r.won&&!r.drew);},/* [6.90.0] mister furioso ⇒ si viene da una sconfitta */txt:'Il mister è furioso nello spogliatoio. {nome} ti sussurra: «Stai zitto. Non è il momento.»',alt:['Il mister ferma il video della sconfitta e chiede chi doveva coprire. {nome} ti tocca il braccio: «Lascialo finire.»','Il mister sbatte la lavagna sul tavolo. {nome}, senza girarsi, ti dice piano: «Adesso si ascolta.»']/* [giro 2264] */,archetype:"capitano",choices:[
    {txt:'Annuisci e ascolti.',ef:{coachTrust:6,morale:2},bond:5},
    {txt:'Prendi parola comunque.',ef:{coachTrust:-5,morale:5},bond:-3},
  ]},
  {id:"sm_mentor_storia",txt:'{nome} ti racconta quella volta che perse la finale: «Quella notte ho capito tutto.»',alt:['{nome} ti mostra una cicatrice sul ginocchio: «Otto mesi fermo. È lì che ho imparato a leggere le partite.»','{nome} ti racconta del suo esordio: «Sbagliai i primi tre palloni. Al quarto smisi di pensarci.»','{nome} tira fuori dal borsone una vecchia maglia: «Con questa siamo retrocessi. La tengo per ricordarmi come si evita.»']/* [giro 2264] */,archetype:"mentore",choices:[
    {txt:'«Grazie per avermi detto questo.»',ef:{morale:8,form:3},bond:9},
    {txt:'Annuisci educatamente e vai a cambiarti.',ef:{morale:2},bond:1},
  ]},
  {id:"sm_amico_problema",txt:'{nome} non si allena bene da due settimane. Ti chiede un consiglio.',alt:['{nome} resta seduto quando gli altri sono già usciti: «Non mi riesce più niente. A te è mai successo?»','{nome} ti chiama la sera: ha letto i commenti dopo la partita e non riesce a dormire.']/* [giro 2264] */,archetype:"amico",choices:[
    {txt:'«Parliamo stasera. Ti sei fatto condizionare.»',ef:{morale:6,coachTrust:4},bond:9},
    {txt:'«Non sono il tipo adatto a questi discorsi.»',ef:{morale:1},bond:-2},
  ]},
  {id:"sm_rientro",txt:'{nome} ti aspetta fuori dalla sala medica: «Bentornato. Ci mancavi.»',alt:['{nome} ti fa trovare lo scarpino lucidato davanti all\'armadietto: «Era ora che tornassi.»','Entri in campo col gruppo e {nome} fa partire l\'applauso: «Il posto te l\'abbiamo tenuto in caldo.»']/* [giro 2264] */,archetype:null,requiresRecovery:true,choices:[
    {txt:'«Avete retto bene senza di me.»',ef:{morale:10,fatigue:-6},bond:6},
    {txt:'«Sono solo contento di essere qui.»',ef:{morale:7,fatigue:-3},bond:4},
  ]},
];

/* [7.453.0 collaudo PO «troppo presto, ha poche partite in primavera 2» — screenshot S.1 W.4, FC Calabro
   Primavera, 70 OVR, quarta settimana di sempre] UN BRAND NON INSEGUE UN RAGAZZO DELLA PRIMAVERA.
   L'impulso dello spot personale non aveva NESSUNA condizione: usciva a chiunque, in qualunque momento
   della carriera. Cercandone altri come lui ne sono saltati fuori SEI, tutti della stessa famiglia
   commerciale e tutti senza condizione — spot, endorsement, video virale, accordo con la casa
   automobilistica, bonus-gol social, brand alimentare. Un quattordicenne con quattro presenze poteva
   riceverli tutti. Come per l'identita' della gara, la regola sta in un posto solo: serve essere
   PROFESSIONISTA e avere qualcosa da vendere — un minimo di carriera alle spalle OPPURE una notorieta'
   che la anticipa (il ragazzo esploso subito esiste, quello ignoto che firma spot no). */
const _brandOk453=(p)=>{try{return (p.proStatus||"u18")==="pro"&&(((p.totalMatches||p.matches||0)>=20)||((p.popularity||0)>=40));}catch(_e){return false;}};
/* …e una seconda, piu' leggera, per gli impulsi che non chiedono un contratto ma solo di essere
   RICONOSCIUTI (i tifosi fuori dal centro sportivo, l'asta della maglia, la fondazione che ti chiede
   di metterci il nome): bastano un po' di notorieta' o l'essere passato fra i grandi. */
const _notoOk453=(p)=>{try{return (p.proStatus||"u18")==="pro"||((p.popularity||0)>=28);}catch(_e){return false;}};
/* [7.454.0 collaudo PO «troppo presto!», terza segnalazione della stessa famiglia: la stampa chiede di
   VOCI DI MERCATO a un ragazzo della Primavera 2 alla decima settimana] Terza regola: chi ha un PESO
   nello spogliatoio e in campo. Serve alle domande che danno per scontato uno status — «la pressione di
   essere un giocatore importante», «si sente un punto di riferimento» — che a un diciassettenne di
   Primavera non si possono nemmeno porre. Il meccanismo per filtrarle esiste dal 6.97.0 (le domande
   possono dichiarare una `cond`, aggiunto per la nota PO «eviterei di parlare di Nazionale a un OVR
   basso in B»): queste tre semplicemente non lo usavano. */
const _statusOk453=(p)=>{try{return (p.proStatus||"u18")==="pro"&&(((p.totalMatches||p.matches||0)>=60)||((p.ovr||60)>=78)||((p.popularity||0)>=55));}catch(_e){return false;}};
/* Misura che ha portato a queste due righe (scanner agli atti, impulsi_primavera.mjs): contro il
   giocatore dello screenshot — 17 anni, Primavera 2, quinta settimana di sempre, 4 presenze — erano
   eleggibili 56 impulsi su 106, e TREDICI di essi presupponevano una carriera che quel ragazzo non ha.
   Tredici e' un minimo, non un totale: 50 condizioni su 106 non erano valutabili fuori dal gioco. */

/* [7.999.173 PO-154 — decisione PO 16/10 «Memoria + seguiti + contesto», opzione A+B di PROPOSTA-L6 §1]
   Misura di partenza (RAPPORTO-carriere-l6 §2 e ricalcolo sul sorgente): 40 impulsi su 106 senza condizione,
   3 scelte su 221 con una conseguenza nel tempo (solo gli investimenti), nessuna scelta ricordata. Tre pezzi:
   (1) MEMORIA: `p.impMem` {id → {c: indice scelta (-1 = mostrato senza risposta), s, w, a: settimana assoluta}},
       scritto nei due soli punti dove un impulso nasce (pescaggio) e si risolve (handleImpulseChoice).
   (2) SEGUITI: impulsi con `seg:{da,c,min,max,ctx}` che escono solo se l'impulso `da` e' stato risolto con la
       scelta `c` fra `min` e `max` settimane fa, una volta per ogni volta che l'origine e' stata scelta; il
       pescaggio li mette davanti agli altri. Un seguito puo' essere a sua volta origine (catene).
   (3) CONTESTO: le 40 voci senza condizione ne ricevono una (forma, ruolo in rosa, risultati, eta', conto),
       salvo `wi_scommessa_amici`, dichiarata universale (la tentazione non sceglie il momento).
   Campo nuovo opzionale, assente = nessuna memoria: nessun bump di SAVE_VERSION. Rossi: __CPM_NO154 (memoria e
   seguiti spenti) · __CPM_NO154C (contesto spento, le 40 voci tornano universali). Guardiano impulsi-memoria-154. */
const _off154=(k)=>{try{return typeof window!=="undefined"&&!!window[k];}catch(_e){return false;}};
const absW154=(p)=>((((p&&p.season)||1)-1)*38)+((p&&p.week)||1);
const _cx154=(f)=>(p)=>{if(_off154("__CPM_NO154C"))return true;try{return !!f(p);}catch(_e){return true;}};
const _gara154=(p)=>(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played);
const _trasf154=(p)=>(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played&&m.isHome===false);
const _ult154=(p,n)=>(p.matchHistory||[]).slice(-n);
const _vinte154=(p,n)=>_ult154(p,n).filter(m=>m&&m.won).length;
const _perse154=(p,n)=>_ult154(p,n).filter(m=>m&&!m.won&&!m.drew).length;
const _pro154=(p)=>(p.proStatus||"u18")==="pro";
/* [PO-289 · giro 84] la condizione di sempre + «ha senso nell'Ufficio» (uffOk289, src/08); col rosso __CPM_NO_IMP289 resta la sola condizione di sempre */
const _c289=(c0,spec)=>(p)=>c0(p)&&(no289()||uffOk289(p,spec));
const _conto154=(p)=>(p.bankBalance||0);
const _ruolo154=(p)=>p.squadRole||"rotazione";
const _exClub154=(p)=>(p.history||[]).some(h=>h&&h.clubId&&p.club&&h.clubId!==p.club.id)||((p.season||1)>=3);
const _casa154=(p)=>(p.history||[]).filter(h=>h&&p.club&&h.clubId===p.club.id).length>=1;
const IMP_UNIVERSALI154=["wi_scommessa_amici"];
/* [giro 71 · decisione PO 19/10 D3 «Si spengono al trasferimento»] la memoria registra anche il club (`k`) in cui la scelta e' stata
   fatta; un seguito con `seg.spo` (parla dello spogliatoio, del mister o della dirigenza di quel club) non esce piu' se oggi il club e'
   un altro. Memorie scritte prima (senza `k`) restano valide: nessuna informazione, nessuno spegnimento (migrazione additiva).
   Rosso __CPM_NO_SPO154 (il filtro torna spento). Guardiano impulsi-memoria-154, parte D. */
const _clubK154=(p)=>(p&&p.club&&(p.club.id||p.club.n))||null;
function impMem154(p,id){if(_off154("__CPM_NO154"))return null;const m=(p&&p.impMem)||{};return m[id]||null;}
/* il seguito e' pronto? origine risolta con la scelta giusta, nella finestra di settimane, e non ancora seguita */
function segOk154(id,p){try{
  if(_off154("__CPM_NO154"))return false;
  const im=WEEKLY_IMPULSES.find(x=>x.id===id);const s=im&&im.seg;if(!s)return false;
  const o=impMem154(p,s.da);if(!o||o.c==null||o.c<0)return false;
  if(s.c!=null&&(Array.isArray(s.c)?s.c:[s.c]).indexOf(o.c)<0)return false;
  const d=absW154(p)-(o.a||0);if(d<(s.min||3)||d>(s.max||20))return false;
  if(s.spo&&o.k&&!_off154("__CPM_NO_SPO154")&&o.k!==_clubK154(p))return false;
  const me=((p&&p.impMem)||{})[id];if(me&&(me.a||0)>=(o.a||0))return false;
  return !s.ctx||!!s.ctx(p);
}catch(_e){return false;}}
const _sg154=(id)=>(p)=>segOk154(id,p);
/* [giro 377 · PO-646 «Rivedere tutti gli impulsi e renderli logici e realistici, credo che questo impulso sia solo abbellimento
   inutile»] LE PROMESSE DI MERCATO SI MANTENGONO. Misurato (misura-377.mjs + lettura dei 138 impulsi): tre scelte annunciavano un
   club che non arrivava mai — «Aspettiamo — la pazienza paga» (wi_procuratore), «Ascolto la proposta» (wi_dirigente_idolo),
   «Vado — ho bisogno di giocare» (wi_prestito_inverno): solo morale/valore, nessun fatto. Ora la scelta resta nella memoria degli
   impulsi (impMem del PO-154, nessun campo nuovo nel salvataggio: il solo `f377` dentro la voce gia' esistente, assente = in attesa)
   e alla PRIMA finestra di mercato dopo la scelta il club si fa vivo davvero: ogni settimana di finestra con probabilita' P377
   (dichiarata: 45%, cioe' ~95% su una finestra intera di 5 settimane), tiro deterministico sul seme della carriera (nome+nazione)
   e sulla settimana; se la finestra si chiude senza offerta la pista e' «sfumata» e il gioco lo dice. L'impulso esce solo quando
   quella finestra e' vicina (comincia entro 6 settimane e dura almeno 2): «serve pazienza» non vuol dire sei mesi.
   Rosso window.__CPM_NO_G377 = comportamento di prima (nessuna offerta, condizioni e testi di prima). Guardiano impulsi-377. */
const no377=()=>_off154("__CPM_NO_G377");
const ATTESE377={wi_procuratore:{c:0,tipo:"club"},wi_dirigente_idolo:{c:0,tipo:"club"},wi_prestito_inverno:{c:0,tipo:"prestito"}};
const P377=0.45;
/* la prima finestra di mercato (settimane 1-5 · 19-23) che comincia DOPO la settimana assoluta della scelta, in settimane assolute */
function finestra377(a){const s0=Math.floor((a-1)/38),w0=((a-1)%38)+1;
  if(w0<=3)return[s0*38+w0+1,s0*38+5];
  if(w0<=21)return[s0*38+Math.max(19,w0+1),s0*38+23];
  return[(s0+1)*38+1,(s0+1)*38+5];}
const vicino377=(p)=>{if(no377())return true;const a=absW154(p),f=finestra377(a);return f[0]-a<=6&&f[1]-f[0]>=1;};
/* la promessa piu' vecchia ancora aperta: stato «attesa» (finestra non ancora aperta) · «ora» · «sfumata» (finestra chiusa) */
function attesa377(p){try{if(no377()||!p)return null;const m=p.impMem||{},now=absW154(p);let b=null;
  for(const id in ATTESE377){const o=m[id],sp=ATTESE377[id];if(!o||o.c!==sp.c||o.f377!=null||!o.a)continue;
    const f=finestra377(o.a);if(now>f[1]+4)continue;/* scelta di un salvataggio vecchio (prima del giro 377) con la finestra chiusa da tempo: nessun annuncio tardivo */
    const stato=now<f[0]?"attesa":now>f[1]?"sfumata":"ora";
    if(!b||o.a<b.o.a)b={id,sp,o,f,now,stato};}
  return b;}catch(_e){return null;}}
const tiro377=(p,at)=>((hashStr("att377|"+((p&&p.name)||"")+"|"+((p&&p.nation)||"")+"|"+at.id+"|"+at.now)%1000)/1000)<P377;
/* l'offerta vera: lo stesso generatore del mercato; per il prestito un club meno blasonato e il contratto e' un prestito secco */
function offerta377(p,at){try{const cur=(p.club&&p.club.p)||60;
  if(at.sp.tipo!=="prestito")return generateTransferOffer(p,p.transferRequest&&p.transferRequest.pref);
  let o=null;for(let i=0;i<4&&!(o&&o.club&&o.club.p<cur);i++)o=generateTransferOffer(p,{mode:"prestige",prestigeTarget:Math.max(40,cur-12)});
  if(!o)return null;const r={...o,type:"prestito",duration:1};delete r.buyClause;delete r.minMatches;return r;}catch(_e){return null;}}
const MSG377={wi_procuratore:{a:(c)=>`📞 Il procuratore aveva ragione: ${c} presenta un'offerta ufficiale.`,s:"🤵 Il procuratore: «Il club si è raffreddato, la pista è sfumata.»"},
  wi_dirigente_idolo:{a:(c)=>`📞 Il progetto del tuo vecchio idolo diventa un'offerta vera: ${c}.`,s:"📞 Il progetto del tuo vecchio idolo è sfumato: hanno scelto un altro."},
  wi_prestito_inverno:{a:(c)=>`📩 ${c} formalizza la richiesta di prestito.`,s:"📩 Il prestito è saltato: il club ha preso un altro giocatore."}};

/* [giro 769 · PO-1023, foto PO 08/12 sett. 20 FC Partenope: «3 secondi prima gli avevo detto che stavo bene qui. L'impulso non ha
   alcun senso, deve avere una logica. Tutti gli impulsi devono avere una logica, altrimenti sono inutili.»] L'IMPULSO NON SMENTISCE
   CIO' CHE HAI APPENA DETTO. Misurato: al procuratore che chiede «sei felice qui?» rispondi «Sto benissimo qui» (lui: «non ho fretta di
   muovermi»), e nella stessa settimana lo stesso procuratore «vuole forzare» col tuo nome sui giornali. La condizione di
   wi_procuratore_push era «hai un agente e non sei appena arrivato»: nessuna ragione per forzare, nessuna memoria di cio' che avevi
   detto. Qui la VOLONTA' DICHIARATA sul club: l'ultima risposta che il gioco ha registrato (al procuratore, agent.memory; agli impulsi,
   impMem; al mister e al rifiuto di un'offerta, dich769 — campo additivo, assente = nessuna dichiarazione), valida FIN769 settimane.
   Valori: restare · ruolo (sto bene ma voglio contare di piu') · esplora (guardiamoci intorno, con discrezione) · partire · frena
   («Fermalo — non e' il momento»). Rosso window.__CPM_NO_G769 = condizioni di prima. Guardiano impulsi-769. */
const no769=()=>_off154("__CPM_NO_G769");
const FIN769=12;
/* le risposte degli impulsi che dicono cosa vuoi fare col club (indice della scelta → volonta') */
const IMP_VOL769={wi_ex_club:{0:"restare"},wi_dirigente_idolo:{0:"esplora",1:"restare"},wi_seg_idolo:{0:"restare",1:"esplora"},
  wi_giornalista_mercato:{0:"restare",1:"esplora"},wi_procuratore:{0:"esplora",1:"partire"},wi_procuratore_push:{0:"ruolo",1:"frena"},
  wi_prestito_inverno:{1:"restare"}};
function volonta769(p){try{if(!p)return null;const now=absW154(p);let b=null;
  const metti=(v,a,f)=>{if(!v||!a||a>now)return;if(!b||a>=b.a)b={v,a,f};};
  const note=(p.agent&&p.agent.memory&&Array.isArray(p.agent.memory.note))?p.agent.memory.note:[];
  note.forEach(n=>{if(n&&n.k==="decisione"&&n.s&&n.w)metti(n.v,((n.s-1)*38)+n.w,"procuratore");});
  const m=p.impMem||{};for(const id in IMP_VOL769){const o=m[id];if(o&&o.c!=null&&o.c>=0&&IMP_VOL769[id][o.c])metti(IMP_VOL769[id][o.c],o.a,id);}
  const d=p.dich769;if(d&&d.v&&d.a)metti(d.v,d.a,d.f||"dichiarazione");
  /* [giro 2387 · PO-2614] la firma «a vita» non scade dopo dodici settimane come una frase detta in confidenza: vale finche' resti in quel
     club e non dici il contrario (altra volonta' piu' recente, o lista trasferimenti). Rosso __CPM_NO_G2387 */
  const vt=(typeof window!=="undefined"&&window.__CPM_NO_G2387)?null:p.vita2384;
  if(vt&&vt.id&&p.club&&vt.id===p.club.id&&!p.transferListed){const va=vt.a||(((vt.s||1)-1)*38)+1;if(!b||b.a<=va||b.v==="restare")return{v:"restare",a:va,f:"vita"};}
  if(!b||now-b.a>FIN769)return null;return b;}catch(_e){return null;}}
/* la ragione per cui un procuratore forza: il contratto scade, sei sottopagato, sei in lista, o gli hai chiesto tu di farti contare */
function anni769(p){const c=(p&&p.contract)||{};if(c.expiresAtSeason!=null)return c.expiresAtSeason-((p.season)||1);return c.years!=null?+c.years:9;}
/* [giro 773 PO-1027] «in scadenza» = ultima stagione del contratto (o gia' scaduto): un biennale appena firmato non e' una ragione per forzare.
   Con expiresAtSeason l'ultima stagione e' anni769=0; col solo `years` (salvataggi sintetici) e' years<=1. Rosso __CPM_NO_G773 = soglia di prima (<=1). */
function scad773(p){const c=(p&&p.contract)||{};let no=false;try{no=typeof window!=="undefined"&&!!window.__CPM_NO_G773;}catch(_e){}
  if(no||c.expiresAtSeason==null)return anni769(p)<=1;return anni769(p)<=0;}
function spinta769(p){try{const v=volonta769(p);
  if(v&&(v.v==="restare"||v.v==="esplora"||v.v==="frena"))return false;/* esplora: «giro il tuo nome con discrezione, senza forzare» */
  if(v&&(v.v==="ruolo"||v.v==="partire"))return true;
  if(p.transferListed)return true;
  if(scad773(p))return true;/* [giro 773 PO-1027] scadenza = ultima stagione, come il procuratore (giro 772) */
  const wage=(p.contract&&+p.contract.wage)||0;
  return typeof _sottopagato378==="function"&&_sottopagato378(+p.value||0,wage);}catch(_e){return false;}}
const restare769=(p)=>{const v=volonta769(p);return !!(v&&v.v==="restare");};
/* [giro 2501 · PO-2728] «GIOCHI POCO: RESTI O VAI?» UNA VOLTA SOLA. La stessa domanda aveva tre voci che non si parlavano: il procuratore che
   si fa avanti dopo due stagioni in panchina (giro 2385), il momento «Giocare, a Ogni Costo» e l'impulso del prestito d'inverno. Le prime due
   potevano uscire nella stessa settimana. Ora chi arriva dopo aspetta dodici settimane (FIN769, quanto vale una parola data), e il procuratore
   non richiama chi gli ha detto che resta, o ha firmato a vita. `chi` = chi vuole parlare adesso: "agente" | "momento" | "impulso" | "carta".
   `minuti2501` {a,r}: campo opzionale. Rosso window.__CPM_NO_G2501. */
function domandaMinuti2501(p,chi,sett){try{
  if((typeof window!=="undefined"&&window.__CPM_NO_G2501)||!p)return false;
  const now=absW154(p),S=p.season||1,N=sett||FIN769,vicina=a=>!!a&&now-a<N;
  const q=p.panchina2385,ci=p.agentCheckin;
  if(chi!=="agente"&&((ci&&ci.due&&ci.tema==="panchina")||(q&&(q.a?vicina(q.a):q.s===S))))return true;
  if(chi!=="momento"&&vicina(p.minuti2501&&p.minuti2501.a))return true;
  if(chi!=="impulso"&&vicina(((p.impMem||{}).wi_prestito_inverno||{}).a))return true;
  return(chi==="momento"||chi==="impulso")&&typeof vuoleRestare2387==="function"&&vuoleRestare2387(p);
}catch(_e){return false;}}
if(typeof window!=="undefined")window.domandaMinuti2501=domandaMinuti2501;
/* la sosta per le nazionali e' una settimana di sosta vera, non una settimana qualunque senza partita */
const sosta769=(p)=>{try{const S=(typeof SOSTE723!=="undefined")?SOSTE723:[9,19,28,35];return S.indexOf(p.week||1)>=0;}catch(_e){return false;}};
/* il compleanno e' quello della carriera (stessa formula dell'evento di vita vita_compleanno) */
const bday769=(p)=>((p.week||1)%38)===(((typeof hashStr==="function"?Math.abs(hashStr((p.name||"eroe")+"_bday")):7)%30)+3);
if(typeof window!=="undefined"){window.__CPM_VOL769=(p)=>({vol:volonta769(p),spinta:spinta769(p),restare:restare769(p)});}

/* ========================================
   SPRINT 24 — B: OGNI SETTIMANA CONTA (IMPULSI)
======================================== */
const WEEKLY_IMPULSES=[
  // [6.85.0 collaudo PO «impulsi settimanali molto ripetitivi»] +12 dilemmi (pool 48→60) + memoria persistente
  //   anti-ripetizione nel picker (player.recentImpulses, ultimi 16 esclusi).
  {id:"wi_docufilm",once:true,cat:"opportunità",cond:p=>(p.popularity||20)>=38,txt:"Il club vuole girarti addosso un mini-documentario: una troupe ti seguirà per tutta la settimana.",choices:[
    {txt:"🎬 Accetto — mi racconto",ef:{popularity:8,fatigue:5,coachTrust:-3}},
    {txt:"🚪 No grazie, prima il campo",ef:{coachTrust:3}},
  ]},
  {id:"wi_asta_maglia",cond:_notoOk453/* [7.453.0] prima ti devono riconoscere */,cat:"scelta",txt:"Il club dei tifosi mette all'asta la tua maglia per beneficenza e ti chiede un gesto in più.",choices:[
    {txt:"❤️ Aggiungo gli scarpini autografati",ef:{popularity:9,morale:5,bank:-5000}},
    {txt:"👕 Va bene la maglia",ef:{popularity:3}},
  ]},
  {id:"wi_dieta_ferrea",cond:_cx154(p=>_gara154(p)/* «per arrivare tirato alla prossima gara»: c'e' una gara */),cat:"scelta",txt:"Il nutrizionista propone una settimana di dieta ferrea per arrivare tirato alla prossima gara.",choices:[
    {txt:"🥗 La seguo alla lettera",ef:{form:5,morale:-3}},
    {txt:"🍕 Uno sgarro me lo concedo",ef:{morale:4,form:-2}},
  ]},
  {id:"wi_ex_compagno_cena",cat:"tensione",cond:p=>(p.history||[]).length>0&&(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played&&(no377()||(p.history||[]).some(h=>h&&h.clubId&&h.clubId===m.opponentId)))/* [giro 377] «ora avversario diretto della prossima giornata»: l'avversario della settimana dev'essere davvero un tuo ex club (prima bastava averne uno qualsiasi) */,txt:"Un ex compagno, ora avversario diretto della prossima giornata, ti invita a cena. Le foto girerebbero.",choices:[
    {txt:"🍽 Ci vado — l'amicizia viene prima",ef:{morale:5,coachTrust:-3}},
    {txt:"📵 Rimandiamo a dopo la partita",ef:{coachTrust:3,morale:-2}},
  ]},
  {id:"wi_torneo_padel",cond:_cx154(p=>(p.fatigue||0)<70/* nel giorno libero, non a chi e' a pezzi */),cat:"scelta",txt:"Nel giorno libero i compagni organizzano un torneo di padel. Sarà battaglia vera.",choices:[
    {txt:"🎾 Gioco per vincere",ef:{chem:7,fatigue:7}},
    {txt:"🛋 Tifo dal divano",ef:{fatigue:-5,chem:-3}},
  ]},
  {id:"wi_biografia",once:true,cat:"opportunità",cond:p=>(p.age||18)>=26&&(p.season||1)>=5/* [23/09 POC — collaudo PO «metà carriera è sbagliato, ha appena iniziato»] la biografia «a metà carriera» solo a carriera avviata: 26 anni e 5 stagioni */,txt:"Un editore ti propone la biografia «a metà carriera». Anticipo ricco, ma qualcuno la troverà prematura.",choices:[
    {txt:"📖 Firmo il contratto",ef:{bank:20000,popularity:6,coachTrust:-4}},
    {txt:"⌛ È troppo presto",ef:{coachTrust:4}},
  ]},
  {id:"wi_murale",once:true,cat:"scelta",cond:p=>(p.popularity||20)>=50,txt:"I tifosi ti hanno dedicato un murale nel quartiere e ti invitano all'inaugurazione infrasettimanale.",choices:[
    {txt:"🎨 Vado di persona",ef:{popularity:8,morale:6,fatigue:5}},
    {txt:"🙏 Ringrazio con un video",ef:{popularity:3}},
  ]},
  {id:"wi_extra_portieri",cond:_cx154(p=>(p.fatigue||0)<75&&_ruolo154(p)!=="leader"/* la sessione extra la cerca chi deve ancora conquistarsi il posto */),cat:"scelta",txt:"Il preparatore dei portieri ti offre una sessione extra di finalizzazione contro i numeri uno della rosa.",choices:[
    {txt:"🥅 Resto e calcio finché fa buio",ef:{form:6,fatigue:7,coachTrust:4}},
    {txt:"⏱ Oggi ho già dato tutto",ef:{fatigue:-2}},
  ]},
  {id:"wi_influencer",cat:"conseguenza",cond:p=>(p.popularity||20)>=45/* [7.161.0 M1] un influencer da milioni di follower non cerca un carneade */,txt:"Un influencer da milioni di follower vuole girare un «una giornata con te» dentro il centro sportivo.",choices:[
    {txt:"📱 Porte aperte",ef:{popularity:10,coachTrust:-6,fatigue:4}},
    {txt:"🚫 Il centro sportivo è sacro",ef:{coachTrust:4,popularity:-2}},
  ]},
  {id:"wi_ospedale",cond:_cx154(p=>_pro154(p)||(p.popularity||0)>=15/* qualcuno ti deve conoscere: il club ci manda anche i ragazzi della Primavera */),cat:"scelta",txt:"Il reparto pediatrico dell'ospedale cittadino chiede una visita a sorpresa per i piccoli tifosi.",choices:[
    {txt:"🏥 Ci vado con i regali",ef:{morale:8,popularity:6,fatigue:4}},
    {txt:"💸 Dono in silenzio",ef:{bank:-10000,morale:4}},
  ]},
  {id:"wi_recupero_hitech",cond:_cx154(p=>(p.fatigue||0)>=30/* il recupero serve a chi e' carico */),cat:"scelta",txt:"Il club installa una nuova area recupero hi-tech. Le sessioni extra però tolgono tempo allo spogliatoio.",choices:[
    {txt:"❄️ Ci vivo dentro",ef:{fatigue:-8,form:3,chem:-2}},
    {txt:"👥 Preferisco stare col gruppo",ef:{chem:4}},
  ]},
  {id:"wi_carita_anonima",once:true,seg:{da:"wi_ospedale",c:1,min:5,max:20},cond:_sg154("wi_carita_anonima")/* [PO-154] la donazione anonima scoperta presuppone la donazione: e' il seguito di «Dono in silenzio» */,cat:"conseguenza",txt:"Un giornalista ha scoperto una tua donazione anonima e vuole pubblicarla. «La gente deve saperlo».",choices:[
    {txt:"📰 Che esca pure",ef:{popularity:8,morale:-2}},
    {txt:"🤫 Resti anonima, o niente",ef:{morale:5}},
  ]},
  // [5.91.0 BIL-9] dilemmi con trade-off REALI: toccano bankBalance (economia 3.2), coachTrust, chimica, fatica.
  {id:"wi_sponsor_pers",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"opportunità",txt:"Un brand sportivo ti offre uno spot personale. Cachet importante, ma il mister storce il naso: «Pensa al campo».",choices:[
    {txt:"💰 Firmo — è il mio momento",ef:{bank:35000,popularity:8,coachTrust:-6}},
    {txt:"🙏 Rifiuto con eleganza",ef:{coachTrust:6,morale:-2}},
  ]},
  {id:"wi_cena_squadra",cond:_cx154(p=>(p.fatigue||0)<75/* una cena lunga in settimana non si propone a chi e' a pezzi */),cat:"scelta",txt:"I senatori organizzano una cena di squadra infrasettimanale. Sarà lunga.",choices:[
    {txt:"🍝 Ci vado — il gruppo conta",ef:{chem:8,morale:6,fatigue:8}},
    {txt:"🛌 Salto — devo recuperare",ef:{fatigue:-6,chem:-4}},
  ]},
  {id:"wi_investimento",cond:_cx154(p=>_pro154(p)&&_conto154(p)>=60000/* «serve liquidita' subito»: la liquidita' c'e' */),once:true,cat:"conseguenza",txt:"Il tuo consulente propone un investimento immobiliare «sicuro». Serve liquidità subito.",choices:[
    {txt:"📈 Investo metà del conto",ef:{bank:-40000,quotaConto265:0.5,morale:3}/* [PO-265] costa davvero la meta' del saldo (bank265, src/18); bank:-40000 resta solo per il rosso __CPM_NO_META265 */,flag:"investment",inv:"prudente",note:"rendita a fine stagione"},
    {txt:"🏦 Tengo i soldi fermi",ef:{morale:1}},
  ]},
  {id:"wi_beneficenza",cond:_notoOk453/* [7.453.0] prima ti devono riconoscere */,cat:"scelta",txt:"La fondazione del club ti chiede di finanziare un campetto di quartiere, a nome tuo.",choices:[
    {txt:"❤️ Lo pago io",ef:{bank:-25000,popularity:12,morale:8}},
    {txt:"🤝 Partecipo solo all'evento",ef:{popularity:4}},
  ]},
  {id:"wi_procuratore_push",cat:"tensione",cond:p=>!!p.hasAgent&&_mktOk(p)&&(no769()||spinta769(p))/* [giro 769] forza solo se c'e' una ragione e mai dopo che gli hai detto che stai bene qui */ /* [7.161.0 M1] «il tuo agente» solo se ce l'hai · [collaudo PO «assurdo a poche settimane dal ritiro»] mai a chi ha annunciato l'addio */,txt:"Il tuo agente vuole forzare: «Faccio uscire il tuo nome sui giornali, il club capirà che vali di più».",choices:[
    {txt:"📰 Dagli il via libera",ef:{value:0.25,popularity:6,coachTrust:-8}},
    {txt:"✋ Fermalo — non è il momento",ef:{coachTrust:4}},
  ]},
  {id:"wi_giovane_aiuto",cat:"scelta",cond:p=>(p.proStatus||"u18")==="pro"/* [7.161.0 M1] un U18 non fa da mentore alla Primavera: ci gioca */,txt:"Un ragazzo della Primavera ti chiede di fermarti dopo l'allenamento per aiutarlo coi movimenti.",choices:[
    {txt:"🎓 Resto un'ora con lui",ef:{chem:6,coachTrust:5,fatigue:6}},
    {txt:"⏱ Non oggi",ef:{fatigue:-2,chem:-2}},
  ]},
  {id:"wi_intervista_scomoda",cat:"tensione",cond:p=>(p.coachTrust||70)<55/* [7.472.0] «il mister ti sta usando male» e' una provocazione che regge solo se il mister davvero non ti sostiene: qui il contesto NON e' la prestazione (quella e' _criticaOk) ma il rapporto col tecnico */,txt:"Un giornalista ti stuzzica: «Il mister ti sta usando male, non trovi?» La risposta finirà in prima pagina.",choices:[
    {txt:"🔥 Dico quello che penso",ef:{popularity:9,coachTrust:-10,morale:4}},
    {txt:"🧊 Glissa con diplomazia",ef:{coachTrust:5,popularity:-2}},
  ]},
  {id:"wi_personal_chef",cond:_c289(_cx154(p=>_conto154(p)>=30000),"staff:perkNutrition")/* [PO-289] solo se non hai gia' il preparatore atletico dell'Ufficio */,cat:"opportunità",
    get txt(){return no289()?"Uno chef specializzato in nutrizione sportiva si propone per un mese di prova. Costa.":"Uno specialista di nutrizione e recupero si propone come tuo preparatore atletico privato. Se lo prendi entra nello Staff privato, nell'Ufficio.";},choices:[
    {txt:"🥗 Lo assumo",ef:{bank:-15000,fatigue:-10,form:3},v289:{txt:"🥗 Lo assumo — {SETT}, lo gestisco dall'Ufficio",ef:{},uff289:"staff:perkNutrition"}},
    {txt:"🍕 Sto bene così",ef:{}},
  ]},
  {id:"wi_famiglia_visita",cond:_cx154(p=>_gara154(p)/* «proprio nella settimana piu' piena» */),cat:"scelta",txt:"I tuoi genitori vogliono venire a trovarti proprio nella settimana più piena.",choices:[
    {txt:"👨‍👩‍👦 Li ospito — le radici contano",ef:{morale:12,fatigue:6}},
    {txt:"📅 Rimandiamo di un mese",ef:{morale:-4,fatigue:-3}},
  ]},
  {id:"wi_scommessa_social",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,once:true,cat:"conseguenza",txt:"Un tuo vecchio video da ragazzino è diventato virale. Un brand ti offre di ricreare la scena, autoironia totale.",choices:[
    {txt:"😂 Ci sto — ridiamoci su",ef:{bank:18000,popularity:10,coachTrust:-3}},
    {txt:"🚫 Preferisco il basso profilo",ef:{coachTrust:2}},
  ]},
  {id:"wi_compagno_lite",cond:_cx154(p=>(p.teamChemistry||60)<70||_perse154(p,2)>=1/* le liti nascono in uno spogliatoio teso */),cat:"tensione",txt:"Due compagni hanno litigato pesantemente nello spogliatoio. Sei l'unico che parla con entrambi.",choices:[
    {txt:"🕊 Faccio da paciere stasera",ef:{chem:10,coachTrust:6,fatigue:5}},
    {txt:"🙈 Non mi immischio",ef:{chem:-5}},
  ]},
  /* [7.435.0 evolutiva PO «anche il primo anno da calciatore ed il primo da professionista devono
     essere memorabili»] LE PIETRE MILIARI: sei impulsi per la PRIMA STAGIONE (S.1) e sei per il
     PRIMO ANNO DA PRO (proSeason). Una-tantum, privilegiati dal picker come l'addio (flag mile). */
  {id:"wi_es_busta",once:true,mile:true,cat:"esordio",cond:p=>no1601()?(p.season||1)===1:(p.proSeason===(p.season||1)&&ingaggio1601(p)&&arrivo1602(p,6))/* [giro 1601] primo anno da pro, con lo stipendio */,txt:"La prima busta paga vera della tua vita. Non è una cifra da copertina — ma è TUA, e l'hai guadagnata col pallone.",choices:[
    {txt:"📸 Foto alla busta, dritta in famiglia",ef:{morale:6}},
    {txt:"🏦 Da parte, testa bassa: è solo l'inizio",ef:{morale:3,form:2}},
  ]},
  {id:"wi_es_canzone",once:true,mile:true,cat:"esordio",cond:p=>(p.season||1)===1,txt:"Rito d'iniziazione: l'esordiente canta in piedi sulla sedia davanti a tutta la squadra. Stasera tocca a te.",choices:[
    {txt:"🎤 Salgo e canto: playlist della nonna, senza vergogna",ef:{morale:7,chem:6}},
    {txt:"🙈 Stono apposta per farla finire prima",ef:{chem:3,morale:3}},
  ]},
  {id:"wi_es_autografo",once:true,mile:true,cat:"esordio",cond:p=>(p.season||1)===1,txt:"Un bambino ti ferma fuori dal campo... e chiede l'autografo al compagno accanto a te. Poi ti squadra: «Vabbè, firmami pure tu».",choices:[
    {txt:"😂 Firmo con dedica: «Al mio primo tifoso per sbaglio»",ef:{morale:6,popularity:2}},
    {txt:"😤 Un giorno la fila la farà per me",ef:{form:2,morale:2}},
  ]},
  {id:"wi_es_bar",once:true,mile:true,cat:"esordio",cond:p=>(p.season||1)===1&&!((p.proStatus||"u18")!=="u18"&&(p.matches||0)>6)/* [giro 2794] la prima convocazione non alla decima partita */&&(no1602()||(p.proStatus||"u18")!=="u18"||(typeof ps153Di912==="function"&&ps153Di912(p).chiamate>0))/* [giro 1602] in Primavera la «prima convocazione» e' quella in prima squadra: usciva alla 6ª settimana con 0 convocazioni */,txt:"Il bar del paese ha incorniciato la tua prima convocazione: sta tra la squadra dell'82 e la foto del sindaco.",choices:[
    {txt:"🥹 Passo a firmare la cornice di persona",ef:{popularity:4,morale:5}},
    {txt:"☕ Caffè pagato per tutti, una volta sola",ef:{popularity:5,bank:-1500,morale:3}},
  ]},
  {id:"wi_es_prof",once:true,mile:true,cat:"esordio",cond:p=>(p.season||1)===1,txt:"Chiama il tuo vecchio professore: «Il pallone va benissimo, ma il diploma? Ti tengo il posto».",choices:[
    {txt:"📚 Studio nei ritiri — promesso davvero",ef:{morale:4,fatigue:2}},
    {txt:"⚽ Il campo è la mia scuola adesso, prof",ef:{form:3,morale:2}},
  ]},
  {id:"wi_es_muretto",once:true,mile:true,cat:"esordio",cond:p=>(p.season||1)===1,txt:"I bimbi del muretto sotto casa ti chiedono il pallone dell'allenamento. Non uno qualsiasi: IL pallone.",choices:[
    {txt:"⚽ Glielo lascio: è cominciato tutto lì",ef:{morale:6,popularity:3}},
    {txt:"🛒 Ne porto uno NUOVO per tutti, domani",ef:{bank:-1000,popularity:5,morale:4}},
  ]},
  {id:"wi_pro_firma",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1)&&arrivo1602(p,3),txt:"Il primo contratto da professionista: tre copie da firmare e la penna del club che non scrive. Firmi con quella del magazziniere.",choices:[
    {txt:"✒️ Gliela chiedo in regalo: va in cornice",ef:{morale:6}},
    {txt:"🧊 Conta la firma, non la penna",ef:{form:2,morale:3}},
  ]},
  {id:"wi_pro_armadietto",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1)&&arrivo1602(p,6),txt:"Il tuo armadietto era di una bandiera del club. Dentro c'è ancora un suo biglietto: «A chi arriva dopo di me: portalo con onore».",choices:[
    {txt:"🥹 Resta attaccato lì per tutta la mia carriera",ef:{morale:7}},
    {txt:"🖼️ Lo faccio incorniciare per il museo del club",ef:{popularity:4,chem:3}},
  ]},
  {id:"wi_pro_procuratore",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1)&&!p.hasAgent,txt:"Fuori dal centro sportivo ti aspetta un procuratore con due biglietti da visita e tre promesse.",choices:[
    {txt:"🧊 Non ora: al primo anno parla il campo",ef:{coachTrust:4,morale:2}},
    {txt:"📇 Prendo il biglietto — mai dire mai",ef:{popularity:2}},
  ]},
  {id:"wi_pro_store",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1),txt:"Allo store del club è comparsa LA TUA maglia. Entri col cappuccio e ne compri una di nascosto, come un ladro.",choices:[
    {txt:"🛍️ Due: una per me e una per mamma",ef:{bank:-3000,morale:7}},
    {txt:"😎 Chiedo al commesso se vende: «benino», dice",ef:{popularity:3,morale:4}},
  ]},
  {id:"wi_pro_regola",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1)&&arrivo1602(p,10),txt:"Il veterano ti si siede accanto in pullman: «Regola uno: quello che vedi qui resta qui. Regola due: i cornetti del giovedì li porti tu».",choices:[
    {txt:"🥐 Giovedì: cornetti per tutti, anche il mister",ef:{chem:7,morale:3,bank:-500}},
    {txt:"📓 Prendo appunti. Letteralmente.",ef:{morale:4,coachTrust:3}},
  ]},
  {id:"wi_pro_battesimo",once:true,mile:true,cat:"primopro",cond:p=>(p.proStatus||"u18")==="pro"&&p.proSeason===(p.season||1)&&arrivo1602(p,8),txt:"Battesimo dello spogliatoio dei grandi: scarpe appese al soffitto e borsa nel congelatore. Ridono tutti — aspettano la tua reazione.",choices:[
    {txt:"😂 Rido più forte di loro: adesso sono dentro",ef:{chem:8,morale:5}},
    {txt:"🧊 Recupero tutto in silenzio. Domani mi vendico.",ef:{chem:4,form:2}},
  ]},
  /* [7.433.0 evolutiva PO «l'ultima stagione deve essere indimenticabile, con eventi divertenti,
     attestati di stima ecc»] GLI IMPULSI DELL'ADDIO: escono solo nella stagione annunciata
     (retireAnnounced), sono una-tantum e il picker li PRIVILEGIA — l'ultima stagione non puo'
     essere una stagione qualunque. */
  {id:"wi_addio_maglia_gk",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"Il portiere avversario ti ferma nel tunnel PRIMA della gara: «La maglia me la dai adesso, che al novantesimo ci sarà la fila».",choices:[
    {txt:"😄 Gliela prometto — e gli firmo anche i guanti",ef:{morale:5,popularity:4}},
    {txt:"🧊 Dopo la partita, come si è sempre fatto",ef:{form:2,morale:2}},
  ]},
  {id:"wi_addio_cambio",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"Il mister ti anticipa il piano: «Alla prossima in casa ti cambio all'85', così lo stadio ti saluta in piedi».",choices:[
    {txt:"👏 Accetto: quell'applauso vale una carriera",ef:{morale:8,coachTrust:4,fatigue:-3}},
    {txt:"⚔️ Voglio i novanta minuti: mi salutano al fischio finale",ef:{form:4,coachTrust:-2,morale:3}},
  ]},
  {id:"wi_addio_scarpini",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"Scopri che il magazziniere conserva di nascosto un paio di tuoi scarpini per ogni annata: «A fine stagione faccio la teca. Mi autorizzi?»",choices:[
    {txt:"🥹 Autorizzato — e la teca la firmiamo insieme",ef:{morale:6,chem:4}},
    {txt:"😅 Solo se ci mette anche quelli della papera col Rovigo",ef:{morale:5,popularity:3}},
  ]},
  {id:"wi_addio_docu",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"Una produzione vuole girare «L'ultima stagione»: telecamere ai raduni fino a maggio, montaggio finale al tuo addio.",choices:[
    {txt:"🎬 Che sia un bel finale",ef:{popularity:9,bank:40000,fatigue:4}},
    {txt:"🚪 L'ultima è mia: niente telecamere nello spogliatoio",ef:{morale:5,chem:3}},
  ]},
  {id:"wi_addio_capitani",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"I capitani della lega hanno registrato a sorpresa un video di saluti, uno per squadra. L'ultimo a parlare è il tuo rivale di sempre.",choices:[
    {txt:"🥂 Rispondo a tutti, uno per uno",ef:{morale:7,popularity:5}},
    {txt:"🤫 Lo riguardo da solo. Dieci volte.",ef:{morale:9}},
  ]},
  {id:"wi_addio_bimbi",once:true,addio:true,cat:"addio",cond:p=>p.retireAnnounced===(p.season||1),txt:"La scuola calcio del quartiere chiede «l'ultima lezione del maestro» prima che il maestro smetta.",choices:[
    {txt:"⚽ Un pomeriggio intero, palloni per tutti",ef:{morale:8,popularity:6,fatigue:3}},
    {txt:"📅 Dopo il ritiro avremo tutto il tempo — promesso",ef:{morale:2}},
  ]},
  {id:"wi_orologio",once:true,cat:"conseguenza",cond:p=>!p.isCaptain/* [7.161.0 M1] */&&(no352()||nuovo352(p))&&(no1601()||ingaggio1601(p))/* [giro 1601] «un mese del tuo ingaggio» solo a chi ha un ingaggio *//* [giro 352] «l'unico senza»: e' il nuovo arrivato */,txt:"Il capitano ti prende in giro: sei l'unico senza «l'orologio della squadra». Costa quanto un mese del tuo ingaggio."/* [7.161.0 BASSA] via il riferimento allo «stipendio» settimanale (display solo annuale, 7.36.1) */,choices:[
    {txt:"⌚ Lo compro — rito di passaggio",ef:{bank:-30000,chem:7,morale:4}},
    {txt:"💸 Follia — passo",ef:{chem:-3,morale:1}},
  ]},
  {id:"wi_amichevole",cat:"opportunità",cond:p=>!(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played),get txt(){return no377()?"Il tuo agente segnala un'amichevole internazionale extra. Alzerei la visibilità, ma è un viaggio impegnativo.":"Settimana senza campionato: il club gioca un'amichevole internazionale all'estero. Il mister lascia scegliere chi partire: vetrina, ma viaggio impegnativo.";}/* [giro 377] parlava «il tuo agente» anche a chi non ne ha, e un agente non iscrive un giocatore a un'amichevole: la organizza il club */,choices:[
    {txt:"✅ Ci vado — voglio farmi vedere",ef:{popularity:12,fatigue:14,form:3}},
    {txt:"❌ Rimango a riposare",ef:{fatigue:-10,morale:5}},
  ]},
  {id:"wi_media",cond:_cx154(p=>_notoOk453(p)),cat:"opportunità",txt:"Un canale sportivo ti vuole per una rubrica settimanale. Non è il campo, ma è immagine.",choices:[
    {txt:"📺 Accetto — è riconoscimento",ef:{popularity:14,value:0.08,fatigue:5}},
    {txt:"⚽ No, preferisco allenarmi",ef:{form:4,coachTrust:3}},
  ]},
  {id:"wi_ciclo_forza",cond:_cx154(p=>(p.fatigue||0)<60&&(p.age||18)<=32),cat:"scelta",txt:"Il preparatore atletico propone un ciclo extra di forza. Duro ma efficace.",choices:[
    {txt:"💪 Ciclo completo — massimo impegno",ef:{fatigue:15,form:7}},
    {txt:"🧘 Solo sessione leggera",ef:{fatigue:4,form:2,morale:3}},
  ]},
  {id:"wi_riposo",cat:"scelta",cond:p=>!(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played),txt:"Settimana libera. Puoi allenarti in autonomia o staccare completamente.",choices:[
    {txt:"🏋️ Mi alleno da solo — non mi fermo mai",ef:{form:6,fatigue:8,coachTrust:3}},
    {txt:"🌴 Mi riposo davvero",ef:{fatigue:-18,morale:10}},
  ]},
  {id:"wi_tensione_spo",cat:"tensione",cond:p=>{const l=(p.matchHistory||[]).slice(-1)[0];return !!l&&!l.won;},txt:"C'è tensione nello spogliatoio dopo una brutta settimana. Due compagni hanno litigato. Cosa fai?",choices:[
    {txt:"🤝 Medi tra i due",ef:{coachTrust:8,morale:5,popularity:5}},
    {txt:"😶 Non ti impicci",ef:{morale:-3}},
    {txt:"🗣️ Segnali la cosa al mister",ef:{coachTrust:6,morale:-4}},
  ]},
  {id:"wi_fan_aggression",cat:"tensione",cond:p=>{const l=(p.matchHistory||[]).slice(-1)[0];return !!l&&(!l.won&&((l.rating||6.5)<6.4));},txt:"Un tifoso ti ferma per strada e ti insulta per la prestazione dell'ultimo match.",choices:[
    {txt:"😤 Rispondi a tono",ef:{morale:5,popularity:-8}},
    {txt:"🙏 «Scusi, farò meglio»",ef:{popularity:6,morale:-3}},
    {txt:"🚶 Vai avanti senza rispondere",ef:{morale:2}},
  ]},
  {id:"wi_procuratore",cat:"conseguenza",cond:p=>!!p.hasAgent&&!p.transferListed&&(no769()||!restare769(p))/* [giro 769] niente «club interessato» dal procuratore a cui hai detto che resti */&&(no377()||(_pro154(p)&&!p.loan&&_mktOk(p)&&vicino377(p)))/* [giro 377] il club interessato arriva alla prossima finestra (attesa377): l'impulso esce solo quando e' vicina, mai a chi e' in prestito o ha annunciato il ritiro */ /* [7.161.0 M1] · [7.430.0 collaudo PO «e' compatibile con la nuova funzionalita' del procuratore o e' un refuso sganciato?»] ERA SGANCIATO: prometteva un club interessato e la scelta non produceva alcun fatto. Ora esce solo se il mercato NON si sta gia' muovendo (transferListed) e «voglio muovermi ora» METTE IN LISTA davvero — lo stesso flag che il mercato legge (4142) e che alza le offerte vere */,get txt(){return no377()?"Il tuo procuratore ti dice che c'è un club interessato, ma serve pazienza.":"Il tuo procuratore ti dice che c'è un club interessato, ma serve pazienza: se ne riparla alla prossima finestra di mercato.";},choices:[
    {txt:"⏳ Aspettiamo — la pazienza paga",ef:{morale:4}},
    {txt:"📢 No, voglio muovermi ora — mettimi in lista",ef:{popularity:4,coachTrust:-5,morale:-4,transferListed:true}},
  ]},
  {id:"wi_giovane",cat:"opportunità",cond:p=>(p.proStatus||"u18")==="pro"/* [7.161.0 M1] */,txt:"Un giocatore della primavera ti chiede di allenarsi con te. Accetti?",choices:[
    {txt:"✅ Certo — è bello trasmettere",ef:{morale:8,coachTrust:5,popularity:4}},
    {txt:"❌ Non ho tempo per questo",ef:{morale:-2}},
  ]},
  {id:"wi_intervista_sorpresa",cond:_cx154(p=>_notoOk453(p)),cat:"scelta",txt:"Un giornalista famoso vuole un'intervista esclusiva. Argomenti sensibili inclusi.",choices:[
    {txt:"🔥 Dico tutto — la verità libera",ef:{popularity:14,coachTrust:-6,morale:5}},
    {txt:"🤝 Rispondo con diplomazia",ef:{popularity:6,coachTrust:3}},
    {txt:"❌ Declino",ef:{popularity:-3,morale:3}},
  ]},
  {id:"wi_social",cond:_cx154(p=>(p.popularity||20)>=30),cat:"conseguenza",txt:"Un tuo post viene frainteso dai media. Come gestisci?",choices:[
    {txt:"🗑️ Cancello e mi scuso",ef:{popularity:-4,morale:-3}},
    {txt:"😏 Lascio stare — era ironico",ef:{popularity:6,coachTrust:-4}},
    {txt:"📝 Chiarisco con un comunicato",ef:{popularity:2,morale:4}},
  ]},
  {id:"wi_viaggio",cat:"scelta",cond:p=>(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played&&m.isHome===false),txt:"Partenza anticipata per la trasferta. Hai ore libere in albergo.",choices:[
    {txt:"🎮 Ti rilassi con i compagni",ef:{morale:9,fatigue:-6}},
    {txt:"📊 Studi il video dell'avversario",ef:{form:5,coachTrust:4},studio392:true},/* [PO-392] in partita: suggerimento dello studio */
    {txt:"🏃 Fai un allenamento extra in palestra",ef:{form:4,fatigue:6}},
  ]},
  {id:"wi_sogno",cond:_cx154(p=>(p.week||1)>=24||(p.form||70)>=78||_vinte154(p,3)>=2/* il sogno della finale viene quando la stagione conta o le cose girano */),cat:"conseguenza",txt:"Stanotte hai sognato di segnare il gol decisivo in una finale. Ti svegli carico.",choices:[
    {txt:"🔥 Cavalco l'onda — oggi è un gran giorno",ef:{morale:10,form:5}},
    {txt:"😐 Era solo un sogno. Al lavoro.",ef:{form:2,fatigue:-4}},
  ]},
  {id:"wi_ex_club",cond:_cx154(p=>_exClub154(p)/* serve un ex: un club lasciato o qualche stagione alle spalle */&&gradimentoOk409(p)/* [giro 409 PO-675] «sono felice qui» non si dice alla seconda settimana */),cat:"tensione",txt:"Un tuo ex compagno ti scrive: «Ti mancano i vecchi tempi?»",choices:[
    {txt:"❤️ «Sì, ma sono felice qui»",ef:{morale:8}},
    {txt:"😐 «È il calcio. Si va avanti»",ef:{morale:3}},
    {txt:"😔 «Onestamente, un po' sì»",ef:{morale:-4,popularity:3}},
  ]},
  {id:"wi_staff",cond:_cx154(p=>(p.fatigue||0)>=35),cat:"opportunità",txt:"Il preparatore atletico ti propone un nuovo metodo di recupero post-allenamento.",choices:[
    {txt:"🧪 Lo provo — sono curioso",ef:{fatigue:-14,form:4}},
    {txt:"😐 Resto al metodo classico",ef:{fatigue:-6}},
  ]},
  {id:"wi_capitano_sfida",cat:"scelta",cond:p=>!p.isCaptain/* [7.161.0 M1] col 7.5.0 il vecchio capitano cede la fascia: se sei TU, il «capitano» citato non esiste */,txt:"Il capitano organizza una sfida ai tiri in porta. Tutti guardano.",choices:[
    {txt:"🎯 Accetto — e do il massimo",ef:{form:6,popularity:7,coachTrust:3}},
    {txt:"🚶 Non mi interessa",ef:{form:1,morale:-3}},
  ]},
  {id:"wi_insonnia",cat:"tensione",cond:p=>(p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played),txt:"Non riesci a dormire. La partita di sabato ti pesa.",choices:[
    {txt:"📱 Guardi video motivazionali fino all'alba",ef:{morale:6,fatigue:10}},
    {txt:"🧘 Rispiri, lasci andare, dormi",ef:{morale:4,fatigue:-5,form:3}},
  ]},
  {id:"wi_tifosi",cond:_notoOk453/* [7.453.0] prima ti devono riconoscere */,cat:"opportunità",txt:"Un gruppo di tifosi ti aspetta fuori dal centro sportivo per foto e autografi.",choices:[
    {txt:"📸 Mi fermo 20 minuti con loro",ef:{popularity:12,morale:7,fatigue:4}},
    {txt:"🚗 Sorrido e saluto di corsa",ef:{popularity:4,morale:3}},
  ]},
  {id:"wi_sponsor",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"opportunità",txt:"Un marchio sportivo propone un contratto di endorsement minore. Un segnale di visibilità.",choices:[
    {txt:"✅ Firmo — è riconoscimento",ef:{popularity:9,value:0.05,morale:5,bank:6000}},/* [giro 377] un contratto di endorsement paga: prima non entrava un euro */
    {txt:"⏳ Aspetto qualcosa di più grande",ef:{morale:2}},
  ]},
  {id:"wi_polemica",cat:"tensione",cond:_criticaOk,/* [7.35.2 collaudo PO «dopo una vittoria con l'Inter è fuori luogo!»] solo dopo una PRESTAZIONE davvero brutta · [7.472.0] il criterio e' ora UNO SOLO e vale per tutta la famiglia (vedi _criticaOk) */txt:"I media ti criticano aspramente dopo una brutta prestazione. Il club non difende nessuno.",choices:[
    {txt:"💪 La prendo come motivazione",ef:{morale:5,form:4}},
    {txt:"😤 Mi incazzo — e si vede",ef:{morale:-4,popularity:-6,coachTrust:-3}},
    {txt:"😶 Silenzio stampa totale",ef:{popularity:-3,morale:2}},
  ]},
  {id:"wi_ct_radar",cat:"opportunità",cond:p=>(p.nationalCaps||0)>0||(p.ovr||70)>=76,txt:"Il commissario tecnico della tua nazionale ti osserva in allenamento. Sai che guarda.",choices:[
    {txt:"🔥 Mi supero — voglio essere visto",ef:{form:8,coachTrust:4,fatigue:6}},
    {txt:"😐 Mi alleno normalmente",ef:{form:2}},
  ]},
  {id:"wi_giornalista_mercato",cat:"tensione",cond:p=>{if(!_mktOk(p))return false;if((p.proStatus||"u18")!=="pro"&&!(typeof window!=="undefined"&&window.__CPM_NO_G1664B))return false;/* [giro 1664] in Primavera nessuno ti cede (il salto lo decide il merito, giro 323): «vuoi essere ceduto?» a un diciassettenne primo in classifica era fuori luogo. Rosso __CPM_NO_G1664B */const w=p.week||1;return(w<=5||(w>=19&&w<=23))||!!p.transferSaga||!!p.transferListed;},txt:"Un giornalista ti chiede in conferenza se vuoi essere ceduto. Le telecamere sono puntate su di te.",choices:[
    {txt:"🤐 Resto focalizzato sulla squadra",ef:{coachTrust:6,popularity:3,morale:2}},
    {txt:"📢 Ammetto che ci sto pensando",ef:{coachTrust:-8,popularity:7,morale:-4}},
    {txt:"😏 Dico che decido a fine stagione",ef:{coachTrust:-2,popularity:4}},
  ]},
  {id:"wi_vice_infortunato",cat:"leadership",cond:p=>{/* [7.161.0 M1] «guida il gruppo» non si chiede a una riserva sfiduciata o a un 17enne · [7.470.0 collaudo PO «prematuro»] NE' A CHI E' APPENA ARRIVATO. La guardia guardava solo la FIDUCIA DEL MISTER, che a un nuovo acquisto parte gia' a 60-70: bastava essere professionista per farsi chiedere di guidare il gruppo alla SECONDA settimana in un club nuovo — lo screenshot del PO e' S.3 W.2. Guidare un gruppo e' una questione di ANZIANITA', e il dato c'e' gia': le stagioni con questo club nella `history` (la stessa misura con cui si diventa «bandiera», r.~29106). Ora serve almeno una stagione piena qui E aver passato le prime settimane — a meno di essere il CAPITANO, che il grado ce l'ha per definizione. */
    if((p.proStatus||"u18")!=="pro")return false;
    if(!((p.coachTrust||60)>=60||p.isCaptain))return false;
    if(p.isCaptain)return true;
    const _cid=p.club&&p.club.id;
    const _st=(p.history||[]).filter(h=>h&&h.clubId===_cid).length;
    return _st>=1&&(p.week||1)>=6;},txt:"Il vice-capitano si fa male. Il mister ti chiede di guidare il gruppo in questo momento difficile.",choices:[
    {txt:"💪 Prendo le responsabilità — sono pronto",ef:{coachTrust:10,morale:6,fatigue:5,form:4}},
    {txt:"😐 Faccio il mio — nient'altro",ef:{coachTrust:2,morale:2}},
  ]},
  {id:"wi_prestito_inverno",cat:"opportunità",cond:p=>{if(domandaMinuti2501(p,"impulso"))return false;/* [giro 2501] *//* [7.31.1 collaudo PO «l'opportunità non ha senso!»] il prestito in categoria inferiore ha senso SOLO per un giovane che NON gioca: mai per un titolare affermato (usciva a un 77 OVR da 117 gol in carriera) */const r=(typeof calcSquadRole==="function")?calcSquadRole(p):(p.squadRole||"rotazione");return(r==="riserva"||r==="primavera")&&(p.age||24)<=25&&(p.matches||0)<Math.max(3,Math.floor((p.week||1)/3))&&(no377()||(_pro154(p)&&!p.loan&&_mktOk(p)&&(p.week||1)>=13&&(p.week||1)<=21));}/* [giro 377] «inverno»: esce prima/durante il mercato di gennaio (settimane 13-21), mai in Primavera (il mercato del ragazzo lo decide il merito, giro 323), mai a chi e' gia' in prestito */,get txt(){return no377()?"Un club di una categoria inferiore ti vuole in prestito per giocare con continuità. Il club lascia a te la scelta.":"Un club meno blasonato ti vuole in prestito nel mercato di gennaio, per giocare con continuità. Il club lascia a te la scelta.";},get choices(){return no377()?[
    {txt:"✅ Vado — ho bisogno di giocare",ef:{form:8,morale:9,coachTrust:-5,value:0.06}},
    {txt:"❌ Resto e mi batto qui",ef:{coachTrust:5,morale:4,fatigue:5}}]:[
    {txt:"✅ Vado — ho bisogno di giocare",ef:{morale:6,coachTrust:-5}},/* [giro 377] prima dava +8 di forma e +9 di morale e nessun prestito: ora la forma te la dara' il campo, e l'offerta di prestito arriva davvero nella finestra (attesa377) */
    {txt:"❌ Resto e mi batto qui",ef:{coachTrust:5,morale:4,fatigue:5}}];}},
  {id:"wi_nazionale_b",cat:"opportunità",cond:p=>(p.age||24)<=23&&(p.nationalCaps||0)===0&&((p.totalMatches||p.matches||0)>=10)/* [7.161.0 M1] mai «Under B» a chi gioca già in Nazionale maggiore · [7.453.0 collaudo PO «troppo presto!», screenshot S.1 W.5 in Primavera 2] la condizione guardava l'eta' e i gettoni in Nazionale, mai se il ragazzo AVESSE GIOCATO: un diciassettenne alla quinta settimana di sempre, con quattro presenze, le soddisfaceva entrambe il primo giorno. Una convocazione viene DOPO delle partite */&&(no377()||!_gara154(p))/* [giro 377] i raduni si fanno nella sosta: mai nella settimana di una partita del club */,txt:"Sei convocato per un raduno della nazionale Under B. Opportunità di farti vedere a livello internazionale.",choices:[
    {txt:"🌍 Vado — mi metto in mostra",ef:{popularity:12,form:6,morale:10,fatigue:8}},
    {txt:"🏠 Resto con il club — è un momento delicato",ef:{coachTrust:8,morale:3,form:3}},
  ]},
  // Sprint 61 — nuovi impulsi
  {id:"wi_podcast",cond:_cx154(p=>_notoOk453(p)),cat:"personale",txt:"Un podcaster sportivo di successo ti invita per un'intervista. Potresti aprire tanti nuovi fan.",choices:[
    {txt:"🎙️ Accetto — voglio raccontarmi",ef:{popularity:14,morale:7,value:0.08}},
    {txt:"😶 Sono riservato — preferisco il campo",ef:{morale:4,coachTrust:3}},
  ]},
  {id:"wi_donazione",cond:_cx154(p=>_notoOk453(p)),cat:"personale",txt:"Un'associazione benefica ti chiede di partecipare a una partita di solidarietà. Visibilità vs riposo.",choices:[
    {txt:"💖 Lo faccio — sport e solidarietà",ef:{popularity:10,morale:9,fatigue:7}},
    {txt:"🏃 Passo — ho bisogno di recuperare",ef:{fatigue:-8,morale:3}},
  ]},
  {id:"wi_fan_speciale",cond:_cx154(p=>_notoOk453(p)/* «un bambino con la tua maglia» */),cat:"personale",txt:"Un bambino con la tua maglia ti aspetta fuori dallo stadio: «Sei la mia ispirazione.» Ti fermi?",choices:[
    {txt:"💛 Mi fermo, parlo con lui, selfie e firma",ef:{morale:14,popularity:8,value:0.03}},
    {txt:"😔 Sono di fretta — un sorriso e via",ef:{morale:3}},
  ]},
  {id:"wi_analisi_video",cond:_cx154(p=>(p.form||70)<78||_ruolo154(p)==="riserva"||_ruolo154(p)==="rotazione"/* chi ha qualcosa da correggere */),cat:"formazione",txt:"Il preparatore atletico ti propone due ore extra di analisi video sui tuoi movimenti. Noioso ma utile.",choices:[
    {txt:"📽️ Lo faccio — ogni dettaglio conta",ef:{form:6,fatigue:6,mentalità:1,posizionamento:1}},
    {txt:"😪 Ho già troppe cose in testa",ef:{morale:4,fatigue:-5}},
  ]},
  {id:"wi_crioterapia",cond:_cx154(p=>(p.fatigue||0)>=40),cat:"formazione",txt:"Il preparatore consiglia la crioterapia post-allenamento. «Ti farà bene ma è un inferno.»",choices:[
    {txt:"🧊 Ci provo — tutto per la forma",ef:{fatigue:-16,form:6,morale:3}},
    {txt:"🚿 Preferisco la doccia calda normale",ef:{fatigue:-7,morale:5}},
  ]},
  {id:"wi_veterano_allenamento",cond:p=>(p.proStatus||"u18")==="pro"&&(no352()||giovane352(p))/* [giro 352 PO-613] il veterano allena il giovane, non un coetaneo *//* [7.453.0] in Primavera il ragazzo da allenare sei TU */,cat:"formazione",txt:"Un veterano della squadra si offre di allenarti in privato. È un'opportunità rara.",choices:[
    {txt:"💪 Accetto subito — esperienza preziosa",ef:{form:7,coachTrust:5,morale:7,fatigue:6}},
    {txt:"😐 Ho già il mio programma",ef:{morale:2}},
  ]},
  {id:"wi_cena_capitano",cat:"sociale",cond:p=>!p.isCaptain/* [7.161.0 M1] */,txt:"Il capitano organizza una cena di squadra per rafforzare l'unità del gruppo. Partecipi?",choices:[
    {txt:"🍽️ Ci sono — la squadra prima di tutto",ef:{morale:9,coachTrust:5,fatigue:4}},
    {txt:"🏠 Resto a casa — ho bisogno di riposare",ef:{fatigue:-8,morale:3}},
  ]},
  {id:"wi_giovani_accademia",cond:_cx154(p=>_ruolo154(p)!=="riserva"/* il club manda chi gioca, anche dalla Primavera */),cat:"sociale",txt:"Il club ti chiede di visitare la scuola calcio e ispirare i giovani. Saranno emozionatissimi.",choices:[
    {txt:"👶 Vado — è un gesto che vale",ef:{popularity:9,morale:11,value:0.05}},
    {txt:"😐 Non è il momento giusto per me",ef:{morale:2}},
  ]},
  {id:"wi_campo_bagnato",cond:_cx154(p=>no775()?((p.week||1)>=8&&(p.week||1)<=30):pioveSettimana775(p,false)/* [giro 775 · PO-1024] solo se questa settimana e' piovuto davvero sopra il campo del club (era: settimane 8-30) */),cat:"scelta",txt:"Il campo è fradicio di pioggia. Al coperto (tecnica) o in campo aperto (fisico)?",choices:[
    {txt:"⛈️ All'aperto — il vero campo si gioca in tutte le condizioni",ef:{fisico:1,fatigue:13,form:5}},
    {txt:"🏋️ Al coperto — tecnica e tattica senza rischi",ef:{tecnica:1,fatigue:7,form:3}},
  ]},
  {id:"wi_sponsor_auto",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"opportunità",txt:"Una casa automobilistica ti offre un accordo di sponsorizzazione. Macchina in cambio di 3 post social.",choices:[
    {txt:"🚗 Firmo — è un bel riconoscimento",ef:{popularity:8,value:0.08,morale:7}},
    {txt:"🤝 Passo — voglio restare autentico",ef:{morale:5,coachTrust:3}},
  ]},
  {id:"wi_derby_semana",cat:"tensione",cond:p=>{const md=(p.calendar||[]).find(m=>m.week===(p.week||1)&&!m.played);return !!(md&&typeof isDerby==="function"&&isDerby(p.club?.id,md.opponentId));},/* [7.8.5] SOLO se la gara della settimana è un derby REALE */txt:"È la settimana del {DERBY} contro {RIVAL}. L'ambiente è elettrico e i tifosi ti fermano ovunque. Come gestisci?",choices:[
    {txt:"🔥 Mi carico — per questi momenti esisto",ef:{form:8,morale:9,fatigue:5}},
    {txt:"🎯 Resto concentrato e in silenzio",ef:{mentalità:1,form:4,fatigue:-3}},
    {txt:"😰 Ammetto di essere un po' teso",ef:{mentalità:1,coachTrust:4,morale:-4}},
  ]},
  {id:"wi_figlia_mister",cond:_cx154(p=>(p.coachTrust||60)>=65/* «papa' parla sempre di te»: il mister ti stima davvero */),cat:"personale",txt:"La figlia del mister ti ferma dopo l'allenamento: «Papà parla sempre di te. Sei il suo preferito.»",choices:[
    {txt:"😊 «È un onore. Gli sarò sempre grato.»",ef:{coachTrust:9,morale:8}},
    {txt:"😅 Ridi imbarazzato e cambi argomento",ef:{morale:4}},
  ]},
  // [7.106.0 collaudo PO «gli impulsi settimanali sono ripetitivi, aumenta i dialoghi: tutti ragionati, realistici,
  //   con conseguenze positive o negative»] +28 dilemmi nuovi con trade-off reali (bank/morale/fatica/fiducia/
  //   popolarità/chimica/forma/valore), varietà di temi mercato/immagine/vita/spogliatoio/campo. Ognuno ha l'opzione
  //   prudente a costo ~zero → il player non è mai forzato a spendere. Anti-ripetizione allargata (recentImpulses -40).
  {id:"wi_auto_lusso",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"scelta",txt:"Un concessionario ti presta un'auto di lusso per un mese in cambio di qualche post social.",choices:[
    {txt:"🚗 Accetto — che spettacolo",ef:{popularity:6,morale:4,coachTrust:-3}},
    {txt:"🚙 Tengo la mia, niente distrazioni",ef:{coachTrust:4,morale:-1}},
  ]},
  {id:"wi_polemica_social",cond:_cx154(p=>(p.popularity||20)>=30&&_ult154(p,1).length>0),cat:"tensione",txt:"Un tifoso avversario ti insulta online e il post diventa virale. I tuoi fan aspettano una tua reazione.",choices:[
    {txt:"🔥 Rispondo per le rime",ef:{popularity:5,morale:-3,coachTrust:-4}},
    {txt:"🤐 Ignoro, parlerò in campo",ef:{coachTrust:4,morale:2}},
  ]},
  {id:"wi_scuola_calcio",cat:"opportunità",cond:_c289(p=>(p.popularity||20)>=42,"accademia")/* [PO-289] compare solo se l'Accademia dell'Ufficio non c'e' ancora e il conto basta per aprirla */,
    get txt(){return no289()?"Ti propongono di aprire una scuola calcio col tuo nome: investimento e un po' del tuo tempo.":"Ti propongono di aprire una scuola calcio col tuo nome. Se ci metti faccia e soldi nasce la tua Accademia, quella vera: la trovi nell'Ufficio. Se presti solo il nome è una licenza: incassi, ma nessuna scuola è tua.";},choices:[
    {txt:"⚽ Ci metto faccia e soldi",ef:{bank:-30000,popularity:9,morale:6},v289:{txt:"⚽ Ci metto faccia e soldi: apro l'Accademia ({COSTO} per aprirla, {SETT}) — la trovi nell'Ufficio",ef:{popularity:3},uff289:"accademia"}},
    {txt:"🤝 Presto solo il nome",ef:{popularity:3,bank:6000},v289:{txt:"🤝 Presto solo il nome: una licenza, nessuna scuola è mia",ef:{popularity:3,bank:6000}}},
  ]},
  {id:"wi_giornata_libera",cond:_cx154(p=>_vinte154(p,1)>=1/* il giorno libero si concede dopo una vittoria */&&(no1601()||caldo1601(p))/* [giro 1601] niente mare a dicembre */),cat:"scelta",txt:"Il mister concede un giorno libero: mare coi compagni o palestra da solo per limare i dettagli?",choices:[
    {txt:"🏖 Mare col gruppo",ef:{chem:7,morale:6,fatigue:3}},
    {txt:"🏋️ Palestra e focus",ef:{form:5,fatigue:5,chem:-2}},
  ]},
  {id:"wi_videogioco",cat:"opportunità",cond:p=>(p.popularity||20)>=55/* [7.161.0 M1] */,txt:"Una software house vuole il tuo volto in un videogioco di calcio.",choices:[
    {txt:"🎮 Firmo — sarò un personaggio",ef:{bank:25000,popularity:8}},
    {txt:"🕹 Chiedo troppo, salta tutto",ef:{morale:-2}},
  ]},
  {id:"wi_genitori_tribuna",cond:_cx154(p=>_trasf154(p)/* «vederti giocare da lontano»: la gara e' in trasferta */),cat:"personale",txt:"I tuoi genitori vogliono venire a vederti giocare da lontano: viaggio e hotel a carico tuo.",choices:[
    {txt:"✈️ Li porto in tribuna d'onore",ef:{bank:-6000,morale:9}},
    {txt:"📞 Li sento al telefono, ora no",ef:{morale:2,fatigue:-2}},
  ]},
  {id:"wi_infortunato_posto",cat:"tensione",seg:{da:"wi_vice_infortunato",c:0,min:3,max:10,spo:1}/* [giro 775 · PO-1025] il compagno che rientra e' il vice-capitano che si era fatto male («Il vice-capitano si fa male»), quando al suo posto hai preso tu le responsabilita' (scelta 0: e' per questo che teme di non ritrovare il posto): esce 3-10 settimane dopo, una volta per infortunio, nello stesso club. Prima bastava la fiducia del mister: nessun compagno infortunato dietro. Rosso __CPM_NO_G775 = condizione di prima */,cond:p=>(no775()||segOk154("wi_infortunato_posto",p))&&(p.coachTrust||60)>=60/* [7.472.0] si chiede una parola a chi UNA PAROLA CE L'HA: se il mister non ti ascolta, questa richiesta non arriverebbe mai a te */,txt:"Il vice-capitano sta rientrando dall'infortunio e teme di non ritrovare il posto. Ti chiede di spendere una parola per lui col mister.",choices:[
    {txt:"🤝 Parlo col mister: se lo merita",ef:{chem:6,coachTrust:-2}},
    {txt:"😤 Il posto se lo riprende in campo",ef:{coachTrust:4,chem:-5}},
  ]},/* [7.472.0 collaudo PO «strana richiesta»] LA PREMESSA ERA STRANA, NON IL MOMENTO. Un compagno che
     chiede al protagonista di «non brillare troppo in allenamento» non e' una dinamica di spogliatoio:
     e' una richiesta che nessun professionista fa e che nessuno accetterebbe, e infatti la nota del PO
     non dice «fuori luogo» (il difetto di contesto che abbiamo chiuso altrove) ma «strana». Qui non
     serviva una guardia, serviva riscrivere: chi rientra da un infortunio teme di non ritrovare il
     posto e chiede a chi conta di spendere una parola col tecnico — questa succede davvero, e le due
     scelte restano le stesse due facce (il gruppo o la gerarchia). La `cond` e' solo il minimo perche'
     la richiesta abbia senso: la si rivolge a chi il mister ascolta. */
  {id:"wi_tv_primaserata",cat:"opportunità",cond:p=>(p.popularity||20)>=45&&(_g155("B3")||_gara154(p))/* [giro 155 B3] «la sera prima della gara»: serve una gara questa settimana (a S1 W39, stagione chiusa, usciva lo stesso). Rosso __CPM_NO_G155_B3 */,txt:"Una TV nazionale ti vuole in prima serata. Grande vetrina, ma è la sera prima della gara.",choices:[
    {txt:"📺 Ci vado — occasione unica",ef:{popularity:9,fatigue:4,form:-2}},
    {txt:"🛌 Prima la partita, sempre",ef:{coachTrust:4,popularity:-2}},
  ]},
  {id:"wi_cripto",cond:_cx154(p=>_conto154(p)>=40000),cat:"conseguenza",txt:"Un amico ti spinge su una criptovaluta «che esploderà». Rischio alto, tutto o niente.",choices:[
    {txt:"🚀 Ci punto una fetta",ef:{bank:-20000,morale:2},flag:"investment",inv:"rischioso",note:"esito incerto a fine stagione"},
    {txt:"🧊 Non è roba per me",ef:{morale:1}},
  ]},
  {id:"wi_bimbo_sogno",cond:_cx154(p=>_notoOk453(p)),cat:"scelta",txt:"Il papà di un bimbo malato ti scrive: il sogno del figlio è conoscerti.",choices:[
    {txt:"💙 Lo invito all'allenamento",ef:{morale:9,popularity:5,fatigue:2}},
    {txt:"🎁 Gli mando maglia e videomessaggio",ef:{morale:4,bank:-2000}},
  ]},
  {id:"wi_mental_coach",cond:_c289(_cx154(p=>(p.morale||70)<62||_perse154(p,3)>=2/* la testa si allena quando pesa */),"staff:perkMental")/* [PO-289] solo se non hai gia' il mental coach dell'Ufficio */,cat:"scelta",
    get txt(){return no289()?"Un mental coach propone due giorni di lavoro sulla concentrazione.":"Un mental coach si propone per un lavoro stabile sulla concentrazione: se lo ingaggi entra nel tuo Staff privato, nell'Ufficio.";},choices:[
    {txt:"🧘 Ci provo — testa libera",ef:{morale:6,form:3,fatigue:-3},v289:{txt:"🧘 Lo ingaggio — {SETT}, lo gestisco dall'Ufficio",ef:{},uff289:"staff:perkMental"}},
    {txt:"⚽ Preferisco il campo",ef:{form:2}},
  ]},
  {id:"wi_orologi_squadra",cond:_cx154(p=>_pro154(p)&&_conto154(p)>=44000),cat:"scelta",txt:"Vuoi cementare il gruppo regalando un orologio a ogni compagno. Costa parecchio.",choices:[
    {txt:"⌚ Li prendo per tutti",ef:{bank:-22000,chem:10,morale:3}},
    {txt:"🍻 Basta una cena insieme",ef:{bank:-4000,chem:4}},
  ]},
  {id:"wi_opinionista",cat:"tensione",cond:p=>!!p.hasAgent&&_criticaOk(p)&&(no1601()||(p.proStatus||"u18")==="pro")/* [giro 1601] la TV nazionale non stronca un ragazzo della Primavera *//* [7.161.0 M1] «il tuo agente» solo se ce l'hai · [7.472.0 collaudo PO «dopo una vittoria con gol e' strano»] e un opinionista non ti stronca in diretta dopo che hai vinto segnando: stesso criterio del gemello wi_polemica */,txt:"Un opinionista TV ti critica pesantemente in diretta. Il tuo agente vuole rispondere.",choices:[
    {txt:"🔥 Rispondo in conferenza",ef:{popularity:3,coachTrust:-4,morale:-2}},
    {txt:"💪 Uso la rabbia in campo",ef:{form:4,morale:3}},
  ]},
  {id:"wi_bonus_gol_social",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"opportunità",txt:"Uno sponsor mette un bonus per ogni tuo gol del mese, ma vuole il logo sui tuoi social.",choices:[
    {txt:"💸 Ci sto",ef:{bank:8000,popularity:4,coachTrust:-2}},
    {txt:"🚫 Niente vetrine sui social",ef:{coachTrust:3}},
  ]},
  {id:"wi_casa_citta",cond:p=>_brandOk453(p)&&(no289()?((p.bank||0)+(p.bankBalance||0))>=250000:uffOk289(p,"bene:casa"))/* [7.453.0] non si compra casa/un ristorante senza averci i soldi · [PO-289] e se la casa dell'Ufficio non e' gia' tua */,cat:"conseguenza",
    get txt(){return no289()?"Puoi comprare casa in città: ti radichi alla piazza, ma immobilizzi liquidità.":"Puoi comprare casa in città: ti radichi alla piazza, ma immobilizzi liquidità. È la «Casa in città» dei tuoi beni: poi la trovi nell'Ufficio.";},choices:[
    {txt:"🏠 Compro — è casa mia",ef:{bank:-45000,morale:6,popularity:4},v289:{txt:"🏠 Compro — è casa mia ({COSTO})",ef:{popularity:1,coachTrust:2},uff289:"bene:casa"}},
    {txt:"🔑 Resto in affitto, più libero",ef:{morale:1}},
  ]},
  {id:"wi_primo_mister",cond:_cx154(p=>(p.season||1)>=3/* «il tuo primo allenatore»: serve un po' di strada fatta */),cat:"personale",txt:"Il tuo primo allenatore, oggi in difficoltà, ti chiede una mano per un provino ai suoi ragazzi.",choices:[
    {txt:"🎓 Ci vado di persona",ef:{morale:7,fatigue:4,chem:2}},
    {txt:"💌 Mando due parole di stima",ef:{morale:2}},
  ]},
  {id:"wi_tifoso_fisso",cond:_cx154(p=>_notoOk453(p)),cat:"tensione",txt:"Un tifoso ti aspetta ogni giorno fuori dal centro sportivo: gentile ma insistente.",choices:[
    {txt:"🤝 Gli dedico cinque minuti",ef:{popularity:5,morale:2,fatigue:1}},
    {txt:"🚗 Passo dritto, ho fretta",ef:{morale:-1,popularity:-2}},
  ]},
  {id:"wi_esports",cat:"opportunità",cond:p=>(p.popularity||20)>=50/* [7.161.0 M1] */,txt:"Ti offrono di essere il volto di una squadra esports.",choices:[
    {txt:"🎮 Divento ambassador",ef:{bank:18000,popularity:7}},
    {txt:"🧢 Non fa per me",ef:{morale:1}},
  ]},
  {id:"wi_compagno_prestito",cond:_cx154(p=>_pro154(p)&&_conto154(p)>=30000),cat:"tensione",txt:"Un compagno in difficoltà economica ti chiede in confidenza un prestito personale.",choices:[
    {txt:"🤝 Lo aiuto, senza dirlo a nessuno",ef:{bank:-15000,chem:9,morale:4}},
    {txt:"💬 Gli trovo un consulente serio",ef:{chem:3}},
  ]},
  {id:"wi_pioggia_scelta",cond:_cx154(p=>no775()?((p.week||1)>=8&&(p.week||1)<=30):pioveSettimana775(p,true)/* [giro 775 · PO-1024] «Diluvia» solo con pioggia forte vera questa settimana */),cat:"scelta",txt:"Diluvia. Il mister lascia scegliere: campo fangoso o palestra al coperto?",choices:[
    {txt:"🌧 Esco a lavorare duro",ef:{form:5,fatigue:6,coachTrust:4}},
    {txt:"🏋️ Palestra, niente rischi",ef:{fatigue:2,form:2}},
  ]},
  {id:"wi_scommessa_amici",cat:"tensione",txt:"Degli amici ti coinvolgono in una scommessa «innocente» sul campionato. Ma per te è vietata.",choices:[
    {txt:"🚫 Rifiuto netto — è la regola",ef:{morale:3,coachTrust:3}},
    {txt:"🤫 Solo una piccola, che sarà mai…",ef:{morale:-4,coachTrust:-8,popularity:-3}},
  ]},
  {id:"wi_maglia_dieci",cat:"scelta",cond:p=>(p.ovr||60)>=72&&(no377()||(p.jerseyNum||10)!==10)/* il gioco mostra la 10 quando il numero non e' scelto (jerseyNum||10) *//* [giro 377] a chi ha gia' la 10 non «si libera» */,txt:"Si libera la maglia numero 10: prenderla è un onore, ma anche una pressione enorme.",choices:[
    {txt:"🔟 La prendo — me la merito",ef:{morale:6,popularity:5,form:-1,jerseyNum:10}},/* [giro 377] prenderla vuol dire indossarla: il numero cambia davvero (campo jerseyNum esistente) */
    {txt:"🙅 Tengo il mio numero",ef:{morale:2}},
  ]},
  {id:"wi_sosta_nazionali",cat:"scelta",cond:p=>!((p.calendar||[]).some(m=>m&&m.week===(p.week||1)&&!m.played))&&(no769()||sosta769(p))/* [giro 769] solo nelle settimane di sosta vera (9/19/28/35), non in ogni settimana senza partita */,txt:"Sosta per le nazionali: puoi staccare la spina o allenarti extra col preparatore.",choices:[
    {txt:"😴 Stacco e ricarico",ef:{fatigue:-10,form:-1}},
    {txt:"🏃 Lavoro sui dettagli",ef:{form:5,fatigue:4}},
  ]},
  {id:"wi_ristorante_socio",cond:p=>_brandOk453(p)&&((p.bank||0)+(p.bankBalance||0))>=120000/* [7.453.0] non si compra casa/un ristorante senza averci i soldi */,cat:"conseguenza",txt:"Ti propongono di entrare come socio in un ristorante di lusso in centro.",choices:[
    {txt:"🍽 Investo e ci metto la faccia",ef:{bank:-28000,popularity:6},flag:"investment",inv:"bilanciato",note:"rendita se l'attività gira"},
    {txt:"🤔 Troppo rischio adesso",ef:{morale:1}},
  ]},
  {id:"wi_dirigente_idolo",cond:_cx154(p=>_pro154(p)&&_mktOk(p)&&(p.ovr||60)>=66/* un dirigente chiama chi ha mercato */&&!p.loan&&vicino377(p)/* [giro 377] il progetto diventa un'offerta alla prossima finestra: esce solo quando e' vicina */),cat:"conseguenza",txt:"Un tuo vecchio idolo, oggi dirigente di un altro club, ti chiama: «C'è un progetto per te».",choices:[
    {txt:"👂 Ascolto la proposta",ef:{value:0.2,coachTrust:-4,morale:3}},
    {txt:"🔒 Sono concentrato qui",ef:{coachTrust:5}},
  ]},
  {id:"wi_compleanno_tifosi",cat:"scelta",cond:p=>(p.popularity||20)>=40&&(no769()||bday769(p))/* [giro 769] «e' il tuo compleanno» solo nella settimana del compleanno (la stessa dell'evento di vita) */,txt:"È il tuo compleanno: i tifosi organizzano una festa a sorpresa fuori dallo stadio.",choices:[
    {txt:"🎂 Esco a salutarli tutti",ef:{popularity:7,morale:6,fatigue:3}},
    {txt:"🏠 Festeggio in famiglia",ef:{morale:5,fatigue:-3}},
  ]},
  {id:"wi_dieta_brand",cond:_brandOk453/* [7.453.0] un brand non insegue un ragazzo della Primavera */,cat:"scelta",txt:"Un brand alimentare ti paga per seguire e mostrare i loro pasti per una settimana.",choices:[
    {txt:"🥦 Accetto e mi adatto",ef:{bank:12000,form:-2,morale:-2}},
    {txt:"🍖 Non cambio alimentazione ora",ef:{form:2}},
  ]},
  {id:"wi_massaggiatore_addio",cond:_cx154(p=>_casa154(p)&&_conto154(p)>=16000/* lo conosci se in questo club ci sei da almeno una stagione */),cat:"scelta",txt:"Il vecchio massaggiatore va in pensione. Puoi organizzargli una festa d'addio a tue spese.",choices:[
    {txt:"🎉 Organizzo tutto io",ef:{bank:-8000,chem:8,morale:5}},
    {txt:"👏 Un applauso in spogliatoio",ef:{chem:2}},
  ]},
  /* [7.999.173 PO-154] I SEGUITI: escono solo se la scelta d'origine e' stata fatta, nella finestra di settimane
     dichiarata (segOk154). Testi che RICORDANO la scelta; due catene di secondo livello (docu → premio,
     clan → mister). Nessun seguito cambia l'esito di un investimento: quello resta del rollover (PO-223). */
  {id:"wi_seg_docu_puntata",seg:{da:"wi_docufilm",c:0,min:6,max:16,spo:1},cond:_sg154("wi_seg_docu_puntata"),cat:"seguito",txt:"È uscita la puntata del documentario che hai accettato di girare: nello spogliatoio c'è chi ride e chi si è visto tagliato.",choices:[
    {txt:"🍿 Organizzo la proiezione per la squadra",ef:{chem:6,popularity:4,fatigue:2}},
    {txt:"🙊 Chiedo scusa a chi si è sentito escluso",ef:{chem:3,coachTrust:2}},
  ]},
  {id:"wi_seg_docu_premio",seg:{da:"wi_seg_docu_puntata",c:0,min:8,max:24,ctx:p=>_notoOk453(p)},cond:_sg154("wi_seg_docu_premio"),cat:"seguito",txt:"Il documentario della proiezione in spogliatoio è candidato al festival dello sport. Ti invitano sul palco.",choices:[
    {txt:"🎤 Ci vado con due compagni",ef:{popularity:8,chem:3,fatigue:2}},
    {txt:"📨 Ringrazio per iscritto",ef:{morale:3}},
  ]},
  {id:"wi_seg_docu_rifiuto",seg:{da:"wi_docufilm",c:1,min:4,max:14,spo:1},cond:_sg154("wi_seg_docu_rifiuto"),cat:"seguito",txt:"Il documentario che hai rifiutato l'hanno girato su un compagno. Il mister, a quattr'occhi: «Hai fatto bene a pensare al campo».",choices:[
    {txt:"🤝 «Grazie mister, era la scelta giusta»",ef:{coachTrust:4,morale:2}},
    {txt:"😶 Un po' mi rode",ef:{morale:-2,form:2}},
  ]},
  {id:"wi_seg_ospedale_lettera",seg:{da:"wi_ospedale",c:0,min:4,max:14},cond:_sg154("wi_seg_ospedale_lettera"),cat:"seguito",txt:"Dal reparto pediatrico che hai visitato arriva una busta di disegni: in tutti ci sei tu che segni.",choices:[
    {txt:"🖼️ Li appendo nello spogliatoio",ef:{morale:8,chem:3}},
    {txt:"📸 Li pubblico con un grazie",ef:{popularity:6,morale:4}},
  ]},
  {id:"wi_seg_cripto",seg:{da:"wi_cripto",c:0,min:4,max:12,spo:1},cond:_sg154("wi_seg_cripto"),cat:"seguito",txt:"La criptovaluta su cui hai puntato è sulle montagne russe: meno quaranta lunedì, più trenta giovedì. In spogliatoio ti chiamano «il trader».",choices:[
    {txt:"🧊 Non guardo il grafico fino a fine stagione",ef:{morale:2}},
    {txt:"📱 Controllo il telefono anche nell'intervallo",ef:{morale:-3,form:-2}},
  ]},
  {id:"wi_seg_cantiere",seg:{da:"wi_investimento",c:0,min:6,max:18},cond:_sg154("wi_seg_cantiere"),cat:"seguito",txt:"Il consulente ti porta a vedere il cantiere dell'investimento immobiliare: le gru sono ferme per la pioggia, ma «è tutto nei tempi».",choices:[
    {txt:"🦺 Faccio un giro col casco",ef:{morale:3,fatigue:1}},
    {txt:"📄 Mi bastano le carte",ef:{morale:1}},
  ]},
  {id:"wi_seg_prestito_reso",seg:{da:"wi_compagno_prestito",c:0,min:6,max:18,spo:1},cond:_sg154("wi_seg_prestito_reso"),cat:"seguito",txt:"Il compagno a cui hai prestato i soldi ti lascia una busta nell'armadietto: la prima rata e un biglietto, «non lo dimentico».",choices:[
    {txt:"🤝 Gli dico di tenerla ancora",ef:{chem:6,morale:4}},
    {txt:"✅ La accetto, così siamo pari",ef:{chem:3,bank:5000,morale:2}},
  ]},
  {id:"wi_seg_lite_pace",seg:{da:"wi_compagno_lite",c:0,min:3,max:10,spo:1},cond:_sg154("wi_seg_lite_pace"),cat:"seguito",txt:"I due compagni che hai fatto riappacificare ora esultano insieme dopo ogni gol. Il capitano: «Questo spogliatoio è anche tuo».",choices:[
    {txt:"😊 Me la godo",ef:{morale:6,chem:4}},
    {txt:"🎯 Ora tocca vincere",ef:{form:3,coachTrust:2}},
  ]},
  {id:"wi_seg_lite_clan",seg:{da:"wi_compagno_lite",c:1,min:3,max:10,spo:1,ctx:p=>(p.teamChemistry||60)<85},cond:_sg154("wi_seg_lite_clan"),cat:"seguito",txt:"La lite in cui non ti eri voluto immischiare ha diviso lo spogliatoio in due tavoli a pranzo. Ti chiedono da che parte stai.",choices:[
    {txt:"🕊 Mi siedo a un tavolo nuovo, in mezzo",ef:{chem:5,fatigue:2}},
    {txt:"🙈 Mangio in camera",ef:{chem:-4,morale:-2}},
  ]},
  {id:"wi_seg_lite_mister",seg:{da:"wi_seg_lite_clan",c:1,min:3,max:10,spo:1},cond:p=>_sg154("wi_seg_lite_mister")(p)&&(no352()||eta352(p)>=22)/* [giro 352] «ai piu' esperti»: non a un ragazzo */,cat:"seguito",txt:"Il mister ha notato lo spogliatoio diviso e chiede ai più esperti di intervenire. Guarda te, che a pranzo non ti fai più vedere.",choices:[
    {txt:"🗣️ Parlo al gruppo prima dell'allenamento",ef:{chem:8,coachTrust:5,morale:-1}},
    {txt:"😶 Non tocca a me",ef:{coachTrust:-5,chem:-3}},
  ]},
  {id:"wi_seg_scommessa",seg:{da:"wi_scommessa_amici",c:1,min:3,max:12},cond:_sg154("wi_seg_scommessa"),cat:"seguito",txt:"Un giornalista ha sentito parlare della «scommessa innocente» fra amici. Vuole una tua dichiarazione prima di scrivere.",choices:[
    {txt:"🗣️ Ammetto lo sbaglio e chiedo scusa",ef:{popularity:-4,coachTrust:3,morale:-2}},
    {txt:"🚫 Nego tutto",ef:{popularity:-2,coachTrust:-6,morale:-3}},
  ]},
  {id:"wi_seg_intervista",seg:{da:"wi_intervista_sorpresa",c:0,min:2,max:8,spo:1},cond:_sg154("wi_seg_intervista"),cat:"seguito",txt:"L'intervista in cui hai detto tutto è uscita col titolo più duro possibile. Il mister ti aspetta nel suo ufficio.",choices:[
    {txt:"🤝 Chiarisco a quattr'occhi",ef:{coachTrust:5,morale:-1}},
    {txt:"🔥 Confermo ogni parola",ef:{popularity:5,coachTrust:-6}},
  ]},
  {id:"wi_seg_podcast",seg:{da:"wi_podcast",c:0,min:4,max:14},cond:_sg154("wi_seg_podcast"),cat:"seguito",txt:"La puntata del podcast ha fatto il giro: una scuola calcio ti scrive che i ragazzi ripetono le tue frasi in allenamento.",choices:[
    {txt:"🎙️ Registro un saluto per loro",ef:{popularity:5,morale:5}},
    {txt:"⚽ Passo a trovarli dopo la partita",ef:{popularity:7,morale:6,fatigue:3}},
  ]},
  {id:"wi_seg_famiglia",seg:{da:"wi_famiglia_visita",c:1,min:4,max:8,ctx:p=>!_gara154(p)},cond:_sg154("wi_seg_famiglia"),cat:"seguito",txt:"È passato il mese: i tuoi genitori ti ricordano la visita che avevi rimandato. Questa settimana non si gioca.",choices:[
    {txt:"👨‍👩‍👦 Stavolta li ospito",ef:{morale:10,fatigue:3}},
    {txt:"📅 Rimando ancora",ef:{morale:-6}},
  ]},
  {id:"wi_seg_mental",seg:{da:"wi_mental_coach",c:0,min:3,max:10,ctx:p=>_gara154(p)},cond:_sg154("wi_seg_mental"),cat:"seguito",txt:"Il mental coach ti richiama: «Come va la respirazione prima delle gare?». Questa settimana si gioca: è il momento di provarla.",choices:[
    {txt:"🧘 La faccio nel tunnel",ef:{form:3,morale:4}},
    {txt:"😅 Me la sono già dimenticata",ef:{morale:1}},
  ]},
  {id:"wi_seg_chef",seg:{da:"wi_personal_chef",c:0,min:4,max:10},cond:_sg154("wi_seg_chef"),cat:"seguito",
    get txt(){return no289()?"Il mese di prova dello chef è finito: ti senti più leggero e i test lo confermano. Ti propone di restare per la stagione.":"Il preparatore atletico che hai preso nello Staff privato fa il punto con te: ti senti più leggero e i test lo confermano. Ti propone di rivedere il piano.";},choices:[
    {txt:"🥗 Lo confermo",ef:{bank:-20000,fatigue:-8,form:3},v289:{txt:"🥗 Seguo il suo piano",ef:{fatigue:-8,form:3}}},/* [PO-289] niente 20.000 inventati: lo staff costa quello dell'Ufficio */
    {txt:"🍳 Ho imparato le ricette, faccio da me",ef:{form:1,morale:3}},
  ]},
  {id:"wi_seg_accademia",seg:{da:"wi_giovani_accademia",c:0,min:6,max:20},cond:_sg154("wi_seg_accademia"),cat:"seguito",txt:"I ragazzi della scuola calcio che hai visitato hanno vinto il loro torneo e ti dedicano la coppa.",choices:[
    {txt:"🏆 Vado alla premiazione",ef:{morale:9,popularity:5,fatigue:2}},
    {txt:"📹 Mando un videomessaggio",ef:{morale:5,popularity:2}},
  ]},
  {id:"wi_seg_fan",seg:{da:"wi_fan_speciale",c:0,min:4,max:16,ctx:p=>_gara154(p)},cond:_sg154("wi_seg_fan"),cat:"seguito",txt:"Il bambino con la tua maglia, quello con cui ti eri fermato, è tornato: stavolta è in tribuna con uno striscione, «Sei passato a salutarmi».",choices:[
    {txt:"👋 Gli dedico il riscaldamento",ef:{morale:8,popularity:4}},
    {txt:"🎽 Gli lancio la maglia a fine gara",ef:{morale:6,popularity:6}},
  ]},
  {id:"wi_seg_idolo",seg:{da:"wi_dirigente_idolo",c:0,min:2,max:8,spo:1},cond:_sg154("wi_seg_idolo"),cat:"seguito",txt:"La chiacchierata col tuo vecchio idolo è finita sui giornali. Il direttore sportivo vuole sapere se sei ancora con loro.",choices:[
    {txt:"🔒 «Sono concentrato qui»",ef:{coachTrust:4,morale:1}},
    {txt:"🤷 «Ascoltare non è firmare»",ef:{coachTrust:-4,value:0.05}},
  ]},
  {id:"wi_seg_primo_mister",seg:{da:"wi_primo_mister",c:0,min:6,max:20},cond:_sg154("wi_seg_primo_mister"),cat:"seguito",txt:"Due ragazzi del tuo primo allenatore hanno passato il provino. Ti chiama emozionato: «Senza di te non ci credevano».",choices:[
    {txt:"🥹 Lo invito alla prossima partita",ef:{morale:9,bank:-1000}},
    {txt:"📞 Gli prometto che ci rivediamo",ef:{morale:5}},
  ]},
  {id:"wi_seg_cena",seg:{da:"wi_cena_squadra",c:1,min:1,max:5,spo:1},cond:_sg154("wi_seg_cena"),cat:"seguito",txt:"In spogliatoio girano le foto della cena di squadra che hai saltato. Le battute sono tutte per te.",choices:[
    {txt:"😂 La prossima la offro io",ef:{chem:5,bank:-2000,morale:2}},
    {txt:"🙃 Incasso e sorrido",ef:{chem:1,morale:-1}},
  ]},
  {id:"wi_seg_social",seg:{da:"wi_social",c:1,min:2,max:6},cond:_sg154("wi_seg_social"),cat:"seguito",txt:"Il post che avevi lasciato lì, «tanto era ironico», è diventato un meme. Metà dei tifosi ride con te, l'altra metà di te.",choices:[
    {txt:"😂 Lo cavalco con un video",ef:{popularity:6,coachTrust:-2}},
    {txt:"🧊 Silenzio, passerà",ef:{morale:-1}},
  ]},
  {id:"wi_seg_forza",seg:{da:"wi_ciclo_forza",c:0,min:3,max:8},cond:_sg154("wi_seg_forza"),cat:"seguito",txt:"I test atletici dopo il ciclo completo di forza: hai guadagnato esplosività, ma i polpacci sono duri come pietre.",choices:[
    {txt:"🧊 Due giorni di scarico",ef:{fatigue:-10,form:1}},
    {txt:"💪 Continuo così",ef:{form:3,fatigue:6}},
  ]},
  {id:"wi_seg_scuola",seg:{da:"wi_scuola_calcio",c:0,min:8,max:24},cond:_sg154("wi_seg_scuola"),cat:"seguito",txt:"La scuola calcio in cui hai messo faccia e soldi ha aperto le iscrizioni: duecento bambini, e la fila arriva fino al parcheggio.",choices:[
    {txt:"⚽ Il primo allenamento lo faccio io",ef:{popularity:6,morale:8,fatigue:3}},
    {txt:"🏷️ Basta il taglio del nastro",ef:{popularity:3,morale:3}},
  ]},
];
/* [giri 2393-2396 · PO-2620-2623, Antonio 25/12 «c'è solo oggi e domani per evolvere»] LE SCELTE DELLA SETTIMANA TORNANO.
   Letto nel codice: la memoria del PO-154 (`impMem`) ricorda la scelta di ogni impulso, ma il seguito l'avevano solo 22 impulsi; le risposte
   allo spogliatoio, alla verifica del mister e alle interviste settimanali non erano ricordate da nessuna parte (restavano diario e fiducia).
   Qui NON nasce un sistema nuovo: gli stessi seguiti (segOk154, davanti nell'estrazione, al posto dell'impulso della settimana: nessuna
   finestra o fermata in piu'), con altre origini nella stessa `impMem` (voci nuove, nessun campo obbligatorio, nessun bump SAVE):
   - 2393 impulsi: compagno/ragazzo aiutato o no, lite, stampa, veterano, video, professore, vice infortunato…; anche la scelta «no» torna;
   - 2394 «pr_2394»: una risposta alla verifica o al colloquio che e' una PROMESSA. Torna 4-10 settimane dopo coi voti VERI presi da allora;
   - 2395 «sm_*» (con il nome del compagno `n`) e «iv_2395» (risposta e testata): tornano col nome e con le parole dette;
   - 2396 la finestra e il riquadro in Home dicono quale scelta torna e quando l'hai fatta (anche per i seguiti di prima).
   Freno: un seguito di questi esce solo se nelle 3 settimane prima non ne e' uscito un altro; mai due volte in 30 settimane, e per lo
   spogliatoio una volta sola per compagno. Rossi __CPM_NO_G2393 … __CPM_NO_G2396. Guardiano memoria-2393. */
const _no2393=(k)=>_off154("__CPM_NO_G"+k);
const PROMESSA_2394=/da domani|non si ripeter|non succeder|continuare così|lo vedrà|non la deluder|le dimostro|rispondo presente|prossima verifica|gradino in più|lavoro anche su|la musica cambia|resto dopo gli allenamenti|finché non le farò/i;
const _pulita2393=(t)=>String(t||"").replace(/^[^A-Za-zÀ-ú«"(]+/,"").replace(/^«|»$/g,"").trim();
/* la risposta al mister, se e' una promessa, entra in memoria (campi da unire allo stato, {} se non lo e') */
function promessa2394(p,testo){try{if(_no2393(2394)||_off154("__CPM_NO154"))return{};const r=_pulita2393(testo);if(!PROMESSA_2394.test(r))return{};
  return{impMem:{...((p&&p.impMem)||{}),pr_2394:{c:0,s:p.season||1,w:p.week||1,a:absW154(p),k:_clubK154(p),r,m:(p.coach&&p.coach.name)||null}}};}catch(_e){return{};}}
/* l'intervista della settimana: si ricorda la risposta che ha mosso di piu' la fiducia del mister (in basso o in alto), non tutte */
function risposta2395(p,ans,domanda,testata){try{if(_no2393(2395)||_off154("__CPM_NO154")||!ans)return{};const t=(ans.ef&&ans.ef.t)||0,c=t<0?1:t>=5?0:-1;if(c<0)return{};
  const me=((p&&p.impMem)||{}).iv_2395,d=me?absW154(p)-(me.a||0):99;if(me&&me.c===1&&c===0&&d<=10&&!["wi_s93_titolo"].some(i=>(((p.impMem||{})[i]||{}).a||0)>=me.a))return{};/* una frase scomoda ancora in attesa non la copre una risposta garbata */
  const r=String(ans.txt||"").replace(/\{club\}/g,(p.club&&(p.club.n||p.club.name))||"il club").replace(/\{nome\}/g,p.name||"");if(/\{/.test(r))return{};
  return{impMem:{...((p&&p.impMem)||{}),iv_2395:{c,s:p.season||1,w:p.week||1,a:absW154(p),k:_clubK154(p),r:_pulita2393(r),t:testata||null}}};}catch(_e){return{};}}
/* la risposta a un compagno nello spogliatoio */
function spogliatoio2395(p,smId,c,nome){if(_no2393(2395)||_off154("__CPM_NO154")||!smId||!nome||!SEGUITI_2393.some(x=>x.seg.da===smId))return{};
  return{impMem:{...((p&&p.impMem)||{}),[smId]:{c,s:p.season||1,w:p.week||1,a:absW154(p),k:_clubK154(p),n:nome}}};}
/* le gare giocate dall'eroe dopo il momento `a` (settimane assolute), col voto */
const _dopo2393=(p,a)=>((p&&p.matchHistory)||[]).filter(m=>m&&!m.national&&typeof m.rating==="number"&&isFinite(m.rating)&&(((m.season||1)-1)*38+(m.week||1))>=a);
const _voto2394=(p)=>{const o=impMem154(p,"pr_2394");if(!o)return null;const r=_dopo2393(p,o.a);return r.length>=3?r.reduce((s,m)=>s+m.rating,0)/r.length:null;};
const _mister2394=(p)=>{const o=impMem154(p,"pr_2394");return !!o&&(!o.m||!p.coach||p.coach.name===o.m);};/* la promessa era a QUEL mister */
const _punti2395=(p)=>{const o=impMem154(p,"sm_bad_result");if(!o)return null;const g=((p&&p.matchHistory)||[]).filter(m=>m&&!m.national&&(((m.season||1)-1)*38+(m.week||1))>=o.a);return g.length>=3?g.filter(m=>m.won).length/g.length:null;};
/* il freno comune + il contesto proprio del seguito */
const _ctx2393=(giro,id,da,ctx)=>(p)=>{if(_no2393(giro))return false;const m=(p&&p.impMem)||{},now=absW154(p),o=m[da],me=m[id];
  for(const im of WEEKLY_IMPULSES)if(im.seg&&m[im.id]&&now-(m[im.id].a||0)<3)return false;
  if(o&&SEGUITI_2393.some(x=>x.seg.da===da&&m[x.id]&&(m[x.id].a||0)>=(o.a||0)))return false;/* un'origine, un seguito solo */
  if(me&&now-(me.a||0)<30)return false;
  if(/^sm_/.test(da)&&(!o||!o.n||!(p.teammates||[]).some(t=>t&&t.name===o.n)||(me&&me.n===o.n)))return false;/* il compagno e' ancora in squadra */
  return !ctx||!!ctx(p);};
const _s93=(giro,id,da,c,min,max,spo,txt,choices,ctx)=>({id,seg:{da,c,min,max,...(spo?{spo:1}:{}),ctx:_ctx2393(giro,id,da,ctx)},cond:_sg154(id),cat:"seguito",txt,choices});
const SEGUITI_2393=[
  _s93(2393,"wi_s93_ragazzo","wi_giovane_aiuto",0,4,14,1,"Il ragazzo della Primavera con cui ti eri fermato dopo l'allenamento ha segnato proprio con quel movimento. Prima dei suoi compagni ha cercato te.",[
    {txt:"🎓 Gliene insegno un altro",ef:{chem:4,coachTrust:2,fatigue:3}},
    {txt:"👏 «Il gol è tutto tuo»",ef:{morale:4,chem:2}}]),
  _s93(2393,"wi_s93_ragazzo_no","wi_giovane_aiuto",1,4,14,1,"Il ragazzo della Primavera a cui avevi risposto «non oggi» non te l'ha più chiesto. Adesso, dopo l'allenamento, si ferma con un altro.",[
    {txt:"🙋 Lo chiamo io: «Oggi tocca a noi»",ef:{chem:4,fatigue:4}},
    {txt:"😶 Meglio così",ef:{chem:-2}}]),
  _s93(2393,"wi_s93_primavera","wi_giovane",0,5,16,1,"Il giocatore della Primavera che avevi preso con te in allenamento gioca con un altro passo. Il suo allenatore viene a stringerti la mano.",[
    {txt:"🤝 «Continuiamo insieme»",ef:{coachTrust:3,fatigue:3}},
    {txt:"🙂 «Ha fatto tutto lui»",ef:{morale:4,popularity:1}}]),
  _s93(2393,"wi_s93_paciere","wi_tensione_spo",0,3,12,1,"I due compagni che avevi fatto parlare dopo quella brutta settimana ora si cercano anche in partitella. Uno ti confida che stava per chiedere di andarsene.",[
    {txt:"🤐 Resta fra noi due",ef:{chem:5}},
    {txt:"😊 «Qui c'è posto per tutti»",ef:{morale:3,chem:3}}]),
  _s93(2393,"wi_s93_assente","wi_tensione_spo",1,3,12,1,"La lite in cui non ti eri messo in mezzo si è chiusa da sola, ma uno dei due te lo rinfaccia: «Tu c'eri, e hai guardato altrove».",[
    {txt:"🙏 «Hai ragione»",ef:{chem:3,morale:-1}},
    {txt:"🤷 «Non era affar mio»",ef:{chem:-3}}]),
  _s93(2393,"wi_s93_segnalata","wi_tensione_spo",2,3,12,1,"In spogliatoio si è saputo che della lite avevi parlato tu al mister. Nessuno ti dice niente, ed è peggio.",[
    {txt:"🗣️ Spiego perché l'ho fatto",ef:{chem:4,morale:-2}},
    {txt:"😶 Aspetto che passi",ef:{chem:-4}}]),
  _s93(2393,"wi_s93_primapagina","wi_intervista_scomoda",0,2,8,1,"Quella frase sul mister che «ti usa male» gira ancora. Prima della seduta lui ti ferma davanti a tutti: «Le cose si dicono qui, non ai giornali».",[
    {txt:"🤝 Chiedo scusa lì, davanti a tutti",ef:{coachTrust:6,morale:-2}},
    {txt:"😤 «Ho detto quello che penso»",ef:{coachTrust:-4,popularity:3}}]),
  _s93(2393,"wi_s93_diplomatico","wi_intervista_scomoda",1,2,10,1,"Il mister ha saputo della domanda velenosa che avevi schivato: «Potevi farti bello coi giornali. Non l'hai fatto».",[
    {txt:"🎯 «Mi interessa giocare»",ef:{coachTrust:4,form:1}},
    {txt:"🗣️ Ne approfitto e gli dico cosa non va",ef:{coachTrust:1,morale:4}}]),
  _s93(2393,"wi_s93_veterano","wi_veterano_allenamento",0,4,14,1,"Il veterano che ti allena in privato oggi non corregge più: guarda e annuisce. «Un giorno lo farai tu, con uno più giovane».",[
    {txt:"🤝 «Promesso»",ef:{chem:4,morale:3}},
    {txt:"💪 «Prima voglio batterti»",ef:{form:3,fatigue:3}}]),
  _s93(2393,"wi_s93_fedele","wi_giornalista_mercato",0,3,10,1,"In conferenza avevi detto che pensavi solo alla squadra. Un compagno te lo riconosce: «Con tutte quelle voci, ci hai tenuti tranquilli».",[
    {txt:"🤝 «Eravamo tutti sulla stessa barca»",ef:{chem:4}},
    {txt:"🎯 «Adesso parliamo di campo»",ef:{form:2,coachTrust:1}}],p=>!p.transferListed),
  _s93(2393,"wi_s93_cartello","wi_giornalista_mercato",1,3,10,1,"Da quando hai ammesso in conferenza che pensavi a un'altra squadra, fuori dal campo d'allenamento c'è un cartello col tuo nome e un punto interrogativo.",[
    {txt:"👋 Esco e ci parlo",ef:{popularity:4,morale:-1,fatigue:1}},
    {txt:"🙉 Penso a giocare",ef:{form:2,popularity:-3}}]),
  _s93(2393,"wi_s93_video","wi_analisi_video",0,3,10,1,"I movimenti corretti in quelle due ore di video adesso ti vengono da soli. Il preparatore ti mostra il prima e il dopo.",[
    {txt:"📽️ Un'altra ora, sul prossimo difetto",ef:{form:3,fatigue:3}},
    {txt:"📲 Mando il confronto a casa",ef:{morale:5}}]),
  _s93(2393,"wi_s93_prof","wi_es_prof",0,6,20,0,"Il tuo vecchio professore ha segnato il tuo nome per l'esame: «Avevi promesso di studiare nei ritiri. A che punto sei?»",[
    {txt:"📚 «Due capitoli a trasferta»",ef:{morale:4,fatigue:2}},
    {txt:"😅 «Al primo, da un mese»",ef:{morale:-2,form:1}}]),
  _s93(2393,"wi_s93_massaggiatore","wi_massaggiatore_addio",0,5,18,1,"Il vecchio massaggiatore, quello della festa che avevi organizzato tu, passa a trovarvi. Nel tuo armadietto lascia le sue forbici per i cerotti.",[
    {txt:"🥹 Restano lì",ef:{morale:6}},
    {txt:"☕ Lo porto a salutare tutti",ef:{chem:4,morale:3}}]),
  _s93(2393,"wi_s93_passoindietro","wi_vice_infortunato",1,4,14,1,"Quando il vice-capitano si era fatto male avevi scelto di fare solo il tuo. Oggi il mister cerca qualcuno che parli al gruppo e non guarda verso di te.",[
    {txt:"✋ Stavolta mi faccio avanti",ef:{coachTrust:4,chem:2,fatigue:2}},
    {txt:"😶 Va bene così",ef:{coachTrust:-2,morale:-1}}]),
  _s93(2393,"wi_s93_bimbo","wi_bimbo_sogno",0,4,16,0,"Il papà del bimbo malato che avevi invitato all'allenamento ti scrive: «Da quel giorno chiede ogni sera a che ora giochi».",[
    {txt:"📞 Lo chiamo in settimana",ef:{morale:6}},
    {txt:"🎟️ Gli tengo due posti in tribuna",ef:{morale:4,popularity:2,bank:-500}}]),
  /* 2394: la promessa al mister, giudicata sui voti presi da allora */
  _s93(2394,"wi_s93_mantenuta","pr_2394",0,4,10,1,"«{risposta}» {Quando} l'avevi detto al mister, e lui se l'era segnato. Apre il quaderno sui tuoi voti da allora, media {voto}: «Parola mantenuta».",[
    {txt:"🙏 «Grazie della fiducia, mister»",ef:{coachTrust:4,morale:3}},
    {txt:"🔥 «Posso dare ancora di più»",ef:{coachTrust:2,form:2,fatigue:2}}],p=>_mister2394(p)&&_voto2394(p)!=null&&_voto2394(p)>=6.6),
  _s93(2394,"wi_s93_mancata","pr_2394",0,4,10,1,"«{risposta}» {Quando} l'avevi detto al mister, e lui se l'era segnato. Apre il quaderno sui tuoi voti da allora, media {voto}: «Il campo per ora dice altro».",[
    {txt:"😔 «Ha ragione, non mi nascondo»",ef:{coachTrust:3,morale:-2}},
    {txt:"😤 «Mi serve più tempo»",ef:{coachTrust:-2,morale:1}}],p=>_mister2394(p)&&_voto2394(p)!=null&&_voto2394(p)<6.3),
  /* 2395: l'intervista della settimana */
  _s93(2395,"wi_s93_titolo","iv_2395",1,3,10,1,"Sulla porta dello spogliatoio qualcuno ha appeso una frase della tua intervista di {quando} {testata}: «{risposta}» Sotto, a penna, una fila di commenti: non tutti gentili.",[
    {txt:"🤝 Lo stacco e ne parlo col gruppo",ef:{chem:4,coachTrust:1}},
    {txt:"🗣️ Lo lascio lì: la penso ancora così",ef:{popularity:3,chem:-3}}],p=>!!(impMem154(p,"iv_2395")||{}).r),
  _s93(2395,"wi_s93_parole","iv_2395",0,3,10,1,"Il mister ha messo da parte l'intervista che avevi dato {quando} {testata}: «{risposta}» Te la mostra prima dell'allenamento: «Sono cose che un allenatore nota».",[
    {txt:"💪 «E adesso, in campo»",ef:{coachTrust:3,form:1,fatigue:2}},
    {txt:"🙂 «Lo pensavo davvero»",ef:{coachTrust:1,morale:3}}],p=>!!(impMem154(p,"iv_2395")||{}).r),
  /* 2395: lo spogliatoio, col nome del compagno */
  _s93(2395,"wi_s93_amico","sm_amico_problema",0,3,10,1,"{compagno} ha ripreso a sorridere in allenamento. Ti aspetta al parcheggio: «Quando ti ho chiesto aiuto, mi hai rimesso in piedi».",[
    {txt:"🤝 «Avresti fatto lo stesso»",ef:{morale:4,chem:3},bond:5},
    {txt:"😄 «Allora stasera offri tu»",ef:{morale:5},bond:4}]),
  _s93(2395,"wi_s93_amico_no","sm_amico_problema",1,3,10,1,"{compagno} era venuto da te quando non gli riusciva più niente, e gli avevi detto che non eri il tipo adatto. Adesso a pranzo si siede da un'altra parte.",[
    {txt:"🪑 Mi siedo con lui",ef:{chem:3},bond:6},
    {txt:"😶 Gli lascio i suoi spazi",ef:{morale:-1},bond:-2}]),
  _s93(2395,"wi_s93_rivale","sm_rival_tension",0,3,10,1,"Da quando ti eri fermato anche tu, {compagno} non fa più il lavoro extra da solo: ti aspetta. Oggi vi siete sfidati finché non hanno spento le luci.",[
    {txt:"🔥 «Domani rivincita»",ef:{form:3,fatigue:4},bond:4},
    {txt:"🤝 «Così miglioriamo in due»",ef:{chem:4},bond:6}]),
  _s93(2395,"wi_s93_rivale_no","sm_rival_tension",1,3,10,1,"{compagno} si fermava a lavorare e tu eri andato via con un sorriso. Oggi il mister ha lodato lui, davanti a tutti.",[
    {txt:"🏋️ Da domani resto anch'io",ef:{form:3,fatigue:5},bond:2},
    {txt:"👏 Applaudo: se l'è meritato",ef:{chem:3,morale:-1},bond:3}]),
  _s93(2395,"wi_s93_cambiata","sm_bad_result",0,4,10,1,"Dopo quella sconfitta {compagno} si era sentito dire da te: «Da lunedì si cambia». Da allora i risultati sono arrivati, e oggi è lui a ricordartelo.",[
    {txt:"💪 «E non è finita»",ef:{form:2,chem:2},bond:4},
    {txt:"🤝 «L'abbiamo cambiata tutti»",ef:{chem:4},bond:4}],p=>_punti2395(p)!=null&&_punti2395(p)>=0.5),
  _s93(2395,"wi_s93_noncambiata","sm_bad_result",0,4,10,1,"Dopo quella sconfitta {compagno} si era sentito dire da te: «Da lunedì si cambia». Da allora avete vinto poco. Lui, piano: «Lunedì è passato da un pezzo».",[
    {txt:"😔 «È vero. Ripartiamo da me»",ef:{coachTrust:2,morale:-2},bond:3},
    {txt:"😤 «Non dipende solo da me»",ef:{chem:-3},bond:-3}],p=>_punti2395(p)!=null&&_punti2395(p)<=0.34),
  _s93(2395,"wi_s93_sistema","sm_bad_result",1,2,8,1,"Dopo la sconfitta avevi dato la colpa al sistema di gioco. La frase è arrivata al mister, e {compagno} giura di non averla detta a nessuno.",[
    {txt:"🤝 Vado dal mister e mi spiego",ef:{coachTrust:4,morale:-1},bond:2},
    {txt:"😠 «Allora chi è stato?»",ef:{chem:-3},bond:-5}]),
  _s93(2395,"wi_s93_riunione","sm_crisis",1,2,8,1,"L'ultima volta che il mister era furioso avevi preso parola, anche se {compagno} ti aveva detto di no. Oggi in riunione si ferma e ti guarda: «Vuoi aggiungere qualcosa?»",[
    {txt:"🤐 «No, mister. Ascolto»",ef:{coachTrust:4},bond:2},
    {txt:"🗣️ «Una cosa sola, per la squadra»",ef:{morale:3,chem:2,coachTrust:-1}}]),
  _s93(2395,"wi_s93_lezione","sm_mentor_advice",0,3,10,1,"«Ci lavoro», avevi risposto al consiglio di {compagno}. Oggi ti mette davanti un altro video e lo ferma a metà: «E adesso cosa fa il difensore?»",[
    {txt:"🎯 Indovino il movimento",ef:{form:3},bond:5},
    {txt:"😅 «Domani, sono cotto»",ef:{fatigue:-3},bond:-1}]),
];
SEGUITI_2393.forEach(x=>WEEKLY_IMPULSES.push(x));
/* le parole: quante settimane fa, la frase detta, il giornale, il compagno, la media dei voti */
const _quando2393=(d)=>d<=1?"la settimana scorsa":(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici"][d]||String(d))+" settimane fa";
function _riempi2393(t,im,p){const o=impMem154(p,im.seg.da)||{},q=_quando2393(absW154(p)-(o.a||0)),r=String(o.r||"");
  const v=im.seg.da==="pr_2394"?_voto2394(p):null;
  return String(t).replace(/\{risposta\}/g,/[.!?…]$/.test(r)?r:r+".").replace(/\{quando\}/g,q).replace(/\{Quando\}/g,q.charAt(0).toUpperCase()+q.slice(1)).replace(/\{testata\}/g,o.t?(/^[AEIOUaeiou]/.test(o.t)?"ad ":"a ")+o.t:"a un giornale")
    .replace(/\{compagno\}/g,o.n||"un compagno").replace(/\{voto\}/g,v==null?"":v.toFixed(1).replace(".",","));}
/* quello che la finestra e il riquadro mostrano di un seguito: testo riempito, compagno, e la riga «Avevi scelto» (2396) */
/* [giro 2456 · PO-2683, voce del coordinatore 25/12] OGNI SETTIMANA HA IL SUO TITOLO, PRESO DA UN FATTO VERO.
   Misurato (misura-2456, 3 carriere × 3 stagioni da professionista): 244 settimane di campionato su 268 non avevano in Home nemmeno una riga
   solo loro, e le soste portavano sempre «Settimana di lavoro». Il tema (weekTheme) resta com'e' perche' ne dipendono morale ed eventi: qui
   cambiano solo le parole di «La tua settimana». Ogni fatto si legge dal salvataggio (calendario, classifica, gol, club passati, infortunio);
   nella stessa stagione un titolo non torna (`sett2456`, additivo). Nessun effetto. Rosso __CPM_NO_G2456. */
function _g2456(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G2456);}catch(_e){return true;}}
const _pl2456=(n,a,b)=>n+" "+(n===1?a:b);
const _al2456=(n)=>(n===8||n===11?"all'":"al ")+n+"° posto",_i2456=(n)=>(n===8||n===11||n===18?"gli ":"i ")+n;
const _dopo2456=(r)=>/^0/.test(r)?"opo lo "+r:/^(1–|8–|11–)/.test(r)?"opo l'"+r:"opo il "+r;
const _dal2456=(r)=>/^0/.test(r)?"dallo "+r:/^(1–|8–|11–)/.test(r)?"dall'"+r:"dal "+r;/* dopo lo 0–4 · dopo l'1–1 · dopo il 3–0 */
const _gol2456=(n)=>n===1?"un gol":n+" gol";
function _corto2456(n){const s=String(n||"");return ((typeof nomeCorto296==="function"&&nomeCorto296({n:s}))||s.replace(/^(FC|AC|AS|US|SS|CF)\s+|\s+(FC|AC|CF)$/g,"")).trim();}
function fatti2456(p){const out=[];try{
  const W=p.week||1,S=p.season||1,cal=(p.calendar||[]).filter(Boolean),qui=cal.filter(m=>m.week===W&&!m.played);
  const add=(k,e,t,d)=>out.push({k,e,t,d});if(!cal.length)return out;
  const lega=cal.filter(m=>!m.type).sort((a,b)=>(a.matchday||0)-(b.matchday||0)),lgT=cal.find(m=>!m.type&&m.week===W),lg=lgT&&!lgT.played?lgT:null;
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),mio=st.findIndex(r=>r.id===(p.club&&p.club.id)),io=st[mio]||null,gioc=io?(io.played||0):0,frasi=(...a)=>a.map(x=>String(x||"").trim()).filter(Boolean).join(" ");
  const ris=(m)=>m&&m.result?m.result.homeScore+"–"+m.result.awayScore:"";/* nel calendario homeScore e' sempre la tua squadra */
  const fatte=lega.filter(m=>m.played&&m.result&&m.week<=W),ult=fatte[fatte.length-1]||null,resta=lega.filter(m=>!m.played).length;
  const posto=io&&gioc>0?`${_al2456(mio+1)} con ${_pl2456(io.pts||0,"punto","punti")}`:"";
  const gol=p.goals||0,prima=(p.history||[]).filter(h=>h&&!h.youthHalf323&&h.season===S-1).slice(-1)[0]||null;
  const bil=io?`${_pl2456(io.wins||0,"vinta","vinte")}, ${io.draws||0} pari e ${_pl2456(io.losses||0,"persa","perse")}`:"";
  if(p.injured){const r=Math.max(1,p.injuryWeeks||1),tot=Math.max(r,p.originalInjuryWeeks||r);
    add("inj"+r+"_"+W,"🩹",tot===1?"Una settimana ai box":r===1?"L'ultima settimana ai box":`Ai box per ${r} settimane`,(tot>1?`Settimana ${tot-r+1} di ${tot} lontano dal campo.`:"Poi si torna in gruppo.")+(lg?` Contro ${lg.opponentName} giocano gli altri.`:""));return out;}
  const naz=qui.find(m=>m.type==="national");
  if(naz){const c=p.nationalCaps||0,g=p.nationalGoals||0,av=naz.opponentName||"";
    add("naz"+W,"🌍",!c?"La prima Nazionale":av?"Nazionale: "+av:"Settimana di Nazionale",`Si gioca ${artNaz1426(naz.opponentName||"…","contro")}. `+(c?`Finora ${_pl2456(c,"presenza","presenze")}${g?` e ${_gol2456(g)}`:", ancora senza gol"} con la Nazionale.`:"Non hai ancora una presenza in Nazionale."));return out;}
  const eu=qui.find(m=>m.type==="euro"||m.type==="euro_group");
  if(eu){const gir=cal.filter(m=>m.type==="euro_group"),pr=cal.find(m=>m.type===eu.type&&m.played&&m.result&&m.opponentId===eu.opponentId&&m.week<W),nf=gir.filter(m=>m.played).length,c=_corto2456(eu.opponentName);
    const dopo=lg?` In campionato c'è ${lg.opponentName}.`:"";
    if(pr)add("eur"+W,"⭐",`Ancora ${c}`,`${eu.opponentName}, di nuovo: la prima volta è finita ${ris(pr)}${pr.result.won?" per voi":pr.result.drew?"":" per loro"}.`+dopo);
    else if(eu.type==="euro_group"&&!nf)add("eu1","⭐","Si parte in Europa",`Prima notte europea della stagione, contro ${eu.opponentName}.`+dopo);
    else add("eu"+W,"⭐",(eu.type==="euro"?"Dentro o fuori: ":"Europa: ")+c,(eu.type==="euro"?`Contro ${eu.opponentName} si decide chi va avanti.`:`Contro ${eu.opponentName}, partita ${nf+1} del girone.`)+dopo);
    return out;}
  if(!lg&&lgT&&lgT.result){const a=lgT.result,h=(p.matchHistory||[]).find(m=>m&&m.season===S&&m.week===W&&m.opponent===lgT.opponentName&&!m.injured),g=h&&h.goals||0;/* gia' giocata: la settimana non e' una sosta */
    add("gia"+W,a.won?"✅":a.drew?"➖":"❌",`${ris(lgT)} con ${_corto2456(lgT.opponentName)}`,`La partita con ${lgT.opponentName} è andata: ${a.won?"vinta":a.drew?"pari":"persa"} ${ris(lgT)}${g?`, con ${_gol2456(g)} ${g===1?"tuo":"tuoi"}`:""}.`);return out;}
  if(!lg){if(qui.length||lgT)return out;/* coppa da sola: resta il tema di prima */
    const rec=io&&gioc?`${bil}, ${mio+1}° posto.`:"",pg=gol?`Tu sei a ${_gol2456(gol)} in ${_pl2456(p.matches||0,"partita","partite")}.`:(p.matches?`Tu hai giocato ${_pl2456(p.matches,"partita","partite")}, ancora senza gol.`:"");
    if(!fatte.length)add("s0","🧘","Prima che si cominci","Il campionato non è ancora partito: campo, palestra e gambe da ritrovare.");
    else if(!resta)add("s5","🧘","A campionato finito",frasi(rec?"Si chiude così: "+rec:"La stagione è finita.",prima?`${gol} gol tuoi, l'anno scorso ${prima.goals||0}.`:pg));
    else{const pros=lega.find(m=>!m.played),dop=pros?` Si riparte ${pros.isHome?"in casa contro":"in trasferta contro"} ${pros.opponentName}.`:"";
      if(W<=12)add("s1","🧘","La prima sosta",frasi(_pl2456(fatte.length,"giornata","giornate")+" alle spalle"+(rec?": "+rec:"."),pg));
      else if(W<=23)add("s2","❄️","La sosta d'inverno",frasi(rec?"Finora "+rec:"",`${prima&&prima.goals?`L'anno scorso hai chiuso a ${_gol2456(prima.goals)}: adesso sei a ${gol}.`:pg}`));
      else if(W<=31)add("s3","🌱","La sosta di primavera",frasi(`Ne ${resta===1?"resta una":"restano "+resta} da giocare.`,rec,dop));
      else add("s4","🏁","L'ultima sosta",frasi(`Poi ${resta===1?"una partita":resta+" partite"} e basta.`,rec,dop));}
    return out;}
  /* settimana di campionato: dal fatto piu' raro al piu' comune */
  const o=lg.opponentName||"l'avversaria",c=_corto2456(o),n=lega.indexOf(lg)+1,tot=lega.length,iO=st.findIndex(r=>r.id===lg.opponentId),ro=st[iO]||null,resto=lega.slice(n);
  const dove=lg.isHome?"in casa":"in trasferta",dp=ro&&io?(ro.pts||0)-(io.pts||0):0,loro=ro&&io&&gioc>0?(dp===0?` Avete gli stessi punti, ${io.pts||0}.`:` Loro sono ${_al2456(iO+1)}, ${_pl2456(Math.abs(dp),"punto","punti")} ${dp>0?"sopra":"sotto"} di voi.`):"";
  if(resta===1)add("fine","🏁","L'ultima giornata",`Si chiude ${dove} contro ${o}.${posto?` Ci arrivate ${posto}.`:""}${gol?` Tu a ${_gol2456(gol)}.`:""}`);
  else if(lg.isHome&&!resto.some(m=>m.isHome))add("casa","🏟️","L'ultima in casa",`Contro ${o}, poi quest'anno solo trasferte.${posto?` Siete ${posto}.`:""}`);
  if(n===1)add("via","🚩","Si comincia",`Prima giornata, ${dove} contro ${o}.${prima&&prima.goals?` L'anno scorso hai fatto ${_gol2456(prima.goals)}.`:""}`);
  const ex=(p.history||[]).filter(h=>h&&h.clubId&&h.clubId===lg.opponentId&&h.clubId!==(p.club&&p.club.id));
  if(ex.length){const g=ex.reduce((s,h)=>s+(h.goals||0),0),m=ex.reduce((s,h)=>s+(h.matches||0),0);if(m)add("ex"+lg.opponentId+(n>tot/2),"🔁","Contro il tuo passato",`${o}: con quella maglia hai giocato ${_pl2456(m,"partita","partite")}${g?` e segnato ${_gol2456(g)}`:""}.`);}
  if(prima&&prima.goals>=3&&gol===prima.goals-1)add("pari","🎯","A un gol dal tuo anno",`Un altro gol e pareggi ${_i2456(prima.goals)} dell'anno scorso.`);
  if(prima&&prima.goals>=3&&gol===prima.goals)add("oltre","🎯","Il prossimo vale doppio",`Hai già ${_i2456(prima.goals)} gol dell'anno scorso: col prossimo li superi.`);
  if(iO>-1&&mio>-1&&gioc>=8){const df=(io.pts||0)-(ro.pts||0),dst=df===0?"stessi punti":_pl2456(Math.abs(df),"punto","punti")+(df>0?" in più per voi":" in più per loro");
    if(resta<=12&&mio===0)add("vetta","👑",`Primi, ne restano ${resta}`,`Davanti a tutti con ${io.pts} punti. ${lg.isHome?"In casa arriva":"Si va da"} ${o}, ${iO+1}ª.`);
    else if(resta<=12&&mio>0&&mio<4&&(st[0].pts||0)-(io.pts||0)<=6)add("caccia","👑",(st[0].pts||0)===(io.pts||0)?"A pari punti coi primi":`A ${_pl2456((st[0].pts||0)-(io.pts||0),"punto","punti")} dai primi`,`Restano ${resta} giornate, davanti c'è ${st[0].n||st[0].name}. Adesso tocca a ${o}.`);
    if(iO<3&&mio!==0)add("big","⚡","Big match",`${o} è ${_al2456(iO+1)}: ${dst}.`);
    if(iO===0)add("prima","⚡","Contro la prima",`${o} guida la classifica: ${dst}.`);
    if(iO===st.length-1)add("ultima","⚠️","Contro l'ultima",`${o} è in fondo con ${_pl2456(ro.pts||0,"punto","punti")}: sulla carta è facile, e per questo è pericolosa.`);
    if(Math.abs(iO-mio)===1&&Math.abs(df)<=3)add("vicini","⚖️","Vicini di classifica",`${o} vi sta ${iO<mio?"appena sopra":"appena sotto"}: ${dst}.`);}
  if(ult){const a=ult.result,sc=Math.abs((a.homeScore||0)-(a.awayScore||0)),uo=ult.opponentName,ora=ult.week>=W-2;
    const f=[];for(let i=fatte.length-1;i>=0;i--){const r=fatte[i].result,x=r.won?"V":r.drew?"P":"S";if(f.length&&f[0]!==x)break;f.push(x);}
    if(ora&&!a.won&&!a.drew&&sc>=3)add("crollo","🧯","D"+_dopo2456(ris(ult)),`Contro ${uo} è finita male. Ora ${o}, ${dove}.`);
    if(ora&&a.won&&sc>=4)add("festa","🔥","D"+_dopo2456(ris(ult)),`${uo} travolta. La prossima è ${o}, ${dove}.`);
    if(f[0]==="V"&&f.length===3)add("v3","🔥","Tre di fila",`Tre vittorie di seguito in campionato. ${o} prova a fermarvi.${loro}`);
    if(f[0]==="V"&&f.length===6)add("v6","🔥","Sei di fila",`Sei vittorie di seguito in campionato. ${o} prova a fermarvi.${loro}`);
    if(f[0]==="S"&&f.length===3)add("s_3","🕳️","Tre sconfitte di fila",`Serve una risposta contro ${o}, ${dove}.${loro}`);
    if(f[0]==="P"&&f.length===3)add("p_3","➖","Tre pareggi di fila",`Un punto alla volta non basta: ${o}, ${dove}.${loro}`);
    const mh=(p.matchHistory||[]).filter(m=>m&&!m.injured&&m.season===S),um=mh[mh.length-1];
    if(um&&(um.goals||0)>=2&&um.week>=W-2)add("dopp","⚽",um.goals===2?"Dopo la doppietta":"Dopo i tuoi "+um.goals+" gol",`Contro ${um.opponent} hai segnato ${_gol2456(um.goals)}: ${o} avrà preso nota.`);}
  if(n===Math.floor(tot/2))add("boa","🔃","Il giro di boa",`Con ${o} finisce l'andata.${posto?` Siete ${posto}.`:""}${gol?` Tu a ${_gol2456(gol)}.`:""}`);
  if(n===Math.floor(tot/2)+1)add("rit","🔃","Comincia il ritorno",`Si ricomincia da ${o}, stavolta ${dove}.${posto?` Siete ${posto}.`:""}`);
  if(resta===10||resta===5)add("m"+resta,"⏳",(resta===10?"Dieci":"Cinque")+" alla fine",`${o}, ${dove}: da qui in poi il calendario si accorcia.${loro}`);
  if(n>1&&n<tot&&lega[n-2].week<W-1&&W>1)add("ripr"+(W<=13?1:W<=24?2:W<=32?3:4),"🔔",W<=13?"Si riparte":W<=24?"Si torna in campo":W<=32?"Fuori dalla pausa":"Lo sprint finale",`Dopo la pausa${ult?` e ${ult.result.won?"la vittoria":ult.result.drew?"il pareggio":"la sconfitta"} con ${ult.opponentName}`:""} tocca a ${o}, ${dove}.`);
  if(resto[0]&&resto[0].week>W+1)add("pausa"+(W<=12?1:W<=23?2:W<=31?3:4),"🧳",W<=12?"Prima della pausa":W<=23?"Prima dell'inverno":"Poi ci si ferma",`Contro ${o}, ${dove}, e il risultato resta addosso due settimane.`);
  if(n>=6&&!gol&&(p.matches||0)>=5&&(p.position||"")!=="DIF"&&(p.position||"")!=="POR")add("zero","🫁","Il primo gol che manca",`${_pl2456(p.matches,"partita","partite")} e ancora nessun gol. Ci riprovi contro ${o}, ${dove}.`);
  const and=lega.find(m=>m!==lg&&m.played&&m.result&&m.opponentId===lg.opponentId);
  if(and){const a=and.result,h=(p.matchHistory||[]).find(m=>m&&m.season===S&&m.week===and.week&&m.opponent===and.opponentName&&!m.injured),hg=h&&h.goals||0,cod=hg?` Quel giorno segnasti ${_gol2456(hg)}.`:"";
    add("and"+lg.opponentId,hg?"⚽":a.won?"🗓️":a.drew?"🗓️":"💢",hg?`${c}, segnasti tu`:a.won?`${c} vuole rifarsi`:a.drew?`${c}, d${_dopo2456(ris(and))}`:`Un conto con ${c}`,`All'andata finì ${ris(and)}${a.won?" per voi":a.drew?"":" per loro"}.${cod}${loro}`);}
  add("opp"+lg.opponentId+(lg.isHome?"c":"t"),"📅",`${c} ${dove}`,`${n}ª giornata su ${tot}.${ult?` Arrivate ${_dal2456(ris(ult))} con ${ult.opponentName}.`:""}${loro}`);
}catch(_e){}return out;}
function settimana2456(p){try{p=vela4026(p);if(!_g2456()||!p||(p.proStatus||"u18")!=="pro"||p.contractExpired)return null;
  const L=fatti2456(p),m=p.sett2456;if(!L.length)return null;
  if(m&&m.s===(p.season||1)){if(m.w===(p.week||1)){const x=L.find(f=>f.k===m.k);if(x)return x;}const v=m.v||[];return L.find(f=>v.indexOf(f.k)<0)||L[L.length-1];}
  return L[0];}catch(_e){return null;}}
function segna2456(p){try{const f=settimana2456(p);if(!f)return null;const s=p.season||1,w=p.week||1,m=p.sett2456;if(m&&m.s===s&&m.w===w&&m.k===f.k)return null;
  return {s,w,k:f.k,v:[...(m&&m.s===s?m.v||[]:[]),f.k].slice(-45)};}catch(_e){return null;}}
/* [giro 2459 · PO-2686] UN SEGNO DI VITA NELLE SETTIMANE SENZA SCELTA. Circa una settimana su quattro passava con un racconto generico in Home
   («Nessun evento particolare»). La riga e' la stessa del giro 1265 (stessa altezza, nessun riquadro in piu'): chiusa dice un fatto vero, aperta
   lo racconta per intero col racconto di prima sotto. Ogni segno: k chiave, e icona, b riga breve (max 38 caratteri), d frase intera. Mai cio' che
   si legge gia' in Home: forma, posto e bilancio delle due squadre (card «Prossima»), corsa al capocannoniere (la sua card), titolo della settimana.
   Una chiave esce una volta a stagione, la stessa famiglia mai due volte di fila (memoria additiva p.segno2459). Rosso window.__CPM_NO_G2459. */
const _no2459=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2459;}catch(_e){return false;}};
const _vic2459=(n,passo,d)=>{const t=Math.ceil((n+1)/passo)*passo;return n>0&&t-n<=d?t:0;};
function segni2459(p){const rari=[],comuni=[];try{const S=p.season||1,W=p.week||1,cid=p.club&&p.club.id,R=(...a)=>{if(a[2].length<=38)rari.push({k:a[0],e:a[1],b:a[2],d:a[3]});},C=(...a)=>{if(a[2].length<=38)comuni.push({k:a[0],e:a[1],b:a[2],d:a[3]});};
  const cal=(p.calendar||[]).filter(Boolean),lega=cal.filter(m=>!m.type).sort((a,b)=>a.week-b.week),fatte=lega.filter(m=>m.played&&m.result&&m.week<=W),pros=lega.find(m=>!m.played&&m.week>=W),nx=pros&&pros.opponentId;
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),io=st.find(r=>r.id===cid)||null,nm=(r)=>r.n||r.name||"",mh=(p.matchHistory||[]).filter(m=>m&&!m.injured&&!m.svincolato&&!m.squalificato&&typeof m.rating==="number"&&m.rating>0),qs=mh.filter(m=>m.season===S);
  const mancano=(n,a,b)=>n===1?"Ne manca "+(a==="gol"||a==="assist"?"uno":"una"):"Ne mancano "+n;
  /* traguardi a un passo */
  {const g=p.totalGoals||0,t=_vic2459(g,g<50?10:25,2);if(t)R("gc"+t,"🎯",`A ${_gol2456(t-g)} dai ${t} in carriera`,`${g} gol da quando hai cominciato. ${mancano(t-g,"gol")} per arrivare a ${t}.`);}
  {const a=p.totalAssists||0,t=_vic2459(a,a<50?10:25,1);if(t)R("ac"+t,"🅰️",`Al prossimo assist sono ${t}`,`${a} assist in carriera. Manda in gol un altro compagno e fai cifra tonda.`);}
  {const m=p.totalMatches||0,t=_vic2459(m,m<100?25:50,2);if(t)R("pc"+t,"👟",`${m} partite: ${t} è a un passo`,`${m} presenze in carriera. ${mancano(t-m,"pres")} per arrivare a ${t}.`);}
  {const c=(typeof colClub1964==="function")?colClub1964(p,cid):null;if(c&&c.s>0){const t=_vic2459(c.m,50,2);if(t)R("pk"+t,"👕",`${c.m} volte con questa maglia`,`${c.m} partite con ${p.club.n||"questo club"}. ${mancano(t-c.m,"pres")} per arrivare a ${t}.`);const u=_vic2459(c.g,25,2);if(u)R("gk"+u,"👕",`${c.g} gol con questa maglia`,`${c.g} gol con ${p.club.n||"questo club"}. ${mancano(u-c.g,"gol")} per arrivare a ${u}.`);}}
  {const n=p.nationalCaps||0,t=_vic2459(n,10,1);if(t)R("na"+t,"🌍",`${t}ª in Nazionale: ne manca una`,`${n} presenze con la Nazionale. Alla prossima chiamata sono ${t}.`);}
  {const n=(p.social&&p.social.n)||0,t=[1e4,25e3,5e4,1e5,25e4,5e5,1e6,2e6,5e6,1e7,2e7,5e7].find(x=>x>n);if(n&&t&&n>=t*0.95)R("se"+t,"📱",`Quasi ${fmtSeguaci853(t)} seguaci`,`Sei a ${fmtSeguaci853(n)}. A ${fmtSeguaci853(t)} manca poco.`);}
  {const v=+p.value||0,t=v<10?Math.ceil(v+0.001):Math.ceil((v+0.001)/10)*10;if(v>=2&&t-v<=t*0.03&&t>v)R("va"+t,"📈",`Vali quasi ${t} milioni`,`Il mercato ti dà ${v.toFixed(1).replace(".",",")} milioni: a quota ${t} manca poco.`);}
  /* serie vive dell'eroe */
  {let g=0;for(let i=qs.length-1;i>=0&&(qs[i].goals||0)>0;i--)g++;if(g>=3)R("sg"+g,"🔥",`In gol da ${g} partite di fila`,`Hai segnato in tutte le ultime ${g}. L'ultima contro ${qs[qs.length-1].opponent}.`);
   let a=0;for(let i=qs.length-1;i>=0&&(qs[i].assists||0)>0;i--)a++;if(a>=3)R("sa"+a,"🎁",`Un assist da ${a} partite di fila`,`Ultime ${a} partite, almeno un assist in ognuna. Qualcuno ti deve una cena.`);
   let v=0;for(let i=qs.length-1;i>=0&&qs[i].rating>=7;i--)v++;if(v>=4)R("sv"+v,"⭐",`Da ${v} partite almeno 7 in pagella`,`Ultime ${v} partite, mai sotto il 7. I giornalisti hanno finito gli aggettivi, quasi.`);}
  {const pr=(p.history||[]).filter(h=>h&&!h.youthHalf323).map(h=>h.goals||0),mx=pr.length?Math.max(...pr):0,g=p.goals||0;if(mx>=3&&pr.length>1&&g===mx+1)R("rec"+g,"🏅",`${g} gol: mai così tanti`,`Il tuo record in una stagione era ${mx}. Adesso è ${g}, e può ancora crescere.`);}
  /* la stessa settimana, anni fa */
  {const a=mh.filter(m=>m.season<S&&m.week===W&&(m.goals||0)>0).pop();if(a){const n=S-a.season;R("anno"+W,"📖",n===1?`Un anno fa, ${_gol2456(a.goals)} proprio ora`:`${_cap2459(_n2631(n))} anni fa, ${_gol2456(a.goals)} proprio ora`,`Stessa settimana, ${n===1?"un anno":_n2631(n)+" anni"} fa: ${_gol2456(a.goals)} contro ${a.opponent}, voto ${String(a.rating).replace(".",",")}.`);}}
  /* i compagni */
  {const g=(p.statoRosa911&&p.statoRosa911.club===String(cid)&&p.statoRosa911.g)||{},K=Object.keys(g);
   const rot=K.filter(n=>g[n].i&&g[n].i.sett>0),un=rot.find(n=>g[n].i.sett===1&&(g[n].i.tot||0)>=2);
   if(un)R("ri_"+un,"💪",`${_cog2459(un)} è quasi pronto`,`${un} è fuori da un po': ancora una settimana e torna in gruppo.`);
   if(rot.length>=4)C("infm"+(W>19),"🚑",`${rot.length} compagni in infermeria`,`Fuori ${rot.slice(0,3).join(", ")}${rot.length>3?" e "+(rot.length===4?"un altro":"altri "+(rot.length-3)):""}. In allenamento le squadre si fanno con chi c'è.`);
   if(K.length&&!rot.length&&fatte.length>=4)C("sani"+(W>19),"✅","Infermeria vuota: ci siete tutti","Nessun compagno fermo questa settimana. Il fisioterapista ha riordinato i cassetti.");
   const st2=K.filter(n=>!g[n].i&&g[n].c<=62).sort((a,b)=>g[a].c-g[b].c)[0];if(st2)C("st_"+st2,"🥵",`${_cog2459(st2)} ha le gambe pesanti`,`${st2} è il più stanco della squadra, e in allenamento si vede. Magari un passaggio sui piedi, stavolta.`);
   const am=(p.teammates||[]).filter(m=>m&&m.name&&(m.bond||0)>=70).sort((a,b)=>b.bond-a.bond);am.slice(0,2).forEach(m=>C("am_"+m.name,"🤝",`Con ${_cog2459(m.name)} vi capite al volo`,`Il legame con ${m.name} è forte, e in allenamento si vede: vi trovate senza guardarvi.`));}
  /* le altre squadre: mai la prossima avversaria, mai la tua */
  if(typeof forma239==="function"&&io&&(io.played||0)>=6){const al=st.filter(r=>r.id!==cid&&r.id!==nx&&(r.played||0)>=5);
   for(const r of al){const f=(forma239(r)||[]).join("");if(f==="WWWWW")C("w5"+r.id,"🚀",`${_corto2456(nm(r))}: cinque vinte di fila`,`${nm(r)} non si ferma più: cinque vittorie nelle ultime cinque, e adesso ha ${r.pts} punti.`);
    if(f==="LLLLL")C("l5"+r.id,"🌧️",`${_corto2456(nm(r))}: cinque perse di fila`,`${nm(r)} non sa più vincere: cinque sconfitte nelle ultime cinque, ferma a ${r.pts} punti.`);}
   const gf=[...st].sort((a,b)=>(b.gf||0)-(a.gf||0)),ga=[...st].sort((a,b)=>(a.ga||0)-(b.ga||0));
   if(gf[0].id===cid&&(gf[0].gf||0)>(gf[1]&&gf[1].gf||0))C("att"+(W>19),"⚽","Nessuno segna quanto voi",`${io.gf} gol: è il miglior attacco del campionato. Dietro c'è ${nm(gf[1])} con ${gf[1].gf}.`);
   if(ga[0].id===cid&&(ga[0].ga||0)<(ga[1]&&ga[1].ga||0))C("dif"+(W>19),"🧱","Nessuno subisce meno di voi",`${_gol2456(io.ga||0)} ${io.ga===1?"subito":"subiti"}: è la miglior difesa del campionato. Il portiere fa finta di niente.`);
   const vi=st.filter(r=>r.id!==cid&&Math.abs((r.pts||0)-(io.pts||0))<=2).length;if(vi>=4)C("mucch"+(W>13)+(W>26),"🚦",`${vi+1} squadre in pochissimi punti`,`Altre ${vi} squadre sono a due punti da voi, o meno. Basta una domenica per ritrovarsi molto più su, o molto più giù.`);
   const cp=st[0];if(cp&&cp.id!==cid&&cp.id!==nx&&st[1]&&(cp.pts||0)-(st[1].pts||0)>=5)C("fuga"+cp.id,"🏃",`${_corto2456(nm(cp))} è in fuga`,`${nm(cp)} ha ${cp.pts} punti, ${(cp.pts||0)-(st[1].pts||0)} più della seconda.`);}
  {const L=leagueGoalsOf(p),q=io&&(io.gf||0)>=8?L/io.gf:0;if(q>=0.3&&L<=io.gf)C("quota"+(W>13)+(W>26),"🧮",q>=0.5?"Metà dei gol sono tuoi":"Un gol su tre è tuo",`La squadra ne ha fatti ${io.gf} in campionato, ${L} portano la tua firma.`);}
  {const pc=(h)=>{const x=fatte.filter(m=>!!m.isHome===h);return x.length>=4&&x.every(m=>m.result.won||m.result.drew)?x.length:0;},c=pc(true),t=pc(false);if(c)C("casa"+(W>19),"🏟️","In casa non avete ancora perso",`${c} partite di campionato in casa, nessuna sconfitta.`);if(t)C("fuori"+(W>19),"🚌","Fuori casa non avete ancora perso",`${t} trasferte di campionato, nessuna sconfitta. L'autista vuole un premio.`);
   let z=0;for(let i=fatte.length-1;i>=0&&!(fatte[i].result.awayScore>0);i--)z++;if(z>=3)R("zero"+z,"🧤",`Da ${z} partite zero gol subiti`,`Ultime ${z} di campionato senza prendere gol. L'ultima contro ${fatte[fatte.length-1].opponentName}.`);}
  /* il rivale di sempre */
  {const r=p.rival,a=(r&&r.totalGoals)||0,b=p.totalGoals||0;if(r&&r.name&&a>=5&&b>=5&&Math.abs(a-b)<=6)C("riv"+(a>b?"su":a<b?"giu":"pari")+(W>19),"🆚",a===b?`Tu e ${_cog2459(r.name)}, pari: ${a} gol`:a>b?`${_cog2459(r.name)} ha ${_gol2456(a-b)} più di te`:`${_gol2456(b-a).replace(/^u/,"U")} più di ${_cog2459(r.name)}`,`Gol in carriera: tu ${b}, ${r.name} ${a}. Nessuno dei due ammette di contarli.`);}
  /* il tuo lavoro */
  {const N={velocità:"Velocità",tecnica:"Tecnica",fisico:"Fisico",mentalità:"Mentalità",tiro:"Tiro",passaggio:"Passaggio",dribbling:"Dribbling",posizionamento:"Posizionamento"};for(const k in N){const v=Math.round((p.stats||{})[k]||0);if(v>=69&&v%5===4)C("at_"+k+v,"🏋️",`${N[k]} ${v}: uno e fanno ${v+1}`,`${N[k]} è a ${v}. Un altro po' di lavoro in allenamento e arrivi a ${v+1}.`);}}
}catch(_e){}const h=comuni.length?Math.abs(hashStr("segno2459|"+(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)))%comuni.length:0;return[...rari,...comuni.slice(h),...comuni.slice(0,h)];}
const _cap2459=(t)=>String(t).charAt(0).toUpperCase()+String(t).slice(1),_cog2459=(n)=>{const a=String(n||"").trim().split(/\s+/);return a.length>1?a.slice(1).join(" "):a[0];},_fam2459=(k)=>String(k).replace(/_.*|\d.*|true|false/g,"");
function segno2459(p){try{if(_no2459()||!p||(p.proStatus||"u18")!=="pro"||p.contractExpired||p.injured)return null;const m=p.segno2459,v=m&&m.s===(p.season||1)?m.v||[]:[],u=v.length?_fam2459(v[v.length-1]):"";if(m&&m.s===(p.season||1)&&m.w===(p.week||1)&&v.length){const x=segni2459(p).find(y=>y.k===v[v.length-1]);if(x)return x;}/* stessa settimana: stesso segno, anche dopo aver riaperto il gioco */
  return segni2459(p).find(x=>v.indexOf(x.k)<0&&_fam2459(x.k)!==u)||null;}catch(_e){return null;}}
function memSegno2459(p,k){const m=p.segno2459,s=p.season||1,v=m&&m.s===s?m.v||[]:[];return v.indexOf(k)>=0?p:{...p,segno2459:{s,w:p.week||1,v:[...v,k].slice(-40)}};}
/* [giro 2457 · PO-2684] I MOMENTI DELLE SOSTE E DI FINE STAGIONE. Misurato su due carriere di tre stagioni: nelle soste (9, 19, 28, 35) e a
   campionato finito (39) usciva un impulso qualunque del mazzo, lo stesso che poteva capitare in una settimana di gara. Ora in quelle
   settimane la scelta (che c'era gia', una a settimana) e' di quella settimana e parla di fatti veri: classifica, gare, gol, voti, prossima
   avversaria, partite in casa che restano. Nessuna finestra in piu', nessuna probabilita' cambiata: gli effetti stanno nella misura degli
   altri impulsi. Un momento senza il suo fatto non esce. Rosso window.__CPM_NO_G2457. */
const _no2457=()=>typeof window!=="undefined"&&!!window.__CPM_NO_G2457;
function dati2457(p){try{if((p.proStatus||"u18")!=="pro"||p.contractExpired||p.injured)return null;const W=p.week||1,S=p.season||1,cal=(p.calendar||[]).filter(Boolean);
  if(!cal.length||cal.some(m=>m.week===W))return null;/* sosta vera: nessuna gara questa settimana, ne' giocata ne' da giocare */
  const lega=cal.filter(m=>!m.type).sort((a,b)=>a.week-b.week),resta=lega.filter(m=>!m.played),fatte=lega.filter(m=>m.played&&m.result);
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),i=st.findIndex(r=>r.id===(p.club&&p.club.id)),io=st[i];if(!io||!fatte.length)return null;
  const mie=(p.matchHistory||[]).filter(m=>m&&m.season===S&&!m.national&&!m.injured&&!m.svincolato&&!m.squalificato&&typeof m.rating==="number"&&isFinite(m.rating)),ord=[...mie].sort((a,b)=>a.rating-b.rating);
  const v=(m)=>m.rating.toFixed(1).replace(".",",");const pr=resta[0]||null,an=pr&&fatte.find(m=>m.opponentId===pr.opponentId)||null,u=fatte[fatte.length-1];
  const casa=resta.filter(m=>m.isHome),gc=mie.filter(m=>(m.goals||0)>0&&fatte.some(c=>c.week===m.week&&c.isHome&&c.opponentName===m.opponent)).slice(-1)[0]||null;
  return{W,n:fatte.length,resta:resta.length,posto:i+1,squadre:st.length,pos:_al2456(i+1)+" con "+_pl2456(io.pts||0,"punto","punti"),gol:p.goals||0,ass:p.assists||0,gare:p.matches||0,
    peg:mie.length>=3?{v:v(ord[0]),n:ord[0].rating,o:ord[0].opponent}:null,mig:mie.length>=3?{v:v(ord[ord.length-1]),n:ord[ord.length-1].rating,o:ord[ord.length-1].opponent}:null,
    pr,an:an?an.result.homeScore+"–"+an.result.awayScore:"",u:{o:u.opponentName,r:u.result.homeScore+"–"+u.result.awayScore},casa,gc:gc?gc.opponent:"",
    prima:(p.history||[]).filter(h=>h&&!h.youthHalf323&&h.season===S-1).slice(-1)[0]||null};}catch(_e){return null;}}
const _conto2457=(d)=>_pl2456(d.gare,"partita","partite")+", "+_gol2456(d.gol)+(d.ass?", "+_pl2456(d.ass,"assist","assist"):"");
const MOMENTI_2457=[
  /* settimana 9: la prima sosta */
  ["campetto",9,"Tre giorni liberi. Torni al campetto dove hai cominciato e i ragazzini ti riconoscono.",d=>d.gol>0&&`Tre giorni liberi, i primi dopo ${_pl2456(d.n,"giornata","giornate")}. Torni al campetto dove hai cominciato: un ragazzino sa già che quest'anno sei a ${_gol2456(d.gol)} e vuole vedere dal vivo come tiri.`,[
    {txt:"⚽ Gioco con loro finché fa buio",ef:{morale:5,popularity:3,fatigue:3}},{txt:"✍️ Due autografi e a riposare",ef:{popularity:2,fatigue:-4}}]],
  ["pochi",9,"C'è la sosta, al campo siete in pochi. Il mister ne approfitta per parlare con chi è rimasto.",d=>`C'è la sosta, al campo siete in pochi. Il mister ne approfitta e si siede con chi è rimasto: «Siamo ${d.pos}. Quello che fate adesso decide come ripartiamo».`,[
    {txt:"🏃 Chiedo una seduta in più",ef:{coachTrust:4,form:2,fatigue:5}},{txt:"🍝 Porto tutti a pranzo fuori",ef:{chem:4,morale:3}}]],
  ["video",9,"Nella settimana senza partite lo staff video ti lascia le tue prime gare da rivedere.",d=>d.peg&&d.mig&&d.peg.o!==d.mig.o&&d.peg.n<6.2&&`Settimana senza partite: hai sul tavolo i video di questo inizio. In cima la gara con ${d.mig.o}, voto ${d.mig.v}. In fondo quella con ${d.peg.o}, voto ${d.peg.v}.`,[
    {txt:"📽️ Comincio dalla peggiore",ef:{form:3,coachTrust:2,morale:-1}},{txt:"😌 Riguardo la migliore",ef:{morale:5}}]],
  /* settimana 19: la sosta d'inverno */
  ["frigo",19,"Sosta d'inverno, sei a casa. Sul frigo c'è un foglio scritto a mano con la tua stagione.",d=>`Sosta d'inverno, sei a casa. Sul frigo c'è un foglio scritto a mano con la tua stagione: ${_conto2457(d)}.${d.mig&&d.mig.n>=7?` Una riga è cerchiata: ${d.mig.o}, voto ${d.mig.v}.`:""}`,[
    {txt:"📒 Aggiungo io l'obiettivo di primavera",ef:{morale:3,form:2}},{txt:"🍲 Lo lascio lì e mi siedo a tavola",ef:{morale:5,fatigue:-4}}]],
  ["richiamo",19,"Sosta d'inverno. Il preparatore del club ti propone il richiamo atletico.",d=>d.gare>=5&&`Sosta d'inverno. Il preparatore del club ha il tuo foglio in mano: «Hai ${d.gare} partite nelle gambe e ne restano ${d.resta} di campionato. Decidi tu come arrivarci».`,[
    {txt:"🏋️ Richiamo completo, da subito",ef:{form:4,coachTrust:2,fatigue:6}},{txt:"🛌 Prima stacco davvero",ef:{fatigue:-8,morale:3}}]],
  ["parete",19,"Sosta d'inverno. Il capitano appende la classifica nello spogliatoio e vuole un impegno da ognuno.",d=>`Sosta d'inverno. Il capitano appende la classifica nello spogliatoio: siete ${d.pos}. Sotto lascia un pennarello: «Ognuno scriva dove vuole vederci a maggio».`,[
    {txt:"✍️ Scrivo: più in alto di così",ef:{morale:3,chem:3},if:d=>d.posto>1},{txt:"🤐 Lo tengo per me",ef:{form:2,morale:2}}]],
  /* settimana 28: la sosta di primavera */
  ["andata",28,"Ultima curva della stagione. Il mister vi lascia scegliere come preparare la prossima gara.",d=>d.pr&&d.an&&`Sosta di primavera. Alla ripresa c'è ${d.pr.opponentName}, all'andata finì ${d.an}. Il video di quella partita è già pronto, il sole fuori anche.`,[
    {txt:"📽️ Mi chiudo in sala video",ef:{form:3,coachTrust:3,fatigue:2}},{txt:"☀️ Due giorni lontano dal campo",ef:{fatigue:-6,morale:4}}]],
  ["annoprima",28,"Sosta di primavera, tempo di conti: ripensi a com'era finita la stagione scorsa.",d=>d.prima&&d.prima.goals>0&&d.gol>0&&`Sosta di primavera, tempo di conti. L'anno scorso avevi chiuso a ${_gol2456(d.prima.goals)}, adesso sei a ${d.gol} e restano ${d.resta} giornate. Il preparatore ti guarda: «Che facciamo?»`,[
    {txt:"🎯 Tiri in porta, tutti i giorni",ef:{form:4,fatigue:5}},{txt:"🧘 Con calma: i gol arrivano",ef:{morale:4,fatigue:-3}}]],
  ["volata",28,"Sosta di primavera. A cena coi compagni si finisce sempre a parlare della classifica.",d=>`Sosta di primavera, cena con mezza squadra. Al dolce qualcuno tira fuori la classifica: siete ${d.pos}, mancano ${d.resta} giornate. Si girano tutti verso di te.`,[
    {txt:"🔥 «Ce le giochiamo tutte»",ef:{chem:4,morale:3}},{txt:"🤫 «Una partita alla volta»",ef:{coachTrust:3,form:1}}]],
  /* settimana 35: l'ultima sosta */
  ["stadio",35,"Ultima sosta. Il custode ti apre lo stadio vuoto per un'ora.",d=>d.casa.length>0&&`Ultima sosta. Il custode ti apre lo stadio vuoto: «Qui si gioca ancora ${d.casa.length===1?"una volta":d.casa.length+" volte"} in campionato. L'ultima è con ${d.casa[d.casa.length-1].opponentName}».`,[
    {txt:"⚽ Resto a calciare da solo",ef:{form:3,fatigue:3,morale:2}},{txt:"🪑 Mi siedo in tribuna e guardo",ef:{morale:5}}]],
  ["lettera",35,"Ultima sosta. In portineria c'è una lettera scritta a mano, per te.",d=>d.gc&&`Ultima sosta. In portineria c'è una lettera scritta a mano: è di una bambina che era allo stadio il giorno del tuo gol con ${d.gc}. Ha disegnato l'esultanza.`,[
    {txt:"💌 Le rispondo a mano",ef:{morale:5,popularity:3}},{txt:"🎟️ La invito all'ultima in casa",ef:{popularity:5,morale:3},if:d=>d.casa.length>0},{txt:"📌 La appendo nell'armadietto",ef:{morale:6}}]],
  ["riunione",35,"Ultima sosta. Il mister vi riunisce a metà campo prima dello sprint finale.",d=>`Ultima sosta. Il mister vi riunisce a metà campo: «Siamo ${d.pos}. ${d.resta===1?"Resta una giornata":"Restano "+d.resta+" giornate"}, poi si tirano le somme». Chiede se qualcuno vuole dire qualcosa.`,[
    {txt:"🗣️ Parlo io, due parole",ef:{chem:3,morale:3,popularity:1}},{txt:"👊 Annuisco e torno a correre",ef:{coachTrust:3,form:2,fatigue:3}}]],
  /* settimana 39: a campionato finito */
  ["armadietto",39,"Campionato finito. Svuoti l'armadietto, e in fondo c'è la maglia della tua partita migliore.",d=>d.mig&&`Campionato finito, si svuotano gli armadietti. ${_conto2457(d)[0].toUpperCase()+_conto2457(d).slice(1)}. In fondo c'è la maglia della partita con ${d.mig.o}, voto ${d.mig.v}: la tua migliore.`,[
    {txt:"🎁 La regalo al magazziniere",ef:{chem:4,morale:3}},{txt:"🖼️ La porto a casa",ef:{morale:6}}]],
  ["saluti",39,"Campionato finito. Il mister saluta uno per uno e a te fa una domanda sola.",d=>`Campionato finito: ${d.pos}. Il mister saluta uno per uno, e a te fa una domanda sola: «Che cosa ti porti via da quest'anno?»`,[
    {txt:"📚 «Quello che ho sbagliato»",ef:{coachTrust:4,morale:1}},{txt:"😄 «Lo spogliatoio»",ef:{chem:4,morale:3}}]],
  ["grigliata",39,"Campionato finito, grigliata di fine anno con tutta la squadra.",d=>`Campionato finito con ${d.u.r} contro ${d.u.o}. Alla grigliata di squadra nessuno parla più di calcio, tranne uno: tutti aspettano che tocchi a te il discorso.`,[
    {txt:"🎤 Mi alzo e parlo",ef:{chem:5,morale:2}},{txt:"🏖️ Brindo e parto per il mare",ef:{fatigue:-6,morale:4}}]]
].map(([k,w,txt,f,choices])=>({id:"wi_cal57_"+k,cal2457:w,cat:"scelta",txt,choices:choices.map(({if:_i,...c})=>c),cond:p=>{if(_no2457()||(p.week||1)!==w)return false;const d=dati2457(p);return !!d&&!!f(d)&&choices.every(c=>!c.if||c.if(d));},f2457:p=>{const d=dati2457(p);return (d&&f(d))||txt;}}));
/* le settimane di Nazionale: chi e' convocato gioca durante la sosta, e il momento parla di quella convocazione */
function datiN2457(p){try{p=vela4026(p);if((p.proStatus||"u18")!=="pro"||p.contractExpired||p.injured)return null;const W=p.week||1,m=(p.calendar||[]).find(x=>x&&x.week===W&&x.type==="national"&&!x.played&&x.opponentName);if(!m)return null;
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),i=st.findIndex(r=>r.id===(p.club&&p.club.id)),io=st[i];
  return{eta:p.age||18,av:artNaz1426(m.opponentName,"contro"),c:p.nationalCaps||0,g:p.nationalGoals||0,pos:io&&(io.played||0)>0?_al2456(i+1)+" con "+_pl2456(io.pts||0,"punto","punti"):""};}catch(_e){return null;}}
const NAZ_2457=[
  ["prima","Ritiro della Nazionale. Sul letto della tua camera c'è la maglia piegata.",d=>d.c===0&&`Ritiro della Nazionale, si gioca ${d.av}. Sul letto della tua camera c'è la maglia piegata: non l'hai ancora mai indossata in partita.`,[
    {txt:"📸 La foto la mando a casa",ef:{morale:6}},{txt:"🧘 La guardo e spengo la luce",ef:{form:2,morale:3}}]],
  ["saluto","Prima della Nazionale il mister del club ti ferma sulla porta.",d=>d.pos&&`Prima di partire per la Nazionale il mister ti ferma sulla porta: «Siamo ${d.pos}. Fai la tua partita, e torna con le gambe a posto».`,[
    {txt:"🤝 «Torno pronto, mister»",ef:{coachTrust:4}},{txt:"😏 «Adesso penso alla Nazionale»",ef:{morale:4,coachTrust:-1}}]],
  ["contagol","In ritiro con la Nazionale un compagno più giovane ti fa una domanda.",d=>d.eta>=27&&d.c>=3&&d.g>0&&`In ritiro con la Nazionale il più giovane del gruppo si siede accanto a te: «${_pl2456(d.c,"presenza","presenze")} e ${_gol2456(d.g)}. Come si fa la prima volta a non tremare?»`,[
    {txt:"😄 «Si trema, poi si gioca»",ef:{morale:4,popularity:1}},{txt:"🎯 «Vieni, ti faccio vedere»",ef:{form:2,morale:3,fatigue:2}}]],
  ["digiuno","In ritiro con la Nazionale il commissario tecnico ti prende da parte.",d=>d.c>=3&&d.g===0&&`In ritiro con la Nazionale il commissario tecnico ti prende da parte prima della gara ${d.av}: «${_pl2456(d.c,"presenza","presenze")} e il gol non è ancora arrivato. A me non serve quello, da te».`,[
    {txt:"💪 «Mi basta esserci»",ef:{morale:5}},{txt:"🔥 «Arriva, vedrà»",ef:{form:3,fatigue:2}}]],
  ["inno","La sera prima della Nazionale, in albergo.",d=>`Vigilia ${d.av}. In albergo qualcuno mette l'inno dal telefono e uno alla volta vi alzate tutti in piedi, in ciabatte.`,[
    {txt:"🎶 Canto più forte di tutti",ef:{morale:5,popularity:1}},{txt:"📖 Poi torno a studiare gli avversari",ef:{form:3}}]],
  ["cancello","Fuori dal ritiro della Nazionale c'è gente che aspetta.",d=>d.c>=1&&`Fuori dal ritiro della Nazionale c'è gente che aspetta sotto la pioggia. Hai ${_pl2456(d.c,"presenza","presenze")}, e qualcuno ha già la maglia col tuo nome.`,[
    {txt:"✍️ Esco e firmo tutto",ef:{popularity:4,fatigue:2}},{txt:"👋 Saluto dal pullman",ef:{fatigue:-3,morale:2}}]]
].map(([k,txt,f,choices])=>({id:"wi_cal57_n_"+k,cal2457:"naz",cat:"scelta",txt,choices,cond:p=>{if(_no2457())return false;const d=datiN2457(p);if(!d||!f(d))return false;const o=((p.impMem||{})["wi_cal57_n_"+k]);return !o||(p.season||1)-(o.s||0)>=2;},f2457:p=>{const d=datiN2457(p);return (d&&f(d))||txt;}}));/* lo stesso momento non torna prima di due stagioni: altrimenti c'e' il mazzo di sempre */
/* [giro 2458 · PO-2685] LE ULTIME TRE GIORNATE (settimane 36-38). Misurato: la scelta era quella di sempre anche con lo scudetto o la salvezza in ballo.
   Che cosa c'e' in ballo lo dice la matematica che gia' ferma la corsa (`inLizza1102`/`verdettoDeciso`, src/08), mai una soglia nuova.
   Stesse regole del giro 2457: stessa finestra, una scelta a settimana, un momento non torna prima di due stagioni. Rosso window.__CPM_NO_G2458. */
function finale2458(p){try{if((typeof window!=="undefined"&&window.__CPM_NO_G2458)||(p.proStatus||"u18")!=="pro"||p.contractExpired||p.injured)return null;const W=p.week||1;if(W<36||W>38)return null;
  const lega=(p.calendar||[]).filter(m=>m&&!m.type),lg=lega.find(m=>m.week===W&&!m.played);if(!lg)return null;const R=lega.filter(m=>!m.played).length;if(R<1||R>4)return null;
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),n=st.length,mp=st.findIndex(r=>r.id===(p.club&&p.club.id)),io=st[mp];if(!io||n<8||!(io.played>0))return null;
  const v=verdettoDeciso(p,st,W)||{},z=inLizza1102(p,st,mp,W);if(z==="errore")return null;const nome=(r)=>r?(r.n||r.name||""):"",my=io.pts||0;
  const altra=mp===0?st[1]:st[0],lontano=(z==="titolo"&&mp>0&&(st[0].pts||0)-my>2*R)||(z==="salvezza"&&mp<n-3&&my-(st[n-3].pts||0)>2*R);/* aperto solo sulla carta: ne' corsa ne' classifica ferma */
  const k=v.titoloVinto?"campioni":v.retroCerta?"giu":lontano?"carta":z||"fermo";
  return{k,R,mp,resta:R===1?"resta una giornata":"restano "+R+" giornate",av:lg.opponentName,casa:!!lg.isHome,pos:_al2456(mp+1)+" con "+_pl2456(my,"punto","punti"),
    capo:nome(altra),stacco:Math.abs((altra&&altra.pts||0)-my),sotto:mp>=n-3,salv:mp>=n-3?(st[n-4].pts||0)-my:my-(st[n-3].pts||0),
    gol:p.goals||0,ass:p.assists||0,gare:p.matches||0,prima:(p.history||[]).filter(h=>h&&!h.youthHalf323&&h.season===(p.season||1)-1).slice(-1)[0]||null};}catch(_e){return null;}}
const _pt2458=(n)=>_pl2456(n,"punto","punti"),_M2458=(x)=>x.charAt(0).toUpperCase()+x.slice(1);
const FINALE_2458=[
  ["primi","Siete primi, e nello spogliatoio c'è una parola che nessuno vuole dire.",d=>d.k==="titolo"&&d.mp===0&&`Siete primi, ${d.stacco?_pt2458(d.stacco)+" sopra "+d.capo:"a pari punti con "+d.capo}, e ${d.resta}. Nello spogliatoio c'è una parola che nessuno vuole dire per primo.`,[
    {txt:"🤫 «Non la dico nemmeno io»",ef:{coachTrust:3,form:2}},{txt:"🏆 «Scudetto. Ecco, l'ho detta»",ef:{morale:4,chem:2,popularity:1}}]],
  ["caccia","Chi vi sta davanti in classifica è ancora a portata.",d=>d.k==="titolo"&&d.mp>0&&`${d.capo} è davanti${d.stacco?" di "+_pt2458(d.stacco):" a pari punti"} e ${d.resta}. Il mister cancella la lavagna e ci scrive un nome solo: ${d.av}.`,[
    {txt:"🔥 «Pensiamo a questa, poi guardiamo»",ef:{coachTrust:3,form:2}},{txt:"📻 «Ma la radio la tengo accesa»",ef:{morale:4,chem:2}}]],
  ["bandiere","In città sono comparse le prime bandiere ai balconi.",d=>d.k==="titolo"&&d.mp<=2&&`In città sono comparse le prime bandiere ai balconi: ${d.mp===0?"siete primi":"il primo posto è a "+_pt2458(d.stacco)} e ${d.resta}. Al semaforo ti riconoscono.`,[
    {txt:"✊ Abbasso il finestrino e saluto",ef:{popularity:3,morale:3}},{txt:"🎧 Musica, e dritto a casa",ef:{form:2,fatigue:-3}}]],
  ["porta","Il capitano chiude la porta dello spogliatoio: oggi parlano solo i giocatori.",d=>d.k==="salvezza"&&`Il capitano chiude la porta dello spogliatoio: oggi parlano solo i giocatori. ${d.sotto?(d.salv?"La salvezza è a "+_pt2458(d.salv):"Siete a pari punti con la salvezza"):(d.salv?"La zona retrocessione è "+_pt2458(d.salv)+" sotto di voi":"Siete a pari punti con chi retrocede")}, e ${d.resta}.`,[
    {txt:"🗣️ «Comincio da me: posso dare di più»",ef:{chem:4,coachTrust:2,morale:-1}},{txt:"💪 «Ce la facciamo, punto»",ef:{morale:4,chem:2}}]],
  ["maglia","Il magazziniere piega la tua maglia più piano del solito.",d=>d.k==="salvezza"&&`Il magazziniere piega la tua maglia più piano del solito. Siete ${d.pos}, ${d.resta}: «Se si scende, qui qualcuno perde il posto».`,[
    {txt:"🤝 «Non si scende»",ef:{morale:3,form:2}},{txt:"🏃 Resto a lavorare un'ora in più",ef:{form:3,coachTrust:2,fatigue:5}}]],
  ["cancello","I tifosi aspettano la squadra al cancello. Nessuno grida.",d=>d.k==="salvezza"&&`I tifosi aspettano la squadra al cancello. Nessuno grida. Uno ti dice solo: «Con ${d.av} ci siamo tutti».`,[
    {txt:"👕 Gli lascio la maglia d'allenamento",ef:{popularity:4,morale:2}},{txt:"👀 «Anche noi»",ef:{morale:3,form:1}}]],
  ["promossi","La promozione è lì, e il presidente gira per il centro sportivo.",d=>d.k==="promozione"&&`La promozione è ancora lì: siete ${d.pos} e ${d.resta}. Il presidente gira per il centro sportivo facendo finta di niente.`,[
    {txt:"😄 «Presidente, prepari la cena»",ef:{morale:4,popularity:1,chem:2}},{txt:"🎯 Torno a calciare in porta",ef:{form:3,fatigue:3}}]],
  ["europa","L'Europa è ancora aperta, e qualcuno ha già guardato le trasferte possibili.",d=>d.k==="europa"&&`L'Europa è ancora aperta: siete ${d.pos} e ${d.resta}. In fondo al pullman qualcuno sta già guardando le trasferte dell'anno prossimo.`,[
    {txt:"✈️ Mi siedo e guardo anch'io",ef:{chem:3,morale:3}},{txt:"📵 «Prima arriviamoci»",ef:{coachTrust:3,form:1}}]],
  ["conti","Un compagno fa i conti della classifica sul tovagliolo della mensa.",d=>(d.k==="europa"||d.k==="promozione")&&`Un compagno fa i conti sul tovagliolo della mensa: ${d.resta}, voi siete ${d.pos}, e tutto passa dalla gara con ${d.av}.`,[
    {txt:"🧮 Rifaccio i conti con lui",ef:{chem:4}},{txt:"🍝 «Mangia, che si fredda»",ef:{morale:4}}]],
  ["campioni","Siete già campioni, e il campionato non è ancora finito.",d=>d.k==="campioni"&&`Siete già campioni e ${d.resta}. All'allenamento si ride, ma il mister fischia lo stesso: «Con ${d.av} voglio vedere la squadra che ha vinto».`,[
    {txt:"🏆 Mi alleno come se mancasse tutto",ef:{coachTrust:4,form:2,fatigue:3}},{txt:"🥳 Mi godo la settimana",ef:{morale:6,fatigue:-3}}]],
  ["giu","La matematica ha già deciso: si retrocede.",d=>d.k==="giu"&&`La matematica ha già deciso: si retrocede, e ${d.resta}. Nello spogliatoio nessuno accende la musica.`,[
    {txt:"🧍 Ci metto la faccia coi tifosi",ef:{popularity:3,morale:-1,coachTrust:2}},{txt:"🤝 Mi siedo accanto a chi sta peggio",ef:{chem:5}}]],
  ["fermo","La classifica ormai dice quello che doveva dire.",d=>d.k==="fermo"&&`Siete ${d.pos}: in campionato da qui non si vince e non si perde più niente, ma ${d.resta}. Il mister pensa a chi si è visto poco e ti chiede che ne dici.`,[
    {txt:"🙋 «Io ci sono, sempre»",ef:{coachTrust:3,form:2,fatigue:3}},{txt:"🔄 «Se lo meritano anche loro»",ef:{chem:4,fatigue:-3}}]],
  ["annoprima","Prima delle ultime partite dai un'occhiata ai tuoi numeri.",d=>d.prima&&d.prima.goals>0&&d.gol>0&&`${_M2458(d.resta)}. L'anno scorso avevi chiuso a ${_gol2456(d.prima.goals)}, adesso sei a ${d.gol}${d.gol>d.prima.goals?": hai già fatto meglio":d.gol===d.prima.goals?": siete pari, tu e te stesso":""}.`,[
    {txt:"🎯 Ne voglio ancora",ef:{form:3,fatigue:3,morale:1}},{txt:"😌 I numeri li guardo a giugno",ef:{morale:4}}]],
  ["ultima","È la settimana dell'ultima giornata.",d=>d.R===1&&d.gare>=5&&`Ultima giornata: ${d.av}, ${d.casa?"in casa":"in trasferta"}. Ci arrivi con ${_pl2456(d.gare,"partita","partite")} e ${_gol2456(d.gol)}.`,[
    {txt:"📞 Chiamo a casa: «Venite tutti»",ef:{morale:5}},{txt:"🥾 Preparo la gara come le altre",ef:{form:3,coachTrust:2}}]]
].map(([k,txt,f,choices])=>({id:"wi_cal58_"+k,cal2457:"fin",cat:"scelta",txt,choices,cond:p=>{const d=finale2458(p);if(!d||!f(d))return false;const o=((p.impMem||{})["wi_cal58_"+k]);return !o||(p.season||1)-(o.s||0)>=2;},f2457:p=>{const d=finale2458(p);return (d&&f(d))||txt;}}));
MOMENTI_2457.concat(NAZ_2457,FINALE_2458).forEach(x=>WEEKLY_IMPULSES.push(x));
/* il momento della settimana: fra quelli che hanno il loro fatto, il meno visto in carriera; la vecchia scelta della sosta resta nel giro */
function momento2457(p){try{if(_no2457())return null;const seen=p.impulseSeen||{};let c=WEEKLY_IMPULSES.filter(im=>(im.cal2457||(im.id==="wi_sosta_nazionali"&&(p.proStatus||"u18")==="pro"&&(p.week||1)!==39&&!!dati2457(p)))&&im.cond(p));if(!c.some(im=>im.cal2457))return null;
  {const x=c.filter(im=>im.cal2457==="fin"&&!/_(annoprima|ultima)$/.test(im.id));if(x.length)c=x;}/* prima quello che c'e' in ballo */const mn=Math.min(...c.map(im=>seen[im.id]||0)),q=c.filter(im=>(seen[im.id]||0)===mn);return q[Math.abs(hashStr((p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)))%q.length];}catch(_e){return null;}}
/* [giri 2631-2632 · PO-2858/2859] LA MEMORIA LUNGA, dalla terza stagione da professionista. Antonio 25/12: «I player non devono stufarsi mai di
   giocare, deve essere una sorpresa continua». Scelte della settimana che esistono solo perche' QUESTA carriera e' andata cosi': ex compagni
   (exCompagni437), ex club (worldMemory + gol veri con loro), rivale, anni nel club, categoria cambiata, trofei, mister passati, il piu' piccolo
   della rosa, e scelte fatte anni prima (impMem). Stessa finestra di sempre, una scelta a settimana. Freno: non piu' di una ogni 4 settimane (registro della regia, puo2593 «storia»), la
   stessa una volta sola in carriera; solo quelle di TORNA2631 (il fatto cambia: altri nomi, altri numeri) possono tornare dopo tre stagioni, con altre parole. Seguiti, addii e momenti di calendario passano davanti. Rosso window.__CPM_NO_G2631. */
/* [giro 2634 · PO-2861] LO SPOGLIATOIO SA CHI SEI DIVENTATO. Misurato: in nove stagioni «si allena un'ora in piu'» e l'abbraccio dopo il gol tornano 5-8 volte
   l'uno. Dalla terza stagione da professionista passano davanti momenti che esistono solo per questa carriera (anni nel club, quota di gol e di
   presenze, fascia, strisce, voto dell'ultima, contratto che finisce, trofeo vero). Ognuno una volta sola in carriera (smSeen); finiti quelli col fatto vero, il
   mazzo di sempre. Stessa finestra e stessa frequenza. Rosso window.__CPM_NO_G2634. */
const _no2634=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2634;}catch(_e){return false;}};
const SPOGLIATOIO_2634=[
  ["musica","capitano",(d,n)=>d.k>=3&&`${n} ti passa il telefono collegato alla cassa: «Dopo ${_n2631(d.k)} stagioni qui la musica prima della partita la scegli tu. Però niente roba triste.»`,[
    {txt:"«Allora parte il mio disco.»",ef:{morale:6,chem:2},bond:6},{txt:"«Lasciala tu, porta bene.»",ef:{coachTrust:3,morale:3},bond:5}]],
  ["regole","capitano",(d,n)=>d.k>=2&&`${n} ti mostra il foglio delle multe dello spogliatoio, scritto a mano: «Io comincio a perdere la voce. Quest'anno la cassa la tieni tu.»`,[
    {txt:"«Prima multa: a te, per la voce.»",ef:{morale:6,chem:3},bond:7},{txt:"«Va bene, ma senza sconti.»",ef:{coachTrust:5,chem:1},bond:4}]],
  ["classifica","capitano",(d,n)=>d.W>=20&&d.mia>=0&&(d.mia<=3||d.mia>=d.st.length-5)&&`${n} ha attaccato la classifica dentro l'anta dell'armadietto: siete ${_al2456(d.mia+1)}. «La guardo ogni mattina prima di allacciarmi le scarpe. Fallo anche tu.»`,[
    {txt:"Ne prendi una copia per il tuo.",ef:{form:3,coachTrust:4},bond:6},{txt:"«Io guardo solo la prossima.»",ef:{morale:4,form:2},bond:2}]],
  ["quaderno","mentore",(d,n)=>d.tg>=30&&`${n} ha un quadernetto in tasca: «${d.tg} gol da quando giochi. Io in carriera ne ho fatti sette, e me li ricordo uno per uno. Tu quanti?»`,[
    {txt:"Gli racconti il primo.",ef:{morale:6},bond:9},{txt:"«Solo il prossimo.»",ef:{form:4},bond:3}]],
  ["riposino","mentore",(d,n)=>d.eta>=27&&`${n} ti guarda sbadigliare: «Alla tua età ho cominciato a dormire il pomeriggio. Ridevano tutti. Adesso mi chiedono a che ora.»`,[
    {txt:"Da oggi ci provi anche tu.",ef:{fatigue:-6,form:2},bond:7},{txt:"«Io se dormo il pomeriggio mi sveglio martedì.»",ef:{morale:4},bond:4}]],
  ["anticipo","mentore",(d,n)=>d.eta>=30&&`${n} ti ferma a bordo campo: «Quando ho capito che non arrivavo più per primo, ho imparato a partire prima degli altri. Ti conviene cominciare.»`,[
    {txt:"«Fammi vedere come.»",ef:{form:5,fatigue:3},bond:8},{txt:"«Io arrivo ancora primo.»",ef:{morale:4},bond:1}]],
  ["bacheca","amico",(d,n)=>d.tr&&d.tr.club===d.cn&&`${n} si ferma davanti alla bacheca, alla coppa di ${_fa2631(d.S-d.tr.season)}: «Raccontami com'è andata quella sera. Tutta, anche la parte che non si può dire.»`,[
    {txt:"Gliela racconti tutta.",ef:{morale:7},bond:8},{txt:"«La prossima la vivi tu.»",ef:{form:3,morale:3},bond:5}]],
  ["casa","amico",(d,n)=>d.anniPro>=4&&`${n} vuole comprare casa e chiede a te: «Sono ${_n2631(d.anniPro)} anni che lo fai di mestiere. Meglio vicino al campo o lontano dal campo?»`,[
    {txt:"«Vicino. Dormi mezz'ora in più.»",ef:{fatigue:-3,morale:3},bond:6},{txt:"«Lontano. Così stacchi.»",ef:{morale:5},bond:6}]],
  ["cena","amico",(d,n)=>d.W>=8&&d.W<=30&&d.gol>=4&&`${n} ha messo in palio una cena col magazziniere: «Ho detto che arrivi a ${d.gol+5+Math.floor((38-d.W)/8)} gol. Adesso sei a ${d.gol}. Non farmi pagare.»`,[
    {txt:"«Comincia a scegliere il ristorante.»",ef:{morale:4,form:3},bond:6},{txt:"«La cena la offro io, comunque vada.»",ef:{chem:3,morale:3},bond:9}]],
  ["posto","conflittuale",(d,n)=>d.k>=2&&d.tit&&`${n} appende la giacca accanto alla tua: «Sono ${_n2631(d.k)} stagioni che il posto è tuo. Comincio a pensare che non sia solo fortuna.» Non sorride. Quasi.`,[
    {txt:"«Vale anche per te: non molli mai.»",ef:{morale:4,chem:3},bond:9},{txt:"«Un po' di fortuna c'è.»",ef:{morale:4},bond:5}]],
  ["mezzovoto","conflittuale",(d,n)=>d.ul&&d.ul.rating>=7.5&&`${n} posa il giornale sulla panca: «${_v2634(d.ul.rating)}, ti hanno dato. Io ti davo mezzo voto in meno.» Detto da lui, è una carezza.`,[
    {txt:"«Solo mezzo? Sto migliorando.»",ef:{morale:6},bond:7},{txt:"«Dimmi dove l'ho perso.»",ef:{form:5,coachTrust:2},bond:6}]],
  ["borraccia","conflittuale",(d,n)=>d.ul&&d.ul.rating<=5.6&&`L'ultima partita ti è andata storta. ${n} non dice una parola: ti lascia una borraccia fredda vicino alla sedia e se ne va.`,[
    {txt:"Lo raggiungi: «Grazie.»",ef:{morale:5,chem:2},bond:9},{txt:"Bevi e torni in campo.",ef:{form:5,fatigue:3},bond:4}]],
  ["conta","conflittuale",(d,n)=>d.gol>=8&&`${n} ha contato i tuoi gol di questa stagione: «${d.gol}. Io smetto di restare dopo l'allenamento quando ti raggiungo.» Fuori ha già ricominciato a calciare.`,[
    {txt:"Gli fai da portiere.",ef:{chem:4,morale:2,fatigue:4},bond:9},{txt:"«Allora mettiti comodo.»",ef:{morale:5,form:2},bond:4}]],
  ["giornalista","conflittuale",(d,n)=>d.k>=4&&d.tit&&`Un giornalista ha chiesto a ${n} com'è giocarsi il posto con te. Ha risposto: «Arrivo al campo presto, e la sua macchina è già lì.» Te lo racconta il magazziniere.`,[
    {txt:"Domani arrivate insieme.",ef:{chem:4,morale:3},bond:10},{txt:"Domani arrivi ancora prima.",ef:{form:5,fatigue:4},bond:4}]],
  ["ghiaccio","conflittuale",(d,n)=>d.eta>=28&&`${n} guarda la borsa del ghiaccio sul tuo ginocchio: «Quando smetti, quella sedia è mia.» Poi te la tiene ferma finché non si scioglie.`,[
    {txt:"«Ne riparliamo fra qualche anno.»",ef:{morale:5,form:2},bond:7},{txt:"«La sedia sì, l'armadietto no.»",ef:{morale:4,chem:2},bond:8}]],
  ["cancello","conflittuale",(d,n)=>d.W>=30&&d.gare>=20&&`${n} ti aspetta al cancello: «${d.gare} partite quest'anno. Te le sei guadagnate. L'anno prossimo però ricomincio da zero.» E ti allunga la mano.`,[
    {txt:"Gliela stringi: «Ti aspetto.»",ef:{morale:5,chem:2},bond:10},{txt:"«Comincia da adesso, no?»",ef:{form:4,fatigue:3},bond:6}]],
  ["video",null,(d,n)=>d.tg>=50&&`Un tifoso ha messo in fila tutti i tuoi gol, ${d.tg}. ${n} li ha guardati fino in fondo: «Al numero dodici il pallone non voleva entrare. L'hai convinto tu.»`,[
    {txt:"Lo riguardate insieme.",ef:{morale:6,chem:2},bond:8},{txt:"«Mandamelo, lo giro a casa.»",ef:{morale:6},bond:4}]],
  ["fascia","ex_capitano",(d,n)=>d.cap&&`${n} ti guarda infilare la fascia: «La prima settimana la mettevo sempre al contrario. Nessuno te lo dice, per educazione.» Abbassi gli occhi. È al contrario.`,[
    {txt:"Ridete per dieci minuti.",ef:{morale:7,chem:2},bond:9},{txt:"«L'ho fatto apposta.»",ef:{morale:4,popularity:2},bond:6}]],
  ["doppietta",null,(d,n)=>d.ul&&d.ul.goals>=2&&d.ul.opponent&&`${n} ha tenuto il pallone dell'ultima partita, quella dei tuoi ${_n2631(d.ul.goals)} gol: «Firmalo, è per mio nipote. Se ne fai un'altra così, ho più nipoti.»`,[
    {txt:"Lo firmi e gli fai un disegno.",ef:{morale:5,popularity:3},bond:7},{txt:"«Questo lo tengo io, il prossimo è suo.»",ef:{morale:6},bond:3}]],
  ["torta",null,(d,n)=>d.tp>=100&&d.tp%50<=2&&`${n} entra con una torta un po' storta: «${d.tp-d.tp%50} partite. La scritta l'ho fatta io con la glassa, si vede.»`,[
    {txt:"Una fetta a tutti, magazziniere compreso.",ef:{chem:4,morale:4},bond:7},{txt:"La prima fetta è per il mister.",ef:{coachTrust:6,morale:3},bond:4}]],
  ["calzini",null,(d,n)=>d.vit>=4&&`${_n2631(d.vit).replace(/^./,c=>c.toUpperCase())} vittorie di fila. ${n} non lava i calzini da allora, e per educazione si siede lontano da tutti: «Finché si vince, restano questi.»`,[
    {txt:"Ti siedi accanto lo stesso.",ef:{chem:4,morale:4},bond:9},{txt:"Apri la finestra.",ef:{morale:5},bond:3}]],
  ["daccapo",null,(d,n)=>d.sco>=3&&`${_n2631(d.sco).replace(/^./,c=>c.toUpperCase())} sconfitte di fila. ${n} stacca dal muro il foglio dei risultati, lo piega in quattro e te lo dà: «Da oggi si conta da uno.»`,[
    {txt:"Lo butti nel cestino davanti a tutti.",ef:{morale:5,chem:3},bond:7},{txt:"Lo metti in tasca: servirà.",ef:{form:4,coachTrust:4},bond:5}]],
  ["giugno",null,(d,n)=>d.W>=18&&d.sca&&`${n} aspetta che siate rimasti in due: «A giugno ci sei ancora?» Il tuo contratto finisce con questa stagione, e in spogliatoio lo sanno tutti.`,[
    {txt:"«Non lo so. Ma fino a giugno ci sono.»",ef:{coachTrust:4,morale:3},bond:7},{txt:"«Chiedilo a chi deve firmare.»",ef:{morale:4,coachTrust:-2},bond:4}]]
];
const _v2634=(n)=>{const x=Math.round(n*10)/10;return x%1?x.toFixed(1).replace(".",","):String(x);};
function dati2634(p){const d=storia2631(p);if(!d)return null;const G=(p.matchHistory||[]).filter(m=>m&&!m.national&&(m.season||1)===d.S&&typeof m.rating==="number"),x=(f)=>{let n=0;for(let i=G.length-1;i>=0&&f(G[i]);i--)n++;return n;};
  const ul=G[G.length-1]||null;return{...d,ul:ul&&d.W-(ul.week||0)<=2?ul:null,vit:x(m=>m.won),sco:x(m=>!m.won&&!m.drew),tg:p.totalGoals||0,tp:p.totalMatches||0,cap:!!p.isCaptain,tit:p.squadRole==="titolare"||p.squadRole==="leader",sca:!!p.contract&&p.contract.expiresAtSeason===d.S&&!p.agreedTransfer};}
function momenti2634(p,mate){try{if(_no2634()||!mate||!mate.name)return[];const d=dati2634(p);if(!d)return[];const v=p.smSeen||{};
  return SPOGLIATOIO_2634.filter(([k,a])=>(!a||a===mate.archetype)&&v["sm_st_"+k]==null).map(([k,a,f,choices])=>{const t=f(d,mate.name);return t?{id:"sm_st_"+k,txt:t,choices,archetype:a}:null;}).filter(Boolean);}catch(_e){return[];}}
const _no2631=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2631;}catch(_e){return false;}};
const _n2631=(n)=>["zero","un","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici"][n]||String(n);
const _fa2631=(n)=>n===1?"l'anno scorso":_n2631(n)+" anni fa",_st2631=(n)=>n===1?"una stagione":_n2631(n)+" stagioni",_fin2631=(n)=>n===1?"all'anno scorso":"a "+_n2631(n)+" anni fa";
let _mem2631=[null,null];
function storia2631(p){if(_mem2631[0]===p)return _mem2631[1];let d=null;try{d=_storia2631(p);}catch(_e){d=null;}_mem2631=[p,d];return d;}
function _storia2631(p){
  const S=p.season||1,W=p.week||1;if(_no2631()||(p.proStatus||"u18")!=="pro"||!p.club||p.contractExpired||p.injured||W>38)return null;
  const H=(p.history||[]).filter(h=>h&&!h.youthHalf323&&h.season<S),s0=typeof p.proSeason==="number"?p.proSeason:null,anniPro=s0!=null?S-s0:H.length;if(S<3||anniPro<2)return null;
  const cid=p.club.id||p.club.n,cn=p.club.n||p.club.name,im=p.impMem||{},st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)),pos=(id)=>st.findIndex(r=>r&&r.id===id);
  const gara=(p.calendar||[]).find(m=>m&&m.week===W&&!m.played&&m.type!=="national")||null,avv=gara?{id:gara.opponentId,n:gara.opponentName}:null,con=(id,n)=>!!avv&&((id&&avv.id===id)||(n&&avv.n===n));
  const EX=(p.exCompagni437||[]).filter(x=>x&&x.nome&&x.s<S).map(x=>({...x,n:S-x.s})),ult=(f)=>EX.filter(f).slice(-1)[0]||null;
  const XC=[],visti={};for(const m of (p.worldMemory||[]).slice().reverse())if(m&&m.type==="ex_club"&&m.clubId&&m.clubId!==cid&&!visti[m.clubId]){visti[m.clubId]=1;const c=typeof colClub1964==="function"?colClub1964(p,m.clubId):{g:0,m:0};XC.push({id:m.clubId,club:m.club,n:S-m.season,g:c.g,m:c.m,pos:pos(m.clubId)});}
  let k=0;for(let q=S-1;q>=1;q--){const h=H.find(x=>x.season===q);if(!h||h.clubId!==cid)break;k++;}
  const R=typeof generateTeamRoster==="function"?(generateTeamRoster(p.club,S)||[]):[],u=R[22]&&R[22].name&&R[22].name!=="Compagno"?{n:R[22].name,eta:typeof etaRosa437==="function"?etaRosa437(p.club,S,22):null}:null;
  let rest=null;if(k>=3){const P=(generateTeamRoster(p.club,S-k)||[]).map(q=>q&&q.name).filter(Boolean),N=new Set(R.map(q=>q&&q.name));rest={r:P.filter(x=>N.has(x)).length,t:P.length};}
  const pr=s0!=null?H.find(h=>h.season===s0):null,ua=H.find(h=>h.season===S-1)||null,rv=p.rival&&p.rival.name?p.rival:null,rh=(rv&&rv.history)||[],r1=rh.find(x=>x&&x.season===S-1)||null,r2=rh.find(x=>x&&x.season===S-2)||null;
  const lg=(p.club.lg)||"",vh=H.filter(h=>h.clubId===cid&&h.league&&h.league!==lg).slice(-1)[0]||null,su=vh&&typeof LEAGUE_PAIRS!=="undefined"?LEAGUE_PAIRS.some(([a,b])=>a===lg&&b===vh.league)?1:LEAGUE_PAIRS.some(([a,b])=>b===lg&&a===vh.league)?-1:0:0;
  const T=(p.trophies||[]).filter(t=>t&&!t.isNational&&t.club),tr=T.filter(t=>S-(t.season||S)>=2&&(!t.type||(t.type==="cup"&&t.league==="Coppa"))).slice(-1)[0]||null;
  const mh=(p.coachHistory||[]).filter(c=>c&&c.name&&(!p.coach||c.name!==p.coach.name)&&typeof c.season==="number"&&S-c.season>=2).slice(-1)[0]||null;
  return{S,W,eta:p.age||24,primo:(H[0]||{}).clubId||null,cid,cn,anniPro,s0,avv,casa:!!(gara&&gara.isHome),pop:p.popularity||0,gol:p.goals||0,gare:p.matches||0,ult,XC,xavv:XC.find(x=>con(x.id,x.club))||null,con,mia:pos(cid),st,giocate:((st[0]||{}).played)||0,
    k,rest,u,pr,ua,rv,r1,r2,vh,su,lg,tr,nT:T.length,mh,
    sc:(id,c,min,qui)=>{const o=im[id];return o&&o.c===c&&S-(o.s||S)>=min&&(!qui||!o.k||typeof _clubK154!=="function"||o.k===_clubK154(p))?S-o.s:0;}};}
const _U2631=(d)=>d.u&&d.u.eta!=null&&d.u.eta<=21&&d.eta>=d.u.eta+4?d.u:null;
const TORNA2631=["torello","difronte","telefono","exgara","conto","anni","cambiorivale"],_v2631=(p,k)=>((p.impulseSeen||{})["wi_st_"+k]||0)%2;
const STORIA_2631=[
  /* --- ex compagni --- */
  ["torello","Un ex compagno che ha smesso passa a trovarvi al campo.",(d,v)=>{const x=d.ult(x=>x.tipo==="ritiro"&&x.da===d.cn);return x&&(v?`${x.nome}, che ha smesso ${_fa2631(x.n)}, vi aspetta al cancello con le scarpe in mano: «Dieci minuti nelle gambe li ho ancora. Undici no».`:`${x.nome} ha smesso ${_fa2631(x.n)}. Oggi si presenta al campo con le scarpe da ginnastica nuove e chiede se può fare il torello con voi.`);},[
    {txt:"😄 «In mezzo ci vai tu»",ef:{chem:4,morale:1}},{txt:"☕ Prima un caffè, noi due",ef:{morale:4}}]],
  ["eredita","Il più piccolo della rosa ti chiede una cosa che un giorno avevi chiesto tu.",d=>{const x=d.ult(x=>x.tipo==="ritiro"&&x.arch==="mentore"&&x.eta>(x.te||99)),u=_U2631(d);return x&&u&&`Quando ha smesso, ${_fa2631(x.n)}, ${x.nome} ti aveva chiesto di insegnare a un ragazzo quello che aveva insegnato a te. Oggi ${u.n} ti si avvicina: «Come fai a girarti così?».`;},[
    {txt:"🎓 Glielo mostro finché gli riesce",ef:{chem:4,coachTrust:2,fatigue:4}},{txt:"📱 Chiamo prima chi l'ha insegnato a me",ef:{morale:4,chem:1}}]],
  ["difronte","Questa settimana ritrovi un ex compagno, dall'altra parte.",(d,v)=>{const x=d.ult(x=>x.tipo==="ceduto"&&d.con(x.clubId,x.club));return x&&(v?`Nella distinta degli avversari di questa settimana c'è ${x.nome}, con voi fino ${_fin2631(x.n)}. Ai suoi ha già detto: «Lasciatelo a me, lo conosco».`:`Si gioca contro ${artClub1426(x.club,"")}, e lì c'è ${x.nome}: con voi fino ${_fin2631(x.n)}. Ti ha già scritto: «So tutte le tue finte».`);},[
    {txt:"😏 «Ne ho imparata una nuova»",ef:{form:3,morale:1}},{txt:"🍕 «Chi perde paga la cena»",ef:{morale:4}}]],
  ["telefono","Un ex compagno ti chiama dalla sua squadra di adesso.",(d,v)=>{const x=d.ult(x=>x.tipo==="ceduto"&&x.club!==d.cn&&!d.con(x.clubId,x.club));return x&&(v?`${x.nome} ti chiama all'ora di pranzo. ${x.n===1?"L'anno scorso eravate ancora insieme":"Non giocate più insieme da "+_st2631(x.n)}; ha cambiato casa, e in fondo a uno scatolone ha trovato una foto di voi due fradici dopo una partita.`:`Squilla il telefono: è ${x.nome}, che ${x.n===1?"l'anno scorso era ancora con te":"non gioca più con te da "+_st2631(x.n)}. ${x.arch==="conflittuale"?"«Qui il posto è mio. Però litigarmelo con te mi teneva sveglio.»":"«Qui si sta bene. Ma nessuno mi passa il pallone come facevi tu.»"}`);},[
    {txt:"😂 Mezz'ora al telefono, come una volta",ef:{morale:5}},{txt:"🏃 «Ti richiamo, sono in campo»",ef:{form:2,coachTrust:1}}]],
  /* --- ex club --- */
  ["exgara","Questa settimana c'è una tua ex squadra.",(d,v)=>{const x=d.xavv;return x&&x.g>0&&x.m>0&&(d.casa||d.primo!==x.id)/* la prima volta da avversario nello stadio del primo club e' dell'evento raro 2594 */&&(v?`Di nuovo ${artClub1426(x.club,"")}: ${_gol2456(x.g)} in ${_pl2456(x.m,"partita","partite")} con quella maglia. Un loro tifoso ti ha scritto: «Se segni non mi offendo. Uno solo, però».`:`Questa settimana c'è ${artClub1426(x.club,"")}. Con quella maglia hai fatto ${_gol2456(x.g)} in ${_pl2456(x.m,"partita","partite")}, e ${d.casa?"stavolta sono loro a venire da voi":"stavolta entri dallo spogliatoio degli ospiti"}.`);},[
    {txt:"🤝 Arrivo prima e saluto tutti",ef:{morale:4,popularity:1}},{txt:"🎧 Cuffie, testa bassa, partita",ef:{form:3}}]],
  ["exsopra","La tua ex squadra in classifica sta sopra di voi.",d=>{const x=d.giocate>=8&&d.mia>=0&&d.XC.find(x=>x.pos>=0&&x.pos<d.mia&&!d.con(x.id,x.club));return x&&x.n>=1&&`${_M2458(artClub1426(x.club,""))}, che hai lasciato ${_fa2631(x.n)}, è ${_al2456(x.pos+1)}; voi siete ${_al2456(d.mia+1)}. Al semaforo un tifoso abbassa il finestrino: «Ci hai mai pensato?».`;},[
    {txt:"💪 «Il campionato è lungo»",ef:{form:2,coachTrust:2}},{txt:"🙂 «Sono contento per loro»",ef:{popularity:2,morale:1}}]],
  ["exsotto","La tua ex squadra è scivolata sotto di voi in classifica.",d=>{const x=d.giocate>=8&&d.mia>=0&&d.XC.find(x=>x.pos>=d.mia+5&&!d.con(x.id,x.club));return x&&x.n>=1&&`${_M2458(artClub1426(x.club,""))} è ${_al2456(x.pos+1)}, voi siete ${_al2456(d.mia+1)}. Chi lavora ancora là ti scrive soltanto: «Quando c'eri tu si rideva di più».`;},[
    {txt:"✍️ Rispondo a tutti, uno per uno",ef:{morale:3,popularity:1}},{txt:"🤐 Non ne parlo con nessuno",ef:{coachTrust:2,form:1}}]],
  ["museo","Una tua ex squadra vuole una tua maglia da mettere in vetrina.",d=>{const x=d.XC.find(x=>x.n>=2&&x.g>=10);return x&&`${_M2458(artClub1426(x.club,""))} rifà la sala dei ricordi e ti chiede una maglia: ${_gol2456(x.g)} in ${_pl2456(x.m,"partita","partite")} non se li sono dimenticati, anche se te ne sei andato ${_fa2631(x.n)}.`;},[
    {txt:"👕 La porto io, nel giorno libero",ef:{popularity:4,morale:2,fatigue:4}},{txt:"📦 La spedisco con due righe",ef:{popularity:2,morale:2}}]],
  /* --- rivale --- */
  ["conto","Qualcuno ha attaccato in bacheca i gol tuoi e del tuo rivale.",(d,v)=>d.rv&&d.r1&&d.ua&&(d.ua.goals||0)+(d.r1.goals||0)>=6&&`${v?"Il foglietto in bacheca è ricomparso, coi numeri della stagione scorsa":"In bacheca qualcuno ha attaccato un foglietto con la stagione scorsa"}: ${d.rv.name} ${_gol2456(d.r1.goals||0)}, tu ${_gol2456(d.ua.goals||0)}. ${(d.ua.goals||0)>(d.r1.goals||0)?"Sotto, a penna: «E quest'anno?»":(d.ua.goals||0)<(d.r1.goals||0)?"Sotto, a penna: «E adesso?»":"Pari. Sotto, a penna: «Spareggio»"}.`,[
    {txt:"📌 Lo lascio lì, bene in vista",ef:{form:3,coachTrust:1}},{txt:"🗑️ Lo stacco e ci rido su",ef:{morale:4}}]],
  ["rispetto","Il tuo rivale di sempre parla di te in un'intervista.",d=>d.rv&&(d.rv.seasons||0)>=3&&/^(rispettato|amico)$/.test(d.rv.relationship||"")&&`In un'intervista chiedono ${/^A/.test(d.rv.name)?"ad":"a"} ${d.rv.name} chi l'ha fatto crescere di più. Dopo ${_st2631(d.rv.seasons)} a rincorrervi, fa il tuo nome.`,[
    {txt:"📞 Lo chiamo per ringraziarlo",ef:{morale:4,popularity:1}},{txt:"🎙️ «Vale anche per me», dico ai giornali",ef:{popularity:3,morale:1}}]],
  ["cambiorivale","Il tuo rivale ha cambiato squadra.",d=>d.W<=16&&d.rv&&d.r1&&d.r2&&d.rv.club&&d.rv.club.n!==d.cn&&d.r1.club!==d.r2.club&&d.r1.club===d.rv.club.n&&d.r2.club!=="–"&&`${d.rv.name} ha cambiato maglia: l'anno scorso giocava per ${artClub1426(d.r1.club,"")}, la stagione prima per ${artClub1426(d.r2.club,"")}. Nello spogliatoio ti guardano tutti per vedere che faccia fai.`,[
    {txt:"😐 «Buon per lui»",ef:{coachTrust:2,form:1}},{txt:"😎 «Così lo incontro più riposato»",ef:{morale:3,popularity:1}}]],
  /* --- il club e la strada fatta --- */
  ["anni","Il magazziniere conta chi c'era il tuo primo giorno.",(d,v)=>d.k>=3&&d.rest&&d.rest.r<d.rest.t&&(v?`Il magazziniere ha ripreso in mano l'elenco del tuo primo anno qui, ${_fa2631(d.k)}: di ${d.rest.t} nomi ${d.rest.r===0?"resta solo il tuo":d.rest.r===1?"ne resta uno, più il tuo":"ne restano "+d.rest.r+", più il tuo"}. «Di questo passo ti do le chiavi».`:`È la tua ${d.k+1}ª stagione qui di fila. Il magazziniere ha ritrovato l'elenco del primo anno: di ${d.rest.t} nomi, nello spogliatoio ${d.rest.r===0?"non è rimasto nessuno. Solo tu":d.rest.r===1?"ne è rimasto uno, più te":"ne sono rimasti "+d.rest.r+", più te"}.`),[
    {txt:"📋 Lo appendo dentro l'armadietto",ef:{morale:4,chem:1}},{txt:"👋 Vado a sedermi coi nuovi",ef:{chem:4,coachTrust:1}}]],
  ["salita","Ritrovi la divisa di quando giocavate una categoria più giù.",d=>d.su>0&&d.S-d.vh.season>=1&&`In magazzino salta fuori una tua divisa di quando questa squadra giocava in ${d.vh.league}. Era ${_fa2631(d.S-d.vh.season)}: ${_pl2456(d.vh.matches||0,"partita","partite")}, ${_gol2456(d.vh.goals||0)}. Adesso siete in ${d.lg}.`,[
    {txt:"🖼️ La regalo al club, per la parete",ef:{popularity:3,morale:2}},{txt:"🎒 La tengo in borsa, porta bene",ef:{morale:4}}]],
  ["discesa","Sul muro dello spogliatoio c'è ancora la foto della categoria di prima.",d=>d.su<0&&d.S-d.vh.season>=1&&`Sul muro dello spogliatoio c'è ancora la foto di quando eravate in ${d.vh.league}, ${_fa2631(d.S-d.vh.season)}. Qualcuno propone di toglierla. Guardano te, che nella foto ci sei.`,[
    {txt:"📌 «Resta lì finché non ci torniamo»",ef:{chem:3,form:2}},{txt:"🧹 «Via, si guarda avanti»",ef:{morale:3,coachTrust:1}}]],
  ["primoanno","Ritrovi i numeri della tua prima stagione da professionista.",d=>d.pr&&(d.pr.matches||0)>0&&d.gare>=8&&d.pr.season<d.S-1&&`Un sito ha ripescato la tua prima stagione da professionista, ${_fa2631(d.S-d.pr.season)}: ${_pl2456(d.pr.matches,"partita","partite")} e ${_gol2456(d.pr.goals||0)}. Quest'anno sei già a ${_gol2456(d.gol)} in ${_pl2456(d.gare,"partita","partite")}.`,[
    {txt:"📲 Lo mando a chi c'era allora",ef:{morale:4,popularity:1}},{txt:"🏃 Torno ad allenarmi",ef:{form:3,fatigue:2}}]],
  ["bacheca","Davanti alla bacheca c'è qualcuno che guarda una tua vecchia foto.",d=>{const t=d.tr,u=_U2631(d);return t&&t.club===d.cn&&u&&`${u.n} è fermo davanti alla bacheca. Guarda la foto ${t.type==="cup"?"della Coppa vinta":"del campionato vinto"} ${_fa2631(d.S-t.season)}, poi guarda te: «Ma com'è, alzarla?».`;},[
    {txt:"📖 Gli racconto tutto, dall'inizio",ef:{chem:4,morale:2}},{txt:"😉 «Vinci e te lo racconti da solo»",ef:{chem:2,coachTrust:2}}]],
  ["vecchiafesta","Una foto di festa ti riporta a una squadra di qualche anno fa.",d=>{const t=d.tr;return t&&t.club!==d.cn&&`Il telefono ti mostra una foto di ${_fa2631(d.S-t.season)}: tu, i compagni ${artClub1426(t.club,"di")} e ${t.type==="cup"?"la Coppa piena":"il trofeo del campionato pieno"} di coriandoli. Nel gruppo di allora qualcuno scrive: «Rifacciamola, la cena».`;},[
    {txt:"🍝 Prenoto io per tutti",ef:{morale:4,fatigue:2}},{txt:"🏆 «Prima ne vinco un'altra»",ef:{form:3}}]],
  ["vuota","Un giornale conta le tue stagioni senza un trofeo.",d=>d.nT===0&&d.anniPro>=4&&`Un giornale fa i conti: ${_st2631(d.anniPro)} da professionista già finite, nessun trofeo con un club. Il titolo è una domanda, e la domanda sei tu.`,[
    {txt:"🔥 Lo ritaglio e lo conservo",ef:{form:3,morale:-1,coachTrust:2}},{txt:"🙃 «Almeno la mensola è pulita»",ef:{morale:3,popularity:1}}]],
  ["exmister","Un tuo ex allenatore parla di te in televisione.",d=>d.mh&&`In televisione c'è ${/^mister/i.test(d.mh.name)?d.mh.name:"Mister "+d.mh.name}, che ti ha allenato ${_fa2631(d.S-d.mh.season)}. Gli chiedono di te e lui ci pensa un attimo: «Uno così lo vorrei sempre in squadra. Ma ditegli di dormire di più».`,[
    {txt:"💬 Gli scrivo: «Sto dormendo, mister»",ef:{morale:4,fatigue:-2}},{txt:"🤫 Spengo prima che lo veda il mio",ef:{coachTrust:3}}]],
  /* --- chi ti guarda --- */
  ["pranzo","Il più piccolo della rosa si siede accanto a te a pranzo.",d=>{const u=_U2631(d),a=u&&d.s0!=null?u.eta-(d.S-d.s0):0;return a>=6&&a<=16&&`${u.n} ha ${u.eta} anni e si siede accanto a te a pranzo. Quando giocavi la tua prima stagione da professionista ne aveva ${a}: «Avevo la tua figurina».`;},[
    {txt:"🍝 Gli racconto quel primo anno",ef:{chem:4,morale:1}},{txt:"👂 «E tu, come sei arrivato qui?»",ef:{chem:3,coachTrust:2}}]],
  ["rincorsa","Qualcuno in allenamento copia la tua rincorsa.",d=>{const u=_U2631(d);return u&&d.pop>=45&&d.k>=2&&`In allenamento ${u.n} batte le punizioni con la tua stessa rincorsa: stessi passi, stessa pausa. Il mister se ne accorge e ride: «Adesso ne ho due».`;},[
    {txt:"🎯 Sfida dal limite, dieci a testa",ef:{form:2,chem:3,fatigue:3}},{txt:"🤝 «Trova la tua, viene meglio»",ef:{chem:3,coachTrust:2}}]],
  /* --- le scelte di anni prima --- */
  ["contratto","Chi avevi aiutato dopo l'allenamento ti manda una foto.",d=>{const n=d.sc("wi_giovane_aiuto",0,2);return n&&`Il ragazzo con cui ti eri fermato dopo l'allenamento, ${_fa2631(n)}, ha firmato il primo contratto da professionista. Ti manda la foto: la penna in mano, e ai piedi scarpini uguali ai tuoi.`;},[
    {txt:"📞 Lo chiamo subito",ef:{morale:5}},{txt:"🎁 Gli mando i miei, quelli veri",ef:{morale:3,popularity:2}}]],
  ["nonoggi","Chi avevi mandato via con un «non oggi» parla di te.",d=>{const n=d.sc("wi_giovane_aiuto",1,2);return n&&`«Non oggi», avevi risposto ${_fa2631(n)} al ragazzo che voleva allenarsi con te. Adesso gioca altrove, e in un'intervista ci scherza su: «Mi ha insegnato ad arrangiarmi».`;},[
    {txt:"📱 «Ti devo un allenamento»",ef:{morale:3,popularity:2}},{txt:"😬 Me lo merito",ef:{morale:-1,form:2,chem:1}}]],
  ["raccattapalle","Il bambino con la tua maglia è cresciuto.",d=>{const n=d.sc("wi_fan_speciale",0,3);return n&&`Il raccattapalle che ti ha appena passato il pallone è il bambino con cui ti eri fermato fuori dallo stadio, ${_fa2631(n)}. Ha ancora la maglia con la tua firma, ma ormai gli sta stretta.`;},[
    {txt:"👕 Gliene do una della sua taglia",ef:{popularity:3,morale:3}},{txt:"⚽ Due tiri insieme prima di rientrare",ef:{morale:4,fatigue:2}}]],
  ["diploma","Il tuo vecchio professore ti aspetta ancora.",d=>{const n=d.sc("wi_es_prof",0,3);return n&&`«Studio nei ritiri, promesso davvero», avevi detto al tuo professore ${_fa2631(n)}. Oggi al cancello c'è lui, con una cartellina sotto il braccio e una domanda sola: «Allora?».`;},[
    {txt:"📚 «Il libro è nella borsa, giuro»",ef:{morale:4,fatigue:2}},{txt:"😅 «Capitolo tre, prof»",ef:{morale:3,popularity:1}}]],
  ["professore","Il tuo vecchio professore non si è arreso.",d=>{const n=d.sc("wi_es_prof",1,3);return n&&`«Il campo è la mia scuola», avevi risposto al professore ${_fa2631(n)}. Ti ha preso in parola: la prossima settimana porta la sua classe a vedere un allenamento, e la lezione la fai tu.`;},[
    {txt:"🧑‍🏫 Preparo due appunti",ef:{popularity:3,morale:2}},{txt:"⚽ Li faccio giocare e basta",ef:{morale:4,fatigue:2}}]],
  ["muretto","I bimbi del muretto sono cresciuti.",d=>{const n=d.sc("wi_es_muretto",0,3);return n&&`Il pallone che avevi lasciato ai bimbi del muretto ${_fa2631(n)} è ancora lì: rattoppato due volte, pesa il doppio. Loro ormai sono alti quasi quanto te, e ti sfidano.`;},[
    {txt:"🧱 Accetto: chi perde paga i gelati",ef:{morale:5,fatigue:2}},{txt:"⚽ Porto un pallone nuovo",ef:{popularity:3,morale:2}}]],
  ["cornetti","È giovedì, e i cornetti sono arrivati.",d=>{const n=d.sc("wi_pro_regola",0,2,1);return n&&`Da ${_n2631(n)} anni il giovedì i cornetti li porti tu. Oggi arrivi al campo e il vassoio è già sul tavolo: ci ha pensato ${d.u?d.u.n:"uno dei nuovi"}, da solo.`;},[
    {txt:"🥐 «Regola uno: quello alla crema è mio»",ef:{chem:4,morale:2}},{txt:"🤝 «Benvenuto davvero»",ef:{chem:4,coachTrust:1}}]],
  ["canzone","Tocca di nuovo a qualcuno cantare sulla sedia.",d=>{const n=d.sc("wi_es_canzone",0,3),u=_U2631(d);return n&&u&&`Stasera sulla sedia tocca a ${u.n}, che non apre bocca. Tu ${_fa2631(n)} eri salito e avevi cantato la playlist della nonna. Tutti si girano verso di te.`;},[
    {txt:"🎤 Salgo anch'io: duetto",ef:{chem:5,morale:1}},{txt:"👏 Batto il tempo, il resto lo fa lui",ef:{chem:3,coachTrust:1}}]],
  ["mamma","Una maglia comprata di nascosto è tornata utile.",d=>{const n=d.sc("wi_pro_store",0,2);return n&&`Tua madre ti manda una foto: al mercato, con addosso la maglia che avevi comprato di nascosto ${_fa2631(n)}. Sotto scrive: «Mi hanno fatto lo sconto».`;},[
    {txt:"📞 La chiamo subito",ef:{morale:5}},{txt:"🎟️ Un posto in tribuna per la prossima",ef:{morale:3,form:2}}]],
  ["provino","Uno dei ragazzi del tuo primo allenatore ti scrive.",d=>{const n=d.sc("wi_primo_mister",0,2);return n&&`Ti scrive uno che era al provino del tuo primo allenatore, ${_fa2631(n)}: quel giorno non l'avevano preso. Adesso allena i bambini, e gli esercizi sono quelli che avevi portato tu.`;},[
    {txt:"📋 Gliene mando altri tre",ef:{morale:3,popularity:2}},{txt:"🧒 Passo a vedere i bambini",ef:{morale:4,fatigue:2,popularity:1}}]],
  ["sbiadito","Il murale con la tua faccia ha perso colore.",d=>{const n=d.sc("wi_murale",0,2,1);return n&&`Il murale che eri andato a vedere ${_fa2631(n)} ha perso colore: la pioggia ti ha portato via mezza faccia. Nel quartiere hanno già comprato la vernice.`;},[
    {txt:"🖌️ Prendo un pennello anch'io",ef:{popularity:4,morale:2,fatigue:3}},{txt:"🌧️ «Lasciatelo così, è più vero»",ef:{popularity:2,morale:2}}]],
  ["capitolo","La tua biografia è rimasta indietro.",d=>{const n=d.sc("wi_biografia",0,2);return n&&`La biografia che avevi firmato si ferma a ${_fa2631(n)}. L'editore vuole ristamparla con un capitolo in più e chiede come si intitola.`;},[
    {txt:"✍️ «Il meglio deve venire»",ef:{popularity:3,morale:2}},{txt:"📓 «Lo scrivo quando ho finito»",ef:{coachTrust:3}}]],
  ["editore","L'editore a cui avevi detto di no si ripresenta.",d=>{const n=d.sc("wi_biografia",1,2);return n&&`«È troppo presto», avevi detto all'editore ${_fa2631(n)}. Si ripresenta con lo stesso contratto e una pagina bianca: «È ancora presto?».`;},[
    {txt:"📖 «Prima pagina: il primo pallone»",ef:{popularity:3,morale:2}},{txt:"⏳ «Ancora un po'»",ef:{coachTrust:3,form:1}}]],
  ["biglietto","Nel tuo armadietto c'è ancora quel vecchio biglietto.",d=>{const n=d.sc("wi_pro_armadietto",0,2,1),u=_U2631(d);return n&&u&&`${u.n} indica il biglietto dentro il tuo armadietto: «A chi arriva dopo di me». È lì da prima di te, e da ${_n2631(n)} anni non lo tocca nessuno. «Chi l'ha scritto?»`;},[
    {txt:"✍️ Ci aggiungo una riga mia",ef:{chem:3,morale:3}},{txt:"🤫 «Uno che ha giocato qui»",ef:{chem:3,coachTrust:1}}]],
  ["replica","Il tuo documentario è tornato in televisione.",d=>{const n=d.sc("wi_docufilm",0,2);return n&&`Hanno rimandato in onda il documentario girato su di te ${_fa2631(n)}. In spogliatoio qualcuno sa già le battute a memoria e le recita con la tua voce.`;},[
    {txt:"🎭 Recito anch'io, malissimo",ef:{chem:4,morale:2}},{txt:"📺 A casa lo riguardo da solo",ef:{morale:3,form:1}}]],
  ["stessogiornalista","Il giornalista a cui avevi detto tutto è tornato.",d=>{const n=d.sc("wi_intervista_scomoda",0,2);return n&&`In sala stampa si alza il giornalista a cui avevi detto quello che pensavi del mister, ${_fa2631(n)}. Ha lo stesso taccuino: «Oggi lo ridirebbe?».`;},[
    {txt:"😌 «Oggi lo direi al mister, non a lei»",ef:{coachTrust:4,popularity:-1}},{txt:"🔥 «Parola per parola»",ef:{popularity:3,coachTrust:-2,morale:1}}]],
  ["tuoturno","Un tempo un veterano aveva allenato te. Adesso guardano tutti te.",d=>{const n=d.sc("wi_veterano_allenamento",0,2),u=_U2631(d);return n&&u&&d.eta>=28&&`Un veterano ti aveva allenato in privato, ${_fa2631(n)}. Oggi ${u.n} resta in campo quando gli altri rientrano, e guarda te.`;},[
    {txt:"💪 Resto: adesso il veterano sono io",ef:{chem:4,coachTrust:2,fatigue:4}},{txt:"📅 «Domani mattina, prima di tutti»",ef:{chem:3,form:1}}]],
  ["massaggiatore","Il vecchio massaggiatore passa a salutarvi.",d=>{const n=d.sc("wi_massaggiatore_addio",0,2,1);return n&&`Il massaggiatore a cui avevi organizzato la festa d'addio, ${_fa2631(n)}, passa a salutare. Guarda come cammini e scuote la testa: «Il polpaccio sinistro. Come sempre».`;},[
    {txt:"🛏️ Mi sdraio sul lettino, comanda lui",ef:{fatigue:-5,morale:2}},{txt:"🍷 «Stasera a cena da me»",ef:{morale:5}}]],
  ["amici","I due compagni che avevi fatto pace te lo ricordano.",d=>{const n=d.sc("wi_compagno_lite",0,2);return n&&`Ti arriva un invito a un battesimo: uno dei due che avevi fatto riappacificare nello spogliatoio, ${_fa2631(n)}, ha scelto l'altro come padrino.`;},[
    {txt:"🎉 Ci vado, in prima fila",ef:{morale:5,fatigue:2}},{txt:"💌 Un regalo e un biglietto lungo",ef:{morale:3,chem:1}}]]
].map(([k,txt,f,choices])=>({id:"wi_st_"+k,st2631:1,cat:"ricordo",txt,choices,cond:p=>{const d=storia2631(p);if(!d)return false;const m=p.impMem||{},o=m["wi_st_"+k];if(o&&(!TORNA2631.includes(k)||absW154(p)-(o.a||0)<114))return false;try{return !!f(d,_v2631(p,k));}catch(_e){return false;}},f2457:p=>{const d=storia2631(p);try{return (d&&f(d,_v2631(p,k)))||txt;}catch(_e){return txt;}}}));
STORIA_2631.forEach(x=>WEEKLY_IMPULSES.push(x));
/* la memoria lunga di questa settimana: mai due in quattro settimane; fra quelle che hanno il loro fatto, prima le gare che si giocano adesso, poi la meno vista */
function momento2631(p){try{const d=storia2631(p);if(!d)return null;const m=p.impMem||{},now=absW154(p);if(STORIA_2631.some(x=>m[x.id]&&now-(m[x.id].a||0)<4)||!puo2593(p,"storia",{ogni:4,dist:0}).si)return null;
  let c=STORIA_2631.filter(x=>x.cond(p));if(!c.length)return null;const g=c.filter(x=>/_(difronte|exgara)$/.test(x.id));if(g.length)c=g;const seen=p.impulseSeen||{},mn=Math.min(...c.map(x=>seen[x.id]||0)),q=c.filter(x=>(seen[x.id]||0)===mn);
  return q[Math.abs(hashStr((p.name||"")+"|st|"+(p.season||1)+"|"+(p.week||1)))%q.length];}catch(_e){return null;}}
/* [giro 2457] un avviso corto non si ferma a meta' parola: prima le frasi intere che ci stanno, altrimenti l'ultima parola intera e i puntini */
function corto2457(t,n){const s=String(t||"").trim();if(s.length<=n)return s;if(_no2457())return s.slice(0,n);
  let a="";for(const m of s.matchAll(/[.!?»]+(?=\s)/g)){const k=m.index+m[0].length;if(k<=n)a=s.slice(0,k);}
  if(a.length>=Math.min(14,n*0.4))return a;const x=s.slice(0,n-1),i=x.lastIndexOf(" ");return x.slice(0,i>0?i:n-1).replace(/[\s,;:.–—-]+$/,"")+"…";}
/* ══ [giro 2593 · PO-2820, Antonio 25/12 «I player non devono stufarsi mai di giocare, deve essere una sorpresa continua»] LA REGIA ══
   MISURATO (misura-2593.mjs, 10 stagioni, club piccolo e grande): i testi si ripetono poco (al massimo 3 volte), le SCENE 3D invece non le governa nessuno:
   col club piccolo l'infermeria e' 17 scene su 35, cinque coppie cadono nella stessa settimana, e gli autografi si aprivano SOPRA la visita in ospedale.
   Un registro solo per scene ed eventi speciali. Memoria pigra p.regia2593 (un salvataggio vecchio non la ha e va bene):
     v:{id:{n:volte, a:settimana assoluta, k:[varianti viste, l'ultima in fondo]}} · u: ultima scena · r: ultime scene non obbligate · q: scene rimandate.
   USO: const d=puo2593(p,id,{ogni,dist,varianti}); if(d.si){ apri(d.variante); setPlayer(p=>({...p,regia2593:segna2593(p,id,d.variante)})); }
     ogni = settimane prima di rivedere LO STESSO id (38 = una stagione; 0 = sempre) · dist = settimane dall'ultima scena QUALUNQUE (3 per il colore,
     0 per cio' che conta o risponde a una scelta) · varianti = quante ne esistono: prima quelle mai viste, poi quella vista da piu' tempo.
   Dentro LiveMatch non si scrive il giocatore: nota2593(id,variante), e la carriera la raccoglie all'uscita. Le scene dopo una scelta passano da
   apriScena2569 (src/18), che chiede gia' qui. Nessun sorteggio, nessun effetto di gioco. Rosso window.__CPM_NO_G2593. Guardiano npm run regia-2593. */
function _g2593(){try{return !(typeof window!=='undefined'&&window.__CPM_NO_G2593);}catch(_e){return true;}}
function _g2596(){try{return _g2593()&&!(typeof window!=='undefined'&&window.__CPM_NO_G2596);}catch(_e){return true;}}
const NOTE2593=[];/* le scene viste dentro la partita, in attesa di essere salvate */
function nota2593(id,vr){try{if(_g2593())NOTE2593.push([id,vr|0]);}catch(_e){}}
function _scrivi2593(m,a,id,vr,obbligata,parole){const v={...(m.v||{})},o=v[id]||{};v[id]={n:(o.n||0)+1,a,k:[...(o.k||[]),vr|0].slice(-12)};
  const K=Object.keys(v);if(K.length>140)K.sort((x,y)=>(v[x].a||0)-(v[y].a||0)).slice(0,K.length-140).forEach(x=>{delete v[x];});
  if(parole)return {...m,v};/* un evento di solo testo non allontana le scene */
  return {...m,v,u:a,r:obbligata?(m.r||[]):[...(m.r||[]),a].slice(-6)};}
function memoria2593(p){let m=(p&&p.regia2593)||{};const a=absW154(p);for(const [id,vr] of NOTE2593)m=_scrivi2593(m,a,id,vr,false);return m;}
function segna2593(p,id,vr,obbligata,parole){return _g2593()?_scrivi2593((p&&p.regia2593)||{},absW154(p),id,vr,!!obbligata,!!parole):((p&&p.regia2593)||null);}
function variante2593(p,id,N,gia){if(!(N>1))return 0;const k=((memoria2593(p).v||{})[id]||{}).k||gia||[],nuove=[];for(let i=0;i<N;i++)if(k.indexOf(i)<0)nuove.push(i);
  if(nuove.length)return nuove[Math.abs(hashStr(String((p&&p.name)||"x")+"|"+id+"|"+k.length))%nuove.length];
  let b=0;for(let i=1;i<N;i++)if(k.lastIndexOf(i)<k.lastIndexOf(b))b=i;return b;}
function puo2593(p,id,o){o=o||{};if(!_g2593())return {si:true,variante:0};try{
  const m=memoria2593(p),a=absW154(p),x=(m.v||{})[id],vr=variante2593(p,id,o.varianti||1),ogni=o.ogni==null?38:o.ogni,dist=o.dist==null?3:o.dist;
  if(x&&ogni>0&&a-(x.a||0)<ogni)return {si:false,variante:vr,perche:"vista"};
  if(m.u!=null&&dist>0&&a-m.u<dist)return {si:false,variante:vr,perche:"vicina"};
  return {si:true,variante:vr};}catch(_e){return {si:true,variante:0};}}
/* due scene non obbligate nelle ultime quattro settimane bastano */
function affollata2593(p){try{if(!_g2593())return false;const a=absW154(p);return (memoria2593(p).r||[]).filter(x=>a-x>=0&&a-x<4).length>=2;}catch(_e){return false;}}
if(typeof window!=='undefined'){try{window.__CPM_P2593={puo:puo2593,segna:segna2593,nota:nota2593,memoria:memoria2593,variante:variante2593,affollata:affollata2593,NOTE:NOTE2593};}catch(_e){}}
/* ══ [giri 2594-2597 · PO-2821-2824, Antonio 25/12 «deve essere una sorpresa continua»] GLI EVENTI RARI ══
   Una volta sola in carriera, dalla terza stagione, al massimo uno ogni 16 settimane, 8 se nasce dalla partita (24 mentre si va veloci con «Vai al prossimo momento»).
   Ognuno nasce da un FATTO VERO del salvataggio (gare giocate, stagioni nel club, legami, scelte di anni prima): senza il fatto non esce.
   Riga: [chiave, testo di scheda, (dati)=>testo|false, scelte]. `scena` riapre una scena 3D che c'e' gia'. Non stanno in WEEKLY_IMPULSES: il
   mazzo comune non li pesca mai. Precedenza: seguiti, pietre miliari e soste vengono prima. Rosso window.__CPM_NO_G2594. Guardiano rari-2594. */
const _no2594=()=>{try{return !_g2593()||(typeof window!=="undefined"&&!!window.__CPM_NO_G2594);}catch(_e){return false;}};
function dati2594(p){try{
  if((p.proStatus||"u18")!=="pro"||(p.season||1)<3||p.injured||p.contractExpired)return null;
  const S=p.season||1,W=p.week||1,ora=absW154(p),cid=p.club&&p.club.id,H=p.history||[];
  const mh=(p.matchHistory||[]).filter(m=>m&&m.rating!=null&&!m.injured&&!m.national&&m.opponent);
  const g=(p.calendar||[]).find(m=>m&&m.week===W&&!m.played&&m.type!=="national"&&m.opponentName)||null,contro=g?mh.filter(m=>m.opponent===g.opponentName):[];
  const ris=m=>m.homeScore+"-"+m.awayScore,ult=mh[mh.length-1]||null,fresca=!!ult&&((ult.season-1)*38+ult.week)>=ora-2;
  let anni=0;for(let i=H.length-1;i>=0;i--){if(H[i]&&H[i].clubId===cid)anni++;else break;}
  const golClub=H.reduce((a,h)=>a+(h&&h.clubId===cid?(h.goals||0):0),0)+(p.goals||0);
  let secco=0;if(ult&&(ult.goals||0)>0)for(let i=mh.length-2;i>=0&&!(mh[i].goals>0);i--)secco++;
  const da=(id,c)=>{const o=(p.impMem||{})[id];return o&&(c==null?o.c>=0:c.indexOf(o.c)>=0)?ora-(o.a||0):-1;};/* settimane da una scelta fatta davvero */
  const amico=(p.teammates||[]).filter(t=>t&&t.name&&(t.bond||0)>=80).sort((a,b)=>(b.bond||0)-(a.bond||0))[0]||null;
  return{p,S,W,ora,eta:p.age||18,H,mh,g,o:g&&g.opponentName,casa:!!(g&&g.isHome),contro,ris,ult,fresca,anni,golClub,secco,da,amico,num:p.jerseyNum||0,trof:(p.trophies||[]).filter(t=>t&&!t.isNational),
    perse:contro.filter(m=>!m.won&&!m.drew),vinte:contro.filter(m=>m.won),pari:contro.filter(m=>m.drew),golO:contro.reduce((a,m)=>a+(m.goals||0),0)};}catch(_e){return null;}}
const _anni2594=(n)=>n===1?"un anno":(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"][n]||n)+" anni";
const _stag2594=(n)=>n===1?"una stagione":(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"][n]||n)+" stagioni";
const RARI_2594=[
  ["anniversario","Un gol di qualche anno fa torna sugli schermi.",d=>{const m=d.mh.find(x=>x.season<d.S&&x.week===d.W&&(x.goals||0)>=2);return !!m&&`Stessa settimana, ${_anni2594(d.S-m.season)} fa: ${_gol2456(m.goals)} tuoi contro ${m.opponent}, finì ${d.ris(m)}. Al centro sportivo qualcuno ha rimesso il video sullo schermo della palestra, e nessuno lo spegne.`;},[
    {txt:"😄 Lo guardo fino in fondo con loro",ef:{morale:5,chem:2}},{txt:"🎯 «Quello di domenica sarà più bello»",ef:{form:3,popularity:1}}]],
  ["bestia","Contro questa squadra non hai mai vinto.",d=>!!d.g&&d.contro.length>=4&&!d.vinte.length&&`${d.o}: ${d.contro.length} partite contro di loro, ${_pl2456(d.pari.length,"pareggio","pareggi")} e mai una vittoria. Il magazziniere ha buttato via la maglia da riscaldamento che portavate ogni volta: «Era lei».`,[
    {txt:"😂 «Allora stavolta tocca a noi»",ef:{morale:4,chem:3}},{txt:"📽️ Mi riguardo tutte le partite",ef:{form:3,fatigue:2}}]],
  ["bestia_vinta","Una vittoria che aspettavi da anni.",d=>{const u=d.ult;if(!u||!d.fresca||!u.won)return false;const v=d.mh.filter(m=>m!==u&&m.opponent===u.opponent);return v.length>=4&&!v.some(m=>m.won)&&`Dopo ${v.length} tentativi, ${u.opponent} l'avete battuta: ${d.ris(u)}. Il custode ha incorniciato la distinta e l'ha appesa accanto alla macchina del caffè. Manca una firma, la tua.`;},[
    {txt:"✍️ Firmo, e faccio firmare tutti",ef:{chem:4,morale:4}},{txt:"🖼️ «Lasciamo il posto per la prossima»",ef:{form:2,coachTrust:2}}]],
  ["vittima","Un avversario che ti conosce troppo bene.",d=>!!d.g&&d.golO>=5&&`Contro ${d.o} hai già segnato ${_gol2456(d.golO)}. Sul loro sito c'è un sondaggio: «Come lo fermiamo?». La risposta più votata è «nascondiamo il pallone».`,[
    {txt:"😏 Voto anch'io",ef:{popularity:4,morale:3}},{txt:"🤫 Rispondo in campo",ef:{form:3}}]],
  ["sempre_pari","Con questi finisce sempre pari.",d=>!!d.g&&d.contro.length>=3&&d.contro.slice(-3).every(m=>m.drew)&&`Ultime tre partite contro ${d.o}: tre pareggi. In spogliatoio nessuno vuole più dire il pronostico ad alta voce, e chi dice «pari» paga la colazione.`,[
    {txt:"☕ Pago io, purché si vinca",ef:{chem:4,morale:2}},{txt:"🎯 Provo mezz'ora di tiri in più",ef:{form:3,fatigue:3}}]],
  ["conto","Un conto vecchio da chiudere.",d=>{const m=d.g&&d.perse.find(x=>Math.abs((x.homeScore||0)-(x.awayScore||0))>=4);return !!m&&!d.contro.some(x=>x.won&&(x.season*50+x.week)>(m.season*50+m.week))&&`Quel ${d.ris(m)} contro ${d.o} non l'ha dimenticato nessuno. Stamattina il risultato era scritto a pennarello sullo specchio dello spogliatoio. Il mister giura che non è stato lui.`;},[
    {txt:"🧽 Lo cancello io, davanti a tutti",ef:{chem:3,coachTrust:2}},{txt:"🔥 «Lasciamolo lì fino a domenica»",ef:{form:4,fatigue:1}}]],
  ["ritorno","Si torna dove tutto è cominciato.",d=>{const h=d.H[0];return !!(h&&d.g&&!d.casa&&h.clubId&&h.clubId===d.g.opponentId&&d.p.club&&h.clubId!==d.p.club.id)&&`${_stag2594(d.S-(h.season||1)).replace(/^./,c=>c.toUpperCase())} dopo, si gioca da ${d.o}: il tuo primo club. Il giardiniere è sempre lo stesso, e ha tenuto la targhetta col tuo nome del vecchio armadietto.`;},[
    {txt:"🤝 La porto a casa",ef:{morale:6}},{txt:"🚪 «Rimettila al suo posto»",ef:{popularity:4,morale:3}}]],
  ["digiuno","Il gol che non arrivava più.",d=>d.fresca&&d.secco>=8&&`${d.secco} partite senza segnare, poi il gol contro ${d.ult.opponent}. Oggi nel tuo armadietto c'è una torta con sopra una candelina per ogni partita a secco. I compagni pretendono che le spegni tutte in un fiato.`,[
    {txt:"🎂 Le spengo e taglio la torta",ef:{morale:6,chem:3}},{txt:"💪 «Non ne accenderemo altre»",ef:{form:4}}]],
  ["voto","Un voto che resta.",d=>d.fresca&&(+d.ult.rating||0)>=9.5&&`Il ${String(d.ult.rating).replace(".",",")} contro ${d.ult.opponent} ha fatto rumore. Un'edicola ha finito i giornali alle otto, e il giornalaio te ne ha tenuta da parte una copia, con lo scontrino: «Questa la paghi, però».`,[
    {txt:"📰 La pago e gliela firmo",ef:{popularity:3,morale:4}},{txt:"👨‍👩‍👦 La mando a casa dei miei",ef:{morale:6}}]],
  ["maglie","Un tifoso ha tutte le tue maglie.",d=>d.anni>=4&&`Fuori dal centro sportivo un signore ha steso sul cofano le tue maglie, una per stagione: sono ${d.anni+1}. Ti chiede una firma sola, ma vuole che scegli tu su quale.`,[
    {txt:"✍️ «Sulla prima»",ef:{popularity:3,morale:4},scena:"autografi"},{txt:"😄 Le firmo tutte",ef:{popularity:5,fatigue:1},scena:"autografi"}]],
  ["museo","Il club vuole qualcosa di tuo.",d=>d.anni>=3&&d.golClub>=50&&`${_gol2456(d.golClub)} con questa maglia. Il club ha svuotato una teca nella sala dei trofei e ti chiede un oggetto, uno solo, da metterci dentro.`,[
    {txt:"👟 Gli scarpini del primo gol",ef:{popularity:4,morale:4}},{txt:"📓 Il quaderno dei primi allenamenti",ef:{coachTrust:3,morale:5}}]],
  ["numero","Qualcuno ha portato il tuo numero prima di te.",d=>d.num>0&&d.anni>=3&&`Arriva una busta senza mittente. Dentro c'è una vecchia foto in bianco e nero: un giocatore di spalle con il tuo ${d.num}. Dietro, a penna: «Adesso è tuo davvero».`,[
    {txt:"🔎 Chiedo in sede chi è",ef:{morale:4,coachTrust:2}},{txt:"🖼️ La tengo nell'armadietto",ef:{form:2,morale:3}}]],
  ["testimone","Una domanda che non ti aspettavi.",d=>!!d.amico&&d.anni>=1&&`${d.amico.name} ti ferma nel parcheggio e gira intorno al discorso per dieci minuti. Poi lo dice: si sposa in estate e ti vuole come testimone.`,[
    {txt:"🥹 «Ci sono»",ef:{morale:6,chem:5}},{txt:"😂 «Solo se scelgo io la musica»",ef:{chem:5,morale:4}}]],
  ["ospedale","Una visita di anni fa torna a trovarti.",d=>d.da("wi_ospedale",[0])>=76&&`Ti ricordi il reparto dei bambini? Sono passati ${_anni2594(Math.floor(d.da("wi_ospedale",[0])/38))}. Uno di loro è guarito e gioca nella squadra del suo quartiere. Oggi vuole tornare lassù, con te, a portare i palloni agli altri.`,[
    {txt:"❤️ Ci andiamo insieme",ef:{morale:7,popularity:3},scena:"ospedale"},{txt:"⚽ Prima lo vado a vedere giocare",ef:{morale:6}}]],
  ["scuola","Un bambino della scuola calcio è cresciuto.",d=>d.da("wi_giovani_accademia",[0])>=114&&`Alla scuola calcio, ${_anni2594(Math.floor(d.da("wi_giovani_accademia",[0])/38))} fa, un bambino ti aveva chiesto come si tira. Ieri ha firmato per il settore giovanile, e sul modulo alla voce «chi ti ha insegnato» ha scritto il tuo nome.`,[
    {txt:"🏫 Torno su quel campo",ef:{morale:6,popularity:3},scena:"scuola"},{txt:"📞 Lo chiamo",ef:{morale:6}}]],
  ["fondazione","Che fine hanno fatto quei soldi.",d=>d.da("wi_beneficenza",[0,1])>=76&&`La serata di beneficenza di ${_anni2594(Math.floor(d.da("wi_beneficenza",[0,1])/38))} fa è diventata un campetto vero: porte, rete, luci. Lo inaugurano questa settimana e hanno lasciato il nastro da tagliare.`,[
    {txt:"✂️ Vado a tagliarlo",ef:{popularity:5,morale:4},scena:"beneficenza"},{txt:"🧒 «Lo tagli chi ci giocherà»",ef:{morale:6,popularity:2}}]],
  ["asta","La tua maglia è tornata.",d=>d.da("wi_asta_maglia")>=76&&`La maglia che avevi messo all'asta ${_anni2594(Math.floor(d.da("wi_asta_maglia")/38))} fa è tornata al centro sportivo in un pacco. Chi l'aveva vinta scrive: «L'ho tenuta abbastanza. Adesso serve a qualcun altro».`,[
    {txt:"🔁 La rimetto all'asta",ef:{popularity:5,morale:3}},{txt:"🎁 La regalo al magazziniere",ef:{chem:4,morale:4}}]],
  ["trofeo","La coppa ha bisogno di compagnia.",d=>{const t=d.trof.find(x=>d.S-(x.season||0)>=3);return !!t&&d.W<=12&&`${_anni2594(d.S-t.season).replace(/^./,c=>c.toUpperCase())} fa alzavi quella coppa. Oggi l'hanno portata a lucidare e l'artigiano ha trovato, inciso sotto la base, un nome graffiato con una chiave. È la tua scrittura.`;},[
    {txt:"🙈 «Non so di cosa parli»",ef:{chem:4,morale:3}},{txt:"😎 Chiedo di lasciarlo",ef:{popularity:4,morale:3}}]],
  ["trenta","Trenta candeline.",d=>d.eta===30&&"Trent'anni. Nello spogliatoio trovi una poltrona al posto della panca, una coperta e un cartello: «Riservato». Il capitano ride più di tutti.",[
    {txt:"🛋️ Mi siedo e non mi alzo più",ef:{chem:5,morale:4}},{txt:"🏃 Li sfido tutti sullo scatto",ef:{form:4,fatigue:3}}]],
  ["mille","Un pallone consumato.",d=>(d.p.totalMatches||0)>=200&&`Il magazziniere tiene i conti da sempre: ${d.p.totalMatches} partite. Ti porta il pallone della prima, sgonfio, con una data che non si legge quasi più. «Uno così non lo fanno più», e non si capisce se parla del pallone.`,[
    {txt:"🤗 Lo abbraccio",ef:{morale:6,chem:2}},{txt:"⚽ Lo rigonfio e ci gioco",ef:{form:3,morale:3}}]],
  ["rivale","Un biglietto dal tuo rivale.",d=>!!(d.p.rival&&d.p.rival.name&&(d.p.rival.seasons||0)>=4)&&`${d.p.rival.name}. Dopo ${_stag2594(d.p.rival.seasons||4)} a rincorrervi, ti arriva un pacchetto: la sua maglia e un biglietto, «Senza di te mi sarei annoiato».`,[
    {txt:"👕 Gli mando la mia",ef:{popularity:5,morale:3}},{txt:"✍️ «Non è ancora finita»",ef:{form:4,popularity:2}}]],
  ["scarpe","Una fotografia dal passato.",d=>d.S>=8&&`Riordinando casa, i tuoi hanno trovato una foto: tu bambino, scarpe di due numeri più grandi, pallone sotto il braccio. Sul retro tua madre aveva scritto cosa volevi fare da grande. Avevi ragione tu.`,[
    {txt:"📲 La pubblico",ef:{popularity:5,morale:3}},{txt:"💛 La tengo per me",ef:{morale:7}}]],
  ["scuola_tema","Un tema in classe.",d=>d.S>=5&&(d.p.popularity||0)>=75&&"Una maestra ti gira un tema: «La persona che vorrei conoscere». Tre pagine su di te, un errore di grammatica a riga e una domanda alla fine: «Ma tu hai mai paura prima di tirare?».",[
    {txt:"✉️ Rispondo: «Sempre»",ef:{popularity:4,morale:5}},{txt:"🎒 Li invito all'allenamento",ef:{popularity:5,fatigue:1},scena:"autografi"}]],
  ["tris","Tre partite di fila, tre gol allo stesso avversario.",d=>!!d.g&&d.contro.length>=3&&d.contro.slice(-3).every(m=>(m.goals||0)>0)&&`Hai segnato nelle ultime tre partite contro ${d.o}. Il loro portiere ha scherzato in tv: «Domenica gli chiedo di avvisarmi prima».`,[
    {txt:"😄 Gli mando un messaggio: «Angolo basso»",ef:{popularity:5,morale:2}},{txt:"🤐 Nessun indizio",ef:{form:3}}]],
  /* le stagioni alte: fatti che arrivano solo con una carriera lunga */
  ["caffe","Ormai vi conoscete tutti.",d=>!!d.g&&d.contro.length>=8&&`Contro ${d.o} hai già giocato ${d.contro.length} volte. Il loro magazziniere non saluta più nessuno, ma a te da un po' porta il caffè. «Senza zucchero, giusto?».`,[
    {txt:"☕ Lo bevo con lui",ef:{morale:5}},{txt:"🕵️ «Non è che volete addormentarmi?»",ef:{popularity:3,morale:3}}]],
  ["coro","La curva ha scritto una strofa nuova.",d=>d.golClub>=100&&`Con ${_gol2456(d.golClub)} in questa maglia il vecchio coro non bastava più: la curva ha aggiunto una strofa. Ti hanno mandato l'audio della prova generale, stonatissimo.`,[
    {txt:"🎤 Rispondo cantandola",ef:{popularity:5,morale:4}},{txt:"🎧 La faccio sentire a tutti in pullman",ef:{chem:5,morale:3}}]],
  ["bacheca","La bacheca non si chiude più.",d=>d.trof.length>=5&&`Hai vinto ${d.trof.length} trofei e a casa l'anta della bacheca non si chiude. Il falegname viene a prendere le misure e chiede, serissimo: «La faccio più grande, o si ferma qui?».`,[
    {txt:"📐 «Il doppio»",ef:{form:4,morale:3}},{txt:"🎁 Ne porto uno alla mia prima squadra",ef:{popularity:4,morale:4}}]],
  ["valigia","La valigia della Nazionale.",d=>(d.p.nationalCaps||0)>=30&&`${d.p.nationalCaps} presenze in Nazionale. La maniglia della valigia si è staccata in aeroporto, e l'addetto l'ha riparata con un laccio da scarpini. «Con questo arriva fino alla prossima finale».`,[
    {txt:"🧳 La tengo così",ef:{morale:6}},{txt:"👕 Gli lascio la maglia che ho dentro",ef:{popularity:4,morale:4}}]],
  ["sciarpa","Una sciarpa cucita a mano.",d=>new Set(d.H.map(h=>h&&h.clubId).concat(d.p.club&&d.p.club.id).filter(Boolean)).size>=3&&"Una signora ti aspetta con una sciarpa fatta a mano: ha un pezzo per ogni squadra in cui hai giocato, cuciti in ordine. In fondo ha lasciato un lembo bianco.",[
    {txt:"🧣 La metto subito",ef:{popularity:4,morale:4}},{txt:"✍️ Firmo il lembo bianco",ef:{morale:6}}]],
  ["contratto","La prima firma.",d=>d.S>=9&&"In sede svuotano un archivio e salta fuori la copia del tuo primo contratto. La firma è storta, c'è una macchia di sugo sull'angolo e, a matita, una nota di chi ti prese: «Non perderlo di vista».",[
    {txt:"🖼️ Lo incornicio",ef:{morale:6}},{txt:"🔎 Cerco chi ha scritto quella nota",ef:{morale:4,coachTrust:3}}]],
  ["scatto","Una scommessa persa da altri.",d=>d.eta>=32&&(d.p.stats&&d.p.stats["velocità"]||0)>=70&&"I preparatori avevano scommesso su chi avrebbe vinto il test di velocità di stamattina. Nessuno aveva puntato su di te. Hai vinto tu, e la cassa intera è sul tuo asciugamano.",[
    {txt:"🍕 Pizza per tutti",ef:{chem:5,morale:3}},{txt:"😎 «Rivincita domani»",ef:{form:4,fatigue:2}}]],
  ["radio","Alla radio parlano di te.",d=>d.S>=10&&(d.p.totalGoals||0)>=120&&`In macchina, alla radio, un ascoltatore racconta di aver chiamato il cane come te perché «non sta mai fermo in area». Il conduttore chiede quanti gol hai fatto. «${d.p.totalGoals}», risponde lui. Esatto.`,[
    {txt:"📞 Chiamo in diretta",ef:{popularity:6,morale:3}},{txt:"🐕 Mando una maglia al cane",ef:{popularity:5,morale:4}}]]
].map(([k,txt,f,choices])=>({id:"wi_raro_"+k,raro2594:true,once:true,cat:"raro",txt,choices,cond:p=>{if(_no2594()||(p.impulseSeen||{})["wi_raro_"+k])return false;const d=dati2594(p);return !!(d&&f(d));},f2457:p=>{const d=dati2594(p);return (d&&f(d))||txt;}}));
/* il raro di questa settimana, o niente: prima quelli che esistono solo adesso (l'avversario, l'anniversario, la gara appena giocata) */
/* chi nasce da un avversario o da una gara vive 8 settimane dopo l'ultimo raro; gli altri possono aspettare e ne lasciano passare 16: cosi' bastano per tutta la carriera */
const ORA_2594=["anniversario","bestia","bestia_vinta","vittima","sempre_pari","conto","ritorno","digiuno","voto","trenta","tris","caffe"].map(k=>"wi_raro_"+k);
function raro2594(p,veloce){try{if(_no2594()||!puo2593(p,"raro",{ogni:veloce?16:8,dist:0}).si)return null;const c=RARI_2594.filter(im=>im.cond(p));if(!c.length)return null;
  const o=c.filter(im=>ORA_2594.indexOf(im.id)>=0),q=o.length?o:puo2593(p,"raro",{ogni:veloce?24:16,dist:0}).si?c:[];return !q.length?null:q[Math.abs(hashStr(String(p.name||"x")+"|raro|"+(p.season||1)+"|"+(p.week||1)))%q.length];}catch(_e){return null;}}
if(typeof window!=='undefined'){try{window.__CPM_P2594={RARI:RARI_2594,raro:raro2594,dati:dati2594};}catch(_e){}}
/* ══ [giro 3737 · PO-3964, Antonio 29/12 «aggiungi pure i tifosi o le persone che fermano l'eroe dicendogli che l'hanno preso al fantacalcio»] IL FANTA ══
   Qualcuno ferma l'eroe per strada e gli parla della sua fantasquadra. Ogni battuta nasce da un FATTO VERO (gol, assist, panchina, rientro, gialli, club nuovo,
   digiuno, popolarita'): senza il fatto non esce. Una volta sola in carriera ciascuna, almeno 12 settimane fra una e l'altra (24 con «Vai al prossimo momento»),
   e solo una settimana su tre fra quelle buone, cosi' non arriva a orologeria. Prende il posto della scelta della settimana, non aggiunge finestre.
   Riga: [chiave, testo di scheda, (dati)=>testo|false, scelte, scena|null]. scena = {l:0 cancelli del centro sportivo|1 bar, u:'festa'|'supplica', tx:[titolo,riga]}:
   si apre con la PRIMA scelta (AMB2576.fanta, src/16). MAI la parola «fantacalcio»: e' un marchio registrato; qui si dice «il fanta», «fantasquadra», «asta».
   Rosso window.__CPM_NO_G3737. Guardiano npm run fanta-3737. */
const _no3737=()=>{try{return !_g2593()||(typeof window!=="undefined"&&!!window.__CPM_NO_G3737);}catch(_e){return false;}};
function dati3737(p){try{
  if(p.injured||p.contractExpired||(p.week||1)<2)return null;
  const S=p.season||1,W=p.week||1,ora=absW154(p),pro=(p.proStatus||"u18")==="pro",dt=m=>ora-(((m.season||1)-1)*38+(m.week||1));
  const T=(p.matchHistory||[]).filter(m=>m&&m.opponent&&!m.cup&&!m.euro&&!m.national&&(m.season||1)===S);/* il fanta conta solo il campionato */
  const mh=T.filter(m=>m.rating!=null&&!m.injured),u=mh[mh.length-1]||null,f=u&&dt(u)>=0&&dt(u)<=2?u:null;let secco=0;for(let i=mh.length-1;i>=0&&!(mh[i].goals>0);i--)secco++;
  const g=(p.calendar||[]).find(m=>m&&m.week===W&&!m.played&&m.type!=="national"&&m.opponentName)||null,a=typeof arrivoClub409==="function"?arrivoClub409(p):null,H=p.history||[];
  const nuovo=a&&a.w?ora-((a.s-1)*38+a.w):-1,ex=nuovo>=0&&nuovo<=10?[...H].reverse().find(h=>h&&h.club&&h.clubId&&h.clubId!==(p.club&&p.club.id)):null;
  return{p,S,W,pro,mh,f,secco,g,ex,pop:p.popularity||0,gol:mh.reduce((n,m)=>n+(m.goals||0),0),att:!/portiere|difens|terzin/i.test(p.position||"Attaccante"),nome:String(p.name||"").trim().split(/\s+/).pop()};}catch(_e){return null;}}
const FANTA_3737=[
  ["doppietta","Qualcuno ti aveva messo capitano.",d=>!!d.f&&(d.f.goals||0)>=2&&`Ai cancelli del centro sportivo un uomo ti corre incontro col telefono in mano. «Ti avevo messo capitano! ${d.f.goals===2?"Due gol":d.f.goals===3?"Tre gol":"Una valanga di gol"} contro ${d.f.opponent}, e la fascia vale doppio. Sono primo in classifica: l'ultima volta andavo alle elementari».`,[
    {txt:"📱 «Fammi vedere la squadra»",ef:{morale:4,popularity:2}},{txt:"😄 «Il capitano lo offre, il caffè»",ef:{morale:3,popularity:2}}],{l:0,u:"festa",tx:["Capitano due volte","Nella sua squadra la fascia è tua. Non si discute."]}],
  ["gol","Un tuo gol ha deciso una cena di famiglia.",d=>!!d.f&&d.f.goals===1&&`Davanti al bar un tizio posa il cornetto e ti ferma. «Il tuo gol contro ${d.f.opponent}! Ho vinto di mezzo punto contro mio cognato. Mezzo punto! Domenica veniva a pranzo, ha detto che ha la febbre».`,[
    {txt:"📱 «Fammi vedere la squadra»",ef:{morale:4,popularity:1}},{txt:"😂 «Salutami tuo cognato»",ef:{morale:4}}],{l:1,u:"festa",tx:["Mezzo punto","Il cognato ha chiesto di rifare i conti. Due volte."]}],
  ["assist","Al fanta anche l'assist fa punti.",d=>!!d.f&&!(d.f.goals>0)&&(d.f.assists||0)>0&&`Dal barbiere, col rasoio a mezz'aria. «Bellissimo l'assist contro ${d.f.opponent}, dico davvero. Però vale uno. Se tiravi tu e segnavi, valeva tre. Io non voglio insegnarti il mestiere». Il rasoio è ancora lì.`,[
    {txt:"🤝 «Il compagno era messo meglio»",ef:{chem:4,morale:1}},{txt:"✂️ «La prossima tiro. Ora finisci, piano»",ef:{form:2,morale:2}}],null],
  ["panchina","Ti avevano schierato titolare.",d=>!!d.f&&d.f.minutesPlayed!=null&&d.f.minutesPlayed>0&&d.f.minutesPlayed<=30&&!(d.f.goals>0)&&`Al bar, uno col caffè ormai freddo. «${_pl2456(d.f.minutesPlayed,"minuto","minuti")} contro ${d.f.opponent}. Io ti avevo schierato titolare! In panchina avevo uno che ha fatto doppietta. Dillo al mister, che qui c'è gente che ci mette il cuore».`,[
    {txt:"🙏 «Tienimi. Il posto me lo riprendo»",ef:{form:3,morale:1}},{txt:"🪑 «In panchina ci siamo stati in due»",ef:{morale:3}}],{l:1,u:"supplica",tx:["Titolare, almeno per lui","Non ti toglie nemmeno se glielo chiede il mister."]}],
  ["rientro","Qualcuno ti ha aspettato per tutto l'infortunio.",d=>d.pro&&(d.p.returnPenaltyWeeks||0)>0&&"Ai cancelli del centro sportivo un signore ti guarda la gamba, prima ancora della faccia. «Allora cammini! Ti ho tenuto in rosa tutto questo tempo. Gli altri mi scrivevano: taglialo. Io ho cambiato il portiere, ma te no».",[
    {txt:"💚 «Adesso ti ripago»",ef:{morale:4,form:1}},{txt:"🦵 «Fidati, la gamba è nuova»",ef:{morale:3,popularity:1}}],null],
  ["diffidato","Un giallo di troppo e salta tutto.",d=>d.pro&&(d.p.yellAccum||0)===4&&!d.p.isSuspended&&"Ai cancelli del centro sportivo un ragazzo ti sbarra la strada, la mano sul cuore. «Sei diffidato. Se prendi un altro giallo salti la gara dopo, e io quella settimana ho la finale di lega. Ti prego: se perdi palla, lasciala. È solo una palla».",[
    {txt:"🧘 «Ci provo, giuro»",ef:{morale:2,coachTrust:1}},{txt:"😤 «Una palla non è mai solo una palla»",ef:{form:3}}],{l:0,u:"supplica",tx:["Un favore personale","Nessuno aveva mai pregato così per un cartellino non preso."]}],
  ["squalifica","Al fanta il rosso pesa anche la domenica dopo.",d=>d.pro&&!!d.p.isSuspended&&"Alla cassa del supermercato quello dietro di te sospira forte, finché non ti giri. «Il cartellino me lo sono tolto dal voto. Ma domenica non ci sei, e io in attacco ho solo te. Gioco in dieci». Sul nastro ha una pizza surgelata. Una sola.",[
    {txt:"🍕 Gli pago la spesa",ef:{popularity:3,morale:2}},{txt:"🙇 «Hai ragione, ho sbagliato io»",ef:{morale:1,coachTrust:2}}],null],
  ["exclub","Un tifoso nuovo, una famiglia divisa.",d=>d.pro&&!!d.ex&&`Ai cancelli del centro sportivo un uomo abbassa la voce. «Ti ho in squadra da quando avevi la maglia ${d.ex.club}. Mia moglie tifa per loro. Adesso, a ogni tuo gol, io esulto in balcone e lei cambia stanza».`,[
    {txt:"📱 «Fammi vedere la squadra»",ef:{morale:3,popularity:2}},{txt:"💐 «Portale dei fiori da parte mia»",ef:{popularity:4}}],null],
  ["digiuno","Ti hanno pagato caro, e non segni.",d=>d.pro&&d.att&&!!d.f&&d.secco>=5&&`Al bar un padre ti mostra il telefono come fosse una multa. «Ti ho pagato metà del budget. Non segni da ${d.secco} partite. Mia figlia ha preso un difensore a uno e mi sta davanti di nove punti. Ha otto anni».`,[
    {txt:"⚽ «Dille di godersela finché dura»",ef:{form:4}},{txt:"😅 «Consigliami il difensore»",ef:{morale:4}}],null],
  ["avversario","Un tifoso dell'altra squadra con un problema.",d=>d.pro&&d.pop>=45&&!!d.g&&d.gol>0&&`Dal benzinaio, uno con la sciarpa ${d.g.opponentName} al collo. «Questa settimana ci affronti, e io ti ho in squadra. Ho fatto i conti: devi segnare, ma dovete perdere tre a uno. Si può fare?».`,[
    {txt:"😏 «La prima parte te la garantisco»",ef:{form:3,popularity:1}},{txt:"⛽ «Fai il pieno, ne hai di strada»",ef:{morale:3,popularity:1}}],null],
  ["asta","Tutti i soldi su di te.",d=>d.pro&&d.pop>=80&&d.W<=8&&"Ai cancelli del centro sportivo un uomo ti stringe la mano e non la molla. «All'asta ho speso trecento crediti per te. Con quello che restava ho preso dieci giocatori da uno. Due credo si siano ritirati. Quindi, senza fretta: conto su di te».",[
    {txt:"📱 «Fammi vedere gli altri dieci»",ef:{morale:4,popularity:1}},{txt:"💪 «Trecento? Ti è andata bene»",ef:{form:3,popularity:1}}],null],
  ["ultimo","Sei stato la sua ultima scelta.",d=>d.pro&&d.pop<35&&"Al bar un ragazzo ti fissa, poi controlla il telefono, poi ti fissa ancora. «Sei tu! Ti ho preso per ultimo, a un credito. Mi mancava un nome per chiudere la rosa». Se ne accorge da solo. «Cioè. Ci credevo solo io».",[
    {txt:"📱 «Un credito? Fammi vedere»",ef:{morale:2,form:2}},{txt:"📈 «L'anno prossimo costo di più»",ef:{form:3}}],null],
  ["primavera","Uno che ti ha cercato nella lista.",d=>!d.pro&&d.gol>=3&&`Il signore che apre il campo della Primavera scorre il telefono con un dito solo. «Volevo prenderti al fanta, ma nella lista non ci sei. Ho cercato pure per cognome: esce un ${d.nome} che fa il portiere, e ha quarant'anni». Ti dà una pacca. «Sbrigati ad arrivarci».`,[
    {txt:"✍️ «Tienimi un posto»",ef:{morale:3,form:1}},{txt:"🧤 «Prendi l'altro, è esperto»",ef:{morale:4}}],null],
  ["vicina","La vicina di casa ha un metodo tutto suo.",d=>d.pro&&d.att&&d.S>=2&&d.pop>=40&&d.gol>0&&"La vicina bussa con una torta di mele. «Ho fatto la squadra con le amiche del burraco. Tu mi stai simpatico, allora ti ho messo in porta: così ti stanchi meno». È seconda in classifica. Nessuno sa spiegare come.",[
    {txt:"🍰 La ringrazio e taglio la torta",ef:{morale:4}},{txt:"🧤 «In porta sono fortissimo»",ef:{morale:3,popularity:1}}],null]
].map(([k,txt,f,choices,sc])=>({id:"wi_fanta_"+k,fanta3737:true,once:true,cat:"fanta",txt,choices,sc3737:sc,cond:p=>{if(_no3737()||(p.impulseSeen||{})["wi_fanta_"+k])return false;const d=dati3737(p);return !!(d&&f(d));},f2457:p=>{const d=dati3737(p);return (d&&f(d))||txt;}}));
/* la persona del fanta di questa settimana, o nessuno: prima chi parla della gara appena giocata o di un fatto che dura poco (l'elenco e' in quest'ordine) */
const ORA_3737=["doppietta","gol","assist","panchina","rientro","diffidato","squalifica","exclub","digiuno","asta"].map(k=>"wi_fanta_"+k);
function fanta3737(p,veloce){try{if(_no3737()||!puo2593(p,"fanta",{ogni:veloce?24:12,dist:0}).si)return null;const h=Math.abs(hashStr(String(p.name||"x")+"|fanta|"+(p.season||1)+"|"+(p.week||1)));if(h%3)return null;
  const c=FANTA_3737.filter(im=>im.cond(p));if(!c.length)return null;const o=c.filter(im=>ORA_3737.indexOf(im.id)>=0),q=o.length?o:c;return q[(h/3|0)%q.length];}catch(_e){return null;}}
if(typeof window!=='undefined'){try{window.__CPM_P3737={FANTA:FANTA_3737,fanta:fanta3737,dati:dati3737};}catch(_e){}}
/* ══ [giro 2595 · PO-2822] LE PRIME VOLTE ══ gli eventi rari arrivano dalla terza stagione; chi comincia ha le sue «prime»: prime quattro
   stagioni, Primavera compresa, una volta sola, al massimo una ogni 5 settimane (la busta paga anche dopo 3; 14 con «Vai al prossimo momento»). Prendono il posto della
   scelta della settimana, non aggiungono finestre. Il fatto e' la PRIMA gara che lo mostra, e vale cinque settimane: in un salvataggio vecchio non
   esce niente che sia gia' passato, e due prime volte vicine escono tutte e due. In ordine d'importanza. Rosso window.__CPM_NO_G2595. Guardiano prime-2595. */
const _no2595=()=>{try{return !_g2593()||(typeof window!=="undefined"&&!!window.__CPM_NO_G2595);}catch(_e){return false;}};
function dati2595(p){try{
  if((p.season||1)>4||p.injured||p.contractExpired)return null;
  const S=p.season||1,W=p.week||1,cid=p.club&&p.club.id,pro=(p.proStatus||"u18")==="pro",pos=m=>((m.season||1)-1)*38+(m.week||1),ora=(S-1)*38+W;
  const mh=(p.matchHistory||[]).filter(m=>m&&m.rating!=null&&!m.injured&&!m.national&&m.opponent),fresca=m=>!!m&&ora-pos(m)<=5&&ora>=pos(m),scarto=m=>Math.abs((m.homeScore||0)-(m.awayScore||0));
  const x=(typeof ps153Di912==="function")?ps153Di912(p):{presenze:0,gol:0,ultimaW:0,partite:[]},pu=(x.partite||[]).slice(-1)[0]||null,grandi=!pro&&!!pu&&W-(pu.w||0)<=5&&W>=(pu.w||0);
  const sal=p.primaveraSaluta1135,annoPro=pro&&typeof p.proSeason==="number"&&!(sal&&sal.season===p.proSeason);/* chi sale a stagione in corso ha le due categorie nello stesso elenco: li' non si racconta un debutto che non si sa provare */
  const proM=annoPro&&S===p.proSeason?mh.filter(m=>(m.season||1)===S):[];/* l'elenco delle gare si svuota a ogni stagione: il debutto si legge solo nel primo anno da professionista */
  const D=(p.calendar||[]).filter(m=>m&&m.opponentName&&typeof isDerby==="function"&&isDerby(cid,m.opponentId)).map(m=>m.opponentName);
  const H=p.history||[],intero=(p.totalMatches||0)<=mh.length+(x.presenze||0);/* l'elenco copre tutta la carriera */
  const primo=(f,L)=>{if(!(L?L.length:intero))return null;const m=(L||mh).find(f);return fresca(m)?m:null;};
  return{p,S,W,pro,mh,x,pu:grandi?pu:null,proM,giovane:proM.length>0&&(p.totalMatches||0)>proM.length,/* prima ha giocato in Primavera */D,H,primo,scarto,ris:m=>m.homeScore+"-"+m.awayScore,casaMia:!!(H.length&&H[H.length-1]&&H[H.length-1].clubId===cid)};}catch(_e){return null;}}
const PRIME_2595=[
  ["gol_grandi","Il primo gol fra i grandi.",d=>!!d.pu&&(d.pu.gol||0)>0&&d.x.gol===d.pu.gol&&`Hai segnato con la prima squadra contro ${d.pu.opp}. In Primavera qualcuno ha scritto il tuo nome sulla lavagna, sotto la voce «Traditori». Poi ha aggiunto un cuore.`,[
    {txt:"😂 Firmo la lavagna",ef:{chem:4,morale:3}},{txt:"🥐 Domani la colazione la porto io",ef:{chem:5,morale:1}}]],
  ["gol","Il primo gol della carriera.",d=>{const u=!(d.x.gol>0)&&d.primo(m=>(m.goals||0)>0);return !!u&&`Il primo gol non si scorda: ${d.ris(u)} contro ${u.opponent}. Il magazziniere ha nascosto quel pallone nell'armadio delle scope, con sopra un foglio: «Non gonfiare, non lavare, non toccare».`;},[
    {txt:"🏠 Lo porto a casa stasera",ef:{morale:6}},{txt:"✍️ Lo faccio firmare a tutta la squadra",ef:{chem:5,morale:2}}]],
  ["grandi","La prima volta in campo con i grandi.",d=>!!d.pu&&d.x.presenze===1&&`Entrato al ${d.pu.entrata}' contro ${d.pu.opp}. Il fisioterapista della prima squadra ti ha chiamato col nome giusto. A quello prima di te sono serviti due mesi.`,[
    {txt:"🧦 Tengo i calzettoni di quella sera",ef:{morale:5}},{txt:"🙏 Ringrazio il mister della Primavera",ef:{coachTrust:4,morale:2}}]],
  ["debutto_pro","La prima partita da professionista.",d=>{const u=d.giovane&&d.primo(()=>true,d.proM);return !!u&&`Prima partita da professionista: ${d.ris(u)} contro ${u.opponent}. Nel borsone hai trovato la distinta della gara, piegata in quattro. Il tuo nome è sottolineato due volte.`;},[
    {txt:"🖼️ La appendo in camera",ef:{morale:5}},{txt:"👟 La infilo nella scarpa, porta fortuna",ef:{form:3,morale:1}}]],
  ["gol_pro","Il primo gol da professionista.",d=>{const u=d.giovane&&d.primo(m=>(m.goals||0)>0,d.proM);return !!u&&`Gol contro ${u.opponent}, il primo da professionista. Lo speaker ha sbagliato l'accento del tuo cognome e adesso chiede scusa: vuole sapere come si dice, per la prossima.`;},[
    {txt:"🎙️ Glielo registro io, sillaba per sillaba",ef:{popularity:4,morale:3}},{txt:"😄 «Sbagliato porta bene, lascialo così»",ef:{form:2,popularity:3}}]],
  ["derby","Il primo derby.",d=>{const v=m=>d.D.indexOf(m.opponent)>=0,u=d.primo(v)||(d.giovane&&d.primo(v,d.proM)),k=u&&d.giovane?" da professionista":"";return !!u&&(u.won?`Primo derby${k}, prima vittoria: ${d.ris(u)} contro ${u.opponent}. Il panettiere sotto casa ha messo in vetrina un cartello: «Oggi i loro tifosi pagano doppio».`:u.drew?`Il primo derby${k} è finito ${d.ris(u)}. Al bar metà dei clienti dice che lo avete vinto, l'altra metà che lo avete perso. Vogliono la tua versione.`:`Il primo derby${k} è andato male: ${d.ris(u)} contro ${u.opponent}. Il vicino di casa, che tifa per loro, ti ha lasciato una fetta di torta sullo zerbino.`);},[
    {txt:"😏 Ci passo davanti a testa alta",ef:{popularity:3,morale:3}},{txt:"📅 Segno in rosso il prossimo",ef:{form:4}}]],
  ["doppietta","La prima doppietta.",d=>{const u=d.primo(m=>(m.goals||0)>=2);return !!u&&d.mh.find(m=>(m.goals||0)>0)!==u&&`${u.goals===2?"Due":u.goals===3?"Tre":u.goals} gol nella stessa partita, contro ${u.opponent}: non ti era mai successo. Il portiere titolare ti aspetta in mezzo alla porta coi guanti già allacciati: «Con me non ci riesci».`;},[
    {txt:"🥅 Accetto la sfida",ef:{form:4,fatigue:3}},{txt:"🍕 Chi perde paga la pizza a tutti",ef:{chem:5,morale:1}}]],
  ["decisivo","Il primo gol che vale la vittoria.",d=>{const u=d.primo(m=>m.won&&(m.goals||0)>0&&d.scarto(m)===1);return !!u&&d.mh.find(m=>(m.goals||0)>0)!==u&&`${d.ris(u)} contro ${u.opponent}: senza il tuo gol non si vinceva. L'autista del pullman, che non parla mai, ti ha indicato il posto davanti: «Oggi stai qui».`;},[
    {txt:"🚌 Mi siedo davanti",ef:{morale:5}},{txt:"👥 «Ci stiamo tutti», e resto in fondo",ef:{chem:5}}]],
  ["assist","Il primo assist.",d=>{const u=!(d.x.assist>0)&&d.primo(m=>(m.assists||0)>0);return !!u&&`Primo assist della carriera, contro ${u.opponent}. Il compagno che ha segnato ti ha mandato il video sette volte. In tutti e sette ha tagliato via te.`;},[
    {txt:"😂 Gli rimando la versione intera",ef:{chem:4,morale:2}},{txt:"🎯 «La prossima la metti tu a me»",ef:{chem:2,form:3}}]],
  ["striscia","Tre partite di fila in gol.",d=>d.mh.length>3&&d.primo(m=>m===d.mh[d.mh.length-1],d.mh)&&d.mh.slice(-3).every(m=>(m.goals||0)>0&&(m.season||1)===d.S)&&!(d.mh[d.mh.length-4].goals>0)&&`Tre partite di fila in gol. Da tre settimane il massaggiatore ti versa il caffè con la mano sinistra: dice che è per quello, e che guai a chi gliela tocca.`,[
    {txt:"☕ Lo bevo tutto, anche freddo",ef:{form:4}},{txt:"🤝 «Allora da oggi sinistra per tutti»",ef:{chem:4,morale:2}}]],
  ["batosta","La prima batosta.",d=>{const u=d.primo(m=>!m.won&&!m.drew&&d.scarto(m)>=3);return !!u&&`${d.ris(u)} contro ${u.opponent}: la prima batosta vera. Negli spogliatoi non parlava nessuno. Il custode ha lasciato accese le luci del campo: «Se qualcuno vuole restare, io ho tempo».`;},[
    {txt:"💡 Resto fino a quando le spegne lui",ef:{form:4,fatigue:4}},{txt:"🏠 Porto via tutti: domani è un altro giorno",ef:{chem:4,morale:3}}]],
  ["voto","Il primo votone.",d=>{const u=d.mh.length>=4&&d.primo(m=>(+m.rating||0)>=8);return !!u&&`${String(u.rating).replace(".",",")} in pagella contro ${u.opponent}: così alto mai. A casa hanno ritagliato il giornale e l'hanno messo sul frigo, sopra la tua ultima pagella di scuola. Quella non era così bella.`;},[
    {txt:"📸 Una foto alle due pagelle insieme",ef:{popularity:4,morale:3}},{txt:"🧲 Faccio posto per la prossima",ef:{form:3,morale:2}}]],
  ["anno","Un anno dopo.",d=>d.S===2&&d.W>=8&&d.W<=20&&d.casaMia&&`Un anno fa chiedevi dov'era la mensa. Stamattina un nuovo arrivato, col vassoio in mano, l'ha chiesto a te. E voleva sapere anche quale sedia non si tocca.`,[
    {txt:"🪑 Gli dico la verità",ef:{chem:4,morale:2}},{txt:"😈 Gli indico quella del capitano",ef:{morale:5,chem:1}}]],
].map(([k,txt,f,choices])=>({id:"wi_prima_"+k,prima2595:true,once:true,cat:"prima",txt,choices,cond:p=>{if(_no2595()||(p.impulseSeen||{})["wi_prima_"+k])return false;const d=dati2595(p);return !!(d&&f(d));},f2457:p=>{const d=dati2595(p);return (d&&f(d))||txt;}}));
function prima2595(p,veloce){try{if(_no2595()||(p.season||1)>4||!puo2593(p,"prima",{ogni:veloce?14:3,dist:0}).si)return null;
  const b=(p.week||1)>=4&&!(p.impulseSeen||{}).wi_es_busta&&WEEKLY_IMPULSES.find(im=>im.id==="wi_es_busta"&&im.cond(p));/* la prima busta paga c'era gia', ma usciva solo se la pescava il caso entro la sesta settimana */
  return b||(!puo2593(p,"prima",{ogni:veloce?14:5,dist:0}).si?null:PRIME_2595.find(im=>im.cond(p)))||null;}catch(_e){return null;}}
if(typeof window!=='undefined'){try{window.__CPM_P2595={PRIME:PRIME_2595,prima:prima2595,dati:dati2595};}catch(_e){}}
/* ══ [giri 4059-4061 · PO-4286-4288, Antonio 31/12 «deve essere bello anche vivere l'anno in cadetteria, pieno di obiettivi, pieno di storia, di racconto»]
   IL TUO ANNO IN LEGA B ══ il primo anno da professionista in una seconda divisione (LEAGUE_PAIRS[i][1]) e' un racconto solo: cinque traguardi letti dai
   fatti (gare, voti, classifica), capitoli al posto della scelta della settimana (mai una finestra in piu') con le stesse persone che tornano, e un finale
   che dipende da com'e' andata (riga e quaderno a fine stagione, src/16; carta in «Tu» e riga in Adesso, src/17). Una volta per carriera.
   Memoria facoltativa p.b4059={s,w,cl,vet:{n,eta},ob:{gol,occhi,grande,fila}}: un salvataggio vecchio la prende dalla settimana in cui si trova.
   Le scelte fatte stanno gia' in p.impMem (wi_b_*). Il sogno viene dalla Primavera: p.sogno4051 {id,p:{compagno}}, facoltativo.
   Dalla seconda divisione non si retrocede: qui non si parla mai di salvezza. Nessun testo promette offerte. Rosso window.__CPM_NO_G4059. Guardiano annob-4059. */
const _no4059=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G4059;}catch(_e){return false;}};
const _coppia4059=(lg)=>LEAGUE_PAIRS.find(c=>c[1]===lg)||null;
const SOGNI_4059={squadra:"Giocare nella squadra per cui tifo da bambino",nazionale:"Sentire l'inno con la maglia della Nazionale",famiglia:"Comprare una casa ai miei",gol:"Segnare davanti a uno stadio pieno"};
const PROMESSE_4059=["Quest'anno saliamo","Quest'anno si accorgono di me","Quest'anno i gol li faccio io"],PATTI_4059=["Capelli biondi per tutti","Tutti a piedi fino al mare","Una cena cucinata da te"];
const META_4059={gol:12,occhi:8,voto:7.5,fila:3};
/* vale per quest'anno? prima stagione in seconda divisione, entro i primi tre anni da professionista */
function vale4059(p){try{if(_no4059()||!p||(p.proStatus||"u18")!=="pro"||!p.club||p.contractExpired||!_coppia4059(p.club.lg))return false;const S=p.season||1;
  if(p.b4059)return p.b4059.s===S;const s0=p.proSeason;if(typeof s0!=="number"||S<s0||S-s0>2)return false;
  return !(p.history||[]).some(h=>h&&!h.youthHalf323&&h.season>=s0&&h.season<S&&_coppia4059(h.league));}catch(_e){return false;}}
function vet4059(club,S){try{let m=null;(generateTeamRoster(club,S)||[]).forEach((q,i)=>{if(!q||!q.name||q.name==="Compagno")return;const e=etaRosa437(club,S,i)||0;if(!m||e>m.eta)m={n:q.name,eta:e};});return m;}catch(_e){return null;}}
let _mem4059=[null,null];
function anno4059(p){if(_mem4059[0]===p)return _mem4059[1];let d=null;try{d=_anno4059(p);}catch(_e){d=null;}_mem4059=[p,d];return d;}
function _anno4059(p){
  if(!vale4059(p))return null;const S=p.season||1,W=p.week||1,b=p.b4059||{},c=_coppia4059(p.club.lg),cid=p.club.id||p.club.n,cn=p.club.n||p.club.name,sal=p.primaveraSaluta1135;
  const da=sal&&sal.season===S&&p.proSeason===S?b.w||W:0/* chi sale a stagione in corso: le gare di prima erano in Primavera */;
  const T=(p.matchHistory||[]).filter(m=>m&&!m.national&&(m.season||1)===S&&(m.week||1)>=da&&giocata2488(m)&&!m.injured),L=T.filter(m=>!m.cup&&!m.euro),st=ordinaClassifica259(p.standings||[],(x,y)=>(y.pts||0)-(x.pts||0)),i=st.findIndex(r=>r&&r.id===cid),io=st[i]||null;
  const coda=(A,f)=>{let n=0;for(let k=A.length-1;k>=0&&f(A[k]);k--)n++;return n;},tot=(k)=>T.reduce((a,m)=>a+(m[k]|0),0),giocate=(io&&io.played)|0,terza=st[2]||null;
  const lega=(p.calendar||[]).filter(m=>m&&(!m.type||m.type==="league")),gara=lega.find(m=>m.week===W&&!m.played)||null,ga=gara?st.findIndex(r=>r&&r.id===gara.opponentId):-1,ob=b.ob||{};
  let mx=0,q=0;L.forEach(m=>{q=m.won?q+1:0;mx=Math.max(mx,q);});const tre=giocate>=5?st.slice(0,3).filter(r=>r.id!==cid).map(r=>r.n||r.name):[],bt=L.find(m=>m.won&&tre.indexOf(m.opponent)>=0);
  const vt=T.filter(m=>typeof m.rating==="number"),occhi=vt.filter(m=>m.rating>=META_4059.voto).length,im=p.impMem||{},sc=(k)=>{const o=im["wi_b_"+k];return o&&o.s===S&&o.c>=0?o.c:-1;},sg=p.sogno4051&&SOGNI_4059[p.sogno4051.id]?p.sogno4051:null;
  const d={S,W,lg:c[1],su:c[0],cn,vet:b.vet||vet4059(p.club,S)||{n:"Il più anziano",eta:0},pos:i>=0?i+1:0,giocate,resta:lega.filter(m=>!m.played).length,dal3:i>2&&terza?Math.max(0,(terza.pts||0)-(io.pts||0)):0,
    gol:tot("goals"),ass:tot("assists"),gare:T.length,ul:T[T.length-1]||null,media:vt.length?vt.reduce((a,m)=>a+m.rating,0)/vt.length:null,nv:vt.length,occhi,vinte:coda(L,m=>m.won),perse:coda(L,m=>!m.won&&!m.drew),secco:coda(T,m=>!(m.goals>0)),mx,
    gara:gara?{n:gara.opponentName,casa:!!gara.isHome,pos:ga+1}:null,grande:ob.grande||(bt&&bt.opponent)||null,ob,sc,sogno:sg?{id:sg.id,t:sg.id==="squadra"&&p.dreamClub&&p.dreamClub.id===cid?"Giocare in prima squadra dove tifo da bambino":SOGNI_4059[sg.id],chi:(sg.p&&sg.p.compagno)||null}:null,visto:(k)=>!!((im["wi_b_"+k]||{}).s===S)};
  d.traguardi=[{k:"promo",l:"Finire nei primi tre e salire in "+d.su,ora:!d.pos||!giocate?"Il campionato deve ancora partire":d.pos<=3?"Adesso siete "+_al2456(d.pos):"Adesso siete "+_al2456(d.pos)+(d.dal3?", a "+_pt2458(d.dal3)+" dal terzo":", a pari punti col terzo"),fatto:false,q:d.pos?Math.max(0,1-Math.max(0,d.pos-3)/Math.max(1,st.length-3)):0},
    {k:"gol",l:META_4059.gol+" fra gol e assist",n:Math.min(META_4059.gol,d.gol+d.ass),su:META_4059.gol,fatto:!!ob.gol||d.gol+d.ass>=META_4059.gol},
    {k:"occhi",l:_M2458(_n2631(META_4059.occhi))+" partite da 7,5 in su, sotto gli occhi della "+d.su,n:Math.min(META_4059.occhi,occhi),su:META_4059.occhi,fatto:!!ob.occhi||occhi>=META_4059.occhi},
    {k:"grande",l:"Battere una delle prime tre",ora:d.grande?"Battuta: "+d.grande:giocate<5?"La classifica si sta formando":null,fatto:!!d.grande},
    {k:"fila",l:"Tre vittorie di fila in campionato",n:ob.fila?3:Math.min(3,Math.max(d.vinte,mx>=3?3:0)),su:3,fatto:!!ob.fila||mx>=3}];
  d.fatti=d.traguardi.filter(t=>t.fatto).length;return d;}
/* un passo dopo ogni gara: segna i traguardi raggiunti (una volta) e chi e' il compagno piu' grande; chi riprende un salvataggio trova gia' segnati quelli di prima, senza avvisi */
function passo4059(p){const d=anno4059(p);if(!d)return null;const b=p.b4059,cl=p.club.id||p.club.n,ob={...((b&&b.ob)||{})},nuovi=[];
  d.traguardi.forEach(t=>{if(t.k!=="promo"&&t.fatto&&!ob[t.k]){ob[t.k]=t.k==="grande"?d.grande:d.W;nuovi.push(t);}});if(b&&b.cl===cl&&!nuovi.length)return null;
  const q={...p,b4059:{...(b||{w:d.W}),s:d.S,cl,vet:b&&b.cl===cl&&b.vet?b.vet:vet4059(p.club,d.S),ob}};if(!b||!nuovi.length)return{p:q,msgs:[]};
  q.morale=clamp((p.morale||60)+4*nuovi.length,0,100);q.form=clamp((p.form||60)+2*nuovi.length,30,95);
  q.diary=capDiary([...(p.diary||[]),...nuovi.map((t,i)=>({season:d.S,week:d.W,type:"milestone",e:"📓",headline:"Il tuo anno in "+d.lg+": "+t.l,body:t.k==="grande"?"Battuta: "+d.grande+".":"Traguardo raggiunto. Ora sono "+(d.fatti-nuovi.length+i+1)+" su 5.",color:"#c9a227"}))]);
  return{p:q,msgs:nuovi.map((t,i)=>"📓 Traguardo dell'anno: "+t.l+". Sei a "+(d.fatti-nuovi.length+i+1)+" su 5")};}
const _promessa4059=(d)=>{const c=d.sc("quaderno");return c>=0?PROMESSE_4059[c]:null;};
const CAPITOLI_4059=[/* [chiave, prima settimana, ultima, titolo, testo o false, scelte] ; ! davanti = va raccontato comunque */
  ["!arrivo",1,6,"Il primo giorno tra i grandi.",d=>`Primo allenamento in ${d.lg}. ${d.vet.n}${d.vet.eta>=30?`, ${d.vet.eta} anni,`:""} guarda i tuoi scarpini puliti e ti lancia una spazzola: «Qui i campi sono pesanti e nessuno ti aspetta. Vedrai che ti piace».`,[
    {txt:"🥾 Pulisco anche i suoi",ef:{chem:5,morale:1}},{txt:"😏 «Tra un'ora saranno neri»",ef:{form:3,morale:2}}]],
  ["!quaderno",2,12,"Un quaderno nuovo.",d=>`${d.sogno?`In Primavera l'avevi detto${d.sogno.chi?" a "+d.sogno.chi:" piano, a luci spente"}: «${d.sogno.t}».`:`Il sogno ce l'hai da sempre: arrivare in ${d.su}.`} Stasera apri un quaderno nuovo. La prima riga è la promessa di quest'anno, e a fine stagione la rileggi.`,[
    {txt:"📓 «Quest'anno saliamo»",ef:{chem:4,morale:1}},{txt:"📓 «Quest'anno si accorgono di me»",ef:{form:3,popularity:1}},{txt:"📓 «Quest'anno i gol li faccio io»",ef:{form:4}}]],
  ["!vigilia",33,38,"Il quaderno, prima pagina.",d=>{const pr=_promessa4059(d);if(!d.pos||d.resta<1||d.resta>4)return false;const m=d.resta===1?"Manca una partita":"Mancano "+_n2631(d.resta)+" partite";
    return `${m}. ${d.pos<=3?`Siete ${_al2456(d.pos)}: oggi si salirebbe.`:d.dal3>3*d.resta?`Siete ${_al2456(d.pos)}: quest'anno non si sale, ma c'è una storia da finire bene.`:`Siete ${_al2456(d.pos)}, ${d.dal3?`a ${_pt2458(d.dal3)} dal terzo`:"a pari punti col terzo"}: si può ancora fare.`} ${pr?`Riapri il quaderno. Prima riga: «${pr}».`:"Riapri il borsone e in fondo c'è ancora la spazzola del primo giorno."}`;},[
    {txt:"✍️ Aggiungo una riga",ef:{form:3,morale:2}},{txt:"💡 Spengo la luce e dormo",ef:{fatigue:-4,morale:1}}]],
  ["grande",7,38,"Una delle prime tre.",d=>!!d.gara&&d.giocate>=6&&d.gara.pos>=1&&d.gara.pos<=3&&`Questa settimana ${d.gara.casa?"arriva":"vi aspetta"} ${artClub1426(d.gara.n,"")}, ${_al2456(d.gara.pos)}. In bacheca il mister ha attaccato un foglio con una riga sola: «Durano novanta minuti anche loro».`,[
    {txt:"🖊️ Ci metto la firma sotto",ef:{chem:4,form:1}},{txt:"🎥 Mi riguardo le loro partite",ef:{form:4,fatigue:2}}]],
  ["striscia",4,36,"Il caffè «Promozione».",d=>d.vinte>=3&&`${_M2458(_n2631(d.vinte))} vittorie di fila. Il bar davanti allo stadio ha cambiato nome al caffè: adesso si chiama «Promozione» e costa dieci centesimi in più. Nessuno protesta.`,[
    {txt:"☕ Ne offro uno a tutta la squadra",ef:{chem:4,morale:2}},{txt:"🤐 «Il nome tienilo per maggio»",ef:{coachTrust:3,form:1}}]],
  ["crisi",4,36,"In venti al cancello.",d=>d.perse>=3&&`${_M2458(_n2631(d.perse))} sconfitte di fila. Al cancello vi aspettano in venti. Non urlano, ed è peggio. Il più grosso dice soltanto: «Alla prossima noi ci siamo. E voi?».`,[
    {txt:"🗣️ Mi fermo e gli rispondo io",ef:{popularity:3,morale:1}},{txt:"👥 Vado a chiamare gli altri",ef:{chem:5}}]],
  ["osservatore",4,24,"L'uomo col cappello grigio.",d=>!!d.ul&&d.W-(d.ul.week||0)<=2&&d.ul.rating>=7&&`Voto ${String(Math.round(d.ul.rating*10)/10).replace(".",",")} contro ${d.ul.opponent}. In tribuna c'era un uomo col cappello grigio: non ha mai applaudito, ma a ogni tuo pallone scriveva. ${d.vet.n} ti dà di gomito: «Quello viene dalla ${d.su}».`,[
    {txt:"👀 La prossima volta lo cerco",ef:{form:3,popularity:1}},{txt:"🙈 «Meglio se non lo so»",ef:{morale:3,coachTrust:1}}]],
  ["digiuno",6,34,"Il gol che non arriva.",d=>d.secco>=4&&`${_M2458(_n2631(d.secco))} partite senza un tuo gol. ${d.vet.n} resta in campo con te e mette dieci palloni al limite dell'area: «Qui il gol non arriva da solo. Lo si va a prendere».`,[
    {txt:"🎯 Li calcio tutti e dieci",ef:{form:4,fatigue:3}},{txt:"🧤 «Tu in porta, però»",ef:{chem:4,morale:2}}]],
  ["trasferta",3,16,"La prima trasferta vera.",d=>!!d.gara&&!d.gara.casa&&`Trasferta in casa ${artClub1426(d.gara.n,"di")}. Lo spogliatoio degli ospiti è stretto e ha una lampadina sola. Sul muro qualcuno ha scritto a penna: «Se sei qui, stai andando da qualche parte».`,[
    {txt:"🖊️ Sotto scrivo la data di oggi",ef:{morale:4,form:1}},{txt:"🃏 In pullman gioco a carte con tutti",ef:{chem:4,morale:1}}]],
  ["signora",4,18,"La signora del posto 12.",d=>d.giocate>=2&&`Fuori dal campo ti aspetta una signora con una sciarpa fatta a mano. In tribuna ha il posto 12 da quando c'erano le panche di legno. «Ne ho visti passare tanti. Tu resti o passi?»`,[
    {txt:"🧣 «Intanto mi fermo a parlare»",ef:{popularity:3,morale:2}},{txt:"🔥 «Passo, ma dopo la festa»",ef:{popularity:2,form:2}}]],
  ["casa",7,20,"Una telefonata a casa.",d=>d.pos>0&&d.giocate>=3&&`Telefonata a casa. Sanno già tutto: ${d.pos}° posto in classifica, ${d.gol?_gol2456(d.gol):"ancora nessun gol"}, il freddo che fa la sera. ${d.sogno&&d.sogno.id==="famiglia"?"In tasca hai l'annuncio di una casa col giardino, e non glielo dici. ":""}Poi, piano: «Ma tu, lì, sei contento?».`,[
    {txt:"❤️ «Sì. E non me l'aspettavo»",ef:{morale:5}},{txt:"🎟️ «Venite a vedermi»",ef:{morale:3,form:2}}]],
  ["boa",19,23,"Una promessa insieme.",d=>d.pos>0&&`Metà campionato: siete ${_al2456(d.pos)}${d.pos<=3?", e oggi si salirebbe":d.dal3?`, a ${_pt2458(d.dal3)} dal terzo`:", a pari punti col terzo"}. ${d.vet.n} chiude la porta dello spogliatoio: «Se si sale, cosa facciamo?». Guardano tutti te.`,[
    {txt:"💇 «Capelli biondi per tutti»",ef:{chem:4,morale:2}},{txt:"🌊 «Tutti a piedi fino al mare»",ef:{chem:4,form:1}},{txt:"🍝 «Ai fornelli ci vado io»",ef:{chem:5}}]],
  ["giornale",20,28,"I voti del giornale.",d=>d.nv>=6&&`Il giornale della città dà i voti alla prima metà. Accanto al tuo nome c'è ${String(Math.round(d.media*10)/10).replace(".",",")}: ${d.media>=7?"«Uno così, qui, è di passaggio»":d.media>=6.3?"«Cresce, e non ha ancora fatto vedere tutto»":"«C'è, ma si nasconde»"}.`,[
    {txt:"✂️ Lo ritaglio e lo mando a casa",ef:{morale:4,popularity:1}},{txt:"📌 Lo attacco nell'armadietto",ef:{form:4}}]],
  ["vet2",23,33,"Due parole in macchina.",d=>`${d.vet.n} ti dà un passaggio e davanti a casa tua spegne il motore. «Una promozione non l'ho mai vista da vicino. Campionati davanti ne ho pochi, tu tanti». Poi riaccende: «Non farmi fare discorsi».`,[
    {txt:"🤝 «La vediamo insieme»",ef:{chem:5,morale:1}},{txt:"👂 «Falli, i discorsi»",ef:{morale:4,chem:2}}]],
  ["taccuino",22,34,"Il taccuino del cappello grigio.",d=>d.visto("osservatore")&&`L'uomo col cappello grigio è tornato. Va a prendere un caffè e lascia il taccuino aperto sul sedile: c'è il tuo nome, sottolineato, e accanto un punto interrogativo.`,[
    {txt:"✍️ Cancello il punto interrogativo",ef:{morale:4,popularity:2}},{txt:"⚽ Glielo tolgo in campo",ef:{form:4}}]],
  ["sciarpa",26,35,"Un regalo dal posto 12.",d=>d.visto("signora")&&`La signora del posto 12 ti porta un pacchetto. È una sciarpa uguale alla sua, col tuo nome cucito storto. «Se ve ne andate in ${d.su}, almeno da lassù vi vedo».`,[
    {txt:"🧣 La metto subito, anche col sole",ef:{popularity:3,morale:2}},{txt:"🎁 «La tengo per la festa»",ef:{morale:3,form:2}}]]
].map(([k0,da,a,txt,f,choices])=>{const k=k0.replace("!","");return{id:"wi_b_"+k,annob4059:true,chiave:k0!==k,once:true,cat:"annob",txt,choices,cond:p=>{if((p.impulseSeen||{})["wi_b_"+k]||p.injured)return false;const d=anno4059(p);try{return !!(d&&d.W>=da&&d.W<=Math.min(38,a)&&f(d));}catch(_e){return false;}},f2457:p=>{const d=anno4059(p);try{return (d&&f(d))||txt;}catch(_e){return txt;}}};});
/* l'anno dopo, nelle prime settimane: la stessa storia vista da dove sei arrivato */
const _dopo4059=(p)=>{try{const b=p.b4059,S=p.season||1;if(_no4059()||!b||b.s!==S-1||(p.week||1)>8||!p.club||p.contractExpired||p.injured)return false;const v=(b.vet&&b.vet.n)||"Il più anziano",qui=(p.club.id||p.club.n)===b.cl,su=LEAGUE_PAIRS.some(c=>c[0]===p.club.lg);
  return qui&&su?`Primo allenamento in ${p.club.lg}. ${v} è fermo davanti al cancello e non entra. «Un minuto», dice. «È la prima volta che la vedo da vicino».`:su?`Primo allenamento in ${p.club.lg}, con una maglia nuova. In fondo al borsone c'è una spazzola, e un biglietto di ${v}: «Adesso gli scarpini te li pulisci da solo».`:qui?`Stesso campo, stesso cancello. Il quaderno dell'anno scorso è ancora nel borsone, con una pagina bianca in fondo. ${v} ti lancia la spazzola: «Allora, da dove si ricomincia?».`:false;}catch(_e){return false;}};
CAPITOLI_4059.push({id:"wi_b_dopo",annob4059:true,chiave:true,once:true,cat:"annob",txt:"Un anno dopo.",choices:[{txt:"📓 Apro una pagina nuova",ef:{form:3,morale:2}},{txt:"🥾 Pulisco gli scarpini a tutti",ef:{chem:5}}],cond:p=>!(p.impulseSeen||{}).wi_b_dopo&&!!_dopo4059(p),f2457:p=>_dopo4059(p)||"Un anno dopo."});
/* il capitolo di questa settimana, o nessuno: mai prima di due settimane, cinque con «Vai al prossimo momento» */
function capitolo4059(p,veloce){try{if(_no4059())return null;const c=CAPITOLI_4059.find(x=>x.cond(p));if(!c)return null;return puo2593(p,"annob",{ogni:c.chiave?1:veloce?5:2,dist:0}).si?c:null;}catch(_e){return null;}}
/* il finale: vero per costruzione, si legge dalla stagione appena chiusa (pos = posto finale) */
function finale4059(p,pos){const d=anno4059(p);if(!d||!(pos>0))return null;const su=pos<=3,n=d.fatti+(su?1:0),pr=d.sc("quaderno"),T=d.traguardi.map(t=>t.k==="promo"?{...t,fatto:su,ora:"Avete chiuso "+_al2456(pos)}:t),vera=pr===0?su:pr===1?T[2].fatto:pr===2?T[1].fatto:null,pt=d.sc("boa"),R=[];
  if(pr>=0)R.push({k:"promessa",t:`La prima riga del quaderno: «${PROMESSE_4059[pr]}». ${vera?"Mantenuta.":"Non quest'anno. La riga resta lì, e tu pure."}`});
  R.push({k:"vet",t:su?`${d.vet.n} si è seduto in mezzo al campo quando lo stadio era già vuoto. «Allora è fatta così», ha detto. Era la sua prima promozione.`:pos<=7?`${d.vet.n} ha tolto i lacci agli scarpini senza parlare. Poi ti ha lasciato la spazzola sull'armadietto: «C'eravamo quasi».`:`${d.vet.n} ti ha lasciato la spazzola sull'armadietto, con un biglietto: «Un anno così ti serve più di dieci facili».`});
  if(su&&pt>=0)R.push({k:"patto",t:`«${PATTI_4059[pt]}»: era il patto di metà campionato, e l'avevi scelto tu. Lo spogliatoio non se l'è dimenticato.`});
  if(d.visto("osservatore"))R.push({k:"occhi",t:T[2].fatto?"Sul taccuino dell'uomo col cappello grigio, accanto al tuo nome, il punto interrogativo non c'è più.":"L'uomo col cappello grigio ha chiuso il taccuino. Il punto interrogativo accanto al tuo nome c'è ancora."});
  if(d.visto("signora"))R.push({k:"signora",t:su?`Al posto 12 una signora piangeva e rideva insieme. L'anno prossimo la ${d.su} la guarda da lì.`:"La signora del posto 12 ha già rinnovato l'abbonamento. Stesso posto, stessa sciarpa."});
  R.push({k:"sogno",t:d.sogno?`Il sogno${d.sogno.chi?" che avevi detto a "+d.sogno.chi:" della Primavera"} è ancora quello: «${d.sogno.t}». ${n>=3?"Oggi è più vicino di un anno fa.":"La strada è lunga, e adesso sai com'è fatta."}`:`Il sogno è ancora quello: la ${d.su}. ${n>=3?"Oggi è più vicina di un anno fa.":"La strada è lunga, e adesso sai com'è fatta."}`});
  return{...d,pos,su,n,traguardi:T,righe:R,serie:d.su,titolo:su?"L'anno della promozione":pos<=7?"A un passo":n>=3?"L'anno in cui sei cresciuto":"L'anno della gavetta"};}
if(typeof window!=='undefined'){try{window.__CPM_P4059={CAP:CAPITOLI_4059,cap:capitolo4059,dati:anno4059,passo:passo4059,finale:finale4059,vale:vale4059};}catch(_e){}}
/* ══ [giri 4103-4105 · PO-4330-4332, Antonio 1/1/2027 «quando cambio squadra ci deve essere anche un momento in cui incontro i nuovi compagni, il presidente,
   il direttore sportivo, il mister, mi fanno vedere il centro tecnico di allenamento, mi fanno fare il tour dello stadio, il museo del club»; «scoprire e girare la
   città anche con la famiglia... Incontri con i tifosi»; «Più il club è importante, più fighe sono le cose da vedere. Poi, a prescindere dal club, più la città è
   bella, interessante e i tifosi sono caldi, più c'è da fare vedere»; «devono essere armonici nel gioco, non dobbiamo mettere cose a caso»] L'ARRIVO NEL CLUB NUOVO ══
   Solo testo, nessuna scena 3D nuova: prende il posto della scelta della settimana nelle prime 14 settimane dopo un cambio di club da professionista (timbro
   clubArrivo409, src/06). Firma, visite mediche e presentazione restano come sono: il racconto parte dalla settimana dopo.
   Due scale separate: l'importanza del club (livello2413) decide centro sportivo, stadio e museo; la città (CITTA4103, solo monumenti verificati nel giro 2598,
   sorgente docs/sviluppo/RAPPORTO-giro2598.md) e il calore dei tifosi (clubProfile().passion, src/10) decidono la parte fuori, a prescindere dal club.
   Ogni capitolo nasce da un fatto vero (compagni e mister veri, obiettivo del presidente, stadio, partite giocate); due scelte tornano dopo (casa → dove ti
   fermano i tifosi, risposta al rivale di reparto → come finisce con lui). Prestito, rientro, ritorno in un ex club, estero, eroe solo, in coppia o con un figlio.
   Si ricorda in impMem (come ogni impulso, con la settimana assoluta): vale per QUESTO arrivo, al trasferimento dopo riparte. Nessun bump del salvataggio.
   Con «Vai al prossimo momento» escono solo i due capitoli chiave. Il primo anno in seconda serie ha il suo racconto (4059): qui non entra.
   Il direttore sportivo è la stessa persona del resto del gioco (dsDelClub, giro del DS, src/09) se c'è. Rosso window.__CPM_NO_G4103. Guardiano arrivo-4103. */
const _no4103=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G4103;}catch(_e){return false;}};
/* città vere: [nome, cosa si vede (frase), mare 0/1]. Solo ciò che il giro 2598 ha verificato su una fonte letta; le altre città non si nominano. */
const CITTA4103={
  sal:["Salerno","il castello di Arechi sul colle e il campanile del duomo",1],napoli:["Napoli","Castel Sant'Elmo sulla collina e il Vesuvio dall'altra parte del golfo",1],
  roma:["Roma","il Colosseo e la cupola di San Pietro",0],juve:["Torino","la Mole e, sulla collina, la basilica di Superga",0],gen:["Genova","la Lanterna sul porto",1],
  ven:["Venezia","la basilica della Salute e l'isola di San Giorgio",0],pis:["Pisa","la torre pendente",0],ata:["Bergamo","le mura della Città Alta",0],
  ver:["Verona","la torre dei Lamberti e Castel San Pietro",0],udi:["Udine","il duomo e il castello sul colle",0],par:["Parma","il duomo e il battistero",0],
  mod:["Modena","la Ghirlandina",0],cre:["Cremona","il Torrazzo",0],lec:["Lecce","il duomo",0],lec2:["Como","il duomo e il lago",0],
  bres:["Brescia","il Duomo Nuovo e il castello",0],sdt:["Bolzano","il duomo, con le montagne tutto intorno",0],ces:["Cesena","la rocca",0],cit:["Cittadella","le mura",0],
  bol:["Bologna","le Due Torri e, sul colle, San Luca",0],milan:["Milano","il Duomo",0],fio:["Firenze","il Duomo",0],pal:["Palermo","San Giovanni degli Eremiti e il Monte Pellegrino",1],
  cag:["Cagliari",null,1],bar2:["Bari",null,1],spe:["La Spezia","il castello San Giorgio",1],cos:["Cosenza","il castello",0],
  che:["Londra","il Big Ben, il London Eye e St Paul",0],mcy:["Manchester","il municipio",0],liv:["Liverpool","il Royal Liver Building sul porto",0],
  new:["Newcastle","il Tyne Bridge e il castello",0],rma:["Madrid","l'edificio Metrópolis e la cattedrale dell'Almudena",0],bar:["Barcellona","la Sagrada Família e il Montjuïc",1],
  sev:["Siviglia","la Giralda",0],val:["Valencia","il Miguelete",1],ath:["Bilbao","il ponte Zubizuri",0],psg:["Parigi","il Sacré-Cœur e gli Invalides",0],
  marse:["Marsiglia","Notre-Dame de la Garde sulla collina",1],lyon:["Lione","la basilica di Fourvière",0],mon:["Monaco","il palazzo del Principe",1],
  nice:["Nizza","la cattedrale con la cupola di tegole colorate",1],bay:["Monaco di Baviera","la Frauenkirche",0],bvb:["Dortmund","la torre con la U e San Reinoldo",0],
  bsc:["Berlino","la torre della televisione e il Reichstag",0],kol:["Colonia","il duomo",0],hbu:["Amburgo","la chiesa di San Michele",0],
  ben:["Lisbona","il ponte 25 de Abril e il castello",0],por:["Porto","la torre dei Clérigos e il ponte Dom Luís",0],ajax:["Amsterdam","la Westerkerk e il mulino De Gooyer",0],
  feye:["Rotterdam","il ponte Erasmus",0],gal:["Istanbul","la torre di Galata e la Süleymaniye",0]};
const _h4103=(p,k,n)=>Math.abs(hashStr(String(p.name||"x")+"|"+k+"|"+((p.club&&p.club.id)||"")+"|"+(p.season||1)))%n;
let _mem4103=[null,null];
function arrivo4103(p){if(_mem4103[0]===p)return _mem4103[1];let d=null;try{d=_arrivo4103(p);}catch(_e){d=null;}_mem4103=[p,d];return d;}
function _arrivo4103(p){
  if(_no4103()||!p||(p.proStatus||"u18")!=="pro"||!p.club||!p.club.id||p.contractExpired||p.injured||(p.week||1)>38)return null;
  const a=typeof arrivoClub409==="function"?arrivoClub409(p):null;if(!a)return null;
  const A=(a.s-1)*38+a.w,da=absW154(p)-A;if(da<0||da>14)return null;
  if(typeof vale4059==="function"&&vale4059(p))return null;
  const cid=p.club.id,S=p.season||1,senior=(p.history||[]).filter(h=>h&&h.clubId&&!h.youthHalf323&&h.league!=="Primavera"&&!/U18|Primavera/.test(String(h.club||"")));
  const altrove=senior.filter(h=>h.clubId!==cid);if(!altrove.length&&!p.loan)return null;/* solo chi cambia club da professionista */
  const ritorno=senior.some(h=>h.clubId===cid),rientro=!!(typeof rientro3814==="function"&&rientro3814(p));
  const nat=String(p.club.nat||""),mia=PAESE_4051[p.nation||"Italia"],estero=!!(nat&&mia&&nat.indexOf(mia)!==0);
  const liv=typeof livello2413==="function"?livello2413(p.club):1,pr=typeof clubProfile==="function"?clubProfile(p.club):{passion:60,history:50},tifo=pr.passion>=85?2:pr.passion>=68?1:0;
  const C=CITTA4103[cid]||null,T=(p.teammates||[]).filter(t=>t&&t.name&&t.name!=="Compagno"),vet=vet4059(p.club,S)||{n:"Il più anziano",eta:0};
  const cap=(T.find(t=>t.archetype==="capitano"||t.archetype==="ex_capitano")||{}).name||vet.n,riv=(T.find(t=>t.archetype==="conflittuale")||{}).name||null;
  const mh=(p.matchHistory||[]).filter(m=>m&&m.rating!=null&&!m.national&&((m.season||1)-1)*38+(m.week||1)>=A),gol=mh.reduce((n,m)=>n+(m.goals||0),0);
  const ob=(p.seasonObjectives||[]).find(o=>o&&o.type==="standing"&&o.target)||null,st=typeof stadiumConfigFor==="function"?stadiumConfigFor(p.club):null;
  const L=p.life||{},fam=L.name&&L.stage==="genitore"?"figlio":L.name&&(L.stage==="coppia"||L.stage==="sposato")?"coppia":"solo";
  const ds=typeof dsDelClub==="function"?(dsDelClub(p.club)||null):null;
  const visto=k=>{const o=(p.impMem||{})["wi_arr_"+k];return !!(o&&(o.a||0)>=A);},sc=k=>{const o=(p.impMem||{})["wi_arr_"+k];return o&&(o.a||0)>=A&&o.c>=0?o.c:-1;};
  return{p,S,W:p.week||1,A,da,cid,cn:p.club.n||p.club.name||"il club",liv,tifo,storia:pr.history||50,C,estero,ritorno,rientro,prestito:!!p.loan,trasl:new Set(altrove.map(h=>h.clubId)).size,
    vet,cap,riv,mh,gol,ob,st,fam,lei:L.name||null,ds,mister:(p.coach&&p.coach.name)||null,visto,sc,diff:(p.ovr||60)-(+p.club.p||60)};}
/* chi ti accoglie: il direttore sportivo del club, col nome se il gioco glielo dà */
const _ds4103=d=>d.ds&&d.ds.completo?"Il direttore sportivo, "+d.ds.completo+",":"Il direttore sportivo";
const _dsT4103=d=>d.ds&&d.ds.tratto||"diretto";
/* il centro sportivo secondo l'importanza del club */
const CENTRO_4103=["un campo in erba, uno sintetico e una palestra nel seminterrato","tre campi, la palestra con le vetrate sul prato e una piscina piccola per il recupero","dieci campi, due palestre, le piscine, una sala video che sembra un cinema e le camere per chi resta a dormire la sera prima"];
const _casaDi4103=d=>d.fam==="figlio"?"con "+d.lei+" e il piccolo in braccio":d.fam==="coppia"?"con "+d.lei:null;
const CAPITOLI_4103=[/* [chiave, da (settimane dopo l'arrivo), a, titolo, testo o false, scelte] ; ! davanti = va raccontato comunque (anche con «Vai al prossimo momento») */
  ["!ds",0,4,"Le chiavi del centro sportivo.",d=>{const Tr=_dsT4103(d),chi=_ds4103(d);
    if(d.ritorno)return `${chi} non ti fa fare il giro: «La strada la conosci». Poi ti accompagna lo stesso fino allo spogliatoio. ${d.rientro?"«Sei stato via a crescere. Adesso facci vedere quanto».":"«Quando sei andato via ho pensato che saresti tornato. Non così presto, però»."}`;
    const apre=Tr==="manager"?"ti stringe la mano e ti dà del lei":Tr==="paterno"?"ti aspetta al cancello e ti dà una pacca sulla spalla":"ti aspetta al cancello, puntuale";
    const dice=d.prestito?"«Sei qui in prestito, ma per noi non è un parcheggio. Sei qui per giocare, e io sono qui se qualcosa non va».":Tr==="manager"?"«Qui ogni cosa ha un numero: minuti, chilometri, recupero. Il suo lo scriviamo insieme. Per qualunque problema, fuori dal campo, passa da me».":Tr==="paterno"?"«Anch'io sono arrivato qui con una valigia. Casa, scuole, dottori: per tutto quello che non è pallone, chiami me».":"«Patti chiari. Tu pensi al campo, il resto lo sistemo io. Se c'è un problema lo voglio sapere prima io, non i giornali».";
    return `${chi} ${apre}. Ti fa vedere il centro sportivo: ${CENTRO_4103[d.liv]||CENTRO_4103[1]}. ${dice}`;},[
    {txt:"🏋️ Chiedo di vedere subito la palestra",ef:{form:3,coachTrust:1}},{txt:"🗂️ «Mi dica chi devo conoscere»",ef:{chem:3,morale:1}}]],
  ["!spogliatoio",0,5,"Il primo giorno nello spogliatoio.",d=>{const acc=d.ritorno?`${d.cap} ti vede entrare e batte le mani: «Guarda chi si rivede».`:d.estero?`${d.cap} ti parla piano nella sua lingua, poi ripete a gesti e ride: l'armadietto è quello accanto al suo.`:`${d.cap} ti indica l'armadietto accanto al suo: «Qui ci si aiuta. Il resto lo impari».`;
    return d.riv?`${acc} Dall'altra parte della stanza ${d.riv} si allaccia gli scarpini e non alza la testa. Gioca nel tuo ruolo, e lo sa anche lui.`:`${acc} Qualcuno ti presenta a tutti, nome per nome. Alla fine ne ricordi tre.`;},[
    {txt:"🤝 Mi presento a tutti, uno a uno",ef:{chem:4,morale:1}},{txt:"⚽ «Vi conoscerete in campo»",ef:{form:4,chem:-1}}]],
  ["mister",1,6,"Che cosa si aspetta il mister.",d=>{const m=d.mister||"Il mister",ob=d.ob?(d.ob.target===1?"Il presidente vuole vincere il campionato.":`Il presidente vuole i primi ${_n2631(d.ob.target)}.`):"",pal=d.sc("ds")===0?` Poi aggiunge: «Mi hanno detto che sei passato dalla palestra prima che dallo spogliatoio. Bene».`:"";
    const io=d.prestito?"«Ti hanno mandato qui per giocare. Io ti faccio giocare, tu fammi vedere perché».":d.diff>=4?"«Sei arrivato per fare la differenza. Qui lo sanno tutti, e da te se l'aspettano dal primo giorno».":d.diff<=-5?"«Qui il posto nessuno te lo regala. Te lo prendi in allenamento, un giorno alla volta».":"«Da te voglio una cosa sola: che ogni settimana sia uguale alla prima».";
    return `${m} ti chiude la porta dell'ufficio alle spalle. ${ob?ob+" ":""}${io}${pal}`;},[
    {txt:"📋 «Mi dica dove mi vede in campo»",ef:{coachTrust:4}},{txt:"🔥 «Mi faccia giocare e vedrà»",ef:{form:3,coachTrust:1}}]],
  ["stadio",1,8,"Lo stadio vuoto.",d=>{if(d.ritorno||!d.st||!d.st.name)return false;const cap=Math.round((+d.st.capacity||0)/500)*500,posti=cap>0?String(cap).replace(/\B(?=(\d{3})+(?!\d))/g,"."):null;
    const nome=`Sulla facciata c'è scritto «${d.st.name}».`,giro=d.liv>=2?`Il magazziniere ti fa entrare allo stadio quando non c'è nessuno. ${nome} Poi il tunnel, la panchina, ${posti?posti+" seggiolini vuoti":"gli spalti vuoti"} e l'eco dei tuoi passi.`:d.liv===1?`Il magazziniere ti fa entrare allo stadio quando non c'è nessuno. ${nome} ${posti?posti+" posti":"Gli spalti sono vuoti"}: da bordo campo sembrano di più.`:`Lo stadio te lo apre il custode, con un mazzo di chiavi enorme. ${nome} ${posti?posti+" posti":"Pochi posti"}, e la tribuna è coperta da una parte sola.`;
    const museo=d.storia>=72||d.liv>=2?" Alla fine c'è il museo del club: maglie di cent'anni, fotografie in bianco e nero, le coppe in vetrine alte fino al soffitto. In fondo c'è una vetrina vuota. «Quella la riempite voi».":d.storia>=55?" Nel corridoio ci sono le foto delle squadre di una volta e una bacheca con le coppe, lucidate ogni lunedì.":" Nel corridoio c'è una foto sola, di una squadra di tanti anni fa. «Quelli sì che erano giocatori», dice lui.";
    return giro+museo;},[
    {txt:"🏟️ Mi siedo un minuto in panchina",ef:{morale:4}},{txt:"📸 Una foto dal centro del campo, per casa",ef:{morale:3,popularity:1}}]],
  ["citta",2,10,"La città nuova.",d=>{if(d.ritorno)return false;const con=_casaDi4103(d),N=d.C?d.C[0]:null,chi=con?`La prima domenica libera giri ${N||"la città"} ${con}.`:`Il primo fine settimana libero i tuoi arrivano in treno e girate ${N||"la città"} insieme.`;
    const cosa=d.C&&d.C[1]?` Vi fermate davanti a ${d.C[1]}${d.C[2]?", e la sera finite sul lungomare":""}.`:d.C&&d.C[2]?" Camminate fino al mare e restate lì finché fa buio.":" Senza una meta: vi perdete due volte e trovate un posto dove si mangia bene.";
    const lingua=d.estero?" Leggi i cartelli a metà e ordini indicando col dito.":"";const casa=d.prestito?"Serve una casa per un anno.":"Serve una casa.";
    return `${chi}${cosa}${lingua} ${casa} Il club ve ne propone due.`;},[
    {txt:"🏙️ In centro, in mezzo alla gente",ef:{morale:3,popularity:2}},{txt:"🌳 Fuori città, più tranquilla",ef:{morale:3,fatigue:-4}}]],
  ["tifosi",3,12,"I tifosi.",d=>{if(d.mh.length<2)return false;const dove=d.sc("citta")===0?"Al bar sotto casa":d.sc("citta")===1?"Al cancello del centro sportivo":"Fuori dal campo",gol=d.gol>0;
    if(d.ritorno)return `${dove} ti aspettano con la sciarpa e una maglia vecchia col tuo nome. «Lo sapevamo che tornavi».`;
    return d.tifo>=2?`${dove} ci sono duecento persone. Cantano il tuo nome ${gol?"e il coro del tuo gol":"prima ancora che tu abbia segnato"}, e un bambino sulle spalle del papà piange perché non arriva a toccarti.`
      :d.tifo===1?`${dove} ti aspettano in una ventina, con le maglie e i telefoni in mano. ${gol?"Uno ti mima il tuo gol, male.":"«Allora, quando ce lo fai vedere un gol?»"}`
      :`${dove} una signora ti guarda a lungo. «Lei è quello nuovo? Mio nipote dice che è bravo». ${gol?"Poi ti chiede un autografo, per il nipote.":"Poi se ne va col pane sotto il braccio."}`;},[
    {txt:"✍️ Resto finché l'ultimo ha la sua firma",ef:{popularity:3,fatigue:2}},{txt:"📣 «Ci vediamo allo stadio»",ef:{popularity:1,form:2}}]],
  ["rivale",6,14,"Il rivale di reparto.",d=>{const c=d.sc("spogliatoio");if(!d.riv||c<0||d.mh.length<3)return false;
    return c===0?`Il primo giorno ti eri presentato a tutti, anche a ${d.riv}. Oggi in partitella ti mette un pallone perfetto e ti indica col dito. Sotto la doccia dice solo: «Quello era per il primo giorno».`
      :`Il primo giorno avevi detto che vi sareste conosciuti in campo. Il contrasto più duro della settimana è di ${d.riv}. Finita la partitella ti tende la mano, ancora col fiato corto: «Adesso sì che ce lo giochiamo, il posto».`;},[
    {txt:"☕ Lo invito a prendere un caffè",ef:{chem:4,morale:2}},{txt:"💪 «Domani di nuovo»",ef:{form:4}}]]
].map(([k0,da,a,txt,f,choices])=>{const k=k0.replace("!","");return{id:"wi_arr_"+k,arrivo4103:true,chiave:k0!==k,cat:"arrivo",txt,choices,
  cond:p=>{const d=arrivo4103(p);if(!d||d.da<da||d.da>a||d.visto(k))return false;try{return !!f(d);}catch(_e){return false;}},f2457:p=>{const d=arrivo4103(p);try{return (d&&f(d))||txt;}catch(_e){return txt;}}};});
/* il capitolo di questa settimana, o nessuno. Chiave: subito; gli altri a due settimane dall'ultimo momento speciale; con «Vai al prossimo momento» solo i chiave */
function capitolo4103(p,veloce){try{if(_no4103()||!arrivo4103(p))return null;const c=CAPITOLI_4103.find(x=>(!veloce||x.chiave)&&x.cond(p));if(!c)return null;return puo2593(p,"arrivo4103",{ogni:c.chiave?1:2,dist:0}).si?c:null;}catch(_e){return null;}}
if(typeof window!=='undefined'){try{window.__CPM_P4103={CAP:CAPITOLI_4103,cap:capitolo4103,dati:arrivo4103,CITTA:CITTA4103};}catch(_e){}}
/* ══ [giro 4051 · PO-4278] I PRIMI PASSI: LA STAGIONE IN PRIMAVERA E' UN RACCONTO ══
   Prima, in Primavera, la settimana pescava dal mazzo comune: nessun filo, nessun sogno, nessuna casa lontana. Ora l'anno ha la sua storia:
   la stanza, il sogno detto a voce alta, la scuola, l'utilitaria del vivaio, il raccattapalle, i tuoi in tribuna, la mattina coi bambini, la partita
   contro i grandi, la notte prima della firma. Ogni momento prende il posto della scelta della settimana (mai una finestra in piu') ed esce una volta.
   Tre case: «casa» = giochi nella squadra per cui tifi da bambino, quindi nella tua citta' · «estero» = il club e' di un altro Paese · «fuori» = tutti gli altri.
   Riga: [chiave, {da,a,t:titolo,q:[disegno,luogo,disegno se gioca nella sua citta'],…}, (dati)=>testo|false, scelte]. `fisso` = legato a quella settimana, passa davanti a tutto. `veloce` = esce anche con
   «Vai al prossimo momento». Il compagno di stanza e' un compagno vero della rosa, scelto una volta e salvato in p.vivaio4051.c.
   p.sogno4051 = {id, s:frase, p:{compagno}}: lo leggono anche gli anni dopo. Campi facoltativi, nessun bump SAVE. Rosso window.__CPM_NO_G4051. Guardiano vivaio-4051. */
const _g4051=()=>{try{return !(typeof window!=="undefined"&&window.__CPM_NO_G4051);}catch(_e){return true;}};
const PAESE_4051={Italia:"🇮🇹",Spagna:"🇪🇸",Francia:"🇫🇷",Germania:"🇩🇪",Inghilterra:"🏴",Portogallo:"🇵🇹",Brasile:"🇧🇷",Argentina:"🇦🇷",Olanda:"🇳🇱",Belgio:"🇧🇪"};
function sogni4051(p){const L=[];if(p&&p.dreamClub&&p.dreamClub.id){const qui=p.club&&p.club.id===p.dreamClub.id;L.push({id:"squadra",e:"❤️",s:qui?"Giocare in prima squadra qui, dove tifo da bambino":"Giocare nella squadra per cui tifo da bambino"});}
  L.push({id:"nazionale",e:"🎶",s:"Sentire l'inno con la maglia della Nazionale"},{id:"famiglia",e:"🏠",s:"Comprare una casa ai miei"},{id:"gol",e:"🏟️",s:"Segnare davanti a uno stadio pieno"});return L;}
/* la partita importante della prima squadra: in casa, contro il club piu' forte, fra la 8ª e la 20ª giornata del suo calendario vero */
let _palle4051=null;
function serataPalle4051(p){try{if(typeof partitaPrimaSquadra912!=="function")return null;const k=(p.club&&p.club.id)+"|"+(p.season||1)+"|"+(p.name||"");if(!_palle4051||_palle4051.k!==k){let b=null;
    for(let w=9;w<=20;w++){const m=partitaPrimaSquadra912(p,w);if(m&&m.isHome&&(!b||(m.opp.p||0)>b.f))b={w,f:m.opp.p||0,opp:m.opp.n};}_palle4051={k,b};}
  return _palle4051.b;}catch(_e){return null;}}
function dati4051(p){try{if(!p||(p.proStatus||"u18")==="pro"||p.injured||p.contractExpired)return null;
  const W=p.week||1,T=(p.teammates||[]).filter(t=>t&&t.name),V=p.vivaio4051||{};
  const scelto=V.c||((T.find(t=>t.archetype==="amico")||T.find(t=>t.archetype!=="conflittuale"&&t.archetype!=="ex_capitano")||T[0]||{}).name)||null;
  const nat=String((p.club&&p.club.nat)||""),mia=PAESE_4051[p.nation||"Italia"],dove=nat&&mia&&nat.indexOf(mia)!==0?"estero":p.dreamClub&&p.club&&p.dreamClub.id===p.club.id?"casa":"fuori";
  const g=(p.calendar||[]).find(m=>m&&m.week===W&&!m.played&&m.opponentName&&(!m.type||m.type==="league"));
  return{p,W,nome:scelto,N:scelto?String(scelto).trim().split(/\s+/)[0]:null,dove,casa:dove==="casa",estero:dove==="estero",sogno:p.sogno4051&&p.sogno4051.id||null,g,c:k=>{const o=impMem154(p,"wi_viv_"+k);return o?o.c:null;}};}catch(_e){return null;}}
const VIVAIO_4051=[
  ["notte",{da:1,a:5,t:"La prima notte",q:["lettera", "citta", "tavola"],veloce:1},d=>d.casa?`Abiti ancora a casa tua, a venti minuti di autobus dal centro sportivo. Stasera a cena c'è ${d.N}: viene da lontano e dorme in convitto. Tua madre gli ha riempito il piatto tre volte.`
    :d.estero?`Prima notte in convitto, in un altro Paese. Due letti, una finestra sul campo, e fuori tutto ha un altro nome, anche il pane. ${d.N} ti insegna le prime tre parole del posto: «grazie», «ho fame» e una che è meglio non ripetere.`
    :`Prima notte in convitto. Due letti, una finestra sul campo, e ${d.N} che ha già scelto quello vicino al termosifone. In fondo alla valigia tua madre ha nascosto un biglietto: «Mangia. E poi mangia ancora».`,
    d=>d.casa?[{txt:"🛋️ «Resta a dormire, il divano è tuo»",ef:{chem:5,morale:3}},{txt:"⚽ Due tiri in cortile prima del dolce",ef:{form:3,morale:3}}]:[{txt:"📞 Chiamo casa: «Tutto bene, davvero»",ef:{morale:6}},{txt:"🌙 Restiamo svegli a parlare di calcio",ef:{chem:6,fatigue:2}}]],
  ["sogno",{da:2,a:30,t:"Cosa vuoi diventare?",q:["cuore", "campo"],veloce:1,ferma:1},d=>d.casa?`Dopo l'allenamento il campo è vuoto. ${d.N} palleggia, poi si ferma. «Ma tu, alla fine, cosa vuoi?» Nessuno te l'aveva mai chiesto così. Lo dici a voce alta per la prima volta.`
    :`Luci spente, ${d.N} non dorme. «Ma tu, alla fine, cosa vuoi?» Nessuno te l'aveva mai chiesto così. Guardi il campo dalla finestra e lo dici a voce alta per la prima volta.`,
    d=>sogni4051(d.p).map(s=>({txt:`${s.e} «${s.s}»`,ef:{morale:5,form:2},sogno4051:s}))],
  ["scuola",{da:3,a:10,t:"Sveglia alle sei e quaranta",q:["sveglia", "citta"]},d=>!!d.g&&`Scuola, allenamento, compiti, letto. Lunedì c'è la verifica di matematica e domenica si gioca. Il tutor del vivaio è stato chiaro: «Qui si portano a casa i punti e anche i voti».`,
    [{txt:"📚 Studio sul pullman, con le cuffie",ef:{coachTrust:3,fatigue:3}},{txt:"⚽ Prima la partita, poi si vedrà",ef:{form:4,coachTrust:-1}}]],
  ["auto",{da:5,a:13,t:"Le chiavi della Primavera",q:["auto", "citta"],veloce:1},d=>`Nel parcheggio c'è un'utilitaria con lo stemma sulla portiera: il club la presta ai ragazzi della Primavera. La patente ce l'ha ${d.N}, il posto davanti è tuo. In quattro ci si sta. In cinque, col borsone sulle ginocchia.`,
    [{txt:"🎵 Alla musica ci penso io",ef:{chem:5,morale:3}},{txt:"🧽 La lavo ogni venerdì: rappresenta il club",ef:{coachTrust:4,morale:1}}]],
  ["sabato",{da:7,a:15,t:"Il sabato degli altri",q:["telefono", "citta", "calendario"]},d=>!!d.g&&(d.casa?`È sabato sera e i tuoi amici di sempre passano sotto casa col motorino: c'è una festa, ci sono tutti. Tu domani giochi. Dal cancello ti gridano: «Allora segna, almeno!»`
    :`È sabato sera. Nella chat degli amici di sempre arrivano le foto della festa: ci sono tutti, manchi solo tu. Tu domani giochi. Sotto l'ultima foto qualcuno ha scritto: «Un posto te lo teniamo».`),
    [{txt:"😴 A letto alle dieci. Il mio sabato è domani",ef:{form:4,fatigue:-3,morale:-1}},{txt:"💬 Un'ora con loro, poi luci spente",ef:{morale:5,fatigue:2}}]],
  ["palle",{da:9,a:20,t:"A bordo campo",q:["pallone", "stadio"],fisso:1,veloce:1},d=>{const b=serataPalle4051(d.p);if(!b||b.w!==d.W||(typeof chiamata912==="function"&&chiamata912(d.p)))return false;
      return `Stadio pieno: la prima squadra ospita ${b.opp}. Tu sei lì, a un metro dalla riga, con la pettorina del raccattapalle. Da qui si sente tutto: i tacchetti, le urla, il pallone quando lo colpiscono davvero.`;},
    [{txt:"⚡ Palla in mano, pronto: la rimetto in gioco subito",ef:{popularity:4,morale:4}},{txt:"👀 Guardo solo chi gioca nel mio ruolo",ef:{form:4,morale:3}}]],
  ["telefono",{da:10,a:18,t:"La chiamata della domenica",q:["telefono", "citta", "casa"]},d=>d.casa?`Rientri e trovi la cena in caldo sotto un piatto. Tua madre si è addormentata sul divano con la tua divisa già piegata accanto. Da otto anni lava maglie che non sono le sue.`
    :d.estero?`La chiamata della domenica, con la linea che salta. Tua madre chiede se fa freddo, se mangi, se hai amici. Poi si sente il cane abbaiare: ha riconosciuto la tua voce.`
    :`La chiamata della domenica. Tua madre chiede se fa freddo, se mangi, se hai amici. Poi si sente il cane abbaiare: ha riconosciuto la tua voce. Dice che dorme ancora davanti alla tua porta.`,
    d=>d.casa?[{txt:"🧺 Da domani la divisa la lavo io",ef:{morale:4,coachTrust:2}},{txt:"✍️ Le lascio un biglietto: «Ne vale la pena»",ef:{morale:6}}]:[{txt:"🐶 «Passamelo un attimo»",ef:{morale:6}},{txt:"💪 «Dite al cane che torno da calciatore»",ef:{form:4,morale:2}}]],
  ["tribuna",{da:11,a:24,t:"Fila tre, posto sette",q:["sciarpa", "stadio"],veloce:1},d=>!!(d.g&&d.g.isHome!==false)&&(d.casa?`Contro ${d.g.opponentName} si gioca in casa, e in tribuna c'è mezzo quartiere. Tua nonna non era mai venuta: ha chiesto quale sei tu, e se ti danno da bere.`
    :d.estero?`Contro ${d.g.opponentName} si gioca in casa e i tuoi hanno preso un aereo per vederti. Tua madre ha uno striscione più grande di lei. C'è scritto solo il tuo nome, ma con un cuore al posto del punto.`
    :`Contro ${d.g.opponentName} si gioca in casa e i tuoi sono partiti alle quattro del mattino per vederti. Panini nella stagnola, termos, e uno striscione così grande che copre due file.`),
    [{txt:"👋 Nel riscaldamento li cerco e li saluto",ef:{morale:7}},{txt:"🎯 Li guardo solo dopo il fischio finale",ef:{form:5,morale:2}}]],
  ["bene",{da:12,a:26,t:"Una mattina diversa",q:["scarpini", "campo"]},()=>`La Primavera ha raccolto scarpini usati per una scuola calcio che ne ha pochi. Li portate voi, in tre viaggi con l'utilitaria. Un bambino di sei anni ne sceglie un paio enorme: «Così mi durano finché divento famoso».`,
    [{txt:"👟 Gli allaccio i miei",ef:{popularity:4,morale:5},scena:"scuola"},{txt:"⚽ Partitella: noi in tre, loro in quindici",ef:{chem:5,morale:3,fatigue:2},scena:"scuola"}]],
  ["natale",{da:18,a:19,t:"Il letto di prima",q:["casa", "citta"],fisso:1},d=>d.casa?`Pranzo di Natale. ${d.N} non riusciva a tornare dai suoi, così è qui, tra due zie che gli chiedono quando si sposa. Tuo cugino ha già sistemato le porte in corridoio.`
    :`A casa per tre giorni. La tua camera è uguale, ma il letto sembra più corto. Al bar ti chiedono tutti la stessa cosa: «Allora, quand'è che ti vediamo in televisione?»`,
    [{txt:"😄 «Tenete il telecomando vicino»",ef:{morale:6,popularity:2}},{txt:"🏃 Prima di pranzo, una corsa da solo",ef:{form:5,fatigue:2}}]],
  ["grandi",{da:16,a:29,t:"Undici contro undici, contro i grandi",q:["lavagna", "campo"],veloce:1},()=>`Giovedì, partita in famiglia: la Primavera contro la prima squadra. Dopo due minuti il loro centrale ti mette giù e ti tende la mano. «Benvenuto. Adesso rialzati, che il mister ti sta guardando.»`,
    [{txt:"🔥 Al pallone dopo gli vado addosso io",ef:{coachTrust:5,form:3,fatigue:4}},{txt:"🧠 Gli chiedo dove ho sbagliato",ef:{coachTrust:4,form:4}}]],
  ["panne",{da:20,a:31,t:"Ferma al semaforo",q:["auto", "citta"]},d=>d.c("auto")!=null&&`L'utilitaria si è spenta al semaforo, a due chilometri dal campo e a venti minuti dall'allenamento. Dietro suonano. ${d.N} gira la chiave, prega, gira la chiave.`,
    [{txt:"💪 Scendo e spingo, stemma in avanti",ef:{chem:6,fatigue:4}},{txt:"🏃 Tutti giù: si arriva di corsa",ef:{form:4,coachTrust:3,fatigue:4}}]],
  ["valigia",{da:23,a:33,t:"La valigia sul letto",q:["valigia", "citta"]},d=>`Trovi ${d.N} con la valigia aperta sul letto. Tre panchine di fila e la voglia di tornare a casa. Dentro ha messo tutto, tranne gli scarpini. Quelli sono ancora sul davanzale.`,
    [{txt:"👟 Gli metto gli scarpini in mano: «Dieci tiri»",ef:{chem:7,fatigue:2}},{txt:"🍕 Pizza, e stasera non si parla di calcio",ef:{chem:5,morale:3}}]],
  ["campetto",{da:26,a:35,t:"Il campetto dietro la rete",q:["pallone", "campo"]},()=>`Dietro il centro sportivo c'è un campetto di cemento. I ragazzini del quartiere vi aspettano al cancello: «Uno di voi gioca con noi?» Ti hanno riconosciuto. Uno sa anche quante partite hai giocato.`,
    [{txt:"⚽ Entro io, ma scelgono loro le squadre",ef:{popularity:5,morale:4,fatigue:2},gente4051:["Il campetto dietro la rete","Fino a pochi anni fa, dall'altra parte del cancello c'eri tu."]},{txt:"✍️ Firmo i quaderni e corro a studiare",ef:{popularity:3,coachTrust:2}}]],
  ["armadietto",{da:29,a:34,t:"L'armadietto vuoto",q:["maglia", "spogliatoio"]},d=>`Stamattina un armadietto è vuoto, con l'adesivo del nome strappato a metà. Era un ragazzo che si allenava sempre al massimo. Gli hanno detto che non basta. ${d.N} fissa quello sportello: «Poteva toccare a noi.»`,
    [{txt:"📞 Lo chiamo stasera, e anche domani",ef:{chem:4,morale:2}},{txt:"🔥 Resto in campo un'ora in più",ef:{coachTrust:3,morale:2,fatigue:3}}]],
  ["pagella",{da:34,a:36,t:"L'altra pagella",q:["lettera", "citta"]},d=>d.c("scuola")==null?false:d.c("scuola")===0?`È arrivata la pagella. Il tutor te la passa girata al contrario: sette in matematica. «Quello del pullman», dice. Il club ti dà il piccolo premio di studio del vivaio.`
      :`È arrivata la pagella. Il tutor te la passa girata al contrario: cinque e mezzo in matematica, e quel mezzo è un regalo. «La porta la vedi bene, le equazioni meno.»`,
    d=>d.c("scuola")===0?[{txt:"🎁 Il premio lo spedisco a casa",ef:{morale:6,popularity:1}},{txt:"🍕 Il premio lo offro alla squadra",ef:{chem:6,morale:2}}]:[{txt:"📚 «La recupero, parola mia»",ef:{coachTrust:3,morale:2}},{txt:"😂 La appendo sopra il letto",ef:{chem:3,morale:3}}]],
  ["vigilia",{da:37,a:38,t:"La notte prima della firma",q:["contratto", "citta"],fisso:1,veloce:1},d=>{const N=d.N,x=d.sogno;
      return x==="squadra"?`Fra poco si firma: da professionista. L'utilitaria ha già le chiavi in mano a un ragazzo nuovo. ${N} ti guarda: «Te la ricordi quella sera? Volevi la squadra per cui tifi da bambino». Te la ricordi. Adesso la strada è più corta.`
      :x==="nazionale"?`Fra poco si firma: da professionista. L'utilitaria ha già le chiavi in mano a un ragazzo nuovo. ${N} ti guarda: «Te la ricordi quella sera? Volevi sentire l'inno in campo». Te la ricordi. Adesso la strada è più corta.`
      :x==="famiglia"?`Fra poco si firma: da professionista. L'utilitaria ha già le chiavi in mano a un ragazzo nuovo. ${N} ti guarda: «Te la ricordi quella sera? Volevi comprare una casa ai tuoi». Te la ricordi. Adesso la strada è più corta.`
      :x==="gol"?`Fra poco si firma: da professionista. L'utilitaria ha già le chiavi in mano a un ragazzo nuovo. ${N} ti guarda: «Te la ricordi quella sera? Volevi segnare in uno stadio pieno». Te la ricordi. Adesso la strada è più corta.`
      :`Fra poco si firma: da professionista. L'utilitaria ha già le chiavi in mano a un ragazzo nuovo. ${N} chiude la borsa e guarda il campo vuoto. «Un anno fa ci sembrava enorme.» Adesso la strada è più corta.`;},
    [{txt:"✍️ «Non è più un sogno. È un programma»",ef:{form:5,morale:5}},{txt:"📞 Chiamo casa: «Ce l'ho fatta»",ef:{morale:10}}]],
].map(([k,o,f,ch])=>({id:"wi_viv_"+k,viv4051:o,tit4051:o.t,once:true,cat:"vivaio",txt:o.t,choices:Array.isArray(ch)?ch:[],
  scelte4051:p=>{const d=dati4051(p);return Array.isArray(ch)?ch:d?ch(d):[];},
  quadro4051:p=>{const d=dati4051(p);return{luogo:o.q[1],cosa:{che:d&&d.casa&&o.q[2]||o.q[0]},chi:null};},
  cond:p=>{const d=dati4051(p);return !!(d&&d.N&&d.W>=o.da&&d.W<=o.a&&!((p.impulseSeen||{})["wi_viv_"+k]&&!(k==="sogno"&&!p.sogno4051&&(p.impulseSeen||{}).wi_viv_sogno<3)/* chiuso col tasto Indietro o col gioco spento prima di rispondere: il sogno serve fino alla firma, si richiede (al massimo tre volte) */)&&f(d));},f2457:p=>{const d=dati4051(p);return (d&&f(d))||o.t;}}));
/* il momento di questa settimana. Le prime sei settimane sono fitte, poi uno ogni due: in mezzo resta posto per prime volte, seguiti e mazzo comune.
   `davanti` = passa prima di vita, spogliatoio e intervista: solo se e' legato a questa settimana, nelle prime sei, o se l'ultimo e' di almeno tre settimane fa.
   Andando veloci escono solo quelli che contano, uno ogni sei. */
function vivaio4051(p,veloce,davanti){try{if(!_g4051()||!p||(p.proStatus||"u18")==="pro")return null;const W=p.week||1,L=VIVAIO_4051.filter(im=>(!veloce||im.viv4051.veloce)&&im.cond(p));if(!L.length)return null;
  const F=L.find(im=>im.viv4051.fisso);if(F)return F;
  return puo2593(p,"vivaio",{ogni:veloce?6:W<=6?1:davanti?3:2,dist:0}).si?L[0]:null;}catch(_e){return null;}}
/* quello che la scelta lascia nel salvataggio: il compagno di stanza, il sogno, una riga di diario */
function segno4051(p,id,ch){try{const im=VIVAIO_4051.find(x=>x.id===id);if(!im||!_g4051())return p;const d=dati4051(p),q={...p};if(d&&d.nome)q.vivaio4051={...(p.vivaio4051||{}),c:d.nome};
  const s=ch&&ch.sogno4051;if(s)q.sogno4051={id:s.id,s:s.s,p:{compagno:(d&&d.nome)||""}};
  q.diary=capDiary([...(p.diary||[]),{season:p.season||1,week:p.week||1,type:"story",e:"🌱",viv4051:id.slice(7),headline:im.tit4051,body:String((ch&&ch.txt)||"").replace(/^[^\p{L}«\d]+/u,"")}]);return q;}catch(_e){return p;}}
/* i momenti gia' vissuti, dal diario: li mostra il Profilo */
function passi4051(p){return _g4051()?((p&&p.diary)||[]).filter(x=>x&&x.viv4051):[];}
if(typeof window!=='undefined'){try{window.__CPM_P4051={L:VIVAIO_4051,scegli:vivaio4051,dati:dati4051,sogni:sogni4051,palle:serataPalle4051,segno:segno4051};}catch(_e){}}
/* [giro 2397 · PO-2624] LE STESSE SCELTE NEL GIORNO DELLA PARTITA. Solo parole, dentro momenti che c'erano gia' (discorso del mister,
   spogliatoio prima di derby e finali, commento al fischio finale): nessuna finestra, nessun effetto, nessuna probabilita'.
   Il mister cita la promessa finche' il seguito della settimana non l'ha chiusa; il compagno ti cita al PRIMO tuo gol giocato dopo che lo
   avevi aiutato (si legge dalle gare vere, niente da salvare); mai due richiami nella stessa schermata. Rosso window.__CPM_NO_G2397. */
const _cogn2397=(n)=>{const x=String(n||"").trim().split(/\s+/);return x.length>1?x.slice(1).join(" "):(x[0]||"");};
const _chiusa2397=(p,da)=>{const m=(p&&p.impMem)||{},o=m[da];return !!o&&SEGUITI_2393.some(x=>x.seg.da===da&&m[x.id]&&(m[x.id].a||0)>=(o.a||0));};
const _viva2397=(p,da,max)=>{if(_no2393(2397))return null;const o=impMem154(p,da);if(!o||(o.k&&o.k!==_clubK154(p)))return null;const d=absW154(p)-(o.a||0);return d>=1&&d<=max?{...o,d}:null;};
const _giocate2397=(p,a,ok)=>((p&&p.matchHistory)||[]).some(m=>m&&!m.simulated&&!m.national&&(((m.season||1)-1)*38+(m.week||1))>=a&&ok(m));
/* la promessa nel discorso prima della partita: {testo, segna} — `segna` si scrive in impMem, cosi' la stessa promessa si cita una volta */
function discorso2397(p){try{const o=_viva2397(p,"pr_2394",12);if(!o||!o.r||!_mister2394(p)||_chiusa2397(p,"pr_2394"))return null;
  if((((p.impMem||{}).gd_2397)||{}).a===o.a)return null;
  return{testo:_cogn2397(p.name)+", "+_quando2393(o.d)+" mi hai detto: “"+o.r+"” Oggi è la partita giusta per farmelo vedere.",segna:{gd_2397:{a:o.a}}};}catch(_e){return null;}}
/* lo spogliatoio 3D prima di derby e finali: il mister ha letto l'intervista; il capitano, se e' lui il compagno che avevi rimesso in piedi */
function spogliatoio2397(p,tipo){try{if(tipo!=="derby"&&tipo!=="finale")return null;const iv=_viva2397(p,"iv_2395",5),am=_viva2397(p,"sm_amico_problema",20),r={};
  if(iv&&!_chiusa2397(p,"iv_2395"))r.mister=iv.c===1?"Qualcuno di voi ha detto la sua ai giornali. Bene: adesso deve dirlo il campo.":"Sui giornali ho letto le parole giuste. Oggi voglio vederle in campo.";
  if(am&&am.c===0&&am.n)r.cap={n:am.n,frase:"Quando non mi riusciva niente, "+_cogn2397(p.name)+" mi ha rimesso in piedi. Oggi facciamolo tutti, uno per l'altro."};
  return r.mister||r.cap?r:null;}catch(_e){return null;}}
const COMPAGNO_2397={sm_amico_problema:{0:["Quando non mi riusciva niente mi hai aiutato tu. Oggi, quando hai segnato, ho esultato più che per un gol mio.","Quando ero giù mi hai rimesso in piedi. Vederti segnare oggi, per me, vale doppio."]},
  sm_rival_tension:{0:["Tutte quelle ore a tirare insieme, e poi segni tu. Domani ricominciamo: tocca a me.","L'hai calciata come nelle nostre sfide dopo l'allenamento. Lì, però, vincevo io."]},
  sm_mentor_advice:{0:["Te l'avevo detto come si muovevano, e tu ci hai lavorato davvero. Il gol è tuo, un pezzetto è mio."]}};
/* il fischio finale: {tipo:'compagno',nome,frase} oppure {tipo:'mister',frase} */
function dopoGara2397(p,g){try{if(!g||!g.club)return null;
  if((g.gol|0)>0&&!g.persa){const c=Object.keys(COMPAGNO_2397).map(da=>({da,o:_viva2397(p,da,20)})).filter(x=>x.o&&x.o.n&&COMPAGNO_2397[x.da][x.o.c]&&(p.teammates||[]).some(t=>t&&t.name===x.o.n)&&!_giocate2397(p,x.o.a,m=>(m.goals|0)>0&&!(!m.won&&!m.drew))).sort((a,b)=>b.o.a-a.o.a)[0];
    if(c){const L=COMPAGNO_2397[c.da][c.o.c];return{tipo:"compagno",nome:c.o.n,frase:L[Math.abs(hashStr(c.o.n+"|"+c.o.a))%L.length]};}}
  const o=_viva2397(p,"pr_2394",12);
  if(o&&o.r&&_mister2394(p)&&!_chiusa2397(p,"pr_2394")&&!g.persa&&+g.voto>=7&&!_giocate2397(p,o.a,m=>+m.rating>=7&&!(!m.won&&!m.drew)))
    return{tipo:"mister",frase:"“"+o.r+"”: me l'avevi detto "+_quando2393(o.d)+", e oggi l'ho visto."};
  return null;}catch(_e){return null;}}
/* [giro 2635 · PO-2862] LA STESSA PROPOSTA, ANNI DOPO, SA COM'ERA ANDATA. Misurato: in nove stagioni 7-11 scelte comuni tornano identiche parola per parola
   (scuola calcio, partita di solidarieta', sogno, criptovaluta, orologi, scommessa…). Quando una di queste torna dopo almeno due stagioni, la frase parte
   dalla risposta data allora (impMem, gia' nel salvataggio); scelte, effetti, frequenza e id non cambiano. `c`:1 = vale solo se sei ancora nello stesso
   club. {q} = quanto tempo fa. Rosso window.__CPM_NO_G2635. */
const _no2635=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2635;}catch(_e){return false;}};
const RITORNI_2635={
  wi_donazione:{t:["{Q} avevi giocato la partita di solidarietà e l'associazione ha appeso la foto in ufficio. Ti richiamano: stessa causa, stesso campo in salita.","{Q} alla partita di solidarietà avevi detto di no. Ci riprovano: «Stavolta le porte sono più piccole, si corre meno»."]},
  wi_giovani_accademia:{c:1,t:["{Q} eri andato alla scuola calcio. Uno di quei bambini adesso è alto quanto te e ti ha mandato un disegno. Ti aspettano di nuovo.","{Q} alla scuola calcio non eri potuto andare. Ti hanno tenuto la sedia, col nome scritto a pennarello."]},
  wi_sogno:{t:["Di nuovo quel sogno: la finale, il pallone che arriva. {Q} ti eri svegliato carico. Stavolta hai visto anche la faccia del portiere.","Di nuovo quel sogno, la finale e il gol. {Q} avevi alzato le spalle. Stanotte però ti sei svegliato con le braccia alzate."]},
  wi_tifosi:{c:1,t:["Fuori dal centro sportivo c'è un gruppo di tifosi. Uno ha la foto che avete fatto {q}, e vuole rifarla uguale: stessa posa, stesso pollice.","Fuori dal centro sportivo c'è un gruppo di tifosi. {Q} eri passato di corsa: stavolta uno ha un cartello, «Bastano due minuti»."]},
  wi_scommessa_amici:{t:["Gli amici ci riprovano con la scommessa sul campionato. {Q} avevi detto di no, e per te è ancora vietata: «Dai, sono passati anni».","Gli amici ti cercano per un'altra scommessa sul campionato. Quella di {q} poteva costarti caro: per te è vietata, oggi come allora."]},
  wi_compagno_prestito:{t:["Un compagno ti prende da parte: ha bisogno di un prestito. Non sa che {q} ne avevi aiutato un altro, perché tu non l'hai mai detto a nessuno.","Un compagno ti prende da parte: ha bisogno di un prestito. {Q}, a un altro, avevi trovato un consulente. Lui ti dice subito: «Il consulente ce l'ho già»."]},
  wi_ex_club:{t:["Ti riscrive l'ex compagno di {q}: «Allora dicevi che eri felice lì. Lo sei ancora, o ti mancano i vecchi tempi?»","Ti riscrive l'ex compagno di {q}: «Mi avevi risposto che è il calcio e si va avanti. Io sono andato avanti. Tu?»","Ti riscrive l'ex compagno di {q}: «Mi avevi detto che un po' ti mancavano, i vecchi tempi. Anche a me. Ancora?»"]},
  wi_cripto:{t:["L'amico della criptovaluta è tornato. {Q} ci avevi puntato una fetta. Adesso ne ha un'altra: «Questa è diversa». Rischio alto, tutto o niente.","L'amico della criptovaluta è tornato. {Q} gli avevi detto di no. Adesso ne ha un'altra, e una cravatta: rischio alto, tutto o niente."]},
  wi_videogioco:{t:["Esce il seguito del videogioco in cui eri entrato {q}. Ti vogliono di nuovo, e promettono che stavolta la faccia ti somiglia.","{Q} col videogioco avevi chiesto troppo ed era saltato tutto. La software house ci riprova, e la prima cifra la dicono loro."]},
  wi_orologi_squadra:{t:["Gli orologi che avevi regalato {q} sono ancora ai polsi di mezza squadra. I nuovi guardano, e non dicono niente. Ci pensi di nuovo: costa parecchio.","{Q} al posto degli orologi avevi offerto una cena, e se la ricordano per il conto. Ti torna l'idea: un orologio a ogni compagno."],c:1},
  wi_asta_maglia:{c:1,t:["L'asta dei tifosi torna. {Q} i tuoi scarpini autografati li aveva presi una nonna, per il nipote. Quest'anno chiedono la maglia, e un gesto in più.","L'asta dei tifosi torna. {Q} avevi dato la maglia e basta. Quest'anno la richiesta è scritta più in grande: «E un gesto in più?»"]},
  wi_bonus_gol_social:{t:["Lo sponsor del bonus gol si rifà vivo: {q} avevi accettato, col logo sui tuoi social. Il logo nuovo è più grande. Anche il bonus, dicono.","Lo sponsor del bonus gol si rifà vivo: {q} avevi rifiutato per via del logo sui social. Il logo c'è ancora. «Più piccolo», assicurano."]},
  wi_insonnia:{t:["Notte bianca, come {q}. Quella volta avevi guardato video fino all'alba e la mattina dopo si vedeva. La partita di sabato è ancora lì.","Notte bianca, come {q}. Allora avevi respirato piano e il sonno era arrivato. Stanotte la partita di sabato fa più rumore."]},
  wi_genitori_tribuna:{t:["I tuoi genitori hanno tenuto i biglietti della tribuna di {q} dentro un libro. Vorrebbero tornare a vederti: viaggio e hotel a carico tuo.","{Q} li avevi sentiti al telefono. Stavolta tua madre ha già chiesto che tempo fa da te sabato: vogliono venire, viaggio e hotel a carico tuo."]},
  wi_famiglia_visita:{t:["I tuoi genitori vogliono tornare a trovarti, proprio nella settimana più piena. {Q} tuo padre ti aveva aggiustato una mensola. Porta gli attrezzi.","I tuoi genitori vogliono venire, proprio nella settimana più piena. {Q} avevi rimandato di un mese. Tua madre dice che il mese è finito da un pezzo."]},
  wi_sponsor:{t:["Un marchio sportivo ti propone un accordo minore. {Q} una firma così ti era sembrata grande. Le scarpe sono comode, almeno.","Un marchio sportivo ti propone un accordo minore. {Q} avevi preferito aspettare qualcosa di più grande. Te lo ricordano nella prima riga."]},
  wi_personal_chef:{t:[null,"Lo specialista di nutrizione si ripresenta. {Q} gli avevi detto che stavi bene così. «E adesso?» Se lo prendi entra nello Staff privato, nell'Ufficio."]},
  wi_ct_radar:{t:["Il commissario tecnico è di nuovo a bordo campo col taccuino. {Q} ti eri superato. Stavolta ha portato anche gli occhiali.","Il commissario tecnico è di nuovo a bordo campo col taccuino. {Q} ti eri allenato come sempre, e lui aveva scritto lo stesso qualcosa."]},
  wi_fan_speciale:{c:1,t:["Fuori dallo stadio un ragazzino ti mostra una foto stropicciata: eravate voi due, {q}. Adesso ha con sé la sorella, con la tua maglia. Ti fermi?","Fuori dallo stadio c'è un bambino con la tua maglia. {Q} a uno come lui avevi fatto un sorriso, di fretta. Questo non dice niente: aspetta."]},
  wi_massaggiatore_addio:{c:1,t:["Della festa per il massaggiatore, {q}, parlano ancora. Adesso va in pensione la signora della lavanderia: trent'anni di maglie. Organizzi di nuovo a tue spese?","Al massaggiatore, {q}, avevate fatto un applauso. Adesso va in pensione la signora della lavanderia: trent'anni di maglie. Puoi organizzarle una festa a tue spese."]},
  wi_esports:{t:["La squadra esports di cui eri diventato il volto {q} ha vinto un torneo, e ti ha dedicato la vittoria. Vogliono rinnovare.","{Q} alla squadra esports avevi detto di no. Hanno chiamato il loro capitano come te, e ora ci riprovano."]},
  wi_polemica_social:{t:["Un altro insulto online che diventa virale. {Q} avevi risposto per le rime, e c'è chi ha ancora la schermata. I tuoi fan aspettano.","Un altro insulto online che diventa virale. {Q} avevi lasciato perdere e parlato in campo. I tuoi fan aspettano di vedere se tieni."]},
  wi_viaggio:{c:1,t:["Partenza anticipata, ore libere in albergo. {Q} avevate giocato fino a cena, e qualcuno vuole ancora la rivincita.","Partenza anticipata, ore libere in albergo. {Q} avevi passato il pomeriggio sui video dell'avversario. Il computer è già in carica.","Partenza anticipata, ore libere in albergo. {Q} eri finito in palestra da solo. Stavolta la chiave è già alla reception, col tuo nome."]},
  wi_sosta_nazionali:{c:1,t:["Sosta per le nazionali. {Q} avevi staccato la spina. Il preparatore del club lo sa, e ti lascia il programma sotto la porta lo stesso.","Sosta per le nazionali. {Q} eri rimasto a lavorare col preparatore del club. Lui ha già messo i coni; a casa hanno già messo l'acqua per la pasta."]},
  wi_tv_primaserata:{t:["La TV di {q} ti rivuole in prima serata, ed è di nuovo la sera prima della gara. La poltrona è la stessa, il conduttore ha più capelli.","La TV ti rivuole in prima serata, ed è di nuovo la sera prima della gara. {Q} avevi scelto la partita. «Registriamo presto», dicono."]},
  wi_crioterapia:{c:1,t:["Il preparatore riapre la vasca del freddo. {Q} ci eri entrato, e si era sentito fino al parcheggio. «Ti farà bene, ma è un inferno».","Il preparatore riapre la vasca del freddo. {Q} avevi scelto la doccia calda. «Il ghiaccio è fresco di giornata», ti dice, serio."]},
  wi_dieta_ferrea:{t:["Il nutrizionista propone un'altra settimana di dieta ferrea. {Q} l'avevi seguita alla lettera, e al settimo giorno sognavi il pane.","Il nutrizionista propone un'altra settimana di dieta ferrea. {Q} ti eri concesso uno sgarro. Lui lo sa: ha trovato lo scontrino."],c:1},
  wi_torneo_padel:{t:["Torna il torneo di padel nel giorno libero. {Q} avevi giocato per vincere, e qualcuno non te l'ha ancora perdonato.","Torna il torneo di padel nel giorno libero. {Q} avevi tifato dal divano. Ti hanno già iscritto, a matita."],c:1},
  wi_giovane:{t:["Un altro giocatore della Primavera ti chiede di allenarsi con te. Quello di {q} ne aveva parlato per mesi, a quanto pare.","Un giocatore della Primavera ti chiede di allenarsi con te. {Q} avevi detto di non avere tempo; lui l'ha sentito dire, e te lo chiede lo stesso."],c:1},
  wi_podcast:{t:["Il podcast di {q} ti rivuole: la tua puntata è ancora una delle più ascoltate, soprattutto il pezzo in cui ridi.","Il podcast a cui avevi detto di no {q} ci riprova. Ha promesso domande corte."]},
  wi_influencer:{t:["{Q} avevi aperto le porte a un influencer, e nel video si vedeva passare il mister in ciabatte. Ne arriva un altro: vuole «una giornata con te».","{Q} avevi detto che il centro sportivo è sacro. Un altro influencer ci riprova: si accontenta «anche del parcheggio»."],c:1},
  wi_pioggia_scelta:{t:["Diluvia di nuovo. {Q} eri uscito sotto l'acqua e gli scarpini hanno impiegato tre giorni ad asciugare. Campo fangoso o palestra?","Diluvia di nuovo. {Q} avevi scelto la palestra. Dalla finestra si vede il campo: più che un campo, un lago. Fuori o dentro?"]},
  wi_giornata_libera:{c:1,t:["Giorno libero. {Q} eri andato al mare coi compagni, e c'è ancora chi ha la sabbia nella borsa. Di nuovo mare, o palestra da solo?","Giorno libero. {Q} avevi scelto la palestra, da solo. I compagni ti mandano una foto del mare. Il mare di oggi, con una sdraio vuota."]},
  wi_compleanno_tifosi:{c:1,t:["È il tuo compleanno, e i tifosi sono di nuovo fuori dallo stadio. {Q} eri uscito a salutarli tutti: stavolta la torta ha due piani.","È il tuo compleanno, e i tifosi sono di nuovo fuori dallo stadio. {Q} avevi festeggiato in famiglia. Hanno portato una fetta anche per loro."]},
  wi_extra_portieri:{t:["I portieri ti aspettano: {q} li avevi fatti restare finché faceva buio, e vogliono la rivincita. Sessione extra di tiri in porta.","Il preparatore dei portieri ti offre una sessione extra di tiri in porta. {Q} avevi già dato tutto. «Stasera i miei sono in giornata», avverte."],c:1},
  wi_casa_citta:{c:1,t:[null,"{Q} avevi preferito l'affitto, e il padrone di casa ha imparato i tuoi orari. In vendita c'è la «Casa in città» dei tuoi beni: ti radica alla piazza, ma immobilizza liquidità."]},
  wi_bimbo_sogno:{t:["Un altro papà ti scrive: suo figlio è malato e sogna di conoscerti. Ha saputo del bambino che avevi invitato all'allenamento {q}.","Un altro papà ti scrive: suo figlio è malato e sogna di conoscerti. {Q}, a un bambino come lui, avevi mandato la maglia e un videomessaggio."]},
  wi_ciclo_forza:{c:1,t:["Il preparatore atletico del club ripropone il ciclo extra di forza. {Q} l'avevi fatto completo. «Le scale, quella settimana, le ricordo anch'io».","Il preparatore atletico del club ripropone il ciclo extra di forza. {Q} avevi scelto la seduta leggera. Lui ha già caricato il bilanciere, per ogni evenienza."]},
  wi_auto_lusso:{t:["Il concessionario di {q} ti richiama: un'altra auto di lusso per un mese, in cambio di qualche post. L'ultima l'avevi riportata senza un graffio.","Il concessionario ci riprova: auto di lusso per un mese, in cambio di qualche post. {Q} avevi tenuto la tua. Ti chiede se parte ancora."]}
};
function ritorno2635(im,p){try{if(_no2635()||!im||im.seg||(p.proStatus||"u18")!=="pro")return null;const r=RITORNI_2635[im.id];if(!r)return null;const o=impMem154(p,im.id),n=o?(p.season||1)-(o.s||p.season||1):0;
  if(!o||!(o.c>=0)||n<2||(r.c&&o.k!==_clubK154(p)))return null;const t=r.t[o.c];if(!t)return null;const q=_n2631(n)+" anni fa";return t.replace(/\{q\}/g,q).replace(/\{Q\}/g,q.charAt(0).toUpperCase()+q.slice(1));}catch(_e){return null;}}
function vesti2393(im,p){try{const _r2635=ritorno2635(im,p);if(_r2635)return{im:{...im,txt:_r2635},extra:{}};if(im&&im.f2457)return{im:{...im,txt:im.f2457(p)},extra:{}};if(!im||!im.seg)return{im,extra:{}};const o=impMem154(p,im.seg.da)||{},mio=SEGUITI_2393.indexOf(im)>=0;
  const extra={};if(o.n){const tm=(p.teammates||[]).find(t=>t&&t.name===o.n);if(tm)extra.teammate={name:tm.name,icon:tm.icon,archetype:tm.archetype};}
  if(!_no2393(2396)&&!o.r&&o.c>=0){const og=WEEKLY_IMPULSES.find(x=>x.id===im.seg.da)||SPOGLIATOIO_MOMENTS.find(x=>x.id===im.seg.da);const c=og&&impScelte289(og.choices,p)[o.c];
    if(c&&c.txt)extra.ricorda={s:String(c.txt),q:_quando2393(absW154(p)-(o.a||0))};}
  return{im:mio?{...im,txt:_riempi2393(im.txt,im,p)}:im,extra};}catch(_e){return{im,extra:{}};}}
/* [PO-289 · giro 84] il «preparatore atletico»/«nutrizionista» che propone una seduta e' personale DEL CLUB (gratis, una tantum), non lo staff
   privato dell'Ufficio: il testo lo dice (col rosso __CPM_NO_IMP289 resta quello di prima). */
[["wi_ciclo_forza","Il preparatore atletico propone","Il preparatore atletico del club propone"],
 ["wi_staff","Il preparatore atletico ti propone","Il preparatore atletico del club ti propone"],
 ["wi_analisi_video","Il preparatore atletico ti propone","Il preparatore atletico del club ti propone"],
 ["wi_crioterapia","Il preparatore consiglia","Il preparatore del club consiglia"],
 ["wi_sosta_nazionali","extra col preparatore.","extra col preparatore del club."],
 ["wi_dieta_ferrea","Il nutrizionista propone","Il nutrizionista del club propone"]].forEach(function(r){
  const im=WEEKLY_IMPULSES.find(function(x){return x.id===r[0];});if(!im||typeof im.txt!=="string"||im.txt.indexOf(r[1])<0)return;
  const t0=im.txt;Object.defineProperty(im,"txt",{get:function(){return no289()?t0:t0.replace(r[1],r[2]);},configurable:true,enumerable:true});});

/* ========================================
   SPRINT 24 — C: LA STAMPA TI RICORDA (GIORNALISTI)
======================================== */
const JOURNALIST_POOL=[
  {id:"j_ferretti",name:"Marco Ferretti",paper:"Sprint Sportivo",icon:"📰",color:"#ef4444",type:"critico",desc:"Analitico e spietato. Ti esalta quando meriti, ti demolisce quando sbagli."},
  {id:"j_esposito",name:"Sofia Esposito",f:true,paper:"Diretta TV",icon:"📺",color:"#3b82f6",type:"fan",desc:"Appassionata. Ha già deciso che sei speciale — ma non tollera tradimenti."},
  {id:"j_neri",name:"Giovanni Neri",paper:"Cronaca di Sport",icon:"🔍",color:"#7c3aed",type:"investigativa",desc:"Caccia gli scoop. Tratta ogni risposta come un indizio."},
  {id:"j_lombardi",name:"Anna Lombardi",f:true,paper:"Zona Mista",icon:"🎙️",color:"#f59e0b",type:"fan",desc:(_g260()?"Ti segue dalla Primavera. Ha una vera stima nei tuoi confronti.":"Ti segue dalla U18. Ha una vera stima nei tuoi confronti.")/* [giro 260 · decisione PO D «Ovunque Primavera»] */},
  {id:"j_ricci",name:"Davide Ricci",paper:"Cifre del Calcio",icon:"📊",color:"#10b981",type:"critico",desc:"Statistiche e fredda razionalità. Non mente mai — e non è sempre bello."},
  {id:"j_greco",name:"Elena Greco",f:true,paper:"Sport in Rete",icon:"🌐",color:"#8b5cf6",type:"investigativa",desc:"Interesse politico e sportivo si mescolano. Attenzione a cosa riveli."},
];
/* [7.999.99 PO-169 «giornaliste senza volto», decisione PO 01/10: usare le figurine gia' nel catalogo] La figurina femminile c'era
   (tipo «giornalista_f», 7.999.23) ma l'intervista copiava nome, colore e icona della giornalista PERDENDO il segno `f`: Sofia
   Esposito, Anna Lombardi ed Elena Greco uscivano col volto maschile. E i salvataggi creati prima del segno non lo hanno. Ora il
   sesso si legge da qui: segno `f`, oppure l'elenco ufficiale per id/nome, oppure le telecroniste. Rosso __CPM_NO_GIORN169. */
function giornalistaDonna(j){if(!j)return false;if(j.f)return true;if(typeof window!=='undefined'&&window.__CPM_NO_GIORN169)return false;
  const p=JOURNALIST_POOL.find(x=>(j.id&&x.id===j.id)||(j.name&&x.name===j.name));if(p&&p.f)return true;
  try{return !!(typeof TELECRONISTE_F23!=='undefined'&&j.name&&TELECRONISTE_F23.has(j.name));}catch(_e){return false;}}

/* ========================================
   SPRINT 62 — NOTIZIE DELLA LEGA
======================================== */
const LEAGUE_NEWS_TEMPLATES=[
  {e:"🤕",t:"Infortunio a $C: stop di due settimane per il loro attaccante"},
  {e:"💪",t:"$C recupera il capitano in extremis: torna titolare sabato"},
  {e:"📢",t:"Mercato in fermento: $C vicino a chiudere un colpo a sorpresa"},
  {e:"🔄",t:"$C cede un titolare all'estero: affare da 8 milioni"},
  {e:"🔥",t:"$C in striscia positiva: tre vittorie consecutive, nessuno li ferma",w:5},
  {e:"📉",t:"Crisi profonda a $C: solo 2 punti nelle ultime cinque giornate",w:7},
  {e:"⚽",t:"Goleada storica: $C travolge l'avversario per 5-0"},
  {e:"🟥",t:"Squalifica pesante per il difensore di $C: salterà tre gare"},
  {e:"🏟️",t:"Record di abbonati: $C registra il sold-out per l'intero girone di ritorno",w:18},
  {e:"📣",t:"I tifosi di $C protestano davanti alla sede: tensioni con la dirigenza"},
  {e:"👔",t:"$C cambia modulo: il tecnico sperimenta la difesa a tre"},
  {e:"🌟",t:"Il giovane talento di $C convocato per la prima volta in nazionale"},
  {e:"🏆",t:"Lotta al titolo: $C a soli due punti dalla vetta dopo la vittoria di ieri",w:8},
  {e:"⚠️",t:"$C scivolato in zona retrocessione: la dirigenza chiede una reazione immediata"},
  {e:"🎯",t:"Il bomber di $C raggiunge quota 10 reti: già superato il totale dello scorso anno",w:16},
  {e:"📰",t:"La stampa esalta $C: «Miglior collettivo della giornata di campionato»"},
  {e:"🔁",t:"Trattativa sorprendente: $C e $C2 valutano uno scambio di prestiti"},
  {e:"📊",t:"$C è la difesa meno battuta del campionato con soli 8 gol subiti",w:10},
  {e:"🧤",t:"$C rinnova il portiere per altre tre stagioni: «È il pilastro del nostro futuro»"},/* [7.208.0] via l'anno di calendario: il gioco conta stagioni, non anni (questo pool è oggi inutilizzato — vedi generateLeagueNews — ma la copia resta corretta se venisse riattivata) */
  {e:"😤",t:"Polemiche arbitrali dopo $C: il tecnico espulso, 2 turni di stop"},
  {e:"🌧️",t:"Rinviata la partita di $C per maltempo: recupero in infrasettimanale"},
  {e:"🎉",t:"Centenario del club: $C festeggia con uno spettacolo prima del match di sabato"},
  {e:"🛒",t:"$C si muove sul mercato degli svincolati: due nomi nel mirino del ds"},
  {e:"📱",t:"Il capitano di $C pubblica un messaggio d'addio ai tifosi: futuro incerto"},
];

/* ========================================
   SPRINT 25 — A: IL MOMENTO (career-defining, non-repeatable)
======================================== */
// [7.159.0 direttiva PO «eventi/impulsi/opportunità ESCLUSIVI e meno noiosi per l'intera carriera» — A]
//   FASE DI CARRIERA: classifica il giocatore in un arco di vita (astro emergente → titolare → stella → bandiera →
//   veterano → lotta) così i MOMENTI esclusivi e le opportunità capitano «solo a te, ora». Puro/deterministico.
//   Priorità: giovinezza → difficoltà (riserva) → fama globale → fedeltà pluriennale → età → default titolare.
/* [giro 649 PO-813, scelta di Antonio 05/12 18:46 «Più requisiti»] «Il Predestinato» (prime pagine: «È LUI il predestinato») era
   scattato con popolarita' 29/100, in rotazione e col club al 9° posto: guardava solo OVR >= 72 e fase astro. Ora vuole anche
   la popolarita' almeno al gradino sopra «Conosciuto» (Apprezzato, >= 40: stesse soglie dei gradini in Home, GRADINI235) e il
   rendimento da titolare: media voto >= 6,8 nelle ultime 5 partite della stagione (la soglia del «titolare» di calcSquadRole),
   con almeno 5 partite. Rosso __CPM_NO_G649 = regola di prima. Guardiano `npm run predestinato-649`. */
const POP_PRED649=40,VOTO_PRED649=6.8;
function rendimentoTitolare649(p){const mh=((p&&p.matchHistory)||[]).filter(m=>m&&typeof m.rating==="number");if(mh.length<5)return false;
  const r=mh.slice(-5);return r.reduce((s,m)=>s+m.rating,0)/r.length>=VOTO_PRED649;}
function predestinatoVecchio649(p){return !!p&&(p.proStatus||"u18")==="pro"&&careerPhase(p)==="astro"&&(p.ovr||60)>=72&&(p.season||1)>=2;}/* [7.161.0 M2] gate pro: careerPhase ritorna «astro» anche per gli U18 */
function predestinato649(p){const v=predestinatoVecchio649(p);if(typeof window!=="undefined"&&window.__CPM_NO_G649)return v;
  return v&&(p.popularity||0)>=POP_PRED649&&rendimentoTitolare649(p);}
/* [giro 1487] «Il Volto della Lega» e «La Campagna Mondiale» dicono che sei la stella del campionato e del mondo: con la sola
   popolarita' (fase «stella», 82+) arrivavano anche a un giocatore di Lega B 16° in classifica con 1 gol (sonda misura-racconti-1480,
   carriera E stagione 4) o con 8-14 gol a stagione. Ora servono anche i numeri: almeno una stagione da 15 gol (fra quelle chiuse e
   quella in corso). La taratura della popolarita' resta com'e' (decide Antonio). Rosso __CPM_NO_G1487 = solo la popolarita'. */
function stellaVera1487(p){if(typeof window!=='undefined'&&window.__CPM_NO_G1487)return true;
  const best=Math.max(p&&p.goals||0,...((p&&p.history)||[]).map(h=>(h&&h.goals)||0));return best>=15;}
function primoTrofeoFresco1488(p){if(typeof window!=='undefined'&&window.__CPM_NO_G1488)return true;
  const t=(p.trophies||[])[0];if(!t)return false;const s=p.season||1,w=p.week||1,ts=t.season||0;return ts===s||(ts===s-1&&w<=8);}
function careerPhase(p){try{
  if(!p||(p.proStatus||"u18")!=="pro")return "astro";
  const age=p.age||18,pop=p.popularity||20,role=p.squadRole||"rotazione",trust=p.coachTrust||60;
  const cid=p.club&&(p.club.id||p.club.n);
  const clubSeasons=((p.fanLegend||[]).find(f=>f&&f.clubId===cid)||{}).seasons||0;
  /* [7.161.0 M2] priorità riviste dal super-test: la LOTTA vince anche sul giovane (un 21enne riserva in crisi
     vive l'arco della riconquista, non quello del predestinato) e il VETERANO vince su stella/bandiera
     (a 32+ «L'Ultimo Ballo»/«Il Dopo-Carriera» devono essere raggiungibili anche per le stelle globali). */
  if((role==="riserva"||role==="primavera")&&trust<55)return "lotta";
  if(age<=21)return "astro";
  if(age>=32)return "veterano";
  if(pop>=82)return "stella";
  if(clubSeasons>=5)return "bandiera";
  return "titolare";
}catch(_e){return "titolare";}}
/* ============================================================================================
   [7.412.0 EVOLUTIVA PO «VITA DELL'EROE»] — eventi di vita quotidiana: contorno leggero,
   contestuale, ANTI-RIPETITIVO. Riusa i sistemi esistenti: il modale settimanale
   (setWeekLiveModal), gli effetti `ef` degli eventi random, `worldMemory` come Storia
   dell'Eroe, il procuratore gia' vivo. QUALITA' > QUANTITA': trenta eventi, ognuno risponde
   alla domanda «aggiunge davvero qualcosa alla carriera?».
   Rarita': c=comune (cooldown 8 sett.) · r=raro (25 sett., max 2 per carriera) · u=UNICO
   (una volta sola). In piu': cooldown di CATEGORIA (3 sett.) e stato persistito nel save
   (vitaSeen/vitaCat, campi ADDITIVI: i salvataggi esistenti li vedono nascere vuoti).
   `next:` incatena un seguito a ~2 settimane (poche catene, speciali). `txt` puo' essere
   funzione di p per i testi contestuali. Vincoli PO rispettati: niente VAR/replay/autogol/
   allenamento, nessuna meccanica calcistica nuova. */
/* [giro 709 PO-918 «c'e' gente che chiama l'eroe ma non ho idea di chi siano, mai sentiti prima»] il procuratore
   compariva col SOLO nome («📞 Marco Bianchi, di sera: ...») in una finestra intitolata «Questa settimana»: nessuna
   parola diceva chi fosse. Ora il nome porta sempre il ruolo («Marco Bianchi, il tuo procuratore»); `fine` e' la
   punteggiatura che chiude l'inciso quando la frase continua col verbo. Rosso: window.__CPM_NO_G709. */
const _no709=()=>(typeof window!=="undefined"&&!!window.__CPM_NO_G709);
const chiamante709=(nome,ruolo,fine)=>(_no709()?nome:`${nome}, ${ruolo}${fine||""}`);
const _vitaAgName=(p,fine)=>{const n=p&&p.agent&&(p.agent.name||p.agent.n);return n?chiamante709(n,"il tuo procuratore",fine):"Il tuo procuratore";};
/* [giro PO-395] ultima gara DAVVERO giocata, solo se recente (stessa stagione, al massimo 2 settimane prima): mai un risultato inventato */
const _no436=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G436;}catch(_e){return false;}};
const _no395=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G395;}catch(_e){return false;}};
const ultima395=(p)=>{if(_no395())return null;const mh=(p&&p.matchHistory)||[];const l=mh[mh.length-1];if(!l||!l.opponent)return null;if((l.season||1)!==(p.season||1))return null;const d=(p.week||1)-(l.week||1);return(d>=0&&d<=2)?l:null;};
const importante395=(l)=>!!(l&&(l.euro||l.cup||l.coppa||l.national||l.nazionale||l.derby||(l.goals||0)>=2||(l.rating||0)>=8.5));
const VITA_EVENTS=[
  // ---- SPOGLIATOIO E COMPAGNI ----
  {id:"vita_sfotto_gol",cat:"squadra",r:"c",cond:p=>{const mh=p.matchHistory||[];const lm=mh[mh.length-1];return !!(lm&&(lm.goals||0)>=1);}/* [7.438.0 collaudo PO «la partita precedente l'eroe non ha segnato! ci deve essere un filo conduttore»] lo sfotto' sul «bel gol» esce solo se il gol c'e' stato DAVVERO nell'ultima partita */,txt:"💬 Gruppo squadra: «Bel gol. Però ammettilo: volevi crossare 😂». Rispondi con la foto della tua esultanza e la scritta \"tutto voluto\". Pioggia di risate.",ef:{morale:5}},
  {id:"vita_cena_squadra",cat:"squadra",r:"c",fest:true,txt:"🍕 Cena di squadra improvvisata dopo l'allenamento: il portiere paga per una scommessa persa. Si ride fino a mezzanotte.",ef:{morale:7,chem:3}},
  {id:"vita_scherzo_scarpe",cat:"squadra",r:"c",cond:p=>no352()||veterano352(p)||giovane352(p)||(nuovo352(p)&&eta352(p)<=27)/* [giro 352 PO-613] la vittima e' il giovane o il nuovo arrivato; il trentenne e' il veterano */,txt:p=>(!no352()&&veterano352(p))?"🧦 Il ragazzo salito dalla Primavera trova gli scarpini appesi alla traversa. Tu fischietti innocente: la tradizione l'hai portata tu, anni fa. Domani lo aiuti a scegliere la sua prima vittima.":"🧦 Trovi gli scarpini appesi alla traversa. Il veterano fischietta innocente. La tradizione va rispettata: domani tocca a te scegliere la vittima.",ef:{morale:4}},
  {id:"vita_consiglio_veterano",cat:"squadra",r:"c",cond:p=>no352()?((p.ovr||60)<78):(((p.ovr||60)<78&&giovane352(p)&&!p.isCaptain)||veterano352(p))/* [giro 352 PO-613] il consiglio lo riceve il giovane; il trentenne lo da' */,txt:p=>(!no352()&&veterano352(p))?"🎙️ A fine allenamento trattieni il ragazzo nuovo: «Guarda meno il pallone e più lo spazio. Il resto viene da sé.» Annuisce serio. Te l'aveva detto il tuo primo capitano.":"🎙️ Il capitano ti trattiene a fine allenamento: «Guarda meno il pallone e più lo spazio. Il resto viene da sé.» Te lo scrivi mentalmente.",ef:{form:3,morale:4}},
  {id:"vita_aiuto_compagno",cat:"squadra",r:"r",cond:p=>_no190("A")||(p.proStatus||"u18")==="pro",/* [giro 190 G181-01] «il ragazzo della Primavera» lo racconta chi non e' piu' della Primavera */txt:"🤝 Il ragazzo della Primavera ti chiede di restare dopo l'allenamento per i tiri. Un'ora dopo segna il suo primo gol in partitella e corre ad abbracciare TE.",ef:{morale:6,coachTrust:4},mem:"Il giorno in cui hai fatto da maestro"},
  {id:"vita_sale_pranzo",cat:"squadra",r:"c",cond:p=>(p.coachTrust||60)<60,txt:"😠 Il tuo concorrente di reparto non ti passa il sale a pranzo da tre giorni. La panchina pesa a tutti — ma il sale, dai.",ef:{morale:-3}},
  {id:"vita_gruppo_meme",cat:"squadra",r:"c",cond:p=>(p.popularity||20)>=40,txt:"📱 Il gruppo squadra è pieno di meme sulla tua ultima intervista. Il migliore lo ha fatto il magazziniere. Lo salvi anche tu.",ef:{morale:4,popularity:2}},
  {id:"vita_karaoke",cat:"squadra",r:"r",fest:true,txt:"🎤 Serata karaoke d'iniziazione per i nuovi: uno stona così tanto che il mister, di passaggio, applaude per pietà. Il video resta nel gruppo per sempre.",ef:{morale:6,chem:3},mem:"La serata karaoke passata alla storia"},
  // ---- SOCIAL, MEDIA E TIFOSI ----
  {id:"vita_telecronaca",cat:"social",r:"c",cond:p=>(p.goals||0)>=3,txt:"📱 Un tifoso ha montato il tuo ultimo gol con una telecronaca argentina d'epoca. 200mila visualizzazioni. Non capisci una parola, ma ti emozioni pure tu.",ef:{popularity:6,morale:4}},
  {id:"vita_tendenza",cat:"social",r:"r",cond:p=>(p.popularity||20)>=55,txt:p=>`🔥 Sei in tendenza. Migliaia di post sul tuo nome, metà complimenti e metà consigli tattici non richiesti. ${(p.club&&p.club.n)||"Il club"} ripubblica il migliore.`,ef:{popularity:8,morale:5},mem:"Il giorno in tendenza"},
  {id:"vita_opinionista",cat:"social",r:"c",cond:p=>(p.form||70)<55,txt:"💬 Un opinionista ti definisce «discontinuo come il wifi in galleria». Fa male perché è scritto bene.",ef:{morale:-4}},
  {id:"vita_bimbo_maglia",cat:"social",r:"r",cond:p=>no352()||nuovo352(p)/* [giro 352] «non c'erano ancora le tue»: il primo anno nel club */,txt:"🧒 Allo stadio un bambino ha la maglia bianca col tuo nome scritto a pennarello: non c'erano ancora le tue nella sua taglia. Gliela firmi. Non smette più di saltare.",ef:{morale:8,popularity:3},mem:"La maglia scritta a pennarello"},
  {id:"vita_mixed_zone",cat:"social",r:"c",txt:"🎙️ In zona mista ti chiedono: «Preferisci segnare o far segnare?» «Vincere», dici, e te ne vai. Il video gira dappertutto.",ef:{popularity:3,morale:2}},
  {id:"vita_meme_scivolata",cat:"social",r:"c",cond:p=>(p.form||70)<50,txt:"🙈 La tua scivolata a vuoto è diventata un meme. Lo posti tu per primo con scritto «pattinaggio artistico: 9.5». I tifosi ti perdonano tutto.",ef:{morale:2,popularity:4}},
  // ---- VITA DELL'EROE ----
  {id:"vita_primo_stipendio",cat:"vita",r:"u",cond:p=>(p.salary||0)>=10,txt:"💶 Il primo stipendio VERO. Lo guardi sul telefono per dieci minuti. Poi chiami casa: stasera offri tu, e non si discute.",ef:{morale:8},mem:"Il primo stipendio vero"},
  {id:"vita_auto",cat:"vita",r:"u",cond:p=>no289()?vitaSaldo281(p)>=80000/* [PO-281] il conto e' bankBalance: con p.bank non usciva mai */:uffOk289(p,"bene:auto")/* [PO-289] l'auto dell'Ufficio, se non e' gia' tua */,txt:p=>no289()?"🚗 Ti concedi l'auto che disegnavi sul diario a scuola. Il concessionario ti chiede un selfie. Guidi piano, ridendo da solo.":"🚗 Ti concedi l'auto che disegnavi sul diario a scuola. Il concessionario ti chiede un selfie. Guidi piano, ridendo da solo. (La trovi nell'Ufficio, fra i beni.)",get ef(){return no289()?{bank:-45000,morale:10}:{bank:-150000,popularity:3,coachTrust:-2,uff289:"bene:auto"};},mem:"L'auto dei sogni"},
  {id:"vita_casa",cat:"vita",r:"u",cond:p=>no289()?vitaSaldo281(p)>=250000/* [PO-281] idem */:uffOk289(p,"bene:casa")/* [PO-289] la casa dell'Ufficio, se non e' gia' tua */,txt:p=>no289()?"🏠 Le chiavi della prima casa TUA. La prima notte dormi per terra sul materasso, felice come mai.":"🏠 Le chiavi della prima casa TUA. La prima notte dormi per terra sul materasso, felice come mai. (La trovi nell'Ufficio, fra i beni.)",get ef(){return no289()?{bank:-180000,morale:12}:{bank:-250000,popularity:1,coachTrust:2,uff289:"bene:casa"};},mem:"La prima casa"},
  {id:"vita_compleanno",cat:"vita",r:"c",cond:p=>((p.week||1)%38)===(((typeof hashStr==="function"?Math.abs(hashStr((p.name||"eroe")+"_bday")):7)%30)+3),txt:"🎂 Compleanno. Lo spogliatoio ti aspetta con una torta e una foto tua da bambino trovata chissà dove, stampata in formato POSTER.",ef:{morale:6}},
  {id:"vita_caffe_oratorio",cat:"vita",r:"r",txt:"☕ Al bar un signore ti paga il caffè senza dire una parola. Poi, sulla porta: «Ti vedevo giocare all'oratorio. Non cambiare.»",ef:{morale:7},mem:"Il caffè dell'oratorio"},
  {id:"vita_famiglia_stadio",cat:"vita",r:"r",cond:p=>(p.popularity||20)>=30&&(no352()||primiAnni352(p))/* [giro 352] «per la prima volta nello stadio grande»: i primi anni da professionista */,txt:"👨‍👩‍👦 I tuoi in tribuna per la prima volta nello stadio grande. Li cerchi con lo sguardo al riscaldamento. Ci sono. Basta quello.",ef:{morale:9},mem:"La famiglia in tribuna"},
  {id:"vita_torneo_quartiere",cat:"vita",r:"r",cond:p=>(p.popularity||20)>=60,txt:"🏅 Il tuo quartiere ti ha intitolato il torneo estivo. La targa è storta e il campo è quello di sempre, con le buche. È il premio più bello dell'anno.",ef:{popularity:6,morale:7},mem:"Il torneo del quartiere"},
  // ---- EVENTI ASSURDI E MEMORABILI ----
  {id:"vita_tutto_calcolato",cat:"assurdo",r:"r",cond:p=>{const mh=p.matchHistory||[];const lm=mh[mh.length-1];return !!(lm&&(lm.goals||0)>=1);}/* [7.438.0] «ho APPENA visto il tuo gol»: idem, ultima partita */,txt:"😂 Messaggio di un compagno: «Ho appena visto il tuo gol. Era tutto calcolato?» Rispondi: «Ovviamente no.» «Lo sapevo.»",ef:{morale:6},mem:"«Era tutto calcolato?»"},
  {id:"vita_gatto",cat:"assurdo",r:"u",txt:"🐈 Un gatto entra al campo d'allenamento, ignora tutti e si accuccia proprio nel tuo zaino. Il mister: «Almeno lui ha scelto bene». Da oggi è la mascotte, e ha il tuo numero.",ef:{morale:5},mem:"Il gatto portafortuna"},
  {id:"vita_sosia",cat:"assurdo",r:"r",cond:p=>(p.popularity||20)>=45,txt:"👯 Un sosia firma autografi a tuo nome al centro commerciale. Il club, invece di denunciarlo, gli regala un abbonamento: «Porta bene».",ef:{popularity:4,morale:3},mem:"Il sosia dell'ipermercato"},
  {id:"vita_gps_buffet",cat:"assurdo",r:"u",cond:p=>(p.goals||0)>=5,txt:"📡 Riunione dati: il preparatore proietta la tua velocità massima stagionale. L'ha registrata il GPS... durante la corsa al buffet del ritiro. Applauso liberatorio.",ef:{morale:6},mem:"Il record del buffet"},
  // ---- IL FILO DEL PAESE [giro PO-395, scelta di Antonio 21/12 «Sì, falla»] ----
  /* il legame col paese d'origine resta vivo per tutta la carriera: il bar segue le partite, la famiglia scrive dopo le
     gare importanti, il paese fa festa per i grandi traguardi (e al ritiro: src/18, «addioPaese»). Solo FATTI dello
     storico (ultima gara giocata davvero): niente risultato inventato. Rosso: window.__CPM_NO_G395. */
  {id:"vita_paese_bar_vinto",cat:"paese",r:"r",cond:p=>{const l=ultima395(p);return !!(l&&l.won);},txt:p=>{const l=ultima395(p);return `📺 Al bar del paese hanno acceso la tua partita sul grande schermo. Finita la gara ${artNaz1426(l.opponent,"contro")}, il barista ha fatto il giro di caffè «a nome tuo». Tuo zio ti manda la foto del tavolo: tutti in piedi.`;},ef:{morale:5,popularity:2},mem:"Il bar del tuo paese festeggiò una tua vittoria davanti al grande schermo."},
  {id:"vita_paese_bar_perso",cat:"paese",r:"r",cond:p=>{const l=ultima395(p);return !!(l&&!l.won&&!l.drew);},txt:p=>{const l=ultima395(p);return `📺 Il bar del paese ha seguito la gara con ${l.opponent}, anche stavolta tutto esaurito. Dopo il fischio il barista ti difende con chiunque: «Era fuori posizione per colpa del centrocampo». Ti scrive tua madre: «Mangia, che domenica va meglio».`;},ef:{morale:3},mem:"Anche dopo una sconfitta il bar del tuo paese ti difese."},
  {id:"vita_paese_famiglia_gara",cat:"paese",r:"r",cond:p=>{const l=ultima395(p);return !!(l&&importante395(l));},txt:p=>{const l=ultima395(p);return l.won?`📱 Messaggio in famiglia, alle undici di sera: «Abbiamo visto tutto. Tuo padre non ha detto una parola per dieci minuti, poi ha chiamato la nonna». Contro ${l.opponent} una di quelle gare che si ricordano.`:`📱 Un messaggio di casa dopo la gara con ${l.opponent}: «Non è andata, ma ti abbiamo visto correre fino alla fine. Siamo orgogliosi uguale».`;},ef:{morale:6},mem:"Dopo una gara importante la famiglia ti scrisse da casa."},
  {id:"vita_paese_festa_gol",cat:"paese",r:"u",cond:p=>!_no395()&&(p.totalGoals||0)>=100,txt:"🎉 Il paese ha fatto festa per i tuoi 100 gol in carriera: striscione sul municipio, la banda sul sagrato e il sindaco con la fascia tricolore che legge un discorso troppo lungo. Qualcuno ha rifatto la tua prima maglia con il pennarello.",ef:{morale:10,popularity:5},mem:"Il tuo paese fece festa per i 100 gol: banda, striscione e il sindaco col discorso."},
  /* [giro 1488] «è arrivata la notizia del tuo primo trofeo» usciva fino a stagioni dopo (sonda misura-racconti-1480, carriera H:
     Coppa delle Nazioni a fine stagione 1, festa del paese alla 20ª settimana della 2): ora solo nella stagione del primo trofeo
     o nelle prime 8 settimane della successiva (i trofei di fine stagione). Rosso __CPM_NO_G1488 = qualsiasi momento. */
  {id:"vita_paese_festa_titolo",cat:"paese",r:"u",cond:p=>!_no395()&&(p.trophies||[]).length>=1&&primoTrofeoFresco1488(p),txt:"🏆 Al paese è arrivata la notizia del tuo primo trofeo: le campane suonano a mezzogiorno, il bar offre da bere e sulla piazza hanno steso un lenzuolo col tuo nome. Ti chiamano in videochiamata: non senti niente, ma vedi tutti.",ef:{morale:9,popularity:4},mem:"Il paese festeggiò il tuo primo trofeo: campane e lenzuolo con il tuo nome."},
  // ---- FATTI CHE CAPITANO UNA VOLTA SOLA [giro PO-436, scelta di Antonio 21/12 «Sì, falla»] ----
  /* r:"u" = una sola volta in carriera (motore anti-ripetizione di sempre). Il gol da centrocampo e' una SCOMMESSA DI
     ALLENAMENTO (mai un gol di campionato inventato); il compagno che si sposa e' un compagno VERO dello spogliatoio. */
  {id:"vita_raro_centrocampo",cat:"raro",r:"u",cond:p=>!_no436()&&(p.proStatus||"u18")==="pro"&&(p.ovr||60)>=62,txt:"🎯 Fine allenamento, scommessa col portiere: tiro dalla linea di centrocampo, caffè pagato per un mese a chi sbaglia. La palla disegna un arco lunghissimo e si infila sotto la traversa. Nessun record, nessuna telecamera: ma al campo se ne parlerà per anni.",ef:{morale:8,chem:3},mem:"Segnasti da centrocampo in allenamento, per scommessa. Nessuno ti credette finché non lo videro."},
  {id:"vita_raro_matrimonio",cat:"raro",r:"u",cond:p=>!_no436()&&(p.proStatus||"u18")==="pro"&&(p.season||1)>=2&&((p.teammates||[]).length>0),txt:p=>{const t=p.teammates||[];const m=t[Math.abs(hashStr((p.name||"x")+"|nozze436"))%t.length]||{};return `💍 ${m.name||"Un compagno"} si sposa e ti vuole al tavolo dei testimoni. Il pranzo dura sei ore, la squadra canta in coro e il mister, in lacrime, brinda «al pallone, ma solo per oggi».`;},ef:{morale:7,chem:6},mem:"Fosti ospite al matrimonio di un compagno di squadra: la festa più lunga della stagione."},
  {id:"vita_raro_estero",cat:"raro",r:"u",cond:p=>!_no436()&&(p.popularity||20)>=45&&(p.proStatus||"u18")==="pro"&&natale1602(p),txt:"✈️ In vacanza, in una città dove nessuno dovrebbe conoscerti, un signore al ristorante ti fissa, poi si alza: «Sei tu! Ti seguo da quando giocavi con la Primavera». Ha una sciarpa nello zaino. La fai firmare dal cameriere come testimone.",ef:{morale:7,popularity:3},mem:"Un tifoso ti riconobbe all'estero, in vacanza, e ti chiese la firma su una sciarpa."},
  // ---- SETTIMANE DA TRENTENNE [giro PO-436]: piu' recupero, consigli ai giovani, meno feste (peso nel motore) ----
  {id:"vita_30_recupero",cat:"maturita",r:"c",cond:p=>!_no436()&&(p.age||18)>=30,txt:p=>`🧊 Il fisioterapista ti ferma a metà seduta: «${(!no1603()&&(p.age||18)>=32)?"Dopo i trent'anni":"A trent'anni"} il lavoro che non si vede conta quanto quello che si vede». Vasca fredda, stretching, a letto presto. Il tuo corpo ti ringrazia, a modo suo.`/* [giro 1603] a 34 anni «A trent'anni» suonava sbagliato: dai 32 «Dopo i trent'anni» */,ef:{fatigue:-8,morale:2}},
  {id:"vita_30_giovane",cat:"maturita",r:"c",cond:p=>!_no436()&&(p.age||18)>=30&&(p.proStatus||"u18")==="pro",txt:"🧑‍🏫 Un ragazzo della Primavera si ferma dopo l'allenamento: «Posso chiederti come ti prepari alle gare?». Gli spieghi il tuo rito del giovedì, i tempi del riscaldamento e perché non si salta mai il defaticante. Ti ascolta con gli occhi spalancati.",ef:{morale:4,chem:3}},
  {id:"vita_30_serata_tranquilla",cat:"maturita",r:"c",cond:p=>!_no436()&&(p.age||18)>=30,txt:"🛋️ Gli altri organizzano la solita serata fuori. Tu resti a casa: cena leggera, due episodi, luci spente alle dieci. La mattina dopo il preparatore ti guarda e sorride: «Si vede».",ef:{fatigue:-6,morale:3}},
  // ---- PROCURATORE / CONFIDENTE ----
  {id:"vita_agente_cena",cat:"agente",r:"c",cond:p=>!!p.agent&&(no1603()||!(((p.vitaSeen||{}).vita_agente_cena||{}).n))/* [giro 1603] «Succede una volta ogni mai»: la cena era un evento comune e tornava (misurato: S4 e S7 della stessa carriera); ora una volta sola */,txt:p=>`🍝 ${_vitaAgName(p,",")} ti porta a cena. Niente contratti stavolta: si parla di calcio visto, di viaggi, del suo primo assistito. «Questa la offro io. Succede una volta ogni mai.»`,ef:{morale:5}},
  {id:"vita_agente_sponsor",cat:"agente",r:"r",cond:p=>no289()?(!!p.agent&&(p.popularity||20)>=50):uffOk289(p,"sponsor")/* [PO-289] solo se il Procuratore ha davvero un'offerta in corso e non hai ancora sponsor */,txt:p=>{if(!no289()){const sp=sponsorView(p);if(sp)return `📦 ${_vitaAgName(p)}: «${sp.brand} ha chiesto di te: ${sp.label}, ${fmtEuro23(sp.weekly)} a settimana. Ho detto che ci pensavi — cioè che accettavi.» Il contratto lo trovi dal Procuratore.`;}return `📦 ${_vitaAgName(p)}: «Uno sponsor di scarpini ha chiesto di te. Piccolo, ma serio. Ho detto che ci pensavi — cioè che accettavi.»`;},get ef(){return no289()?{bank:15000,popularity:3}:{popularity:3,uff289:"sponsor"};},next:"vita_agente_shooting",mem:"Il primo sponsor"},
  {id:"vita_agente_shooting",cat:"agente",r:"r",cond:()=>false/* solo via catena */,txt:"📸 Il servizio fotografico dello sponsor: il fotografo ti fa ripetere QUARANTA volte «guarda l'orizzonte con fame». Non sai più dove sia l'orizzonte, né la fame. Le foto, però, spaccano.",ef:{morale:4,popularity:4}},
  {id:"vita_agente_curva",cat:"agente",r:"c",cond:p=>!!p.agent&&(p.form||70)<55,txt:p=>`📞 ${_vitaAgName(p)}, di sera: «Le carriere non sono rette, sono curve. Chi ti giudica su tre partite non ha mai giocato. Dormici su.» Funziona.`,ef:{morale:6}},
  {id:"vita_agente_orgoglio",cat:"agente",r:"r",cond:p=>!!p.agent,txt:p=>`🗣️ ${_vitaAgName(p)}: «Non te lo dico mai, ma questo periodo mi ha convinto. Non per i numeri. Per come ti alleni quando nessuno guarda.»`,ef:{morale:5},mem:"Le parole del procuratore"},
];
/* il MOTORE anti-ripetitivita': visto/cooldown per evento, cooldown per categoria, rarita',
   catene. Stato in p.vitaSeen={id:{n,at}} e p.vitaCat={cat:at}, con at=(season*100+week)
   (ordinamento monotono; attraverso il confine di stagione i cooldown si allungano, mai si
   accorciano). Puro e testabile; __CPM_VITA_NOCD (solo test) spegne i cooldown per provare
   che il guardiano della varieta' sappia essere ROSSO. */
const pickVitaEvent=(p)=>{try{
  if(typeof window!=="undefined"&&window.__CPM_VITA_OFF)return null;/* [7.416.0] interruttore SOLO TEST: spegne il motore per la prova del rosso del guardiano di FLUSSO (vita-flow) — un guardiano che non sa essere rosso non misura niente */
  const at=((p.season||1)*100)+(p.week||1);
  const vs=p.vitaSeen||{},vc=p.vitaCat||{};
  const noCd=(typeof window!=="undefined"&&window.__CPM_VITA_NOCD);
  /* catena in scadenza: ha precedenza e salta i filtri (e' un seguito promesso) */
  if(p.vitaNext&&p.vitaNext.id&&at>=(p.vitaNext.at||0)){
    const ce=VITA_EVENTS.find(e=>e.id===p.vitaNext.id);
    if(ce)return{ev:ce,chain:true};
  }
  /* [7.463.0 collaudo PO «ripetitivo, gia' uscito scorsa stagione»] IL TEMPO NON ERA LINEARE, QUINDI I
     COOLDOWN NON VALEVANO NULLA FRA UNA STAGIONE E L'ALTRA. `at` e' codificato `stagione*100 + settimana`:
     dentro la stagione due settimane vicine distano 1, ma al cambio di stagione il contatore SALTA di 62
     (da 138 a 201). Qualunque cooldown risultava quindi scaduto per il solo fatto di aver cambiato
     stagione — un evento RARO visto alla S.1 tornava disponibile alla prima settimana della S.2, che e'
     esattamente cio' che il PO ha visto. `LIN` riporta quel codice a un conto di SETTIMANE VERE, e lo fa
     decodificando (`stagione`, `settimana`) dal valore memorizzato: e' esatto anche sui salvataggi gia'
     esistenti, quindi nessuna migrazione e nessun bump di SAVE_VERSION. Con l'asse giusto i cooldown
     tornano a dire quello che c'e' scritto, e quello dei RARI sale a due stagioni piene: 30 eventi di
     vita non bastano a coprire una carriera se ognuno puo' ripresentarsi ogni mezza stagione. */
  const _no463=(typeof window!=="undefined"&&!!window.__CPM_NO463);/* [7.463.0] interruttore test-only: rimette l'asse storto e i cooldown vecchi — e' la prova del rosso del guardiano vita-variety */
  const LIN=_no463?((a)=>a):((a)=>{const _se=Math.floor(a/100),_wk=a-_se*100;return _se*38+_wk;});
  const CD=_no463?{c:8,r:25,u:99999}:{c:14,r:76,u:99999},MAXN={c:99,r:2,u:1},W={c:4,r:2,u:2},CATCD=3;
  const pool=VITA_EVENTS.filter(e=>{
    if(e.cond){try{if(!e.cond(p))return false;}catch(_c){return false;}}
    if(noCd)return true;
    const st=vs[e.id]||{n:0,at:-9999};
    if(st.n>=MAXN[e.r||"c"])return false;
    if(st.n>0&&LIN(at)-LIN(st.at)<CD[e.r||"c"])return false;/* [7.413.0] il cooldown vale solo per chi E' GIA' stato visto: con l'at di default (-9999) e CD.u=99999 il confronto era sempre vero e gli UNICI mai visti restavano fuori dal pool PER SEMPRE (misurato: 0 unici in 120 stagioni su 20 semi) */
    if(LIN(at)-LIN((vc[e.cat]!=null)?vc[e.cat]:-9999)<CATCD)return false;/* [7.463.0] anche il cooldown di CATEGORIA stava sull'asse storto */
    if(p.vitaLastCat&&e.cat===p.vitaLastCat)return false;/* regola di SEQUENZA (dal guardiano): mai due eventi CONSECUTIVI della stessa categoria, per lontani che siano nel tempo — «evitare sequenze di eventi troppo simili» */
    return true;});
  if(!pool.length)return null;
  /* bonus NOVITA' (dal guardiano: 8 distinti su 30 in tre stagioni, zero unici — i comuni dominavano):
     un evento MAI VISTO pesa il triplo, cosi' la carriera esplora il pool prima di riciclare */
  /* [giro PO-436] dai 30 anni le feste pesano un quarto (resta possibile: non e' un divieto) */
  const _f436=(e)=>(!_no436()&&e.fest&&(p.age||18)>=30)?0.25:1;
  const _w=(e)=>{const _b=W[e.r||"c"]*_f436(e);return((vs[e.id]||{}).n||0)===0?_b*3:_b;};
  let tot=0;pool.forEach(e=>tot+=_w(e));
  let r=Math.random()*tot;
  for(const e of pool){r-=_w(e);if(r<=0)return{ev:e,chain:false};}
  return{ev:pool[pool.length-1],chain:false};
}catch(_e){return null;}};
const markVitaEvent=(p,ev)=>{try{
  const at=((p.season||1)*100)+(p.week||1);
  const vs={...(p.vitaSeen||{})},st=vs[ev.id]||{n:0,at:0};
  vs[ev.id]={n:(st.n||0)+1,at};
  const vc={...(p.vitaCat||{})};vc[ev.cat]=at;
  const out={vitaSeen:vs,vitaCat:vc,vitaLastCat:ev.cat/* regola di SEQUENZA: il motore esclude la categoria dell'ULTIMO evento */,vitaNext:(p.vitaNext&&p.vitaNext.id===ev.id)?null:(p.vitaNext||null)};
  if(ev.next)out.vitaNext={id:ev.next,at:at+2};
  return out;
}catch(_e){return{};}};
const CAREER_MOMENTS=[
  {id:"cm_rigore_vita",name:"Il Rigore della Vita",
   trigger:(p)=>p.proStatus==="pro"&&(p.week||1)>=34&&(p.season||1)>=2&&(p.trophies||[]).length===0&&!p.injured&&(p.matchHistory||[]).length>0/* [7.161.0 A4] il momento fire su Avanza (settimane senza gara): serve almeno una gara vera da ricordare, mai da infortunato */,
   prob:0.06,
   txt:"⚽ La notte ripensi all'ultima gara: settantesimo, fischio, rigore. Il dischetto, lo stadio che trattiene il fiato. Momenti così definiscono una carriera.",/* [7.161.0 A4] narrato al presente in una settimana SENZA partita → riformulato come ricordo */
   choices:[
     {txt:"💪 Corro verso il pallone. Il mondo può aspettare.",ef:{morale:18,popularity:20,form:10},mem:"Trasformasti il rigore della vita. La curva impazzì."},
     {txt:"🙋 Cedo il tiro a un compagno. Non me la sento.",ef:{morale:-8,coachTrust:-6},mem:"Lasciasti il rigore decisivo. Alcune scelte non si dimenticano."},
   ]},
  {id:"cm_presidente_notte",name:"L'Offerta della Notte",
   trigger:(p)=>p.proStatus==="pro"&&(p.value||0.8)>=2.0&&(p.season||1)>=3&&(p.renewalSeason||0)!==(p.season||1)&&((typeof window!=="undefined"&&window.__CPM_NO_G3095)||(!p.loan&&stagioniClub2384(p)>=1))/* [giro 3095] «il doppio, firma adesso» a chi era arrivato in prestito da una settimana *//* [7.161.0 A2] non la settimana dopo un rinnovo vero */,
   prob:0.04,
   txt:"📱 Il presidente ti convoca alle 22:00: «Ho un'offerta sul tavolo. Il doppio del tuo stipendio. Firma adesso o la ritiro.»",
   choices:[
     {txt:"✍️ Firmo. È il calcio, non la poesia.",ef:{value:0.8,morale:6,coachTrust:-12,popularity:8,wageMult:2,contractYears:2},mem:"Firmasti per il doppio. Il club capì."},/* [7.161.0 A2] la firma ora RINNOVA davvero: stipendio ×2 e +2 anni (prima il contratto non cambiava = contraddizione visibile nel Tab Agente) */
     {txt:"«Non è la mia priorità. Resto per sport.»",ef:{coachTrust:15,morale:12,popularity:18},mem:"Rifiutasti il doppio per lealtà. Divenne leggenda."},
   ]},
  {id:"cm_rivale_sorpasso",name:"Il Sorpasso",
   trigger:(p)=>!!(p.rival&&(p.rival.totalGoals||0)>=(p.totalGoals||0)+5&&(p.season||1)>=3),
   prob:0.07,
   txt:"📊 Le statistiche non mentono: il tuo rivale ti ha superato di {RIVGAP} gol in carriera. Ti arriva un messaggio: «Ci vediamo in cima.»",/* [7.161.0 M4] gap REALE (placeholder risolto da resolveEvText), non il 5 hardcodato */
   choices:[
     {txt:"🔥 «Ci sei già? Allora ho ancora fame.»",ef:{morale:12,form:8},mem:"Rispondesti al sorpasso del rivale con fuoco."},
     {txt:"😶 Non rispondi. Lavori.",ef:{form:10,fatigue:5},mem:"Silenzio. Lavoro. Risposta sul campo."},
   ]},
  {id:"cm_infortunio_grave",name:"Stop Prolungato",
   trigger:(p)=>!!(p.injured&&(p.injuryWeeks||0)>=6),/* [6.51.0 collaudo PO «diceva 3 mesi ma ero fuori pochissime settimane»] SOLO infortuni GRAVI (6-12 settimane); prima >=3 catturava anche i "medio" (3-5 sett.) ⇒ testo assurdo */
   prob:0.45,
   txt:"🏥 Il dottore abbassa la voce: «Sarà lunga: circa {INJWK} settimane di stop, forse qualcosa in più.» Resto in silenzio.",/* [6.51.0] durata REALE ({INJWK}) invece del fisso "tre mesi" — via resolveEvText nel modal */
   choices:[
     {txt:"💪 «Tornerò più forte. Promesso.»",ef:{morale:10,fatigue:-6},mem:"Nella peggiore crisi, promettesti di tornare. E lo facesti."},
     {txt:"😔 «Quante volte ancora...»",ef:{morale:-5,form:-3},mem:"Quel momento ti scosse nel profondo. Non eri di pietra."},
   ]},
  {id:"cm_nazionale_escluso",name:"La Telefonata del CT",
   trigger:(p)=>p.proStatus==="pro"&&(p.nationalCaps||0)>=5&&!(p.euroMondiale&&p.euroMondiale.active)&&!(p.nationsCupQueue&&p.nationsCupQueue.active&&!p.nationsCupQueue.done)&&!(p.calendar||[]).some(m=>m&&m.type==="national"&&!m.played)&&fuoriCT1485(p)/* [giro 1485] solo se sei davvero fuori dalla lista */ /* [7.161.0 M3] mai «escluso dalla lista» mentre GIOCHI il torneo o hai una convocazione in calendario */,
   prob:0.04,
   txt:"📞 Il CT ti chiama personalmente: «Non sei nella lista per il prossimo torneo. So che fa male. Devi tornare al top.»",
   choices:[
     {txt:"🙏 «Capisco. Torno a lavorare.»",ef:{morale:-3,form:6,coachTrust:4},mem:"Accettasti l'esclusione dalla nazionale con classe."},
     {txt:"😤 «È una scelta sbagliata.»",ef:{morale:6,popularity:-8},mem:"Contestasti l'esclusione dalla nazionale."},
   ]},
  {id:"cm_ex_club_finale",name:"Quella Notte",
   trigger:(p)=>(p.history||[]).length>=2&&(p.worldMemory||[]).some(m=>m.type==="ex_club"),
   prob:0.05,
   txt:"📺 In TV passano le immagini della tua ex squadra: lo stadio pieno, la curva che canta i cori che cantava per te. Una fitta al petto.",/* [7.161.0 A3] il «vince il titolo» era INVENTATO (nessuna verifica sui campioni reali): riformulato su un fatto sempre vero */
   choices:[
     /* [giro 1488] la scena (7.161 A3) non dice piu' che l'ex club ha vinto, ma la risposta e il ricordo parlavano ancora di «trionfo»
        e di «felice per loro»: nell'albo dei ricordi restava una vittoria mai avvenuta. Rosso __CPM_NO_G1488 = parole di prima. */
     {txt:(typeof window!=='undefined'&&window.__CPM_NO_G1488)?"❤️ «Sono felice per loro. Ero lì anch'io.»":"❤️ «Gli voglio ancora bene. Ero lì anch'io.»",ef:{morale:5,popularity:8},mem:(typeof window!=='undefined'&&window.__CPM_NO_G1488)?"Guardasti il trionfo dell'ex club senza rimpianti.":"Rivedesti l'ex club in TV senza rimpianti."},
     {txt:"😔 «Potevo essere lì.»",ef:{morale:-6,form:4},mem:"Quella notte capisti cosa avevi lasciato."},
   ]},
  {id:"cm_fan_lettera",name:"La Lettera della Curva",
   trigger:(p)=>p.proStatus==="pro"&&p.transferListed&&(p.fanLegend||[]).some(f=>f.seasons>=2),
   prob:0.20,
   txt:"✉️ Una busta nel tuo armadiello. «Se vai via, non sei mai stato uno di noi.» Firma: la Curva.",
   choices:[
     {txt:"🚶 «È il mio lavoro. Andrò avanti.»",ef:{morale:-3,popularity:-10},mem:"Partisti nonostante la lettera della Curva."},
     {txt:"❤️ «Ritiro la cessione. Resto.»",ef:{morale:14,popularity:22,coachTrust:8,transferListed:false},mem:"La lettera della Curva ti convinse a restare. Leggenda."},
   ]},
  {id:"cm_sogno_sfumato",name:"Il Sogno Sfumato",
   trigger:(p)=>!!(p.dreamClub&&(p.season||1)>=4&&(p.week||1)<=6&&!(p.history||[]).some(h=>h.clubId===p.dreamClub?.id)&&p.club?.id!==p.dreamClub?.id)/* [7.161.0 BASSA] «il colpo dell'estate» solo a inizio stagione */,
   prob:0.05,
   txt:"❤️ La tua squadra del cuore annuncia il colpo dell'estate. Non sei tu. Guardi il comunicato in silenzio.",
   choices:[
     {txt:"💪 «Ci arriverò. A modo mio.»",ef:{morale:7,form:8},mem:"Quando il sogno sembrò sfumare, trasformasti la delusione in carburante."},
     {txt:"😔 «Forse non era destino.»",ef:{morale:-8},mem:"Quella notizia ti tolse il fiato."},
   ]},
  {id:"cm_fascia_ad_altro",name:"La fascia a un altro",
   /* [7.276.0 collaudo PO «troppo giovane e troppo poca seniorità nel club»] Il momento presuppone che tu
      fossi un CANDIDATO alla fascia, ma il trigger chiedeva solo fiducia ≥75 e terza stagione: usciva a un
      ventenne arrivato da poco, che capitano non poteva esserlo per definizione. La fascia si assegna (7.5.0)
      a chi ha 27 anni, 130 presenze, fiducia ≥90 e OVR ≥80: la CANDIDATURA mancata deve stare appena sotto
      quella soglia, non a metà strada dall'esordio. */
   trigger:(p)=>p.proStatus==="pro"&&(p.coachTrust||60)>=75&&!p.isCaptain&&(p.season||1)>=5&&(p.age||18)>=26&&(p.totalMatches||0)>=110&&["titolare","leader"].indexOf(p.squadRole||"")>=0,
   prob:0.04,
   txt:"👕 Il mister annuncia il nuovo capitano. Non sei tu. Ti guarda negli occhi: «So cosa stai pensando. Dimostrami che ho sbagliato.»",
   choices:[
     {txt:"🤝 «Lo capisco, mister. Lavoro.»",ef:{coachTrust:8,morale:3},mem:"Accettasti la fascia a un altro con dignità. Poi parlò il campo."},
     {txt:"😤 «Meritavo io quella fascia.»",ef:{coachTrust:-10,morale:5},mem:"Protestasti per la fascia mancata. Il mister non dimenticò."},
   ]},
  {id:"cm_scoop",name:"Lo Scoop",
   trigger:(p)=>(p.journalists||[]).some(j=>j.type==="investigativa"&&(j.trust||50)<40),
   prob:0.14,
   txt:"📲 Tweet. Poi articolo. Il giornalista investigativo ha trovato qualcosa. Non tutto era off-the-record.",
   choices:[
     {txt:"📝 Rilascio una dichiarazione ufficiale.",ef:{popularity:-4,coachTrust:3},mem:"Gestisti lo scoop con un comunicato. Danno limitato."},
     {txt:"🤐 Silenzio totale. Lascio che passi.",ef:{popularity:-7,morale:-3},mem:"Il silenzio sullo scoop alimentò le voci."},
     {txt:"🔥 Rispondo direttamente al giornalista.",ef:{popularity:8,coachTrust:-6,morale:6},mem:"Rispondesti allo scoop a muso duro. Divisivo ma rispettato."},
   ]},
  // ─────────────────────────────────────────────────────────────────────────────────────────────
  // [7.159.0 A+B+C] MOMENTI ESCLUSIVI PER FASE DI CARRIERA (phase) + TIER DI RARITÀ (tier: "raro"|"epico").
  //   Ogni fase ha momenti che le sono propri → un giovane e una leggenda NON vivono gli stessi eventi.
  //   Gli "epico" hanno presentazione premium (modal dorato) e sono once-in-a-career come tutti i CAREER_MOMENTS
  //   (memoria a vita via p.momentsFired). Effetti su chiavi supportate da handleCareerMoment (morale/form/
  //   coachTrust/popularity/value/fatigue/bank/chem/transferListed).
  // ── ASTRO (giovane predestinato) ──
  {id:"cm_astro_predestinato",name:"Il Predestinato",phase:"astro",tier:"epico",
   trigger:(p)=>predestinato649(p)/* [giro 649 PO-813] i requisiti stanno in predestinato649 (sopra careerPhase) */,
   prob:0.09,
   txt:"📰 Prime pagine: «È LUI il predestinato». A {AGE} anni sei il volto del futuro. Il peso dell'etichetta è enorme quanto il talento.",
   choices:[
     {txt:"🔥 «Le aspettative sono benzina.»",ef:{morale:10,popularity:12,form:6},mem:"Da predestinato, ti caricasti l'etichetta sulle spalle senza tremare."},
     {txt:"🧘 «Penso solo alla prossima partita.»",ef:{coachTrust:8,form:8,morale:4},mem:"Ignorasti l'hype e lasciasti parlare il campo. Da predestinato a certezza."},
   ]},
  {id:"cm_astro_prima_big",name:"La Prima da Grande",phase:"astro",tier:"raro",
   trigger:(p)=>(p.proStatus||"u18")==="pro"&&careerPhase(p)==="astro"&&(p.totalMatches||0)>=8&&(p.totalMatches||0)<=60&&(p.squadRole||"rotazione")!=="titolare"&&!p.injured/* [giro 2794] non a chi e' fermo */&&(p.calendar||[]).some(m=>m&&!m.played&&m.week>=(p.week||1)&&m.week<=(p.week||1)+1)/* [7.161.0 A4] «domani parti titolare» solo con una gara REALE in arrivo, da non-titolare, da pro */,
   prob:0.10,
   txt:"👕 Il mister ti chiama nel suo ufficio: «Domani parti titolare nel big match. Ti sei guadagnato la maglia. Non pensarci troppo.»",
   choices:[
     {txt:"💪 «Sono pronto. Da sempre.»",ef:{morale:8,form:6,coachTrust:4},mem:"La tua prima da grande: entrasti in campo come se ci fossi nato."},
     {txt:"😅 «Ho un po' di paura, mister.»",ef:{coachTrust:6,morale:4},mem:"Confessasti la paura della prima da grande. Il mister apprezzò l'onestà."},
   ]},
  // ── LOTTA (riserva / in difficoltà) ──
  {id:"cm_lotta_ultimatum",name:"L'Ultimatum",phase:"lotta",tier:"raro",
   trigger:(p)=>careerPhase(p)==="lotta"&&(p.season||1)>=2,
   prob:0.16,
   txt:"⏳ Il mister è brutale: «Hai un mese per convincermi, o a gennaio saluti. Il posto te lo devi riprendere in allenamento, da domani.»",
   choices:[
     {txt:"🔥 «Mi riprendo tutto. Guardi.»",ef:{form:8,fatigue:6,morale:4},mem:"Rispondesti all'ultimatum col lavoro. Il posto te lo riprendesti coi denti."},
     {txt:"🤝 «Mi dia solo una gara vera.»",ef:{coachTrust:5,morale:3},mem:"Chiedesti solo una chance vera dopo l'ultimatum. Onesto, diretto."},
   ]},
  {id:"cm_lotta_prestito_giocare",name:"Giocare, a Ogni Costo",phase:"lotta",tier:"raro",
   trigger:(p)=>careerPhase(p)==="lotta"&&(p.age||18)<=25&&(p.season||1)>=2&&!p.loan/* [7.161.0 A2] mai proporre il prestito a chi è GIÀ in prestito */&&!!p.hasAgent/* «il procuratore chiama» */&&!domandaMinuti2501(p,"momento")/* [giro 2501] */,
   prob:0.14,
   txt:"📞 Il procuratore chiama: «Una squadra di categoria inferiore ti vuole titolare da subito. Meno vetrina, ma giochi ogni settimana. Che fai?»",
   choices:[
     {txt:"⚽ «Voglio giocare. Dillo al club: mettetemi in lista.»",ef:{form:10,morale:8,coachTrust:-4,transferListed:true},mem:"Chiedesti i minuti veri alla panchina di lusso. Il club ti mise in lista."},/* [7.161.0 A2] la scelta produce un FATTO (transferListed → il mercato si muove davvero) invece di un prestito solo raccontato */
     {txt:"🛡️ «Resto e me lo prendo qui.»",ef:{coachTrust:6,morale:-2,form:4},mem:"Rifiutasti la via facile: il posto lo volevi qui, dove nessuno credeva in te."},
   ]},
  // ── STELLA (fama globale) ──
  {id:"cm_stella_brand_globale",name:"La Campagna Mondiale",phase:"stella",tier:"epico",
   trigger:(p)=>careerPhase(p)==="stella"&&(p.season||1)>=4&&stellaVera1487(p),
   prob:0.10,
   txt:"🌍 Un marchio globale ti vuole come volto della prossima campagna mondiale. Cartelloni in ogni città del pianeta. Quasi un milione sul piatto.",/* [7.161.0 M4] «sette zeri» ma l'accredito è 900k → testo allineato al numero vero */
   choices:[
     {txt:"📸 «Il mondo saprà chi sono.»",ef:{popularity:14,bank:900000,value:0.6,fatigue:5},mem:"Il tuo volto illuminò i cartelloni di mezzo mondo. Eri più di un calciatore."},
     {txt:"⚽ «Prima il campo, poi le foto.»",ef:{coachTrust:8,form:6,popularity:5},mem:"Rifiutasti la campagna mondiale per non perdere il focus. Rara umiltà da stella."},
   ]},
  {id:"cm_stella_volto_lega",name:"Il Volto della Lega",phase:"stella",tier:"raro",
   trigger:(p)=>careerPhase(p)==="stella"&&(p.season||1)>=4&&stellaVera1487(p),
   prob:0.12,
   txt:"📺 La Lega ti sceglie come immagine ufficiale della stagione: sarai TU su ogni locandina, ogni spot, ogni copertina del campionato.",
   choices:[
     {txt:"👑 «È un onore che mi merito.»",ef:{popularity:12,morale:6,value:0.3},mem:"Diventasti il volto ufficiale del campionato. La faccia di un'intera epoca."},
     {txt:"🙏 «Lo dedico ai compagni.»",ef:{chem:8,popularity:6,morale:4},mem:"Da volto della Lega, dedicasti l'onore allo spogliatoio. Leader vero."},
   ]},
  // ── BANDIERA (fedeltà pluriennale) ──
  {id:"cm_bandiera_murale",name:"Il Murale",phase:"bandiera",tier:"epico",
   trigger:(p)=>careerPhase(p)==="bandiera"&&(p.popularity||20)>=55,
   prob:0.12,
   txt:"🎨 Ti svegli e la città ne parla: hanno dipinto un MURALE con la tua faccia, alto tre piani, nel quartiere dello stadio. «Uno di noi», c'è scritto.",
   choices:[
     {txt:"❤️ Vado a vederlo di persona.",ef:{morale:12,popularity:8},mem:"Restasti in silenzio davanti al tuo murale. Eri diventato parte della città."},
     {txt:"🙏 Ringrazio la curva sui social.",ef:{popularity:10,chem:4,morale:6},mem:"Il murale con la tua faccia: la prova che certe bandiere non si ammainano."},
   ]},
  {id:"cm_bandiera_rinnovo_simbolo",name:"Il Contratto Simbolo",phase:"bandiera",tier:"raro",
   trigger:(p)=>careerPhase(p)==="bandiera"&&(p.age||18)>=28&&(p.contract?.duration||3)<=2&&(p.renewalSeason||0)!==(p.season||1)/* [7.161.0 A2] proposta sensata solo a scadenza vicina e senza rinnovo fresco */,
   prob:0.13,
   txt:"✍️ Il presidente ti offre un rinnovo «simbolico»: cifra da bandiera, clausola anti-addio, e la promessa di ritirare la tua maglia. «Qui finisci la carriera.»",
   choices:[
     {txt:"🖊️ «Firmo. Casa è casa.»",ef:{morale:10,coachTrust:8,popularity:8,wageMult:1.1,contractYears:3},mem:"Firmasti il contratto-simbolo: legasti il tuo nome a questi colori per sempre."},/* [7.161.0 A2] la firma ESTENDE davvero il contratto (+3 anni, +10%) */
     {txt:"🤔 «Ne parliamo a fine stagione.»",ef:{value:0.3,morale:2},mem:"Rimandasti il contratto-simbolo. Volevi meritartelo sul campo, ancora."},
   ]},
  // ── VETERANO (fine carriera in vista) ──
  {id:"cm_vet_ultimo_ballo",name:"L'Ultimo Ballo",phase:"veterano",tier:"epico",
   trigger:(p)=>careerPhase(p)==="veterano"&&(p.season||1)>=6,
   prob:0.12,
   txt:"🕯️ Lo senti nelle gambe: forse è l'ultima grande stagione. Il mister ti guarda: «Facciamola diventare leggenda. Un ultimo ballo, insieme.»",
   choices:[
     {txt:"🔥 «Diamogli qualcosa da ricordare.»",ef:{morale:12,form:10,fatigue:4},mem:"Il tuo ultimo ballo: giocasti ogni gara come se fosse una finale. E lo era."},
     {txt:"😌 «Me la godo, gara dopo gara.»",ef:{morale:8,coachTrust:4,form:4},mem:"Ti godesti l'ultimo ballo senza fretta. Ogni pallone, un piccolo addio."},
   ]},
  {id:"cm_vet_dirigenza",name:"Il Dopo-Carriera",phase:"veterano",tier:"raro",
   trigger:(p)=>careerPhase(p)==="veterano"&&(p.popularity||20)>=50,
   prob:0.11,
   txt:"👔 Il club ti prende da parte: «Quando smetterai, qui c'è un ruolo per te. Dirigente, ambasciatore, quello che vorrai. Non ti lasceremo andare.»",
   choices:[
     {txt:"🤝 «Mi lusinga. Ci penserò.»",ef:{morale:8,coachTrust:6},mem:"Il club ti prospettò un futuro da dirigente. La tua storia qui non finirà col fischio."},
     {txt:"⚽ «Un passo alla volta: ora gioco.»",ef:{form:6,morale:4},mem:"Rimandasti i pensieri sul dopo. C'era ancora troppo calcio da giocare."},
   ]},
  // ── TITOLARE (affermato) ──
  {id:"cm_tit_leader_designato",name:"Il Leader Designato",phase:"titolare",tier:"raro",
   trigger:(p)=>careerPhase(p)==="titolare"&&(p.coachTrust||60)>=70&&!p.isCaptain&&(p.totalMatches||0)>=60&&(p.squadRole||"rotazione")!=="riserva"&&(p.squadRole||"rotazione")!=="primavera"/* [7.161.0 M2] «sei il prossimo leader» mai a un panchinaro */,
   prob:0.10,
   txt:"🧭 Nello spogliatoio qualcosa è cambiato: i giovani ti cercano, il mister ti ascolta. «Tu sei il prossimo leader di questo gruppo. Prenditelo.»",
   choices:[
     {txt:"💪 «Mi prendo le mie responsabilità.»",ef:{coachTrust:8,chem:6,morale:6},mem:"Ti prendesti la leadership del gruppo prima ancora della fascia. Da titolare a guida."},
     {txt:"🤫 «Guido con l'esempio, in silenzio.»",ef:{chem:5,form:5,coachTrust:4},mem:"Scegliesti la leadership silenziosa: parlavano i fatti, non le parole."},
   ]},
];
// [7.159.0] esposizione test-only (probe career-moments-test): fase di carriera + pool momenti + eleggibilità.
if(typeof window!=='undefined'&&!window.__CPM_STORE_BUILD&&/[?&]cpmtest=1\b/.test((window.location&&window.location.search)||"")){
  window.__CPM_careerPhase=careerPhase;
  window.__CPM_MOMENTS=CAREER_MOMENTS;
  window.__CPM_IMPULSES=WEEKLY_IMPULSES;
  window.__CPM_impulseFreshBucket=impulseFreshBucket;
  window.__CPM_PRED649=function(p){try{return {nuovo:!!predestinato649(p),vecchio:!!predestinatoVecchio649(p),pop:p.popularity||0,tit:rendimentoTitolare649(p),fase:careerPhase(p)};}catch(e){return "err:"+(e&&e.message);}};/* [giro 649] solo collaudo */
  window.__CPM_eligibleMoments=function(p){try{const fired=(p&&p.momentsFired)||[];return CAREER_MOMENTS.filter(m=>!fired.includes(m.id)&&m.trigger(p)).map(m=>({id:m.id,phase:m.phase||null,tier:m.tier||"raro"}));}catch(e){return "err:"+(e&&e.message);}};
}

/* ========================================
   SPRINT 25 — B: LA CITTÀ (Fan Groups)
======================================== */
const ULTRAS_PREFIXES=["Ultras","Fedelissimi","Boys","Brigate","Curva","Fedayn","Irriducibili","Commando","Fronte","Guardiani"];
const ULTRAS_SUFFIXES=["Nord","Sud","Est","Ovest","Storici","Forever","Eterni","Uniti","Ribelli","1970","del Popolo","Sempre"];

/* ========================================
   SPRINT 25 — C: IL CAPITANO (team talks)
======================================== */
const CAPTAIN_TEAM_TALKS=[
  "«Questa partita la giochiamo per noi. Non per il contratto, non per i giornali. Per quello che siamo.»",
  "«Ognuno di voi vale più di quanto pensi. Usciamo da qui sapendo di aver dato tutto.»",
  "«Non voglio rimpianti. Tutto. Adesso.»",
  "«Ho visto questa squadra alzarsi nelle situazioni peggiori. È il momento di farlo ancora.»",
  "«Il pubblico verrà qui per vederci giocare. Noi usciamo per vincere.»",
  "«Silenzio. Respira. E poi vai — senza pensieri.»",
];

/* ========================================
   INJURY SYSTEM — types + rehab activities
======================================== */
const INJURY_TYPES_META={
  contusione:{label:"Contusione",icon:"🟡"},
  stiramento:{label:"Stiramento muscolare",icon:"🟠"},
  distorsione:{label:"Distorsione",icon:"🔴"},
  osseo:{label:"Trauma osseo",icon:"🦴"},
};
// Keyed by {injuryType: {weeksRemaining: activity}}
const INJURY_REHAB={
  contusione:{
    1:{txt:"🧊 Crioterapia, ghiaccio e bendaggio compressivo. Il fisio è tranquillo: 'Niente di grave, tra qualche giorno torni in gruppo.' Un piccolo sollievo.",ef:{fatigue:-6},icon:"🧊"},
  },
  stiramento:{
    2:{txt:"🏥 Prima sessione di fisioterapia: elettrostimolazione sul quadricipite. C'è ancora fastidio, ma il fisio è ottimista. 'Un'altra settimana di stop, poi si valuta il rientro.'",ef:{fatigue:-5,morale:-4},icon:"⚡"},
    1:{txt:"🏃 Corsetta leggera sul campo col preparatore. La muscolatura regge. Il mister ti ha visto dalla tribuna e ha annuito soddisfatto. Stai tornando.",ef:{fatigue:-10,form:3,morale:5},icon:"✅"},
  },
  distorsione:{
    3:{txt:"🩻 Risonanza magnetica alla caviglia: lesione di secondo grado. Inizia il protocollo RICE. Il dottore è serio ma sereno: 'Tre settimane e sei a posto.'",ef:{fatigue:-4,morale:-6},icon:"🩻"},
    2:{txt:"🚴 Lavoro in piscina e cyclette. Il gonfiore scende visibilmente. Il fisio dice che stai recuperando meglio del previsto.",ef:{fatigue:-8,fisico:1},icon:"🏊"},
    1:{txt:"✅ Visita di controllo: il dottore è soddisfatto. 'Puoi tornare in gruppo domani.' Il mister sorride vedendoti camminare normalmente lungo il corridoio.",ef:{fatigue:-12,form:4,morale:7},icon:"🩺"},
  },
  osseo:{
    4:{txt:"🔪 Intervento in artroscopia presso la clinica del club. L'equipe medica è soddisfatta: 'Decorso nella norma, quattro settimane e rientri gradualmente.' Devi avere pazienza.",ef:{fatigue:-3,morale:-10},icon:"🏥"},
    3:{txt:"💧 Idroterapia e terapia laser. La cicatrizzazione procede bene. Il fisio ti monitora due volte al giorno. Meno dolore al mattino rispetto a ieri.",ef:{fatigue:-6,mentalità:1},icon:"💧"},
    2:{txt:"🏋️ Prima sessione di palestra differenziata: solo parte superiore del corpo. Ti senti già più vivo. I compagni vengono a salutarti nello spogliatoio.",ef:{fatigue:-7,fisico:1,morale:5},icon:"💪"},
    1:{txt:"⚽ Primo allenamento col pallone sul campo. Lento, preciso, controllato. La squadra ti applaude. Il mister: 'Questa settimana sei in panchina, la prossima vediamo.'",ef:{fatigue:-10,form:3,morale:8},icon:"⚽"},
  },
  _fallback:{txt:"🏥 Sessione di fisioterapia con il medico del club. Il recupero procede nella norma. Ancora qualche giorno di stop.",ef:{fatigue:-6},icon:"🏥"},
};
/* [giro 1481 · PO-1710] LA RIABILITAZIONE RACCONTA L'INFORTUNIO VERO. INJURY_REHAB e' scritto per settimane MANCANTI di un infortunio
   breve: il primo passo di ogni tipo e' la diagnosi («Risonanza… Inizia il protocollo RICE… Tre settimane e sei a posto», «Intervento in
   artroscopia… quattro settimane»). Su un infortunio grave di 12-14 settimane quel testo usciva all'undicesima settimana di stop, e le
   settimane prima prendevano il ripiego «Ancora qualche giorno di stop». Ora, se l'infortunio e' piu' lungo della scaletta del tipo: la
   prima settimana e' la diagnosi con la durata vera, quelle di mezzo dicono quanto manca, e il primo passo della scaletta diventa «l'ultimo
   tratto»; il ripiego dice quanto manca. Infortuni brevi: testi di prima. Rosso __CPM_NO_G1481 = la scaletta da sola. */
const _LUNGO1481=[
  "🏋️ Palestra differenziata e fisioterapia, due volte al giorno. Il lavoro è lungo: mancano {n}.",
  "💧 Piscina, cyclette e terapie. Il fisio segna i progressi su un quaderno: mancano {n}.",
  "🧠 Il recupero è anche testa: rivedi le partite dalla tribuna e lavori con lo staff. Mancano {n}.",
  /* [giro 2064 · PO-2291] MISURATO (carriera vera, infortunio di 14 settimane): le tre frasi tornavano 4 volte ciascuna, a turno.
     Altre quattro forme dello stesso passo, stessi effetti; rosso __CPM_NO_G2064 = le tre di prima. */
  "🦵 Esercizi di forza col preparatore, sempre senza carico. È lavoro lento e noioso, ma va fatto: mancano {n}.",
  "🩺 Controllo dal medico: il decorso è quello previsto. Nessuna scorciatoia, mancano {n}.",
  "📺 Guardi la squadra dalla tribuna, poi di nuovo in palestra. I compagni passano a salutarti: mancano {n}.",
  "🏊 Corsa in acqua e mobilità, un giorno dopo l'altro. Il fisio ti fa vedere i progressi: mancano {n}.",
];
/* [giro 2058 · PO-2285, coordinatore 24/12 «eventi fuori dal campo su tre stagioni»] MISURATO (carriera vera di 3 stagioni): la stessa
   contusione dava sempre «Crioterapia, ghiaccio e bendaggio…» e lo stesso stiramento «Corsetta leggera sul campo col preparatore…»
   (3 volte ciascuna). Ora ogni passo dei tre infortuni piu' frequenti ha altre forme, scelte dalla settimana in cui cade: stessi effetti,
   stessi tempi. Rosso __CPM_NO_G2058. */
const ALT_REHAB2058={
  contusione:{1:["🧊 Ghiaccio e riposo, poi un massaggio dal fisio. «Botta brutta, ma niente di serio: torni presto in gruppo.»","🧊 Il medico tasta la zona e sorride: solo una contusione. Qualche giorno di terapie e si riparte.","🧊 Bendaggio, crioterapia e una notte tranquilla. Il fisio non è preoccupato: «Tra pochi giorni sei con gli altri.»"]},
  stiramento:{2:["🏥 Ecografia e prime terapie sul muscolo. Fa ancora male, ma lo staff è fiducioso: un'altra settimana e si valuta.","⚡ Tecar e massaggi decontratturanti. Il fastidio cala piano: il fisio vuole un'altra settimana di prudenza."],1:["🏃 Primi scatti leggeri a bordo campo col preparatore: il muscolo risponde bene. Ci sei quasi.","🏃 Allunghi e cambi di passo senza dolore. Il preparatore annuisce: «Settimana prossima sei a disposizione.»","✅ Lavoro col pallone, a ritmo basso. La gamba tiene, il mister ti guarda dalla tribuna: stai tornando."]},
  distorsione:{2:["🚴 Bici e piscina, la caviglia si sgonfia giorno dopo giorno. Il fisio è contento dei progressi."],1:["✅ Il dottore muove la caviglia in tutte le direzioni: nessun dolore. «Domani torni in gruppo.»"]},
};
function rehab1481(type,wk,orig,sem){const R=INJURY_REHAB;let base=(R[type]&&R[type][wk])||null;
  const _alt=(!(typeof window!=='undefined'&&window.__CPM_NO_G2058)&&base&&ALT_REHAB2058[type]&&ALT_REHAB2058[type][wk])||null;
  if(_alt&&sem!=null){const L=[base.txt].concat(_alt);base={...base,txt:L[Math.abs(sem|0)%L.length]};}
  const _w=typeof window!=='undefined'?window:{};if(_w.__CPM_NO_G1481)return base||R._fallback;
  const sett=n=>(typeof quanti1426==="function")?quanti1426(n,"settimana","settimane"):(n+(n===1?" settimana":" settimane"));
  const keys=Object.keys(R[type]||{}).map(Number).filter(k=>k>0);const M=keys.length?Math.max(...keys):0;
  const o=Math.max(orig|0,wk|0);const meta=(typeof INJURY_TYPES_META!=='undefined'&&INJURY_TYPES_META[type])||{label:"Infortunio",icon:"🩹"};
  if(o>M){
    if(wk===o)return{txt:"🩻 Gli esami parlano chiaro: "+meta.label.toLowerCase()+", "+sett(o)+" di stop. Il dottore non gira intorno alle cose: «Ci vuole pazienza, un passo alla volta.»",ef:{fatigue:-4,morale:-8},icon:"🩻"};
    if(wk>M){const _L2064=(typeof window!=="undefined"&&window.__CPM_NO_G2064)?_LUNGO1481.slice(0,3):_LUNGO1481;return{txt:_L2064[wk%_L2064.length].replace("{n}",sett(wk)),ef:{fatigue:-6},icon:"🏋️"};}
    if(wk===M&&base)return{...base,txt:"🩺 Il dottore rivede gli esami: il peggio è alle spalle. Ora "+sett(M)+" per tornare in gruppo, con i tempi del campo."};
  }
  if(base)return base;
  if((wk|0)>1)return{...R._fallback,txt:"🏥 Sessione di fisioterapia con il medico del club. Il recupero procede nella norma: mancano "+sett(wk)+"."};
  return R._fallback;}

const COACH_DIALOGUES=[
  {q:"«Questa settimana mi aspetto il massimo da te. Come ti senti fisicamente?»",tone_pos:"💪 Pronto al 100%",tone_neu:"😐 Nella media, mister.",tone_neg:"😓 Un po' stanco, ma ci sono.",ef_pos:{coachTrust:5,morale:6,fatigue:5},ef_neu:{coachTrust:2,morale:2},ef_neg:{coachTrust:-3,fatigue:-8,morale:-4}},
  {q:"«Sei arrivato tardi all'allenamento. Cosa è successo?»",tone_pos:"🙏 Chiedo scusa, mister. Non si ripeterà.",tone_neu:"🚗 Traffico, mister.",tone_neg:"😤 Era solo cinque minuti.",ef_pos:{coachTrust:8,morale:3},ef_neu:{coachTrust:-2,morale:-2},ef_neg:{coachTrust:-10,morale:-6}},
  {q:"«Hai visto il video della prossima avversaria. Che impressione ti ha fatto?»",tone_pos:"📊 Difesa alta, possiamo bucarla in profondità.",tone_neu:"😐 Niente di speciale.",tone_neg:"😏 Sono sopravvalutati.",ef_pos:{coachTrust:7,morale:5,form:3},ef_neu:{coachTrust:1},ef_neg:{coachTrust:-5,morale:3}},
  {q:"«Il pubblico si aspetta molto da te sabato. Come gestisci la pressione?»",tone_pos:"🔥 La pressione mi carica, ci sarò.",tone_neu:"😐 Come sempre, ci penserò.",tone_neg:"😰 Sinceramente un po' di ansia ce l'ho.",ef_pos:{coachTrust:5,morale:8,form:4},ef_neu:{coachTrust:2,morale:2},ef_neg:{coachTrust:-3,morale:-5,mentalità:1}},
  {q:"«Hai lavorato bene questa settimana. Hai qualcosa da chiedermi?»",tone_pos:"🎯 Voglio più spazio in area, mister.",tone_neu:"🤝 No, sono soddisfatto.",tone_neg:"💶 Penso che meriti uno stipendio più alto.",ef_pos:{coachTrust:6,morale:6},ef_neu:{coachTrust:3,morale:4},ef_neg:{coachTrust:-6,morale:4,value:0.05}},
  {q:"«C'è tensione nello spogliatoio. Come la vedi tu?»",tone_pos:"🤝 Provo a fare da mediatore tra i compagni.",tone_neu:"😐 Non ne so molto.",tone_neg:"🚶 Fatti loro, penso al campo.",ef_pos:{coachTrust:9,morale:6},ef_neu:{coachTrust:1},ef_neg:{coachTrust:-4,morale:-3}},
  {q:"«Hai sbagliato un gol facile ieri. Come ci lavori?»",tone_pos:"🏋️ Ho fatto extra reps al tiro, non succederà.",tone_neu:"😐 Capita, la prossima va dentro.",tone_neg:"😤 Era difesa che mi pressava.",ef_pos:{coachTrust:7,form:4,tiro:1},ef_neu:{coachTrust:2},ef_neg:{coachTrust:-6,morale:-5}},
  {q:"«Stai valutando altre offerte di mercato?»",tone_pos:"❤️ Sono felice qui, mister. Non cerco niente.",tone_neu:"😐 Non mi occupo di queste cose.",tone_neg:"🤔 Valuterò le opportunità giuste.",ef_pos:{coachTrust:10,morale:5},ef_neu:{coachTrust:3},ef_neg:{coachTrust:-8,value:0.1}},
  // Dialoghi proattivi: il mister prende l'iniziativa
  {q:"«Ehi, come stai? Ti noto un po' diverso ultimamente. Tutto ok?»",tone_pos:"🙏 Grazie per chiedere, mister. Sto migliorando.",tone_neu:"😐 Bene, mister. Niente di grave.",tone_neg:"😶 Non è un momento facile, lo ammetto.",ef_pos:{coachTrust:7,morale:8},ef_neu:{coachTrust:2,morale:2},ef_neg:{coachTrust:4,morale:-3},proactive:true,trigger:"low_form"},
  {q:t1665("«Questa settimana mi aspettavo di più da te. Cosa sta succedendo?»","«Questo week mi aspettavo di più da te. Cosa sta succedendo?»"),tone_pos:"💪 Ha ragione. Lavoro di più da domani.",tone_neu:"😐 Sto attraversando un momento difficile.",tone_neg:"😤 Il problema non sono io, sono le circostanze.",ef_pos:{coachTrust:8,form:5,morale:4},ef_neu:{coachTrust:2,morale:-2},ef_neg:{coachTrust:-9,morale:-6},proactive:true,trigger:"poor_form",ufficio:"panchina"},
  {q:"«Ottimo lavoro in questi ultimi allenamenti. Mi stai convincendo sempre di più.»",tone_pos:"🔥 Grazie, mister! Voglio continuare così.",tone_neu:"😊 Cerco sempre di dare il massimo.",tone_neg:"😅 Mi aspettavo di sentirmelo dire prima, mister.",ef_pos:{coachTrust:8,morale:9,form:4},ef_neu:{coachTrust:3,morale:4},ef_neg:{coachTrust:-2,morale:2},proactive:true,trigger:"high_trust",ufficio:"fiducia"},
  {q:"«Ti vedo stanco. Lo staff medico mi dice che stai forzando troppo. Rallenta.»",tone_pos:"👍 Ha ragione. Seguirò i consigli dello staff.",tone_neu:"😐 Cercherò di gestire meglio i carichi.",tone_neg:"💆 Sto bene, mister. Non si preoccupi.",ef_pos:{coachTrust:6,fatigue:-10,morale:5},ef_neu:{coachTrust:2,fatigue:-5},ef_neg:{coachTrust:-4,morale:-3},proactive:true,trigger:"high_fatigue"},
  {q:"«Sei diventato uno dei punti fermi di questo spogliatoio. Sono fiero di te.»",tone_pos:"🌟 Grazie, mister. La sua fiducia vale tutto.",tone_neu:"🤝 Faccio solo il mio dovere.",tone_neg:"😅 Apprezzo, ma voglio ancora di più.",ef_pos:{coachTrust:10,morale:11,value:0.05},ef_neu:{coachTrust:5,morale:5},ef_neg:{coachTrust:-2,morale:4},proactive:true,trigger:"high_trust",ufficio:"fiducia"},
  /* [giro 862 · PO-976] il colloquio del RINNOVO col mister: esce solo nell'ultimo anno di contratto (trigger «scadenza», src/18) */
  {q:"«Il tuo contratto scade a fine stagione. Io ti voglio ancora qui: tu cosa pensi di fare?»",tone_pos:"❤️ Voglio restare, mister. Parliamone col club.",tone_neu:"🤝 Ne parlerà il mio procuratore con la società.",tone_neg:"🤔 Prima voglio capire cosa offre il mercato.",ef_pos:{coachTrust:8,morale:4},ef_neu:{coachTrust:1},ef_neg:{coachTrust:-6,morale:-1},proactive:true,trigger:"scadenza",ufficio:"rinnovo"},
];

// Sprint E-1 — Promesse del Mister
const COACH_PROMISES=[
  {type:"starter",
   announce:"«Se continui così, la prossima partita importante sei titolare indiscusso.»",
   checkFn:(p)=>(p.matchStatus==="starter"||(p.squadRole==="titolare"||p.squadRole==="leader")),
   keptMsg:"✅ Il mister ha mantenuto la promessa — sei titolare!",
   brokenMsg:"💔 Il mister non ha mantenuto la promessa. La fiducia scricchiola.",
   trustKept:8, trustBroken:-15},
  {type:"renewal",
   announce:"«Prima della fine della stagione, parleremo di rinnovo. Hai il mio impegno.»",
   checkFn:(p)=>!!(p.contract&&(p.contract.renewedThisSeason||p.contract.duration>1)),
   keptMsg:"✅ Il mister ha mantenuto la promessa — rinnovo confermato!",
   brokenMsg:"💔 Nessun rinnovo come promesso. Il rapporto si incrina.",
   trustKept:10, trustBroken:-18},
  {type:"captain",
   announce:"«Ti vedo come futuro capitano di questa squadra. Ci stiamo lavorando.»",
   checkFn:(p)=>p.isCaptain===true,
   keptMsg:"✅ Il mister ha mantenuto la promessa — sei il capitano!",
   brokenMsg:"💔 La fascia non è arrivata come promesso.",
   trustKept:12, trustBroken:-12},
];

/* [giro 873 · PO-1006 «Le promesse del presidente», pezzo 1 di 2] LE PROMESSE DEL PRESIDENTE DIVENTANO IMPEGNI. Misurato su main:
   le due promesse del presidente fra gli eventi settimanali («Cena col presidente. Ti promette un futuro da titolare» e «Il presidente
   promette un mercato di gennaio ambizioso») davano morale/fiducia SUBITO e poi sparivano: nessuno le ricordava, nessuno le verificava.
   Ora ciascuna diventa un impegno con scadenza (campo additivo `promPres873`, assente = nessuna promessa, niente bump di SAVE_VERSION),
   mostrato nel riquadro «La stagione» della scheda Club (MAI sulla Home: regola del 7.491). A scadenza il gioco verifica sui fatti:
   - titolare: entro 8 settimane (al massimo la 37) il tuo ruolo in squadra (calcSquadRole, la regola settimanale del gioco) e' titolare
     o leader, o sei capitano;
   - mercato: il gioco non simula gli acquisti di gennaio del club, quindi il mercato si giudica dal campo: alla settimana 26 (tre
     settimane dopo la chiusura della finestra) la squadra sta nella zona del suo obiettivo (ambizione337, la stessa regola della scheda
     Club). Scelta sobria della notte, scritta nel rapporto.
   Mantenuta: morale +5 e fiducia del mister +4. Mancata: morale -4 (pezzo 2: la scelta fra cessione, conferenza, restare).
   Rosso window.__CPM_NO_G873 = comportamento di prima (nessun impegno, nessuna verifica, nessuna riga). Guardiano `npm run promesse-873`. */
const no873=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G873;
const PROM873={
  titolare:{label:"Un posto da titolare",
    scad:(p)=>Math.min(37,(p.week||1)+8),
    ok:(p)=>{const r=(typeof calcSquadRole==="function")?calcSquadRole(p):(p.squadRole||"");return r==="titolare"||r==="leader"||p.squadRole==="titolare"||p.squadRole==="leader"||p.isCaptain===true;},
    okMsg:"🏛️ Il presidente ha mantenuto la parola: sei titolare.",noMsg:"🏛️ Il presidente aveva promesso la titolarità: non è arrivata."},
  mercato:{label:"Un mercato di gennaio ambizioso",
    scad:(p)=>Math.max(26,Math.min(37,(p.week||1)+4)),
    ok:(p)=>{try{const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts-a.pts)||((b.gd||0)-(a.gd||0))||((b.gf||0)-(a.gf||0)));
      const id=p.club&&(p.club.id||p.club.n);const i=st.findIndex(x=>x&&(x.id===id||x.n===(p.club&&p.club.n)));if(i<0)return false;
      return i+1<=ambizione337(p,st.length).t;}catch(_e){return false;}},
    okMsg:"🏛️ Il mercato promesso dal presidente ha dato i suoi frutti: siete in linea con l'obiettivo.",noMsg:"🏛️ Il mercato «ambizioso» promesso dal presidente non si è visto: la squadra è fuori dall'obiettivo."},
};
const PROM873_OK={morale:5,coachTrust:4},PROM873_NO={morale:-4};
/* registra la promessa dell'evento (null se l'evento non e' una promessa o se la stessa promessa e' gia' aperta nella stagione) */
function registra873(p,ev){try{if(no873()||!ev||!ev.pres873||!PROM873[ev.pres873]||(p.proStatus||"u18")!=="pro")return null;/* il riquadro della stagione e' dei professionisti */const sn=p.season||1,L=Array.isArray(p.promPres873)?p.promPres873:[];
  if(L.some(x=>x&&x.t===ev.pres873&&x.s===sn&&x.esito==null))return null;
  return [...L.filter(x=>x&&x.s>=sn-1),{t:ev.pres873,s:sn,w:p.week||1,scad:PROM873[ev.pres873].scad(p),esito:null,...(no1008()?{}:{cid:cid1008(p)})/* [giro 1008] il club della promessa */}];}catch(_e){return null;}}
/* le promesse aperte arrivate a scadenza (o di una stagione gia' chiusa) */
function scadute873(p){if(no873()||!p||!Array.isArray(p.promPres873))return[];const sn=p.season||1,wk=p.week||1;
  return p.promPres873.filter(x=>x&&x.esito==null&&PROM873[x.t]&&(x.s<sn||wk>=x.scad));}
/* verifica sui fatti e applica: ritorna i campi da scrivere e le righe di diario (puro) */
function risolvi873(p){try{const due=scadute873(p);if(!due.length)return null;let mor=p.morale||70,tr=p.coachTrust||60;const righe=[];
  const _buono1008=rapporto1008(p)>=30;let _d1008=0;/* [giro 1008] */
  const L=p.promPres873.map(x=>{if(!due.includes(x))return x;
    if(!no1606()&&x.cid&&x.cid!==cid1008(p))return{...x,esito:"decaduta",wE:p.week||1,sE:p.season||1};/* [giro 1606] la promessa era del presidente del club che hai lasciato: decade in silenzio, niente «ha mantenuto la parola» del club nuovo */
    const d=PROM873[x.t],ok=!!d.ok(p);
    if(ok){mor+=PROM873_OK.morale;tr+=PROM873_OK.coachTrust;}else mor+=(_buono1008?-2:PROM873_NO.morale);
    if(!(x.cid&&x.cid!==cid1008(p)))_d1008+=ok?RAPP1008.promOk:RAPP1008.promNo;/* [giro 1008] solo la promessa del club attuale */
    righe.push({ok,txt:(ok?d.okMsg:d.noMsg)+(!ok&&_buono1008?" Il presidente ti chiama per scusarsi: il colpo pesa meno.":"")});return{...x,esito:ok?"ok":"no",wE:p.week||1,sE:p.season||1};});
  const _r1008=tocca1008(p,_d1008);
  return{campi:{promPres873:L,morale:clamp(mor,0,100),coachTrust:clamp(tr,0,100),...(_r1008?{pres870:_r1008}:{})},righe};}catch(_e){return null;}}

/* [giro 875 · PO-1006 «Le promesse del presidente», pezzo 2 di 2] QUANDO UNA PROMESSA SALTA, SCEGLI TU. Pezzo 1 (giro 873): la promessa
   mancata dava solo morale -4 e una riga rossa. Ora la promessa con esito «no» resta APERTA come scelta (campo `scelta` sulla stessa voce
   di promPres873, assente = da decidere; niente bump di SAVE_VERSION) e sale nel blocco «Da decidere» della Home (decisione PO del giro 199:
   le scelte stanno li', non in una finestra in piu'). Tre strade, effetti fissi e dichiarati sul tasto:
   - cessione: chiedi di andare via → in lista trasferimenti (il flag che il mercato legge gia': piu' offerte a mercato aperto),
     fiducia del mister -8, popolarita' -2, morale +3 (ti sei tolto un peso);
   - conferenza: lo dici in conferenza stampa → popolarita' +4, morale +4, fiducia -3; multa del club (meta' dello stipendio
     settimanale, dal saldo, mai sotto zero) una volta su due, col tiro seedato su stagione+settimana+club+nome (stesso salvataggio =
     stesso esito, ricaricare non cambia la sorte);
   - resta: resti a guidare la squadra → fiducia +5, intesa con la squadra +4, morale -2 (la delusione la tieni per te).
   La scelta vale la stagione della promessa: al cambio di stagione la voce non chiede piu' nulla (nessun effetto).
   Rosso window.__CPM_NO_G875 = comportamento del giro 873 (nessuna scelta). Guardiano `npm run promesse-875`. */
const no875=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G875;
const SCELTE875=[
  {k:"cessione",l:"🚪 Chiedi la cessione",d:"In lista trasferimenti · fiducia del mister −8 · popolarità −2 · morale +3",
    fx:(p)=>({transferListed:true,coachTrust:clamp((p.coachTrust||60)-8,0,100),popularity:clamp((p.popularity||20)-2,0,100),morale:clamp((p.morale||70)+3,0,100)}),
    txt:()=>"🚪 Promessa mancata: hai chiesto la cessione. Sei in lista trasferimenti."},
  {k:"conferenza",l:"🎙️ Parlane in conferenza",d:"Popolarità +4 · morale +4 · fiducia −3 · rischio multa (metà stipendio settimanale)",
    fx:(p)=>{const m=multa875(p);return{popularity:clamp((p.popularity||20)+4,0,100),morale:clamp((p.morale||70)+4,0,100),coachTrust:clamp((p.coachTrust||60)-3,0,100),
      ...(m>0?{bankBalance:Math.max(0,Math.round((p.bankBalance||0)-m))}:{})};},
    txt:(p)=>{const m=multa875(p);return m>0?`🎙️ Hai detto tutto in conferenza. Il club non gradisce: multa di ${Math.round(m).toLocaleString("it-IT")} €.`:"🎙️ Hai detto tutto in conferenza. Il club incassa in silenzio: nessuna multa.";}},
  {k:"resta",l:"🫡 Resta a guidare la squadra",d:"Fiducia del mister +5 · intesa con la squadra +4 · morale −2",
    fx:(p)=>({coachTrust:clamp((p.coachTrust||60)+5,0,100),teamChemistry:clamp((p.teamChemistry||60)+4,0,100),morale:clamp((p.morale||70)-2,0,100)}),
    txt:()=>"🫡 Promessa mancata, ma resti al tuo posto: lo spogliatoio lo nota."},
];
/* multa della conferenza: 0 o meta' dello stipendio settimanale, tiro seedato (solo collaudo: window.__CPM_MULTA875 = true/false) */
function multa875(p){try{const f=(typeof window!=='undefined'&&(typeof _CPM_TEST!=='undefined'&&_CPM_TEST))?window.__CPM_MULTA875:undefined;
  const w=(p.contract&&p.contract.wage)||5000;
  const si=f===true?true:f===false?false:(hashStr(`875|${p.season||1}|${p.week||1}|${(p.club&&(p.club.id||p.club.n))||""}|${p.name||""}`)%100)<50;
  return si?Math.round(w*0.5):0;}catch(_e){return 0;}}
/* la promessa mancata della stagione che aspetta la tua scelta (null se nessuna) */
function daScegliere875(p){if(no875()||no873()||!p||!Array.isArray(p.promPres873)||(p.proStatus||"u18")!=="pro")return null;const sn=p.season||1;
  return p.promPres873.find(x=>x&&x.esito==="no"&&!x.scelta&&x.s===sn&&PROM873[x.t])||null;}
/* applica la scelta k alla promessa da scegliere: ritorna {campi, txt} (puro) o null */
function scegli875(p,k){try{const x=daScegliere875(p),c=SCELTE875.find(o=>o.k===k);if(!x||!c)return null;
  const txt=c.txt(p),fx=c.fx(p);
  const _r1008=tocca1008(p,RAPP1008[k]||0);
  return{campi:{...fx,...(_r1008?{pres870:_r1008}:{}),promPres873:p.promPres873.map(y=>y===x?{...y,scelta:k,wS:p.week||1}:y)},txt};}catch(_e){return null;}}
/* [giro 1008 · PO-1091, scelta PO 15/12 20:02 «Rinnovi + cessioni + promesse»] IL RAPPORTO COL PRESIDENTE PESA. Il giro 870 aveva
   aggiunto il numero salvato `player.pres870 = {cid, v}` (−100..100, vale solo per il club `cid`: cambiando club si riparte da 0) ma
   nessuna parte del gioco lo leggeva. Ora, con effetti moderati e una riga che dice il perche':
   - RINNOVI: l'offerta di partenza del club si sposta di ±8% al massimo (8% × v/100) e la riga «🏛️ …» lo dice nel riquadro del
     rinnovo; con v <= −50 il club rifiuta di trattare gia' con la fiducia del mister sotto 48 (sotto 40 come prima negli altri casi).
   - CESSIONI: la richiesta di cessione e' accolta con +15 punti percentuali × v/100 (il presidente che ti stima ti ascolta); nella notte
     del mercato la cessione alle tue spalle scatta nel 50% − 20 × v/100 dei casi (piu' facile se i rapporti sono tesi).
   - PROMESSE: un presidente coi rapporti tesi (v <= −30) non ti invita a cena e non promette nulla; una promessa mantenuta vale +6,
     una mancata −5; con rapporti buoni (v >= 30) la promessa mancata pesa meno sul morale (−2 invece di −4) e il presidente si scusa.
     Le scelte dopo la promessa mancata: cessione −8, conferenza −10, resta +5. Un rinnovo firmato +4.
   Scheda Club, riquadro «La stagione»: la riga «Rapporto col presidente» con fascia e conseguenze. Nessun bump SAVE (campo gia' salvato).
   Rosso window.__CPM_NO_G1008 = comportamento di prima (rapporto letto come 0, nessuna variazione nuova, nessuna riga).
   Guardiano `npm run presidente-1008`. */
const no1008=()=>typeof window!=='undefined'&&!!window.__CPM_NO_G1008;
const RAPP1008={promOk:6,promNo:-5,cessione:-8,conferenza:-10,resta:5,rinnovo:4};
function cid1008(p){return (p&&p.club&&(p.club.id||p.club.n))||null;}
/* il rapporto col presidente del club attuale (0 se di un altro club, da Primavera o col rosso) */
function rapporto1008(p){try{if(no1008()||!p||(p.proStatus||"u18")!=="pro")return 0;const c=cid1008(p);
  return(c&&p.pres870&&p.pres870.cid===c)?clamp(Math.round(+p.pres870.v||0),-100,100):0;}catch(_e){return 0;}}
/* il nuovo valore dopo una variazione d (null col rosso o senza club) */
function tocca1008(p,d){try{if(no1008()||!d||!p)return null;const c=cid1008(p);if(!c)return null;
  const q=(p.pres870&&p.pres870.cid===c)?(+p.pres870.v||0):0;return{cid:c,v:clamp(Math.round(q+d),-100,100),s:p.season||1,w:p.week||1};}catch(_e){return null;}}
function fascia1008(v){return v>=30?"buono":v<=-30?"teso":"neutro";}
/* [giro 2588 · PO-2815/2817/2818, Antonio 25/12 13:05 «Il dirigente o il presidente che in momenti particolari della stagione oppure nel periodo natalizio
   parla con la squadra per festeggiare oppure rincuorare la squadra oppure ringraziare la squadra del lavoro svolto»] QUANDO E COSA DICE.
   Tre momenti, al massimo uno per tipo a stagione: «natale» (settimane 18-19, la sosta di dicembre; se la corsa del «prossimo momento» le ha saltate, il brindisi d'inizio anno alla prima fermata fino alla 22ª: nessuna fermata in piu'), «conforto» (da professionista, fra la 7ª e la 34ª:
   almeno tre gare di campionato senza vittorie con due sconfitte in zona retrocessione, oppure quattro senza vittorie con tre sconfitte), «grazie» (campionato
   finito, obiettivo di classifica raggiunto o piazzamento migliore dell'anno prima; mai col titolo o con la salvezza all'ultima giornata, che hanno gia' la loro festa).
   Le parole partono da fatti veri letti dal salvataggio (posto, punti, strisce, avversari, i tuoi gol, il rapporto col presidente) e chi e' gia' uscito
   non torna finche' ce ne sono altri: campo pigro pres2588 {v:[{s,w,t}],u:[id usati]}, nessun bump del salvataggio. Rosso window.__CPM_NO_G2588. */
const no2588=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G2588;}catch(_e){return false;}};
const POSTI2588=["","primi","secondi","terzi","quarti","quinti","sesti","settimi","ottavi","noni","decimi"];
function stato2588(p){try{const S=p.season||1,W=p.week||1,st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0)||(b.gf||0)-(a.gf||0));
  const i=st.findIndex(r=>r&&r.id===(p.club&&p.club.id)),io=i>=0?st[i]:null,lega=(p.calendar||[]).filter(m=>m&&(!m.type||m.type==="league")).sort((a,b)=>(a.week||0)-(b.week||0)||(a.matchday||0)-(b.matchday||0));
  const fatte=lega.filter(m=>m.played&&m.result),resta=lega.filter(m=>!m.played);let senza=0,perse=0,fila=0,rotta=false;
  for(let k=fatte.length-1;k>=0;k--){const r=fatte[k].result;if(r.won)break;senza++;if(!r.drew){perse++;if(!rotta)fila++;}else rotta=true;}
  const prima=(p.leagueArchive||[]).find(a=>a&&a.season===S-1&&a.playerClubId===(p.club&&p.club.id)&&a.league===(p.club&&p.club.lg))||null,L=typeof lottaSalvezza394==="function"?lottaSalvezza394(p):null,ob=(p.seasonObjectives||[]).find(o=>o&&o.type==="standing");
  const cop=(p.trophies||[]).filter(t=>t&&t.season===S&&!t.isNational&&(t.type==="cup"||t.type==="euro")&&(!t.club||t.club===(p.club&&(p.club.n||p.club.name)))),visti=((p.pres2588&&p.pres2588.v)||[]).filter(x=>x&&x.s===S&&x.w<=W);
  const pos=i+1,lv=typeof livello2413==="function"?livello2413(p.club):1,u18=(p.proStatus||"u18")!=="pro";
  return {S,W,st,io,pos,n:st.length,posT:pos>0&&pos<=10?POSTI2588[pos]:(pos===11?"all'":"al ")+pos+"° posto",pts:io?io.pts||0:0,v:io?io.wins||0:0,gioc:io?io.played||0:0,fatte,resta,senza,perse,fila,prima,L,zona:!!(L&&L.inZona),dist:L?L.distanza:0,
    ult:(fatte[fatte.length-1]||{}).opponentName||"",pros:(resta[0]||{}).opponentName||"",casa:!!(resta[0]||{}).isHome,ob:ob?ob.target:null,coppa:cop.length?(cop.some(t=>t.type==="euro")?"una coppa europea":"la Coppa"):"",dopo:visti.length?W-Math.max(...visti.map(x=>x.w)):99,gol:p.goals||0,ass:p.assists||0,pres:p.matches||0,cog:String(p.name||"").trim().split(/\s+/).pop()||"",cl:(p.club&&(p.club.n||p.club.name))||"il club",rap:typeof rapporto1008==="function"?rapporto1008(p):0,u18,
    chi:lv===0||u18?"Il dirigente":"Il presidente",art:lv===0||u18?"dirigente":"presidente"};}catch(_e){return null;}}
/* [giro 2568 · PO-2795] IL CLUB E' SALITO DI LIVELLO: la prima cena nella sala nuova. Una volta sola per livello (casa2567, src/02), fra la 2ª e la 16ª
   settimana della stagione che comincia; passa dalla regia comune come scena obbligata e aspetta una settimana libera, ma dalla 12ª non aspetta piu'. Chi con la corsa
   ha saltato quei mesi e il Natale la trova dopo le feste (23ª-30ª): alla cena di Natale la sala l'avrebbe gia' vista. */
function scalata2568(p,F){const a=!no2568()&&p.casa2567&&p.casa2567.a,c=p.club;if(!a||!F||a.id!==(c.id||c.n)||a.s!==F.S||F.W<2||F.W>30||F.dopo<5||F.W>16&&(F.W<23||((p.pres2588&&p.pres2588.v)||[]).some(x=>x&&x.s===F.S&&x.t==="natale"))||F.u18||livello2413(c)<a.l)return null;
  if(F.W<12&&typeof puo2593==="function"&&!puo2593(p,"presidente.scalata",{ogni:0,dist:2}).si)return null;
  const st=p.scalata2564||{};return{tipo:"scalata",F:{...F,scal:{l:a.l,da:st.id===a.id?st.da:null,anni:typeof stagioniClub2384==="function"?stagioniClub2384(p):0}}};}
/* quale momento e' aperto adesso (o null) */
function momento2588(p){try{if(no2588()||!p||!p.club)return null;const F=stato2588(p);{const sc=scalata2568(p,F);if(sc)return sc;}if(!F||!F.io||F.gioc<3)return null;const m=p.pres2588||{},visto=t=>(m.v||[]).some(x=>x&&x.s===F.S&&x.t===t);
  if((F.W===18||F.W===19)&&!visto("natale"))return{tipo:"natale",F};
  if(F.W>=20&&F.W<=22&&!visto("natale"))return{tipo:"natale",anno:true,F};
  /* [giro 2590] chi con la corsa e' passato da prima di Natale a dopo le feste trova alla fermata dove si e' gia' fermato una cena di squadra (segno m.rec, scritto da _saltaStop163) */
  const cena=m.rec===F.S&&F.W>=23&&F.W<=36&&F.resta.length&&!visto("natale")?{tipo:"natale",cena:true,F}:null;
  if(F.u18)return cena;
  if(F.W>=7&&F.W<=34&&F.W!==17&&F.W!==18&&F.W!==19&&F.resta.length>=3&&!(F.L&&F.L.retroCerta)&&!visto("conforto")&&F.dopo>=5&&!(F.W>=14&&F.W<=16)&&(F.zona||!F.ob||F.pos>F.ob-3)/* [giro 2592] in carriera usciva tre settimane prima o dopo il brindisi, e consolava una squadra seconda in classifica */&&((F.zona&&F.senza>=3&&F.perse>=2)||(F.senza>=4&&F.perse>=3))&&(typeof puo2593!=="function"||puo2593(p,"presidente.conforto",{ogni:0,dist:2}).si))return{tipo:"conforto",F};
  if(!F.resta.length&&F.fatte.length>=10&&!visto("grazie")){const tit=typeof titleClinchedNow==="function"&&titleClinchedNow(p),sal=p.salv394&&p.salv394.s===F.S,pp=F.prima&&F.prima.playerPos||0;
    if(!tit&&!sal&&!F.zona&&F.pos>1&&((F.ob&&F.pos<=F.ob)||(pp&&F.pos<pp)))return{tipo:"grazie",F,meglio:!!(pp&&F.pos<pp&&!(F.ob&&F.pos<=F.ob)),pp};}
  return cena;}catch(_e){return null;}}
function recupera2588(p,s0,w0){const S=p&&p.season||1,m=p&&p.pres2588||{};return !p||no2588()||s0!==S||w0>=18||(p.week||1)<23||m.rec===S||(m.v||[]).some(x=>x&&x.s===S&&x.t==="natale")?p:{...p,pres2588:{...m,rec:S}};}
const _pt2588=n=>n===1?"un punto":n+" punti";
/* prima frase: il fatto */
const FATTI2588={
  n_primo:[F=>`Primi a Natale. Guardatela bene, quella classifica: l'avete scritta voi.`,F=>`${_pt2588(F.pts)} e nessuno davanti. Un Natale così lo aspettavo da un pezzo.`,F=>`In testa alla sosta, con ${F.v} vittorie. Adesso viene il difficile: restarci.`,F=>`Stasera ${F.cl} guarda tutti dall'alto. Godetevelo.`,F=>`Mi chiamano per farmi i complimenti, ma siete voi i primi in classifica.`],
  n_alto:[F=>`Siamo ${F.posT}, con ${_pt2588(F.pts)}. Alla sosta ci avrei messo la firma.`,F=>`${F.v} vittorie prima di Natale: ne sono fiero, e non lo dico spesso.`,F=>`Siamo ${F.posT}: chi viene a giocare contro di noi adesso ci pensa.`,F=>`${_pt2588(F.pts)} in ${F.gioc} partite. I numeri parlano bene di voi.`,F=>`Lassù ci siamo anche noi: ${F.posT} alla sosta. Teniamocelo stretto.`],
  /* [giro 2592] misurato in carriera: lo stesso posto vale diversamente secondo quello che il club chiedeva ad agosto (F.ob) */
  n_sopra:[F=>`Ad agosto si parlava dei primi ${F.ob} posti. Siamo ${F.posT}. Bravi, bravi davvero.`,F=>`Siamo ${F.posT}: chi ci aveva messi più in basso stasera rifà i conti.`,F=>`${_pt2588(F.pts)} alla sosta. Fuori in pochi ci credevano. Voi sì.`,F=>`${F.v} vittorie, e ${F.posT}. Un club come il nostro stasera può sorridere.`],
  n_sotto:[F=>`Volevamo i primi ${F.ob} posti e siamo ${F.posT}. Lo sapete voi e lo so io: si può fare di più.`,F=>`${_pt2588(F.pts)} non sono quelli che avevamo in mente. Ma il girone di ritorno è tutto da giocare.`,F=>`Siamo ${F.posT}. Non sono qui a dire che va bene. Sono qui perché credo in voi.`,F=>`Da questa squadra mi aspetto altro, e so che ve lo aspettate anche voi. Da gennaio, insieme.`],
  n_meta:[F=>`Siamo ${F.posT}, con ${_pt2588(F.pts)}. Né da vantarsi né da vergognarsi: da migliorare.`,F=>`${F.v} vittorie finora. So quanto sono costate, vi ho visti tutti i giorni.`,F=>`La classifica ci mette ${F.posT}. Io dico che ci manca ancora qualcosa di bello.`,F=>`${F.gioc} partite alle spalle e ${_pt2588(F.pts)} in tasca. Il resto lo scriviamo da gennaio.`,F=>`Metà strada, e siamo lì in mezzo. Mi piace come vi allenate: continuate così.`],
  n_basso:[F=>`Siamo ${F.posT}, lo so. Ma stasera a questa tavola non si parla di classifica.`,F=>`${_pt2588(F.pts)} sono pochi, ce lo diciamo in faccia. Ma nessuno qui ha mollato.`,F=>`Non è l'autunno che volevamo. Le squadre vere però si vedono da gennaio.`,F=>`Ho visto facce stanche in questi mesi, mai una resa. Per questo brindo con voi.`],
  n_zona:[F=>`Passiamo il Natale in zona retrocessione. Non mi piace, ma da voi non scappo.`,F=>`La classifica stasera fa male. La tavola è piena lo stesso: siamo una squadra.`,F=>`${_pt2588(F.pts)} e la salvezza da prendere. A gennaio comincia un altro campionato.`,F=>`Fuori ci danno per spacciati. Qui dentro nessuno ci crede, e nemmeno io.`],
  a_su:[F=>`Anno nuovo, e siamo ${F.posT}. Io ci sto prendendo gusto.`,F=>`Cominciamo l'anno con ${_pt2588(F.pts)}. Adesso viene la parte che conta.`,F=>`${F.v} vittorie fin qui. Brindo a quelle che mancano.`,F=>`L'anno vecchio ci ha lasciati ${F.posT}. Quello nuovo può fare anche meglio.`],
  a_giu:[F=>`L'anno vecchio lo lasciamo fuori da quella porta. Da stasera si riparte.`,F=>`${_pt2588(F.pts)} sono quelli che sono. Mancano ${F.resta.length} giornate, e io le voglio giocare tutte.`,F=>`Siamo ${F.posT}. A un anno nuovo chiedo una cosa sola: che assomigli a voi, non alla classifica.`,F=>`Non ho buoni propositi per me. Ne ho uno per noi: rialzarci.`],
  t_su:[F=>`Siamo ${F.posT}, con ${_pt2588(F.pts)}. Vi ho voluti tutti qui per dirvi bravi.`,F=>`${F.v} vittorie in ${F.gioc} partite. Una cena ve la dovevo.`,F=>`Mancano ${F.resta.length===1?"una giornata":F.resta.length+" giornate"} e siamo ${F.posT}. Stasera offro io.`],
  t_giu:[F=>`Siamo ${F.posT}. Vi ho chiamati per stare insieme, non per parlare di classifica.`,F=>`${F.resta.length===1?"Resta una giornata":"Restano "+F.resta.length+" giornate"}. Prima di giocarle volevo guardarvi in faccia.`,F=>`${_pt2588(F.pts)} finora. Ne servono altri, e si fanno insieme.`],
  c_fila:[F=>`${F.fila} sconfitte di fila. Non sono qui per fare processi.`,F=>`Dopo ${F.ult} non ho dormito. Immagino neanche voi.`,F=>`Lo so quante ne abbiamo perse. So anche quante ne possiamo vincere.`],
  c_senza:[F=>`${F.senza} partite senza vincere. Alzate la testa, per favore.`,F=>`Non vinciamo da ${F.senza} giornate. Succede a tutti, si esce solo insieme.`,F=>`Mi chiedono se cambio qualcosa. Rispondo che ho fiducia in chi è in questa stanza.`],
  c_zona:[F=>F.dist>0?`Siamo a ${_pt2588(F.dist)} dalla salvezza. Non sono una montagna.`:`Siamo lì, a un passo dalla salvezza. È tutto nelle nostre mani.`,F=>`Siamo in zona retrocessione, e non ho paura a dirlo. Ho paura solo di chi si arrende.`,F=>`Questa città si salva con voi, non con le mie parole. Ma ve le dico lo stesso.`,F=>`Mancano ${F.resta.length} giornate. Bastano e avanzano, se ci crediamo tutti.`],
  g_ob:[F=>`Volevamo arrivare nei primi ${F.ob}. Siamo ${F.posT}. Grazie.`,F=>`Siamo ${F.posT}, con ${_pt2588(F.pts)}. Avete fatto quello che avevate promesso.`,F=>`${F.v} vittorie e un traguardo centrato. Stasera offro io.`,F=>`Ad agosto vi ho chiesto i primi ${F.ob} posti. Non l'ho dovuto chiedere due volte.`,F=>`Stagione finita, obiettivo raggiunto. Ho una squadra di cui vantarmi.`,F=>`${_pt2588(F.pts)}: me li ricordo quasi tutti, uno per uno.`],
  s_1:[F=>`Fino a ieri si cenava in mensa. Da stasera questa sala è vostra.`,F=>`Questa sala prima non c'era. L'avete costruita voi, una partita alla volta.`,F=>`${F.cl} non è più un piccolo club. Guardatevi intorno: è merito vostro.`],
  s_2:[F=>`Una volta le grandi le guardavamo da lontano. Adesso siamo una di loro.`,F=>`Questa sala l'abbiamo aperta per voi: ${F.cl} adesso è un grande club.`,F=>`Chi ci ha visti anni fa non ci crederebbe. Io sì, perché vi ho visti lavorare.`],
  g_coppa:[F=>`Abbiamo alzato ${F.coppa} e chiuso ${F.posT}. Di annate così ne ricordo poche.`,F=>`In bacheca c'è ${F.coppa}, e il campionato è finito bene: ${F.posT}. Grazie.`,F=>`Quest'anno avete vinto ${F.coppa}. Quella notte la racconterò ai miei nipoti.`],
  g_su:[F=>`L'anno scorso ${F.pp}° posto, quest'anno siamo ${F.posT}. Avete fatto un passo avanti.`,F=>`${F.pp===8||F.pp===11?"Dall'":"Dal "}${F.pp}° posto a ${F.pos<=10?F.posT:"qui"}: una crescita così non si compra.`,F=>`Siamo cresciuti, lo dice la classifica: ${F.posT}. Grazie a tutti voi.`]};
/* seconda frase: l'augurio, la carezza o il grazie */
const SECONDA2588={
  natale:["Adesso a casa dalle famiglie. Il pallone ci aspetta a gennaio.","Riposatevi, mangiate, abbracciate i vostri. Ve lo siete meritato.","Grazie anche a chi lavora qui dentro e non va mai sul giornale.","Il regalo più bello me lo fate la domenica. Il panettone lo metto io.","Spegnete il telefono almeno per un giorno. È un ordine del club.","Ai vostri figli dite che il loro papà fa parte di qualcosa di bello.","Chi è lontano da casa non passi le feste da solo: la mia porta è aperta.","Un pensiero a chi quest'anno ha lavorato in silenzio e non ha giocato.","Niente discorsi lunghi, si raffredda la cena. Auguri di cuore.","L'anno nuovo comincia da questa tavola: restiamo così, uniti.","Vi chiedo una cosa sola per il nuovo anno: divertitevi quando giocate.","Mangiate pure: con il preparatore ci parlo io.","Una maglia si indossa. Una squadra come questa si costruisce. Buone feste.","Che l'anno nuovo vi porti salute, e a noi qualche gol in più."],
  anno:["Vi chiedo una cosa sola per il nuovo anno: divertitevi quando giocate.","Che l'anno nuovo vi porti salute, e a noi qualche gol in più.","Grazie anche a chi lavora qui dentro e non va mai sul giornale.","Il primo brindisi dell'anno lo faccio con voi. Non è un caso.","Da domani si corre. Stasera si sta insieme.","Fra qualche mese voglio rivedervi a questa tavola, più contenti ancora.","Chi ha giocato poco finora tenga duro: la stagione è lunga.","Un anno si giudica alla fine. Il nostro è appena cominciato."],
  cena:["Mangiate con calma, stasera nessuno guarda l'orologio.","Una squadra si vede in campo, ma nasce a tavola.","Grazie anche a chi lavora qui dentro e non va mai sul giornale.","Chi ha giocato poco finora tenga duro: c'è bisogno di tutti.","Da domani si corre. Stasera si sta insieme.","Tenetevi stretti: il finale di stagione si gioca così."],
  conforto:["Io domenica sono in tribuna, come sempre. E so che uscirete a testa alta.","Fate una cosa sola: correte uno per l'altro. Al resto penso io.","Io resto, voi restate, e si lavora. Da qui se ne esce insieme.","Nessuno verrà lasciato solo. Né chi segna, né chi sbaglia.","Dimenticate i giornali. Ricordatevi perché avete cominciato a giocare.","Una vittoria cambia tutto. Andiamo a prenderci la prossima.","Ho visto stagioni peggiori finire con un abbraccio. Può succedere ancora.","Non vi chiedo miracoli: vi chiedo novanta minuti di cuore.","Se avete qualcosa da dirmi, il mio ufficio è aperto. Anche stasera.","Chi porta questa maglia cade e si rialza. Adesso è il momento."],
  scalata:["Da domani ci chiederanno di più. È il bello di crescere.","Non dimentichiamo da dove siamo partiti: è la nostra forza.","Restiamo quelli di prima, con un tetto più alto."],
  grazie:["Grazie a ognuno di voi, anche a chi ha giocato meno.","Dietro ogni punto c'è una mattina di allenamento. Io le ho viste tutte.","Andate in vacanza fieri. Da luglio si ricomincia, e si alza l'asticella.","Un grazie al mister e a chi lavora qui dall'alba. Senza di loro niente.","Le maglie si scoloriscono, stagioni così restano.","La gente vi ferma per strada e sorride. È il risultato più bello.","Non so cosa succederà nel mercato. So cosa avete fatto voi quest'anno.","Riposatevi. Poi tornate con la stessa fame."]};
/* parole per te: solo se i fatti ci sono */
const PERTE2588={
  buono:[F=>F.gol>=5&&`E ${F.cog}, ${F.gol} gol: continua così, che qui ti vogliamo bene.`,F=>`${F.cog}, di te mi fido. Trascinali.`,F=>F.ass>=4&&`${F.cog}, ${F.ass} assist: gli altri segnano anche grazie a te.`],
  teso:[F=>`Con qualcuno di voi ho discusso. Stasera no: stasera siamo una squadra.`,F=>`${F.cog}, ne parleremo. Ma non oggi: oggi si sta insieme.`]};
const BRINDISI2588={cena:["Alla squadra!","A noi!","Al finale di stagione!"],conforto:["Su la testa!","A domenica!","Insieme!","A chi non molla!"],anno:["Buon anno a tutti!","All'anno nuovo!","Alla squadra!","A noi, e a quello che verrà!"],natale:["Buon Natale a tutti!","Alla squadra!","A noi, e a chi ci aspetta a casa!","Buone feste!","All'anno che viene!","Alla salute di tutti voi!"],grazie:["A voi!","Alla squadra!","Alla prossima stagione!","A tutti noi!"],scalata:["Alla casa nuova!","A chi c'era dall'inizio!","A noi, e a dove arriveremo!"]};
const BRINDA2568=["A chi c'era quando eravamo in pochi!","A noi: ce lo siamo preso sul campo!","A chi ci ha creduto per primo!"],GRAZIE2568=["Grazie di averci creduto prima degli altri.","Grazie. E adesso non ci fermiamo."];
const BRINDA2588=["A chi mi passa il pallone!","A questo gruppo: non lo cambierei.","A noi, sempre uno per l'altro!","A chi corre quando io non ce la faccio più!","Alla squadra, prima di tutto!","A chi stasera sparecchia!","Ai compagni: fuori dal campo siete anche meglio.","All'anno nuovo, insieme!"];
const GRAZIE2588=["Grazie per averci creduto.","Grazie, a nome di tutti. Ripagheremo sul campo.","Grazie di esserci sempre, anche quando si perde.","Un grazie a chi ci fa sentire a casa.","Grazie. Il prossimo brindisi speriamo di farlo con una coppa.","Grazie della fiducia: la sento, e pesa il giusto."];
/* sceglie senza ripetere: fra i non usati col seme della stagione; se sono finiti, il piu' vecchio */
function pesca2588(L,pre,usati,h){const c=L.map((x,i)=>({x,id:pre+i})).filter(a=>a.x),liberi=c.filter(a=>!usati.includes(a.id));if(!c.length)return null;
  return liberi.length?liberi[h%liberi.length]:c.slice().sort((a,b)=>usati.lastIndexOf(a.id)-usati.lastIndexOf(b.id))[0];}
function dati2588(p,m){try{const F={...m.F,pp:m.pp},t=m.tipo,us=(p.pres2588&&p.pres2588.u)||[],seme=k=>_mix32(hashStr((p.name||"")+"|"+((p.club&&p.club.id)||"")+"|2588|"+t+"|"+F.S+"|"+k))>>>0,id=[];
  const t2=m.anno?"anno":m.cena?"cena":t,vr=F.S-1,cena=t==="conforto"&&((p.pres2588&&p.pres2588.v)||[]).filter(x=>x&&x.t==="conforto"&&x.s<F.S).length%2===1,/* il secondo conforto della carriera, il quarto…: a cena invece che nello spogliatoio */
    luogo=cena||(t==="natale"&&(m.cena||vr%3===1))||(t==="grazie"&&vr>0&&vr%3!==1)?"trattoria":"club",q=F.n?F.pos/F.n:0.5,giu=F.zona||(F.ob?F.pos>F.ob+2:q>0.5),cat=t==="scalata"?"s_"+F.scal.l:m.cena?(giu?"t_giu":"t_su"):m.anno?(giu?"a_giu":"a_su"):t==="natale"?(F.pos===1?"n_primo":F.zona?"n_zona":F.ob&&F.pos>F.ob+3?"n_sotto":F.ob&&F.pos<=F.ob-2?"n_sopra":q<=0.35&&!(F.ob&&F.pos>F.ob)?"n_alto":q<=0.7?"n_meta":"n_basso"):t==="conforto"?(F.zona?"c_zona":F.fila>=3?"c_fila":"c_senza"):F.coppa?"g_coppa":m.meglio?"g_su":"g_ob";
  const pe=(L,pre,k)=>{const r=pesca2588(L,pre,us,seme(k));if(r)id.push(r.id);return r?r.x:"";};
  const f1=pe(FATTI2588[cat].map(f=>f(F)),cat,"a");let f2="";
  if(t==="scalata"&&F.scal.anni>=2&&F.scal.da!=null&&F.scal.da<58)f2=`${F.cog}, sei arrivato che eravamo piccoli. Grazie di essere rimasto.`;
  else if(!F.u18&&Math.abs(F.rap)>=30&&seme("r")%100<60){const k=F.rap>0?"buono":"teso",r=pesca2588(PERTE2588[k].map(f=>f(F)||null),k+t,us,seme("p"));if(r&&!us.includes(r.id)){f2=r.x;id.push(r.id);}}
  if(!f2)f2=pe(SECONDA2588[t2].map(x=>F.u18&&/figli|preparatore|non ha giocato/.test(x)?null:x),"s_"+t2,"b");
  const nat=t==="natale",sca=t==="scalata",chi=F.chi;/* solo il ruolo: il club e' il tuo, sta gia' su stemma e divise */
  return{tipo:t,vr,luogo,anno:!!m.anno,cena:!!m.cena,f2588:t==="conforto"&&!cena,chi,ids:id,frase1:f1,frase2:f2,capNome:chiavePres2620(p&&p.club),capRuolo:chi,frase:f1,parole:f2,testata:sca?(F.scal.l===2?"Fra i grandi":"La casa nuova"):m.cena?"A cena col club":m.anno?"Brindisi d'inizio anno":nat?"Brindisi di Natale":t==="grazie"?"Il grazie del club":"Il club vi è vicino",
    brindisi:t==="conforto"&&!cena?"":pe(BRINDISI2588[t2],"b_"+t2,"c"),domanda:"Ti passano la parola. Cosa dici?",
    scelte:sca?[{k:"compagni",t:"Brinda ai compagni",dici:pe(BRINDA2568,"sm","d"),eff:"Intesa di squadra +2 · Morale +3"},{k:"presidente",t:"Ringrazia il "+F.art,dici:pe(GRAZIE2568,"sg","e"),eff:"Rapporto col presidente +3 · Morale +3"}]:nat?[{k:"compagni",t:"Brinda ai compagni",dici:pe(m.cena?BRINDA2588.map(x=>/anno/.test(x)?null:x):BRINDA2588,"m","d"),eff:"Intesa di squadra +2 · Morale +2"},{k:"presidente",t:"Ringrazia il "+F.art,dici:pe(GRAZIE2588,"g","e"),eff:F.u18?"Morale +4":"Rapporto col presidente +3 · Morale +2"}]:null};}catch(_e){return null;}}
try{if(typeof window!=="undefined"&&/[?&]cpmtest=1/.test(location.search))window.__CPM_2588={momento:momento2588,dati:dati2588,applica:applica2588,frasi:{FATTI2588,SECONDA2588,PERTE2588,BRINDISI2588,BRINDA2588,GRAZIE2588}};}catch(_e){}
/* gli effetti: uno solo, alla fine della scena (o al «Salta»); senza scelta resta il morale */
function applica2588(p,D,come,k){if(!p||!D)return p;const m=p.pres2588||{},S=p.season||1,W=p.week||1;if((m.v||[]).some(x=>x.s===S&&x.t===D.tipo))return p;
  const q={...p,pres2588:{...m,v:[...(m.v||[]),{s:S,w:W,t:D.tipo,k:k||null}].slice(-60),u:[...(m.u||[]).filter(x=>!D.ids.includes(x)),...(come==="no"?[]:D.ids)].slice(-90)}};if(D.tipo==="scalata")q.casa2567={v:(p.casa2567||{}).v||{}};/* [giro 2568] festa fatta (o rifiutata): non torna piu' */if(come==="no")return q;
  if(typeof segna2593==="function"){const g=segna2593(p,"presidente."+D.tipo,D.vr|0,D.tipo==="scalata");if(g)q.regia2593=g;}/* la regia comune delle scene (giro 2593), se c'e' */
  const u18=(p.proStatus||"u18")!=="pro";let mo=D.tipo==="natale"?2:D.tipo==="conforto"?4:3;
  const sce=D.tipo==="natale"||D.tipo==="scalata";if(sce&&k==="compagni")q.teamChemistry=clamp((p.teamChemistry!=null?p.teamChemistry:60)+2,0,100);
  if(sce&&k==="presidente"){if(u18)mo+=2;else{const r=typeof tocca1008==="function"?tocca1008(p,3):null;if(r)q.pres870=r;}}
  q.morale=clamp((p.morale!=null?p.morale:70)+mo,0,100);const sc=D.scelte&&D.scelte.find(x=>x.k===k),tav=D.luogo==="trattoria";
  q.diary=capDiary([...(p.diary||[]),{season:S,week:W,type:"story",e:D.tipo==="scalata"?"🏛️":D.cena?"🍝":D.anno?"🥂":D.tipo==="natale"?"🎄":D.tipo==="conforto"?"🤝":"🥂",headline:D.tipo==="scalata"?D.testata:D.cena?"A cena col club":D.anno?"Il brindisi d'inizio anno":D.tipo==="natale"?"Il brindisi di Natale":D.tipo==="conforto"?(tav?"A cena col club":"Il club nello spogliatoio"):"Il grazie di fine stagione",body:`${D.chi.split(" · ")[0]} alla squadra: «${D.frase1}»${sc?` Tu: «${sc.dici}»`:""}`,color:TH.goldText}]);
  return q;}
/* fine 2588 */
/* rinnovo: moltiplicatore dell'offerta di partenza (±8%) e soglia di fiducia sotto cui il club non tratta */
function stipendio1008(p){return 1+0.08*rapporto1008(p)/100;}
function sogliaRifiuto1008(p){return rapporto1008(p)<=-50?48:40;}
function rigaRinnovo1008(p){const v=rapporto1008(p),pc=Math.round(8*v/100);if(!pc)return null;
  return pc>0?`🏛️ Il presidente ti stima (rapporto +${v}): offerta di partenza +${pc}%.`:`🏛️ Col presidente i rapporti sono tesi (rapporto ${v}): offerta di partenza ${pc}%.`;}
/* cessione: probabilita' che la richiesta sia accolta; cessione nella notte del mercato (su 100) */
function richiesta1008(p,base){return clamp(base+0.15*rapporto1008(p)/100+((typeof _g3814==="function"&&_g3814()&&p&&p.transferRequest&&p.transferRequest.rientro3814)?0.35:0)/* [giro 3814] chi torna da un prestito e chiede di andarsene al presidente viene ascoltato di piu' */,0.1,0.9);}
function notte1008(p){return Math.round(50-20*rapporto1008(p)/100);}
function perche1008(p){const v=rapporto1008(p);return v>=30?" Il presidente ti stima e ti ha ascoltato.":v<=-30?" Col presidente i rapporti sono tesi.":"";}
/* promesse: il presidente promette solo se i rapporti non sono tesi */
function promette1008(p){return rapporto1008(p)>-30;}
/* la riga della scheda Club */
function rigaClub1008(p){if(no1008()||!p||(p.proStatus||"u18")!=="pro")return null;const v=rapporto1008(p),f=fascia1008(v);
  return{v,f,txt:f==="buono"?"Ti stima: rinnovi più generosi, richieste di cessione ascoltate.":f==="teso"?"Rapporti tesi: rinnovi più stretti, niente promesse, può venderti più facilmente.":"Né amico né nemico: promesse mantenute e rinnovi firmati lo fanno crescere."};}

// Sprint 100 — End-of-season coach dialogs (keyed by result + coachStyle)
const SEASON_END_COACH=[
  // CHAMPION
  {result:"champion",style:"Offensivo",txt:"«Campioni! Questo è il calcio che voglio. Tu hai fatto la differenza — gol, pressing, corsa. Non potevo chiedere di meglio.»"},
  {result:"champion",style:"Difensivo",txt:"«Titolo meritato. Solidi in difesa, letali quando contava. Hai rispettato ogni piano. Sono soddisfatto.»"},
  {result:"champion",style:"Possesso",txt:"«Abbiamo dominato con la palla. Tu sei stato il motore di questo gioco. Campioni con stile.»"},
  {result:"champion",style:"Pressing",txt:"«Non ci siamo mai fermati, nemmeno un secondo. Questo titolo è fatto di sudore — tuo in primis.»"},
  {result:"champion",style:null,txt:"«Campioni! Questa squadra ha un'anima. Tu ne sei parte fondamentale. Godi questo momento.»"},
  // EURO CHAMPION [7.421.0 collaudo PO — screenshot fine S.19]: la classificazione non aveva la voce
  // «euro» e dopo una CHAMPIONS VINTA il mister diceva «Stagione discreta» (cadeva su «good»).
  {result:"euro",style:null,txt:"«Campione d'Europa. Alleno da una vita: notti così se ne contano sulle dita di una mano. Grazie per avermela fatta vivere.»"},
  {result:"euro",style:null,txt:"«Quello che avete fatto in Europa resta negli occhi di tutti. Ora la sfida più difficile: dimostrare che non è stato un lampo.»"},
  // PROMOTED
  {result:"promoted",style:"Offensivo",txt:"«Promossi! Volevamo giocare bene e segnare tanto — ci siamo riusciti. Ora si va in alto.»"},
  {result:"promoted",style:"Difensivo",txt:"«Solidità premiata. Non abbiamo regalato niente, e ora siamo nella lega che meritiamo.»"},
  {result:"promoted",style:null,txt:"«Promozione guadagnata sul campo. Stagione eccellente — la testa è già alla prossima categoria.»"},
  // GOOD SEASON (top half, no trophy)
  {result:"good",style:"Offensivo",txt:"«Stagione positiva. I numeri ci danno ragione — peccato per quei due punti persi a novembre. Avremmo potuto fare di più.»"},
  {result:"good",style:"Difensivo",txt:"«Buona stagione. Abbiamo concesso poco. Con un po' più di cinismo davanti potevamo puntare al titolo.»"},
  {result:"good",style:"Pressing",txt:"«Intensità alta per tutta la stagione. I risultati ci hanno sorriso — con qualche rimpianto qua e là.»"},
  {result:"good",style:null,txt:"«Stagione discreta. Hai lavorato bene. Ricarichiamo le pile e prossima stagione puntiamo più in alto.»"},
  // SURVIVAL
  {result:"survival",style:null,txt:"«L'abbiamo portata a casa. Non era scontato. Poche parole, testa bassa e lavoro — così si resta in piedi.»"},
  {result:"survival",style:"Difensivo",txt:"«Ci siamo salvati con le unghie. La difesa ci ha tenuto vivi. Da qui costruiamo qualcosa di più solido.»"},
  // RELEGATED
  {result:"relegated",style:null,txt:"«Non ci sono scuse. Ho sbagliato anch'io. Ma la retrocessione non definisce chi sei — il prossimo anno rispondiamo sul campo.»"},
  {result:"relegated",style:"Offensivo",txt:"«Non è bastato segnare. Abbiamo preso troppi gol. Dobbiamo ripartire e lo faremo con più umiltà.»"},
  // NATIONAL CUP [giro 155 D15, collaudo 177: «Coppa alzata e numeri da protagonista» e il mister «Stagione discreta»]
  {result:"cup",style:null,txt:"«Abbiamo alzato una coppa. In questo mestiere si ricorda chi vince: questa resta. Adesso portiamo la stessa fame anche in campionato.»"},
  {result:"cup",style:null,txt:"«La Coppa è nostra. Le finali si giocano con la testa, e tu l'hai avuta. Godiamocela, poi si riparte.»"},
  // HIGH TRUST bonus
  {result:"any",trustMin:80,minMatches:10/* [giro 155 D15] non a chi in stagione non ha giocato */,txt:"«Qualunque cosa succeda — ti ringrazio. Sei uno dei giocatori su cui ho sempre potuto contare.»"},
];

// Sprint 100 — End-of-season president dialogs
const SEASON_END_PRESIDENT=[
  /* [collaudo PO «il presidente spara solo cazzate, mi sto ritirando»] RIGHE D'ADDIO: a chi ha annunciato
     il ritiro il presidente non promette «qualcosa di speciale — ne parliamo presto» (un rinnovo che non
     esiste): lo CONGEDA. Il picker le preferisce quando retireAnnounced===season e le esclude altrimenti. */
  {retire:true,result:"champion",txt:"«Campione, all'ultimo giro. Non ho contratti da offrirti stavolta — solo la gratitudine di un club intero. Prepareremo un addio all'altezza di quello che hai dato: questa maglia, per te, sarà sempre casa.»"},
  {retire:true,result:"any",txt:"«Si chiude una carriera che ha onorato questo club e questo sport. Qualunque cosa dica la classifica di oggi, ti saluto a nome di tutti: le leggende non firmano rinnovi — lasciano il segno.»"},
  {retire:true,result:"any",txt:"«Da domani lo stadio avrà un tifoso in più e il campo un campione in meno. Grazie di tutto: quando vorrai tornare, qui troverai sempre una porta aperta.»"},
  // CHAMPION
  {result:"champion",objMet:true,txt:"«Campioni! Ho firmato un'estensione del contratto del mister stamattina. Per te ho già pronto qualcosa di speciale — ne parliamo presto.»"},
  {result:"champion",objMet:false,txt:"«Titolo vinto, obiettivi superati. Non sempre succede così — goditi questo momento. Il club ti è riconoscente.»"},
  // PROMOTED
  {result:"promoted",txt:"«Promozione! Il club fa un salto di categoria. Stiamo pianificando investimenti — voglio che tu sia il punto di riferimento anche lassù.»"},
  // OBJECTIVES MET
  {result:"good",objMet:true,txt:"«Obiettivi raggiunti. Il consiglio di amministrazione è soddisfatto. La tua posizione nel club è più solida che mai.»"},
  {result:"good",objMet:true,prestige:"high",txt:"«Hai rispettato gli impegni in un contesto difficile. Un club come il nostro non dimentica chi mantiene la parola.»"},
  // OBJECTIVES MISSED
  {result:"good",objMet:false,txt:"«Stagione sufficiente — ma sufficiente non è quello per cui questo club paga. La prossima stagione mi aspetto qualcosa in più.»"},
  {result:"good",objMet:false,prestige:"high",txt:"«In un club della nostra dimensione non possiamo permetterci stagioni ordinarie. Valuterei la situazione con attenzione.»"},
  // EUROPA CONQUISTATA SUL CAMPO [7.285.0 #107 collaudo PO «presidente troppo severo o mi sbaglio?»]
  {result:"europe",objMet:true,txt:"«L'Europa. Sa cosa significa per questa società? Botteghino, sponsor, ragazzi che ora vogliono venire qui. Ha fatto una cosa grande, e il club se la ricorda.»"},
  {result:"europe",objMet:false,txt:"«Qualche numero personale non è arrivato, e lo sa meglio di me. Ma ci ha portati in Europa: è di questo che parlerà la gente per tutta l'estate, ed è di questo che parlo io.»"},
  {result:"europe",prestige:"high",objMet:true,txt:"«L'Europa, per un club come il nostro, è il punto di partenza. L'abbiamo centrata: adesso viene il difficile, cioè restarci ogni anno. Conto su di lei.»"},
  // SURVIVAL
  {result:"survival",txt:"«Ci siamo salvati, ma non è stata una bella stagione. Il mercato di riparazione sarà importante — preparati a qualche cambiamento.»"},
  {result:"survival",txt:"«Stagione senza scossoni. Per quest'anno può bastare: dal prossimo voglio vedere questa squadra guardare in alto, non alle spalle.»"},
  // RELEGATED
  {result:"relegated",txt:"«La retrocessione è un fallimento collettivo. Non cerco colpevoli oggi — ma l'anno prossimo voglio vedere una risposta di carattere.»"},
  {result:"relegated",prestige:"high",txt:"«Questa non è una situazione accettabile per un club come il nostro. Ci aspetta un anno di sacrifici. Spero tu sia della partita.»"},
  // CUP WINNER
  {result:"cup",txt:"«La Coppa è nostra! Un trofeo è sempre un trofeo. Questo club ha una storia e tu stai contribuendo a costruirla.»"},
  // EURO — TROFEO CONTINENTALE VINTO [7.285.0] (era liquidato con «ha dato visibilità al club. Bene così»)
  {result:"euro",txt:"«In questa bacheca una coppa europea non c'era mai stata. Adesso c'è, e sopra c'è anche il suo nome. Qualunque cosa succeda da qui in avanti, quello non glielo toglie nessuno.»"},
  {result:"euro",prestige:"high",txt:"«L'Europa era l'unica cosa che ci mancava per dire di essere tornati davvero. Grazie. E adesso non facciamola diventare un'eccezione.»"},
];

// Sprint 100 — President opening speech variants
/* [giro 3087 · PO-3314, Antonio 27/12 00:05 «Con il presidente all'inizio ci devo parlare davvero»] IL COLLOQUIO D'INIZIO STAGIONE.
   Il passo «Il Presidente ti convoca» era un foglio da leggere con un tasto solo. Ora sono tre scambi: ti accoglie (e se l'anno prima gli hai
   risposto, si ricorda che cosa e com'e' finita), ti dice che cosa vuole e ti chiede se ci stai, poi chiede che cosa vuoi tu da lui. Ogni risposta
   ha una reazione e un effetto piccolo e dichiarato; quella sull'obiettivo si paga o si incassa al colloquio dell'anno dopo, col piazzamento vero
   (leagueArchive). Funzioni pure, nessun sorteggio: tutto da stagione, club e nome. Campo pigro pres3087 {s,cid,imp,t,q}, nessun bump del
   salvataggio. In Primavera non c'e' ancora un rapporto col presidente (giro 1008): le stesse risposte toccano solo morale, mister e intesa.
   Rosso window.__CPM_NO_G3087 = il foglio di prima. Guardiano `npm run presidente-3087`. */
const _g3087=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G3087);
const NOMI3087={rap:"Rapporto col presidente",morale:"Morale",fid:"Fiducia del mister",intesa:"Intesa con la squadra"};
/* com'e' finita la risposta dell'anno scorso: {met,pos,d,txt} o null (altro club, nessun colloquio, piazzamento non archiviato) */
function memoria3087(p){try{const S=p.season||1,m=p.pres3087,cid=cid1008(p);if(!m||m.s!==S-1||!m.imp||!m.t||m.cid!==cid)return null;
  const a=(p.leagueArchive||[]).find(x=>x&&x.season===S-1&&x.playerClubId===cid&&x.playerPos>=1);
  /* [giro 3095 · PO-3322] tornato da un prestito il presidente non ricordava niente: la classifica dell'anno era quella dell'altro club */
  if(!a)return(!(typeof window!=="undefined"&&window.__CPM_NO_G3095)&&(p.leagueArchive||[]).some(x=>x&&x.season===S-1&&x.playerClubId&&x.playerClubId!==cid))?{via:1,met:false,pos:0,d:0,txt:m.imp==="pazienza"?"Un anno fa mi chiedesti pazienza, poi sei andato a giocare altrove. Adesso sei di nuovo qui.":"Un anno fa mi hai dato la tua parola, poi sei andato a giocare altrove. Adesso sei di nuovo qui."}:null;
  const pos=a.playerPos,met=pos<=m.t,dove=pos===1?"abbiamo vinto il campionato":"siamo arrivati "+(typeof POSTI2588!=="undefined"&&POSTI2588[pos]||(pos===11?"all'":"al ")+pos+"° posto"),k=m.imp+(met?"1":"0");
  const V={parola1:[3,"Un anno fa mi hai dato la tua parola, e "+dove+". L'hai mantenuta."],parola0:[-3,"Un anno fa mi hai dato la tua parola. Volevo i primi "+m.t+", "+dove+". Me lo ricordo."],
    piu1:[5,"Un anno fa mi dicesti che potevi fare anche di più. Bene: "+dove+". Avevi ragione tu."],piu0:[-6,"Un anno fa mi hai promesso più di quanto ti chiedessi. Poi "+dove+". Le parole grosse si pagano."],
    pazienza1:[4,"Un anno fa mi chiedesti pazienza, e invece "+dove+". Queste sorprese mi piacciono."],pazienza0:[0,"Un anno fa mi chiedesti pazienza e l'ho avuta: "+dove+". Quest'anno ne ho di meno."]}[k];
  return V?{met,pos,d:V[0],txt:V[1]}:null;}catch(_e){return null;}}
/* i tre scambi: [{k,q,ob?,r:[{id,t,re,fx}]}] — q = quello che dice lui, t = la tua risposta, re = come reagisce, fx = effetti */
/* [giro 3095] vinta la coppa europea il presidente apriva con «non possiamo permetterci stagioni mediocri»: un trofeo di club dell'anno prima, vinto qui, si nomina */
function _coppa3095(p){return !(typeof window!=="undefined"&&window.__CPM_NO_G3095)&&(p.trophies||[]).some(t=>t&&t.season===(p.season||1)-1&&!t.isNational&&t.type!=="int"&&t.club&&p.club&&(t.club===p.club.n||t.club===p.club.name));}
function colloquio3087(p){const S=p.season||1,u18=(p.proStatus||"u18")!=="pro",n=(typeof stagioniClub2384==="function"?stagioniClub2384(p):0),nuovo=S<=1||n===0,mem=memoria3087(p);
  const _ls3095=p.lastLeagueShift,_ls=!(typeof window!=="undefined"&&window.__CPM_NO_G3095)&&_ls3095&&_ls3095.season===S-1&&(p.leagueArchive||[]).some(x=>x&&x.season===S-1&&x.playerClubId===cid1008(p))?_ls3095:null;
  /* [giro 3095 · PO-3322] un mese dopo la retrocessione il presidente apriva con «Semplice: lavora, segna, vinci»: retrocessione e promozione le nomina lui per primo */
  const frase=_ls&&_ls.playerRelegated?"Siamo retrocessi, e non l'ho ancora mandata giù. Quest'anno si risale.":_ls&&_ls.playerPromoted?"Siamo saliti, ed è stata una festa. Adesso viene il difficile: restarci.":_coppa3095(p)?"L'anno scorso abbiamo alzato un trofeo insieme. Adesso tutti vorranno batterci.":String(getPresidentOpeningQuote(p)||"").replace(/^[«"]|[»"]$/g,"");let A;
  const R14=rientro3814(p);/* [giro 3814] il rientro dal prestito lo nomina lui, coi fatti veri, e da qui puoi chiedere di andartene */
  const Q16=!(typeof window!=="undefined"&&window.__CPM_NO_G3816)&&p.riscatto3816&&p.riscatto3816.s===S&&p.club&&p.riscatto3816.club&&(p.riscatto3816.club.id?p.riscatto3816.club.id===p.club.id:p.riscatto3816.club.n===p.club.n)?p.riscatto3816:null;
  if(!R14&&Q16)A={q:(Q16.tipo==="prestito con obbligo"?"Con "+Q16.pres+" presenze è scattato l'obbligo, e l'abbiamo pagato volentieri.":"Abbiamo deciso di riscattarti: "+Q16.pres+" presenze, e il mister ha garantito per te.")+" Adesso sei nostro davvero. Che cosa ti aspetti?",r:[/* [giro 3816] il riscatto lo nomina lui */
      {id:"ripagare",t:"Di ripagare i soldi che avete speso",re:"Li ripaghi in campo. Io non guardo le cifre, guardo i punti.",fx:{rap:2}},
      {id:"spazio",t:"Più spazio di quest'anno",re:"Lo spazio te lo dà il mister. Ma adesso sei uno su cui abbiamo investito.",fx:{fid:2}},
      {id:"casa",t:"Niente: qui ormai sono a casa",re:"Allora ci siamo capiti.",fx:{morale:3}}]};
  else if(R14)A={q:"Bentornato. "+cosaFatto3814(R14)+": me l'hanno raccontato. Adesso però sei di nuovo nostro. Che intenzioni hai?",r:[
      {id:"posto",t:"Voglio giocarmi il posto qui",re:"Il mister ti aspetta. Convincilo.",fx:{fid:2}},
      {id:"cresciuto",t:"Torno più forte di come sono partito",re:"È per questo che ti abbiamo mandato là.",fx:{morale:3}},
      {id:"via",t:"Voglio andare via",re:"Nessuno resta qui contro voglia. Sento "+artClub1426(R14.da.n,"")+" se ti riprende; ma finché nessuno paga, la maglia è questa. La richiesta la faccio partire io.",fx:{rap:-3,fid:-5}}]};
  else if(mem&&mem.via)A={q:mem.txt,r:[
      {id:"cresciuto",t:"Torno più forte di come sono partito",re:"È per questo che ti abbiamo lasciato andare.",fx:{morale:3}},
      {id:"vale",t:"La parola che le ho dato vale ancora",re:"Allora ripartiamo da lì.",fx:{rap:2}},
      {id:"posto",t:"Adesso voglio giocarmi il posto qui",re:"Il mister ti aspetta. Convincilo.",fx:{fid:2}}]};
  else if(mem)A={q:mem.txt,r:mem.met?[
      {id:"squadra",t:"Il merito è di tutta la squadra",re:"Bravo. Così parla uno che nello spogliatoio conta.",fx:{intesa:3}},
      {id:"ancora",t:"E quest'anno facciamo meglio",re:"È quello che volevo sentire.",fx:{rap:2}},
      {id:"calma",t:"Ora si ricomincia da zero",re:"Giusto. L'anno scorso non dà punti.",fx:{fid:2}}]:[
      {id:"colpa",t:"Ha ragione, mi prendo la mia parte",re:"Apprezzo. Altri avrebbero dato la colpa all'arbitro.",fx:{rap:3}},
      {id:"rifaccio",t:"Quest'anno mi rifaccio",re:"Ti guardo negli occhi e ci credo. Fammelo vedere.",fx:{morale:3}},
      {id:"altri",t:"Non è dipeso solo da me",re:"Può darsi. Ma io adesso parlo con te.",fx:{morale:2,rap:-2}}]};
  else if(nuovo)A={q:(S<=1?frase:"Benvenuto. Qui si lavora sodo e si parla chiaro.")+" Toglimi una curiosità: perché hai scelto noi?",r:[
      {id:"gioco",t:"Perché qui so di potermi giocare il posto",re:"Il posto te lo dà il mister, non io. Ma mi piace che tu lo voglia.",fx:{fid:2}},
      {id:"maglia",t:"Per questa maglia e per la sua gente",re:"Allora sei già uno di noi. La gente se ne accorge.",fx:{rap:2}},
      {id:"alto",t:"Perché voglio arrivare in alto",re:"Bene. Si sale insieme, però: prima la squadra.",fx:{morale:3}}]};
  else A=[{q:frase+" E dimmi la verità: com'è lo spogliatoio?",r:[
      {id:"unito",t:"Unito: ci si aiuta tutti",re:"Si vede anche da fuori. Tenetevelo stretto.",fx:{intesa:3}},
      {id:"lavoro",t:"C'è da lavorare, ma ci siamo",re:"Sincero. Preferisco così.",fx:{rap:2}},
      {id:"mister",t:"Di questo parli col mister, non con me",re:"Ah! Risposta da capitano. Va bene, chiederò a lui.",fx:{fid:2}}]},
    {q:frase+" In città non si parla che di voi. Ti pesa?",r:[
      {id:"carica",t:"No, mi dà la carica",re:"Allora sei nel posto giusto.",fx:{morale:3}},
      {id:"unpo",t:"Un po' sì, ma so gestirlo",re:"Lo ammetti. Non è da tutti.",fx:{rap:2}},
      {id:"campo",t:"Penso ad allenarmi, il resto non lo sento",re:"Il mister sarà contento di saperlo.",fx:{fid:2}}]},
    {q:frase+" Tu come ci arrivi, a questa stagione?",r:[
      {id:"fame",t:"Con la fame del primo giorno",re:"Quella non si compra. Tienila fino a maggio.",fx:{morale:3}},
      {id:"testa",t:"Con la testa giusta",re:"È dalla testa che partono le gambe.",fx:{fid:2}},
      {id:"conti",t:"Con qualche conto da regolare",re:"Regolali in campo. A me interessano i punti.",fx:{rap:1,morale:1}}]}][(S+hashStr(String(p.name||"x")))%3];
  const am=typeof ambizione337==="function"?ambizione337(p,(p.standings||[]).length):{usato:"",t:12},so=(p.seasonObjectives||[]).find(o=>o&&o.type==="standing"&&o.target);
  const vuole=u18?"Qui conta crescere, ma io le partite le voglio vincere.":am.usato==="titolo"?"Quest'anno voglio vincere il campionato.":am.usato==="europa"?(am.seconda?"Quest'anno voglio salire di categoria.":"Quest'anno voglio l'Europa."):am.usato==="meta"?"Voglio una stagione tranquilla, senza guardarci alle spalle.":am.usato==="salvezza"?"Quest'anno dobbiamo salvarci, e prima possibile.":"Voglio chiudere nei primi "+am.t+".";
  return{mem,t:so?so.target:am.t,scambi:[{k:"a",...A},
    {k:"b",ob:true,q:vuole+" Da te mi aspetto questo: ci stai?",...(R14?{qVia:"Se arriva l'offerta giusta ti lascio andare. Fino ad allora però sei un giocatore nostro, e "+vuole.charAt(0).toLowerCase()+vuole.slice(1)+" Come ti comporti?",rVia:[
      {id:"pro3814",t:"Da professionista, fino all'ultimo giorno",re:"È l'unica risposta che volevo sentire. Se poi resti, conterà.",fx:{rap:3}},
      {id:"campo3814",t:"Lo dimostro in campo: così valgo di più",re:"Ragioni da mercante. Ma se segni, va bene a tutti e due.",fx:{morale:2}},
      {id:"testa3814",t:"Ho la testa altrove, non le prometto niente",re:"Allora il mister deciderà di conseguenza.",fx:{rap:-2,fid:-3}}]}:{}),/* [giro 3814] dopo «Voglio andare via» il resto del colloquio non fa finta che tu resti */r:[
      {id:"parola",t:"Ci sto. Ha la mia parola",re:"Mi basta. L'anno prossimo, qui, ne riparliamo.",fx:{rap:3}},
      {id:"piu",t:"Posso fare anche di più",re:"Me lo segno. Se non arriva, te lo ricorderò io.",fx:{rap:5}},
      {id:"pazienza",t:"È tanto: le chiedo pazienza",re:"La pazienza costa cara. Ma almeno me lo dici in faccia.",fx:{rap:-2,morale:3}}]},
    {k:"c",q:"E tu? Che cosa chiedi a me?",...(R14?{rVia:[
      {id:"traverso3814",t:"Di non mettersi di traverso con le offerte",re:"Non chiederò cifre assurde. Ma nemmeno ti regalo.",fx:{rap:1}},
      {id:"chiaro3814",t:"Di dirmi la verità, se nessuno mi vuole",re:"Te la dirò in faccia. E tu dimmelo, se cambi idea.",fx:{morale:2}},
      {id:"niente3814",t:"Niente. Parlerò sul campo",re:"Allora parlaci bene, finché ci sei.",fx:{rap:2}}]}:{}),r:[
      {id:"difesa",t:"Che mi difenda, quando andrà male",re:"Fuori da questa stanza sei uno dei miei. Sempre.",fx:{morale:3}},
      {id:"mister",t:"Una buona parola col mister",re:"Una sola, però. Il resto digliela coi piedi.",fx:{fid:2}},
      {id:"niente",t:"Niente. Parlerò sul campo",re:"Mi piaci. Allora ci vediamo in tribuna.",fx:{rap:2}}]}]};}
/* gli effetti di una risposta per questo giocatore: senza rapporto col presidente (Primavera, rosso del 1008) diventano un punto di morale */
function effetti3087(p,fx){const f={...(fx||{})},pro=(p.proStatus||"u18")==="pro"&&!no1008();if(!pro&&f.rap){f.morale=(f.morale||0)+(f.rap>0?1:-1);delete f.rap;}
  /* la fiducia del mister ha un tetto fatto dai risultati (frenoFid2099, giro 2799): dove non salirebbe, la stessa risposta ti da' morale invece di promettere a vuoto */
  if(f.fid>0){let ok=true;try{const c=p.coachTrust==null?60:p.coachTrust;ok=c+4<=100&&(typeof frenoFid2099!=="function"||Math.round(frenoFid2099({...p,coachTrust:c+4,fidRif2099:c,fidCalo2099:(p.season||1)*100+(p.week||1)}).coachTrust-c)>=4);}catch(_e){}
    if(!ok){f.morale=(f.morale||0)+f.fid;delete f.fid;}}
  Object.keys(f).forEach(k=>{if(!f[k])delete f[k];});return f;}
const testo3087=f=>Object.keys(NOMI3087).filter(k=>f&&f[k]).map(k=>NOMI3087[k]+" "+(f[k]>0?"+":"−")+Math.abs(f[k])).join(" · ");
/* [giro 3814] lo scambio come lo vedi: dopo «Voglio andare via» (risposta a) domanda e risposte del ramo di chi se ne vuole andare */
function scambio3814(x,ids){return x&&(ids||{}).a==="via"?{...x,q:x.qVia||x.q,r:x.rVia||x.r}:x;}
/* il colloquio e' finito: p -> p con gli effetti sommati, il ricordo per l'anno dopo e una riga nel diario. ids = {a,b,c} */
function chiudi3087(p,ids){const S=p.season||1,C=colloquio3087(p),som={};const add=f=>Object.keys(f).forEach(k=>{som[k]=(som[k]||0)+f[k];});
  if(C.mem&&C.mem.d)add(effetti3087(p,{rap:C.mem.d}));const sc=C.scambi.map(x=>scambio3814(x,ids).r.find(r=>r.id===(ids||{})[x.k])).filter(Boolean);sc.forEach(r=>add(effetti3087(p,r.fx)));
  const q={...p,presidentModalSeason:S,pres3087:{s:S,cid:cid1008(p),imp:(ids||{}).b||null,t:C.t,q:(ids||{}).c||null}};
  if(som.morale)q.morale=clamp((p.morale==null?70:p.morale)+som.morale,0,100);if(som.fid)q.coachTrust=clamp((p.coachTrust==null?60:p.coachTrust)+som.fid,0,100);if(som.intesa)q.teamChemistry=clamp((p.teamChemistry==null?50:p.teamChemistry)+som.intesa,0,100);
  if(som.rap){const v=tocca1008(p,som.rap);if(v)q.pres870=v;}
  const R14=rientro3814(p);if(R14&&(ids||{}).a==="via"){/* [giro 3814] la risposta apre la richiesta di cessione, verso il club del prestito */
    q.transferRequest={season:S,week:p.week||1,status:"pending",pref:R14.da.id?{mode:"club",clubId:R14.da.id,forza:true}:null,club:(p.club&&p.club.id)||"",rientro3814:true};
}
  if(sc[1])q.diary=capDiary([...(p.diary||[]),{season:S,week:p.week||1,type:"story",e:"🏛️",headline:"A colloquio col presidente",body:"«"+scambio3814(C.scambi[1],ids).q+"» Gli ho risposto: «"+sc[1].t+"».",color:TH.goldText}]);
  return q;}
/* [giro 3814 · PO-4041 · Antonio 30/12 03:11 «Manca filo logico tra una stagione ed un'altra, sono tornato alla vecchia squadra perché è finito il
   prestito, ho vinto il campionato e coppa con la precedente ma nulla mi ritrovo all'Atletico senza spiegazione. Vorrei andare via» · 03:12 «Le
   stagioni vanno sfumate, come un deejay che mixa canzoni» · 03:13 «Diamo anima a questo gioco»]
   IL PRESTITO NON FINISCE A STACCO. Prima il rientro era un avviso di 3 secondi e una riga di diario; il titolo vinto col club del prestito
   non tornava piu' fuori e per andarsene bisognava trovare da soli «Richiedi cessione». Ora, solo coi fatti veri della carriera:
   · ultime settimane in prestito (34-38): il club del prestito ti dice come finira' (secco, opzione o obbligo, con le presenze vere);
   · estate: una riga col saluto del vecchio club e chi ti aspetta;
   · colloquio d'inizio stagione: il presidente del club madre ricorda cosa hai fatto la' e puoi rispondere «Voglio andare via», che apre
     la richiesta di cessione verso il club del prestito (piu' facile da accettare di una richiesta qualunque: +0,35);
   · prime giornate (2-4): un compagno ricorda il titolo, o le presenze se non hai vinto niente.
   Nessuna schermata nuova. Salvato solo: p.rientro3814={s,da,casa,tit,pres,tipo,w} e p.loan.w3814 (facoltativi). Rosso __CPM_NO_G3814. */
function _g3814(){return !(typeof window!=="undefined"&&window.__CPM_NO_G3814);}
function _tit3814(t){if(!t||t.isNational||t.type==="int")return null;return t.type==="cup"?"la Coppa Nazionale":t.type==="euro"?((typeof nomeEC1665==="function"&&nomeEC1665(t.league))||"la coppa europea"):"il campionato";}
function _elenco3814(a){return a.length<=1?(a[0]||""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];}
/* i fatti del prestito che si chiude: p = stato PRIMA del cambio di stagione */
function fatti3814(p,newSeason,pres){try{if(!_g3814())return null;const l=p&&p.loan,da=p&&p.club,casa=l&&l.parentClub;if(!da||!casa)return null;
  const S=p.season||1,dn=da.n||da.name,tit=[];(p.trophies||[]).forEach(t=>{if(t&&t.season===S&&(t.club===dn)){const x=_tit3814(t);if(x&&tit.indexOf(x)<0)tit.push(x);}});
  return{s:newSeason,da:{n:dn,id:da.id||null},casa:{n:casa.n||casa.name,id:casa.id||null},tit,pres:Math.max(0,pres|0),tipo:l.type||"prestito",w:{}};}catch(_e){return null;}}
/* il rientro di QUESTA stagione, nel club madre (null altrimenti) */
function rientro3814(p){if(!_g3814()||!p)return null;const R=p.rientro3814,c=p.club;if(!R||R.s!==(p.season||1)||!c||!R.casa)return null;
  if(R.casa.id?R.casa.id!==c.id:R.casa.n!==(c.n||c.name))return null;return R;}
/* la frase che dice cosa hai fatto la' */
function cosaFatto3814(R){const qui=cap1426(artClub1426(R.da.n,"a"));return R.tit.length?qui+" hai vinto "+_elenco3814(R.tit):R.pres>0?qui+" hai giocato "+R.pres+(R.pres===1?" partita":" partite"):qui+" hai fatto la tua stagione";}
/* una riga per settimana, solo quando serve (chiamata all'arrivo di ogni settimana, qualunque percorso): {campi,txt,diario} o null */
function sfuma3814(p){try{if(!_g3814()||!p||(p.proStatus||"u18")!=="pro"||p.retired)return null;const S=p.season||1,W=p.week||1;
  const l=p.loan;
  if(l&&l.parentClub&&p.club&&(l.untilSeason||0)===S+1&&W>=34&&W<=38&&l.w3814!==S){
    const qui=p.club.n||"il club",casa=l.parentClub.n||"il club madre",pr=Math.max(0,(p.matches||0)-(l.matches1963!=null?l.matches1963:0)),t=l.type||"prestito";
    const txt=t==="prestito con opzione"?"Il direttore "+artClub1426(qui,"di")+" ti ferma in corridoio: «A fine stagione decidiamo sul riscatto. Contano le presenze, ne hai "+pr+" e ne servono 8, e conta cosa pensa di te il mister.»"
      :t==="prestito con obbligo"?"Il direttore "+artClub1426(qui,"di")+" ti ferma in corridoio: «L'obbligo di riscatto scatta con "+(l.minMatches||10)+" presenze. Ne hai "+pr+": il resto lo decidi tu in campo.»"
      :"Il direttore "+artClub1426(qui,"di")+" ti ferma in corridoio: «Ti terremmo volentieri, ma il prestito finisce con la stagione. "+cap1426(artClub1426(casa,""))+" ci ha già detto che ti rivuole.»";
    return{campi:{loan:{...l,w3814:S}},txt:"🤝 "+txt,diario:{season:S,week:W,type:"story",e:"🤝",headline:"Il prestito sta finendo",body:txt,color:"#6366f1"}};}
  /* [giro 3816 · PO-4043] chi siede in panchina e chi porta la fascia: il primo giorno lo dice il mister, non un avviso di 3 secondi */
  const M=p.mister3816;
  if(!(typeof window!=="undefined"&&window.__CPM_NO_G3816)&&M&&M.s===S&&!M.fatto&&W>=(M.w0||1)+1&&W<=(M.w0||1)+2&&p.club&&(p.club.n||"")===M.club){
    const mi=M.nome||"Il mister",cl=artClub1426(M.club,"a");
    const txt=M.fascia==="club"?mi+" ti prende da parte: «"+cap1426(artClub1426(M.daClub,"a"))+" eri il capitano, lo so. Qui la fascia ce l'ha un altro, e per toglierla a lui devi convincere me e lo spogliatoio.»"
      :M.fascia==="mister"?mi+", il nuovo mister, ti prende da parte: «La fascia la riassegno io, dopo avervi visti giocare. Da oggi si riparte da zero, anche per te.»"
      :M.nuovo?mi+", il nuovo mister, si presenta allo spogliatoio: «Le gerarchie di prima non valgono. Le faccio io, in allenamento.»"
      :M.cambioClub?mi+" ti accoglie "+cl+": «Ti ho visto giocare. Qui il posto si guadagna in settimana, non col nome.»":null;
    if(txt)return{campi:{mister3816:{...M,fatto:true}},txt:"🧑‍💼 "+txt,diario:{season:S,week:W,type:"story",e:"🧑‍💼",headline:M.fascia?"La fascia":"Il mister",body:txt,color:"#6366f1"}};}
  const R=rientro3814(p);
  if(R&&!(R.w&&R.w.c)&&W>=3&&W<=5){
    const tm=(p.teammates||[]).filter(m=>m&&m.name).sort((a,b)=>(b.bond||0)-(a.bond||0)||String(a.name).localeCompare(String(b.name)))[0],chi=tm?tm.name:"Un compagno";
    const txt=R.tit.length?chi+" ti aspetta all'uscita dello spogliatoio: «"+cap1426(artClub1426(R.da.n,"a"))+" avete vinto "+_elenco3814(R.tit)+". Qui lo sanno tutti: adesso fallo anche con noi.»"
      :chi+" ti aspetta all'uscita dello spogliatoio: «"+(R.pres>0?R.pres+(R.pres===1?" partita ":" partite ")+artClub1426(R.da.n,"a")+". Si vede che ti hanno fatto giocare":"Bentornato")+". Adesso il posto te lo devi prendere qui.»";
    return{campi:{rientro3814:{...R,w:{...(R.w||{}),c:1}}},txt:"💬 "+txt,diario:{season:S,week:W,type:"story",e:"💬",headline:"Di nuovo "+artClub1426(R.casa.n,"a"),body:txt,color:"#6366f1"}};}
  /* [giro 3870 · PO-4097] l'estate passata a curarsi: alla ripresa il medico dice com'e' andata (guarito, o quante settimane restano) */
  const I=p.estateInf3870;
  if(!(typeof window!=="undefined"&&window.__CPM_NO_G3870)&&I&&I.s===S&&!I.fatto&&W>=2&&W<=5){
    const rr=p.injured?(p.injuryWeeks||0):0;/* le settimane di adesso, non quelle del primo giorno d'estate */
    const txt=rr>0?"Il medico ti ferma prima dell'allenamento: «L'estate non è bastata. Ancora "+rr+(rr===1?" settimana":" settimane")+" di lavoro a parte, poi torni col gruppo. Niente fretta: la stagione è lunga.»"
      :"Il medico ti fa l'ultimo controllo: «L'infortunio è alle spalle. Hai passato l'estate a lavorare per questo: da oggi ti alleni col gruppo.»";
    return{campi:{estateInf3870:{...I,fatto:true}},txt:"🩺 "+txt,diario:{season:S,week:W,type:"story",e:"🩺",headline:rr>0?"Ancora fermo":"Di nuovo in gruppo",body:txt,color:"#6366f1"}};}
  /* [giro 3818 · PO-4045] il torneo d'estate con la Nazionale: al rientro al club qualcuno lo nomina (solo se l'hai giocato davvero) */
  const T=torneo3818(p);
  if(T&&W>=2&&W<=5){
    const tm=(p.teammates||[]).filter(m=>m&&m.name).sort((a,b)=>(b.bond||0)-(a.bond||0)||String(a.name).localeCompare(String(b.name)))[R?1:0];
    const chi=tm?tm.name:((p.coach&&p.coach.name)||"Un compagno"),dove=T.tipo==="Mondiale"?"al Mondiale":"all'Europeo",gol=T.gol>0?(T.gol===1?" E quel gol l'abbiamo visto tutti.":" E quei "+T.gol+" gol li abbiamo visti tutti."):"";
    const txt=T.vinto?chi+" ti salta addosso appena entri nello spogliatoio: «Campione "+(T.tipo==="Mondiale"?"del mondo":"d'Europa")+"!"+gol+" Adesso però qui si riparte da zero.»"
      :T.fase==="Finale"?chi+" ti aspetta al campo: «La finale persa "+dove+" brucia, lo so. Ma ci sei arrivato."+gol+" Adesso riportala qui, quella fame.»"
      :chi+" ti viene incontro: «Ti ho visto "+dove+(T.fase==="Girone"?", fuori nel girone":", fuori "+(T.fase==="Semifinale"?"in semifinale":"agli "+T.fase.toLowerCase()).replace("agli quarti","ai quarti"))+"."+gol+" Brutta estate, ma qui nessuno te lo fa pesare: pensiamo al campionato.»";
    return{campi:{torneo3818:{s:S,c:1}},txt:"🌍 "+txt,diario:{season:S,week:W,type:"story",e:"🌍",headline:"Di ritorno "+dove,body:txt,color:"#6366f1"}};}
  return null;}catch(_e){return null;}}
/* [giro 3818 · PO-4045] il torneo della Nazionale giocato nell'estate appena finita (stagione S-1): tipo, fase piu' alta giocata, gol, titolo.
   Solo le gare giocate davvero (natHistory senza «assente»); null se non l'hai giocato o se la riga e' gia' uscita. */
function torneo3818(p){try{if(typeof window!=="undefined"&&window.__CPM_NO_G3818)return null;const S=p.season||1,P=S-1;
  if(P<1||(p.torneo3818&&p.torneo3818.s===S))return null;
  const ORD=["Girone","Ottavi","Quarti","Semifinale","Finale"];let tipo=null,fase=-1,gol=0,n=0;
  (p.natHistory||[]).forEach(h=>{if(!h||(h.season||0)!==P||h.assente)return;const m=/^(Europeo|Mondiale) · (.+)$/.exec(String(h.comp||""));if(!m)return;
    tipo=m[1];n++;gol+=h.goals||0;fase=Math.max(fase,ORD.indexOf(m[2]));});
  if(!tipo||!n||fase<0)return null;
  const vinto=(p.trophies||[]).some(t=>t&&t.type==="int"&&(t.season||0)===P&&t.league===tipo);
  return{tipo,fase:ORD[fase],gol,partite:n,vinto};}catch(_e){return null;}}
/* la riga dell'estate: chi ti ha salutato e chi ti aspetta */
function estate3814(p){const R=rientro3814(p);if(!R)return null;return cap1426(artClub1426(R.da.n,""))+" ti ha salutato"+(R.tit.length?" dopo "+_elenco3814(R.tit):"")+". A luglio ti aspetta "+artClub1426(R.casa.n,"")+".";}
function getPresidentOpeningQuote(player){
  const s=player.season||1;
  const ct=player.coachTrust||50;
  const pop=player.popularity||0;
  const isFirstSeason=s<=1;
  /* [giro 721 · PO-951 · decisione PO 07/12 21:01 «Nel palmarès, non al club»] la Coppa Nazionale e il titolo europeo vinti col
     club del prestito restano nella bacheca dell'eroe (player.trophies, timbrati col club del prestito), ma il club madre non e' campione:
     misurato, al rientro il presidente del club madre diceva «Da campioni in carica…» / «Difendere il titolo…» (2 frasi su 10 del suo
     repertorio). Ora conta solo un trofeo di club vinto con QUESTO club (i trofei della Nazionale restano come prima). Vale anche per
     un trofeo vinto con un club lasciato per trasferimento. Rosso __CPM_NO_G721 = com'era. Guardiano `npm run trofei-721`. */
  const _cn721=player.club&&(player.club.n||player.club.name);
  /* [giro 724 · PO-960] un trofeo vinto SOLO con la Nazionale (Europeo/Mondiale type:"int", Coppa delle Nazioni isNational senza type)
     non fa del club «campione in carica»: misurato sul salvataggio save-c177-s5w20 con un Europeo vinto e nessun titolo di club,
     il presidente del club diceva «Da campioni in carica…» / «Difendere il titolo…» (2 frasi su 10 del suo repertorio). Ora la frase
     guarda solo i trofei di club del club attuale. Rosso __CPM_NO_G724 = com'era dopo il giro 721 (la Nazionale conta). Guardiano `npm run presidente-724`. */
  const _naz724=t=>!!(t&&(t.isNational||t.type==="int"));
  const _no724=typeof window!=='undefined'&&window.__CPM_NO_G724;
  const wasChamp=(player.trophies||[]).some(t=>t.season===(s-1)&&((typeof window!=='undefined'&&window.__CPM_NO_G721)||(_no724&&_naz724(t))||(!_naz724(t)&&(!t.club||!_cn721||t.club===_cn721))));
  const wasRelegated=false; // can't know easily without prev season data
  const isHighPrestige=(player.club?.p||60)>=80;
  const objs=player.seasonObjectives||[];
  const pool=[];
  if(isFirstSeason)pool.push(
    "«Sei qui perché ci crediamo. Dimostraci che avevamo ragione.»",
    "«Benvenuto in questa famiglia. Non tollero chi non dà il massimo.»",
    "«Ho visto i tuoi dati. Ora voglio vedere i risultati sul campo.»"
  );
  if(wasChamp)pool.push(
    "«Da campioni in carica le aspettative sono ancora più alte. Non deludermi.»",
    "«Difendere il titolo è più difficile che conquistarlo. Lo sappiamo entrambi.»"
  );
  if(isHighPrestige&&!isFirstSeason)pool.push(
    "«Un club come il nostro non può permettersi stagioni mediocri. Sii all'altezza.»",
    "«Hai scelto la piazza giusta. Ora dimostra di meritarla ogni settimana.»"
  );
  if(ct>=75)pool.push(
    "«Il mister mi parla bene di te. Non voglio che cambi nulla — anzi, voglio di più.»"
  );
  if(pop>=60)pool.push(
    "«I tifosi ti amano. È una responsabilità, non un privilegio. Ricordatelo.»"
  );
  if(s>=4)pool.push(
    "«Conosci già questo club. Sa già di cosa sei capace. È il momento di fare il salto di qualità.»"
  );
  pool.push(
    "«Questa stagione mi aspetto risultati concreti. Non deludermi.»",
    "«Gli obiettivi sono chiari. Il resto lo decidi tu sul campo.»",
    "«Ho messo risorse su questo progetto. Ora è il tuo turno di dare.»",
    "«Semplice: lavora, segna, vinci. Il club fa il resto.»"
  );
  return pool[hashStr((player.name||"x")+String(s))%pool.length];
}

const ACHIEVEMENTS=[
  // Scoring
  {id:"hattrick",icon:"🎩",name:"Hat-Trick",desc:"3 gol in una partita",cat:"⚽ Gol"},
  {id:"perfect",icon:"🌟",name:"Prestazione Perfetta",desc:"Voto 10 in una partita",cat:"⚽ Gol"},
  {id:"streak5",icon:"🔥",name:"Serie Fuoco",desc:"Gol in 5 partite consecutive",cat:"⚽ Gol"},
  {id:"freekick",icon:"🎯",name:"Specialista Punizioni",desc:"10 assist totali in carriera",cat:"⚽ Gol"},
  // Career
  {id:"debut_pro",icon:"🎽",name:"Esordio Pro",desc:"Prima partita da professionista",cat:"🏟️ Carriera"},
  {id:"captain",icon:"🤝",name:"Leader",desc:"CoachTrust ≥ 90",cat:"🏟️ Carriera"},
  {id:"veteran",icon:"🏅",name:"Veterano",desc:"5 stagioni da pro",cat:"🏟️ Carriera"},
  {id:"loyal",icon:"❤️",name:"Fedele",desc:"3 stagioni nello stesso club",cat:"🏟️ Carriera"},
  // Trophies
  {id:"first_trophy",icon:"🏆",name:"Primo Trofeo",desc:"Vinci il primo campionato",cat:"🏆 Trofei"},
  {id:"double",icon:"🥇",name:"Double",desc:"Vinci campionato + coppa nella stessa stagione",cat:"🏆 Trofei"},
  {id:"dynasty",icon:"👑",name:"Dinastia",desc:"3 campionati",cat:"🏆 Trofei"},
  // National
  {id:"first_cap",icon:"🌍",name:"Esordio Nazionale",desc:"Prima convocazione",cat:"🌍 Nazionale"},
  {id:"world_class",icon:"⭐",name:"World Class",desc:"20 presenze in Nazionale",cat:"🌍 Nazionale"},
  // Fitness / Stats
  {id:"iron",icon:"💪",name:"Fisico di Ferro",desc:"Fisico ≥ 85",cat:"📊 Stats"},
  {id:"speed_demon",icon:"⚡",name:"Fulmine",desc:"Velocità ≥ 90",cat:"📊 Stats"},
  {id:"technician",icon:"🎭",name:"Tecnico Puro",desc:"Tecnica ≥ 88",cat:"📊 Stats"},
  {id:"mental",icon:"🧠",name:"Mentalità Vincente",desc:"Mentalità ≥ 85",cat:"📊 Stats"},
  // Match moments
  {id:"comeback",icon:"🔄",name:"Rimonta",desc:"Vinci una partita mentre perdevi",cat:"🎮 Match"},
  {id:"derby_hero",icon:"🔥",name:"Eroe del Derby",desc:"Segna in un derby",cat:"🎮 Match"},
  {id:"clutch",icon:"⏱️",name:"Uomo Clutch",desc:"Gol all'80° o oltre",cat:"🎮 Match"},
  {id:"rigore_ok",icon:"🎯",name:"Rigorista",desc:"Segna 3 rigori",cat:"🎮 Match"},
  // Growth
  {id:"growth_10",icon:"📈",name:"Crescita",desc:"Aumenta OVR di 10 in una stagione",cat:"📈 Crescita"},
  {id:"golden_form",icon:"✨",name:"In Forma d'Oro",desc:"Forma ≥ 90 per una settimana",cat:"📈 Crescita"},
  // Longevity
  {id:"age_35",icon:"🎂",name:"Immortale",desc:"Gioca oltre i 35 anni",cat:"🏟️ Carriera"},
  {id:"seasons_10",icon:"📅",name:"Decennio",desc:"10 stagioni totali",cat:"🏟️ Carriera"},
  // [7.8.21 collaudo tester «crea nuove milestone ed achievement»] nuovi obiettivi sbloccabili
  {id:"poker",icon:"🃏",name:"Poker",desc:"4 gol in una partita",cat:"⚽ Gol"},
  {id:"manita",icon:"🖐️",name:"Manita",desc:"5 gol in una partita",cat:"⚽ Gol"},
  {id:"playmaker",icon:"🅰️",name:"Regista",desc:"3 assist in una partita",cat:"⚽ Gol"},
  {id:"all_round",icon:"🎪",name:"Uomo Ovunque",desc:"Gol e assist nella stessa partita",cat:"🎮 Match"},
  {id:"goleador",icon:"🎉",name:"Goleador",desc:"Vinci con 4+ gol di scarto",cat:"🎮 Match"},
  {id:"assist_50",icon:"🎨",name:"Rifinitore",desc:"50 assist in carriera",cat:"⚽ Gol"},
  {id:"bomber_100",icon:"💣",name:"Centurione del Gol",desc:"100 gol in carriera",cat:"⚽ Gol"},
  {id:"marathon",icon:"🏃",name:"Maratoneta",desc:"200 presenze in carriera",cat:"🏟️ Carriera"},
  {id:"nat_scorer",icon:"🎖️",name:"Bomber Azzurro",desc:"Segna con la Nazionale",cat:"🌍 Nazionale"},
];

/* ========================================
   SITUATIONS  (con moveZone e startZone)
======================================== */
// tactic = {pressure:"none"|"low"|"medium"|"high", support:0-4, nearby_def:0-5, lanes:[...], box:{att,def,near,far}}
// Il campo tactic è opzionale (default null) — backward-compatible con tutte le S() esistenti.
// cappedMM e filterSitActions lo consumano in modo data-driven (4.80.0: euristica testuale rimossa, tutte le entry annotate).
// ENGINE Step 1 (migrazione a INTENZIONE) — deriveIntent classifica la situation in ciò che il giocatore
//   STA TENTANDO (intento), dalla STRUTTURA e dal CONTESTO (zone, type, tactic, parole-contesto come
//   "cross"/"corner"/"filtrante"), MAI dalle parole d'esecuzione ("teso"/"a giro"/"rovesciata").
//   Taxonomy: penalty·freekick·recover·anticipate·intercept·cross·through·dribble·onetwo·insertion·shot·
//   progression·switch. È la SORGENTE UNICA dell'intenzione; l'esecuzione la decide poi il Decision Engine.
function deriveIntent(sit, act){
  if(sit&&sit.intent)return sit.intent;/* [7.45.0 Sprint 6 — R1b] l'intento è BAKATO alla costruzione (S() lo
     congela in obj.intent PRIMA che questo campo esista → lì gira la regex, una volta sola al load): a runtime
     si ritorna il valore CONGELATO — nessuna ri-lettura di sit.text nel loop di gioco. Equivalenza per
     costruzione (stessa funzione, stesso testo) → golden/fingerprint invariati la provano. */
  const txt=((sit&&sit.text)||"").toLowerCase();
  const z=sit&&sit.zones&&sit.zones[0];
  const tac=(sit&&sit.tactic)||{}, lanes=tac.lanes||[];
  if(tac.it)return tac.it;// 5.39.0 INTENT-DECOUPLE: override esplicito dell'intent → consente il fine-tuning dei TESTI senza spostare l'intent (zero-diff finché nessuna situation lo usa). Pattern di deriveBallState/deriveSitCine (tactic.bs/tactic.cn).
  const stats=((sit&&sit.actions)||[]).map(a=>a&&a.stat);
  const has=(s)=>stats.indexOf(s)>=0;
  if(/rigore/.test(txt))return "penalty";
  if(/unizione/.test(txt))return "freekick";
  if(sit&&sit.type==="def"){ if(/anticip/.test(txt))return "anticipate"; if(/intercett/.test(txt))return "intercept"; return "recover"; }
  if(/cambio (di )?gioco|allarga|apri il gioco|ribalta/.test(txt))return "switch";
  // intenti DISTINTIVI prima (validi in qualsiasi zona)
  if(/filtrant|imbucat|verticale|in profondità|profondo|taglio|lancio/.test(txt))return "through";
  if(/uno-?due|dai e vai|triangol|combinazion|scarico/.test(txt))return "onetwo";
  if((has("dribbling")&&!has("tiro"))||/dribbl|salta l'uomo|punta l'uomo|finta|sombrero|tunnel/.test(txt))return "dribble";
  // CROSS = batti il cross (dalla FASCIA), non in area; "cross in area" è un inserimento, gestito sotto
  if(z==="fascia"||lanes.some(l=>/overlap|wide|fascia/.test(l))||(/cross|traversone|crossa|dal fondo|sulla fascia/.test(txt)&&z!=="area"))return "cross";
  // AREA = inserimento se arriva un pallone aereo (cross/corner/mischia/stacco), altrimenti conclusione a terra
  if(z==="area"){ if(/cross|corner|calcio d'angolo|mischia|rimbalzo|spizz|secondo palo|primo palo|\bstacco\b|colpo di testa/.test(txt)||tac.box)return "insertion"; return "shot"; }
  if(z==="bordo")return "shot";
  // [6.51.0 collaudo PO «tentativo di tiro da oltre metà campo, assurdo!»] la guardia progression cercava la
  //   label "centrocampo" — MAI presente nei dati (le zone di metà campo/propria metà sono "centro"/"propria"/
  //   "difesa") → una situation di COSTRUZIONE a centrocampo con un'azione a stat "tiro" (es. la "Sventagliata"
  //   di «Ricezione di spalle e giratone») cadeva su has("tiro")→shot, oppure sul default finale shot → intro
  //   "Tentativo di tiro" dalla propria metà. Ora le zone di NON-attacco sono progression (un tiro in porta dalla
  //   propria metà non esiste): "centro"/"propria"/"difesa" + i vecchi centrocampo/trequarti.
  if(z==="centro"||z==="centrocampo"||z==="trequarti"||z==="propria"||z==="difesa"||/progress|avanza|conduzione|riparti|contropiede/.test(txt))return "progression";
  if(has("tiro"))return "shot";
  if(has("passaggio"))return "onetwo";
  if(has("dribbling"))return "dribble";
  return "shot";
}
/* ══ [giro 2808 · PO-3035] LA CONTESTAZIONE AI CANCELLI: quando. Da professionista, fra la 6ª e la 34ª settimana, dopo almeno cinque gare di campionato senza vincere
   (tre perse) o quattro sconfitte di fila, e solo se la squadra sta sotto quello che le si chiedeva. Mai da infortunato, mai a ridosso di una visita del presidente. Quante volte lo
   decide la regia (una ogni due stagioni al massimo, vedi registraScene2569). Nessun sorteggio. La scelta sposta poco: vedi EFFETTI2808. */
function contesta2808(p){try{if(!p||!p.club||(p.proStatus||"u18")!=="pro"||p.injured||p.contractExpired)return null;const F=stato2588(p);if(!F||!F.io||F.W<6||F.W>34||F.resta.length<2||F.dopo<3)return null;
  if(!((F.senza>=5&&F.perse>=3)||F.fila>=4)||!(F.zona||!F.ob||F.pos>F.ob-1))return null;const u=F.fatte[F.fatte.length-1];if(!u||F.W-(u.week||0)>2)return null;
  const R=(p.matchHistory||[]).filter(m=>m&&m.rating!=null&&!m.national).slice(-F.senza),voto=R.length?R.reduce((a,m)=>a+m.rating,0)/R.length:6;return {senza:F.senza,perse:F.perse,voto:Math.round(voto*10)/10};}catch(_e){return null;}}
/* scendere piace alla gente e toglie un peso; tirare dritto tiene la testa sulla prossima gara, ma non piace alla gente (la fiducia del mister no: in una serie nera il suo tetto, giro 2099, se la rimangia) */
/* ══ [giro 2809 · PO-3036] LA LITE NELLO SPOGLIATOIO: quando. Il giorno dopo una sconfitta, due perse nelle ultime tre e uno spogliatoio gia' teso (intesa sotto 66), mai da
   infortunato e mai se nelle ultime venti settimane una lite c'e' gia' stata negli avvisi della settimana (wi_compagno_lite, wi_tensione_spo: e' la stessa storia). I due nomi sono
   compagni veri, scelti dal seme della settimana. La scelta entra nella memoria di wi_compagno_lite: i seguiti che gia' esistono (pace fatta, i due tavoli a pranzo) valgono anche qui. */
function lite2809(p,rosa){try{if(!p||!p.club||p.injured||p.contractExpired||(p.teamChemistry==null?60:p.teamChemistry)>=66)return null;const F=stato2588(p);if(!F||F.W<5||F.W>35||!F.fila||F.dopo<2)return null;
  const u=F.fatte[F.fatte.length-1];if(!u||F.W-(u.week||0)>1||F.fatte.slice(-3).filter(m=>!m.result.won&&!m.result.drew).length<2)return null;
  for(const k of ["wi_compagno_lite","wi_tensione_spo"]){const m=(p.impMem||{})[k];if(m&&absW154(p)-(m.a||0)<20)return null;}
  const R=(rosa||[]).filter(x=>x&&x.name&&x.name!==p.name&&!/^(POR|GK|PT)/i.test(x.role||"")).slice(0,16);if(R.length<4)return null;const h=Math.abs(hashStr("lite2809|"+(p.name||"")+"|"+F.S+"|"+F.W)),N=[];for(let i=0;N.length<4&&i<60;i++){const q=R[(h+i*(1+h%5))%R.length]||R[i%R.length];if(N.indexOf(q.name)<0)N.push(q.name);}
  for(const q of R)if(N.length<4&&N.indexOf(q.name)<0)N.push(q.name);return {a:N[0],b:N[1],c:N[2],d:N[3],opp:u.opponentName||""};}catch(_e){return null;}}
const EFFETTI2808={contesta:[{popularity:3,morale:1},{popularity:-3,form:2}],lite:[{teamChemistry:4,fatigue:3},{teamChemistry:-3,morale:3},{teamChemistry:-2}]};
function applica2808(p,k,i,diario){const e=(EFFETTI2808[k]||[])[i];if(!e)return p;const q={...p};for(const n in e)q[n]=clamp((q[n]==null?50:q[n])+e[n],0,100);
  if(diario)q.diary=capDiary([...(p.diary||[]),{season:p.season||1,week:p.week||1,type:"story",e:diario[0],headline:diario[1],body:diario[2],color:"#b45309"}]);
  if(k==='lite')q.impMem={...(p.impMem||{}),wi_compagno_lite:{c:[0,-1,1][i],s:p.season||1,w:p.week||1,a:absW154(p),...(typeof _clubK154==='function'?{k:_clubK154(p)}:{})}};return q;}
