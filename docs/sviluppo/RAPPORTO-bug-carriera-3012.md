# Rapporto · giro sulle altre aree della carriera (30/12)

Ramo claude/project-thread-q3samk, sopra e1740097 (base main 7.999.814). Numeri di giro e PO: dal treno (marcatori provvisori «bug carriera 30/12»).
Metodo: sonda settimana per settimana sugli handler veri (`__CPM_CAREER.step`), partendo dai salvataggi di prova in project-files/saves-test o da eroi creati; ogni difetto riprodotto prima di correggerlo, causa nel codice, rosso per tornare a prima.

## Difetti corretti

### A. Scadenza del contratto sbagliata al rientro e al riscatto dal prestito (src/18, passaggio di stagione)
- Regola PO 11/11 (giro 159 B4): la scadenza scritta è stagione + durata − 1.
- Riprodotto tre volte dal salvataggio del prestito al Lens (S2 W23), con i tre tipi di prestito:
  - semplice, rientro al Caen in S3: durata 1, «scade a fine stagione 4», ma il contratto scadeva a fine S3;
  - con opzione, opzione esercitata: durata 2, scadenza 5 invece di 4;
  - con obbligo, obbligo scattato: durata 2, scadenza 5 invece di 4.
- Effetto: la scheda Contratto e l'Agente dicevano una stagione in più, e il controllo «è l'ultimo anno» (`_scadeAg`, src/06) non lo riconosceva.
- Dopo la correzione: 3, 4 e 4. Rosso `window.__CPM_NO_GSCAD`.
- Non corretto: chi ha già un salvataggio con la scadenza sbagliata la tiene finché non firma di nuovo (nessuna migrazione).

### B. La Coppa delle Nazioni non entrava nel diario (src/18, fine torneo)
- Coppa vinta in S.1 (trofeo e finestra a fine torneo ci sono), nel diario niente. L'uscita dall'Europeo in S.2 invece c'era (giro 1780). Nel codice la fine della Coppa delle Nazioni scrive trofeo e memoria, ma non il diario.
- Ora c'è una riga per vittoria, finale persa o uscita nel girone. Rosso `window.__CPM_NO_GNCD`.
- Misura dopo: due carriere, «Coppa delle Nazioni VINTA! · Italia vince la finale con Francia, 2-2, poi i rigori.».
- Riprodotto una volta giocando; il resto della prova viene dal codice (nessun ramo scrive il diario).

### C. Obiettivo gol del primo anno da pro preso dalla Primavera (src/18, `_histPrima1480`)
- La regola (7.40.0) dice che alla prima stagione da pro l'obiettivo gol nasce da quello del club. Dal giro 1480 invece si prendeva la stagione migliore dello storico, Primavera compresa.
- Riprodotto due volte (salvataggio primavera-s1-w20 con due nomi): 13 e 15 gol in Primavera 2 → «Almeno 14 gol» e «Almeno 16 gol» da riserva in Lega B (stagione chiusa a 3 e 5).
- Ora contano solo le stagioni da pro: «Prima stagione da pro: almeno 10 gol». Rosso `window.__CPM_NO_GPRIM`.

## Aree battute senza difetti
- Squalifiche fra competizioni: la squalifica si sconta alla gara di club successiva, anche di coppa o d'Europa. È la regola scritta (giro 310, decisione PO 21/11). La Nazionale ne è esclusa.
- Rinnovi e clausole: nel gioco non ci sono clausole rescissorie. Se all'ultimo anno non si rinnova si resta svincolati nel club (S6→S7), ed è previsto.
- Retrocessione e promozione: Salento in Lega A S1 → retrocesso, Lega B S2 → promosso, Lega A S3; lega, coppa e diario coerenti.
- Dalla Primavera alla prima squadra: contratto da pro corretto (durata 2, scadenza 3 firmato in S2), presentazione al club, ruolo da riserva a rotazione.
- Trasferimento a metà coppa europea: guardiani cammini-950, europa-717, europa-725 verdi.
- Premi e record di fine stagione: record (gol, assist, OVR) e trofei coerenti con lo storico in tre carriere.

## Controlli (sul banco, build di questo ramo)
career-critical verde (compreso estate-2692 rosso atteso) · test:logic · save-compat · prestito-2383 · testi-1480 · testi-1963 · testi-1965 · pers-1388 · obiettivo-646 · cammini-950 · europa-717 · europa-725 · coppa-nazioni.
Non girati: gate completo e partita-vera (la partita non è stata toccata).

---

# Terzo giro (30/12, notte): salvataggi già sbagliati, coppa, cartellini, simulate, soldi, ritiro, slot

## D. Scadenza dopo il prestito, salvataggi già scritti (src/17, migrazione al caricamento)
- La correzione A vale per i prestiti che finiscono da ora in poi. Chi aveva già la data sbagliata la teneva.
- Ora si ripara al caricamento, ma solo quando il caso è certo, cioè quando valgono tutte queste condizioni:
  - nessun prestito in corso;
  - contratto valido con scadenza uguale a stagione + durata (una firma giusta dà sempre stagione + durata − 1, e il passaggio di stagione conserva la differenza);
  - nel diario c'è la riga di fine prestito di una stagione passata («Fine del prestito…» o «Resti…», settimana 38, giro 1924).
  Senza quella riga non si tocca niente.
- Misura: salvataggio prodotto col difetto (obbligo scattato al Lens, S3) → al caricamento durata 2, scadenza 4 (era 5). Stesso salvataggio senza la riga del diario → resta 5. Il salvataggio col prestito ancora in corso → invariato.
- Rosso `__CPM_NO_GSCAD`, lo stesso della correzione A.
- Guardiano nuovo `npm run scadenza-3012`: verde + rosso. Fixture `fixtures/scadenza-prestito-3012.json`, eroe «Marco Prova».

## E. Cartellini delle gare europee giocate (src/18, fine partita europea)
- Il ramo di fine gara europea esce prima del blocco dei cartellini. Un rosso o il 5° giallo presi DAL VIVO in Europa non contavano, mentre la stessa gara simulata li conta (giro 311, punto E).
- Riprodotto con `fine2464`, partendo da 4 gialli accumulati:
  - rosso in campionato: squalificato;
  - rosso nel girone europeo: niente;
  - 5° giallo in campionato: squalificato, conto a zero;
  - 5° giallo nel girone o nel turno a eliminazione: accumulo fermo a 4, niente squalifica.
- Ora valgono le regole del campionato: il rosso vale una giornata senza azzerare i gialli, 5 gialli valgono una giornata e il conto torna a zero. C'è l'avviso «in Europa».
- Rosso `__CPM_NO_GCARTEU`. Guardiano nuovo `npm run cartellini-europa-3012`: cinque casi, verde + rosso.

## Aree battute senza difetti
- **Rigori di coppa:** la serie in campo e l'esito in carriera usano lo stesso seme in tutte le competizioni a eliminazione (coppa, Europa, Europeo/Mondiale, Coppa delle Nazioni).
- **Supplementari:** nel gioco non esistono, il pari va subito ai rigori. Non toccato: se va cambiato, lo decide Antonio.
- **Simulate contro giocate:** gol, assist e presenze si contano allo stesso modo nel ramo europeo dal vivo e in quello simulato. La differenza era solo nei cartellini (E). Il tasto «Simula» dentro la partita usa sempre il percorso della carriera.
- **Soldi:** in due stagioni il saldo cresce ogni settimana di stipendio + sponsor − 10% del procuratore (9.360 su 10.400). Un −150.000 in una sola corsa era l'«auto sportiva» dell'impulso settimanale, scelta dal robot: non è un difetto. Gli sponsor dell'eroe non scadono e nessun testo promette una durata: è previsto.
- **Ritiro e nuova carriera:**
  - «Inizia la carriera di tuo figlio» e «Nuova Partita+» usano lo slot del padre, come da scelta del giro 850;
  - «Nuova carriera» azzera la ripresa della partita;
  - la ripresa e il risultato in sospeso sono legati a nome e stagione, quindi due slot non se li scambiano.
- **Sostituzioni dell'eroe:** i minuti sono giusti per cambio, panchina ed espulsione in una scena.

## Visto nel codice, non riprodotto, non corretto
- Se l'eroe viene espulso nel resto di partita simulato con «Simula» a metà gara (giro 215, `_continua215` in src/15), i minuti registrati restano 90. Il minuto dell'espulsione non viene salvato.
- Effetti: fatica e rischio d'infortunio da partita intera, e 90' nello storico.
- Non riprodotto: serve un'espulsione dentro il resto simulato, che non so provocare dal banco.

## Controlli (build di questo ramo)
- Verdi: career-critical (compreso il rosso atteso di estate-2692), test:logic, save-compat, prestito-2383, europa-717, europa-725, testi-1965, scadenza-3012 e cartellini-europa-3012 (verde + rosso).
- `tripath-chokepoint-test.mjs` è rosso anche su questa base senza le mie modifiche («PATH NON TROVATO: doAdvanceWeek»): il controllo va aggiornato.
- Non girati: gate completo e partita-vera.

## Quarto giro (30/12): i gesti del giocatore

Metodo: sonde Playwright con tocchi veri (mouse), telefono 412x915, salvataggi fissi di `saves-test/`. Un difetto si corregge solo se
riprodotto due volte.

### F. Espulso nel resto simulato: 90 minuti giocati (CORRETTO)
- Riprodotto due volte (seme predefinito e seme 7): rosso all'eroe al 70' nel resto simulato con «Simula», a fine partita
  `sent_off` ma minuti 90.
- Causa: `_continua215` (src/15) segnava l'espulsione ma non il minuto d'uscita; il conto dei minuti leggeva solo le sostituzioni.
- Correzione: il minuto del rosso (o del secondo giallo) diventa il minuto d'uscita. Misurato: 70.
- Guardiano `npm run espulso-3012` (simula-215 con l'espulsione iniettata al 70'): verde 70, rosso `__CPM_NO_GESP215` 90.
  simula-215 intero resta verde 21/21.

### G. Doppio tocco (nessun difetto col dito)
- Tocchi veri a 5, 60 e 90 ms su «Inizia stagione», «Firmo l'accordo» dello sponsor, «Accetta» del trasferimento, acquisti
  dell'Ufficio, «Vivi la settimana» e scelte degli eventi: una sola applicazione in ogni caso.
- Solo due chiamate nello STESSO istante (dal banco, impossibili col dito) raddoppiano sponsor o stagione: lasciato com'è
  (una prima correzione sullo sponsor è stata tolta perché il difetto non si riproduce con tocchi veri).

### H. Tasto Indietro (nessun difetto)
- La guardia del giro 120/1570/2797 chiude la finestra in primo piano, mette in pausa la partita, avvisa prima di uscire e non
  preme mai un tasto di firma, accetto o acquisto. indietro-1570, indietro-2797 e ripresa-background verdi.

### I. App chiusa o ricaricata a metà (nessun difetto)
- Ricarica 0, 0,4 e 2 s dopo «Inizia stagione»: si riapre a S.1 sett. 40 oppure a S.2 sett. 1 intera, mai a metà; saldo uguale,
  nessun premio contato due volte.
- Ricarica 0 e 0,6 s dopo «Accetta» del trasferimento: club e contratto nuovi, tre righe di diario una volta sola, saldo uguale.

### L. Senza rete, memoria piena, rotazione (nessun difetto)
- Senza rete: sw-cache-120 verde (terza apertura offline monta, rosso come atteso).
- Memoria piena al salvataggio: backup-167 verde (durante il guasto lo slot e la riserva restano; tolto il guasto riparte).
- Rotazione 412x915 ↔ 915x412 su bilancio di fine stagione e offerta di trasferimento: niente scorrimento orizzontale, tasti
  «Inizia stagione» e «Accetta» visibili e non coperti, la schermata resta la stessa.

### Controlli girati
career-critical (estate-2692 rosso atteso), test:logic, save-compat, double-tap, simula-215, espulso-3012: verdi.
Voce nuova: espulsione nel resto simulato conta i minuti fino al rosso (`__CPM_NO_GESP215`).

## Quinto giro (30/12 mattina): un giocatore casuale

Metodo: `tests/visual/giocatore-casuale-3012.mjs` (sonda, non guardiano). Ogni carriera nasce da un seme (età 17-33, OVR 50-88, club
a caso di CLUBS, contratto 1-4 anni, saldo a caso) e gioca settimana dopo settimana scegliendo a caso: il dito vero su «Vivi la
settimana» e sulle scelte della finestra in primo piano, oppure l'imbracatura (`step`), poi tocchi a caso su schede e tasti (mai quelli
che cancellano: ritiro, elimina, reset, importa, informativa…) e offerte forzate accettate a caso. Dopo ogni settimana controlla le regole
sempre vere: saldo finito e ≥ 0 e salti spiegati (riga di diario, registro o cambio di beni/sponsor/contratto/club), presenze e gol che non
scendono e non crescono più della settimana, classifica coerente (gol fatti = subiti, giocate a ±2, club dell'eroe presente),
calendario senza avversari vuoti, contratto e club validi, nessun «undefined»/«NaN» in stato o a video, sulla Home sempre un tasto per
andare avanti o una finestra. Ogni violazione lascia foto e (da oggi) il salvataggio del momento, perché le scelte a caso dipendono dai
tempi e il seme da solo non sempre rifà la stessa strada.
Corse: in locale 13 carriere (507 settimane); su GitHub Actions (`.github/workflows/giocatore-casuale-3012.yml`, semi 11-22, 3 carriere
da 3 stagioni ciascuno) 36 carriere, **3.982 settimane**, 0 errori di pagina, 0 testi rotti, 0 conti che non tornano.

### M. «Torna al menu principale» perdeva l'ultima settimana (corretto)
- Sintomo: dal pannello Opzioni, «Torna al menu principale» entro ~600 ms dalla fine di una settimana; con CONTINUA si riapriva la
  settimana prima (partita da rigiocare, gol e 27.000 € spariti). Riprodotto a 50 e a 200 ms, due volte su due.
- Causa: l'autosalvataggio di CareerApp aspetta 600 ms dall'ultima modifica; l'uscita smonta CareerApp, che cancella quel timer, e il
  salvataggio di sicurezza c'è solo su `pagehide`.
- Correzione (src/18, `onExitToMenu` del pannello Opzioni): l'uscita salva subito prima di lasciare la carriera. Rosso `__CPM_NO_GMENU`.
- Guardiano `npm run menu-salva-3012` (verde: stessa settimana, presenze e saldo dopo CONTINUA; rosso: torna a sett. 31, una presenza e
  27.000 € in meno).

### N. Violazioni di Actions rifatte col loro seme (nessun difetto del gioco)
- 6 «blocchi» (semi 11, 13, 16, 17, 22): tutti della sonda. Cinque sono il passo «addio» d'inizio stagione dei giocatori sopra i 34
  anni, che l'imbracatura non sa rispondere (come già in `carriere-intere-1245`): ora risponde la sonda, e rifatti coi semi 11 e 16 le
  carriere arrivano in fondo con 0 violazioni. Il sesto (seme 13) è il pannello Opzioni lasciato aperto sopra la settimana, con
  «Informativa sulla privacy» e «Importa» toccati a caso: tolti dai tasti che la sonda può toccare, rifatto due volte, una carriera
  intera senza violazioni (l'altra corsa ha toccato una pagina esterna prima della correzione).
- 1 avviso «sulla Home nessun tasto per andare avanti» (seme 19, carriera 2, S.2 sett. 39, ultima settimana di un prestito): **non
  riprodotto**. Col seme la strada cambia (due corse, nessun prestito); con un salvataggio in prestito (Lens, S.2 sett. 23) portato
  fino alla 39 il tasto «Chiudi la stagione» c'è a ogni settimana. La carriera di Actions è andata avanti fino in fondo (117
  settimane). Non toccato: se torna, la sonda ora lascia il salvataggio di quel momento.
- Acquisti dagli eventi di vita (auto 150.000 €, casa 250.000 €) non scrivono una riga di diario: la sonda li conta come spiegati dal
  cambio dei beni. Non è un difetto.
- Il treno ha spostato `cartellini-europa-3012` e `scadenza-3012` nella riga `src/12-|src/13-` della mappa: lasciati lì.

### Controlli girati
career-critical (estate-2692 rosso atteso), test:logic, save-compat, menu-salva-3012 (verde + rosso): verdi.
Voce nuova: «Torna al menu principale» salva subito (`__CPM_NO_GMENU`, guardiano menu-salva-3012).

## Sesto giro (30/12 sera, base 7.999.825)

Correzioni (numeri dal treno: 3965-3967 / PO-4192-4194):

- **3965 / PO-4192 — guida «Bentornato» sopra la riunione tecnica.** In una carriera già avviata la guida dei tasti
  compariva, poi si apriva la scena del mister (partita grossa) sopra la pagina: il foro restava dove sta «Gioca», cioè
  sul testo del mister, e il fumetto copriva la scena. Ora, se sopra il tasto c'è una finestra, la guida si ritira e
  riaspetta che il tasto torni libero (src/11, Guida2655). Rosso `__CPM_NO_GCOPRE`, guardiano `guida-riunione-3965`.
- **3966 / PO-4193 — «Conferma» del numero di maglia fuori schermo sotto i 900 px.** Solo su PC i tasti restavano
  attaccati al fondo della finestra; sul telefono stavano sotto 66 numeri. Ora restano in vista anche lì (src/18).
  Rosso `__CPM_NO_G3966`, guardiano `maglia-3966` (384×758 e 360×640, filo acceso e spento; Conferma salva davvero).
- **3967 / PO-4194 — trattino in fondo alla scheda del salvataggio.** Un salvataggio senza data (importato) mostrava
  una riga con «–» e basta: la riga ora compare solo con la data (src/17). Rosso `__CPM_NO_G3967`, guardiano `copertina-3967`.
- **Voce nuova: punto in fondo all'intestazione della scheda «Tu»** («Italia · Attaccante ·» quando la riga va a capo):
  ogni voce porta il suo punto davanti e quello di inizio riga resta fuori dal bordo (src/17, Eroe2797). Rosso
  `__CPM_NO_GTU825`, guardiano `tu-825` (360, 384, 412; misura carattere per carattere).

Non toccato, con il perché:

- **Avviso «Girone di qualificazione…» sopra la testata (360×640) o la riga «Notizia» (412×915).** È la regola dei
  giri 1937/2759: l'avviso sale in alto quando in basso coprirebbe «Gioca». A 360 non c'è un posto libero e l'avviso
  copre per 4 s una parte senza tasti. Cambiarlo vuol dire cambiare dove vanno tutti gli avvisi: va deciso, non è una correzione.

Prove senza difetti di gioco:

- `prova-2579` (secondo test del preparatore dopo 18 settimane): la scena era pronta dietro l'evento «La fascia a un
  altro»; la prova ora risponde fino a tre eventi davanti. Verde 13/13, il rosso trova 2 problemi.
- 23 salvataggi del repo giocati 1-2 stagioni ciascuno (~1000 settimane), sonda `giocatore-casuale-3012`
  con `CPM_SALVATAGGI=tutti`: nessuna violazione.
- Sei carriere nuove su Actions (corsa 52798928409, semi 51-56, 5 stagioni ciascuna): 1.170 settimane, 0 violazioni,
  con cambi di club, prestiti e salti di settimana.
- Rossi del treno rifatti sul banco: `nazionale-ko-793`, `europa-530`, `acquisti-281`, `premio-3521` verdi.
  `scelte-1646` (il braccio rosso esce verde) e `chiusura-99` (RIC «servito = nominato 0/4") sono della partita, non di quest'area.

Catena grafica sul ramo: `test:logic`, `save-compat` 15/15, `design-system`, `griglia-mobile` 14×5 verdi; i quattro
guardiani nuovi verdi e rossi.

## Settimo giro (31/12, base 7.999.829)

### Conferma prima di «Simula» (richiesta di Antonio 31/12 00:12)
«Il simula questa partita deve avere un messaggio di conferma, perché un giocatore per sbaglio può premerlo.»

- Finestra unica `ConfermaSimula` / `useConfermaSimula` (src/11): titolo «Simulare questa partita?», avversario, competizione
  (campionato con la giornata, Coppa Nazionale col turno, Nazionale, Coppa delle Nazioni, Europeo/Mondiale), «Il risultato lo
  decide la simulazione. Non potrai tornare indietro a giocarla.»; tasti «Annulla» a sinistra e «Simula» a destra, 44 px di
  distanza a 360 px, alti 54 px. Testi in inglese con cpm-lang EN.
- Punti coperti: Simula della Home (club e Nazionale), convocazione in Nazionale, Coppa delle Nazioni, Europeo/Mondiale
  (src/18), Simula del prepartita (src/13), Simula dell'avviso «la partita in 3D non si carica» (src/15).
- Annulla e Indietro del telefono lasciano tutto com'era (Indietro preme Annulla, con e senza il filo: src/19). Un tocco su
  Simula nei primi 450 ms dal disegno della finestra non conferma (doppio tocco); i 450 ms contano dal disegno, perché su un
  telefono lento i tocchi arrivati durante il calcolo vengono consegnati dopo.
- Rosso `__CPM_NO_GSIMCONF = 1`: Simula parte al primo tocco come prima.
- Sul banco (`?cpmtest=1` col banco dei controlli) la conferma è saltata (`__CPM_SIMCONF_SALTA = 1` in lib/harness.mjs), così le 36
  prove che premono Simula una volta restano come sono: simula-v2, simula-home-940, partita-1006 verdi.
- Guardiano `npm run conferma-simula`: statico sui sette punti + Home vera a 360/384/412, italiano e inglese (finestra nello schermo,
  tasti lontani e non coperti, doppio tocco, Annulla, Indietro, Simula che simula davvero) + rosso bocciato.
  Il prepartita e la Nazionale sono controllati solo nel codice (sul banco la strada fino al prepartita passa da conferenza e
  finestre che il guardiano non attraversa in tempo).
- Foto: giri/bug-carriera-3012/conferma-simula-360-384-412.png.

### avviso3d-209
Verde sulla base 829 (36/36, rosso bocciato): sul banco l'avviso dopo «Simula» c'è. Il rosso del treno non si riproduce qui.

Catena grafica sul ramo: test:logic, save-compat 15/15, design-system, griglia-mobile 14×5 verdi.

### avvio-233 (rosso sulla 828 senza padrone)
- Parte (2), DIFETTO DEL GIOCO: con la rete lenta l'intro restava senza corpi e senza copertura per ~9 s (copertura tolta a 15,8 s
  dal tocco su «Inizia i provini», corpi a 24,7 s). Causa: la copertura dell'intro nasce già sulla schermata di creazione (scena
  preparata in anticipo) e il tetto di 20 s del giro 1202 partiva da lì. Ora il tetto conta da quando la copertura è davvero a
  video (tetto di sicurezza 60 s dalla nascita). Rosso `__CPM_NO_GTETTO` (tetto dalla nascita): 18 campioni scoperti; verde 0.
  Guardiano: avvio-233 parte 2. scene-sito-1202 verde nel braccio verde; il suo braccio rosso «non separa» come già nel
  BLOCCO-RILASCI (non toccato qui).
- Parte (1), peso: 3,80 MB sul filo prima del menu contro la soglia 3,50 (app1 3,04/0,95 · app2 7,98/2,42). Non è un errore della
  prova: il codice è cresciuto. Passato a «Velocizzare avvio, schermate e partite lunghe».

### Partita 2D a 360 e 384 (robot giocatore, due partite intere con prepartita, discorso del mister, sostituzione, fischio finale)
Nessun testo tagliato, nessuno scorrimento orizzontale, nessuna sovrapposizione di testi rilevata dalla sonda. Visti e NON corretti:
- «Salienti» salta di ~98 px dalla barra in basso sul campo quando, dopo la sostituzione, compare «Salta al fischio finale»
  (e spariscono 1x/1,5x/2x). Zona di «Correggere gli ultimi difetti del backlog» (passo di Salta al fischio finale): passato a loro.
- Tiri del riquadro un minuto indietro alla telecronaca: al 5' «Tiro centrale — parata facile» con tiri 0-0, al 6' 0-1. Effetto del
  tick del tabellino; non toccato (motore: catena completa).
- «Continua» in hl_result scende di 14 px una volta all'apertura del risultato (minore).
- Possesso 80-20 al 6' sopra le 40 passate: è il conto dei passaggi, non il difetto corretto il 30/12.
412 px non girato in questo giro. Foto: giri/bug-carriera-3012/partita2d-384-finale.png, partita2d-360-inizio.png.

### Seguito (coordinatore 01:18): riquadro dei tiri e «Continua»
- Tiri «un minuto dopo la telecronaca», MISURATO su una partita vera (registro a 50 ms): il motore conta il tiro 1-4 s PRIMA della
  riga di telecronaca. Il difetto era il riquadro (striscia di PannelloLive2D): a ogni ritorno al campo 2D dopo un highlight rinasceva
  e per 20-150 ms scriveva tiri 0-0, in porta 0-0 (9 ritorni su 9). Ora il primo disegno legge subito il tabellino. Rosso
  `__CPM_NO_GZERI`. Guardiano `npm run riquadro-zeri` (partita vera dal salvataggio Salerno, verde 0 ritorni a zero su 3, rosso 1 su 1).
- «Continua» dell'esito scendeva di 14 px: era l'entrata del riquadro (translateY 14 px). Ora compare sul posto, solo dissolvenza.
  Rosso `__CPM_NO_GFERMO14`. Lo stesso guardiano pretende 0 spostamenti nel verde (prima 1 per partita, 2 su 2); il braccio rosso non
  lo pretende perché il campionamento a 700 ms lo prende solo a volte (dichiarato).
- «Salienti» che saltava dopo la sostituzione: corretto da «Correggere gli ultimi difetti del backlog» (3c2d7d93).
- Catena grafica verde (test:logic, save-compat, design-system, griglia-mobile). La catena completa non è girata in sessione: è UI della
  partita, il motore non è toccato.
- 412 px: partita intera senza testi tagliati o sovrapposti; «Continua» fermo anche qui; resta solo «Salienti» (già corretto altrove).
- Infortunio, espulsione, rigori controllati coi loro guardiani sul ramo: infortunio-263 verde, espulso-3012 verde (rosso bocciato),
  rigori-296 parti A e C verdi (la B supera da sola i 10 minuti della chiamata; le sue prime tre corse erano verdi). Nessuna foto di
  queste schermate: il banco non sa provocarle in una partita vera.
- Partita della Nazionale non giocata: il salvataggio di prova (save-2729) ha la settimana già vissuta e il robot torna alla Home.

## Collaudo finale, primo giro (31/12 notte, base 7.999.830)
Provato, tutto in sessione (le corse sugli handler sono veloci, GitHub Actions lasciato al treno):
- carriere-intere-1245, Primavera da centrocampista (seme 41) e grande club da difensore (seme 43), 6 stagioni e 3 partite vere ciascuna: 0 difetti.
- giocatore-casuale-3012, salvataggio vecchio del 25/12 (r706, versione 706) portato avanti di 2 stagioni (70 settimane): 0 violazioni, 0 errori di pagina.
- giocatore-casuale-3012, due carriere nuove a caso (difensore 31 anni in Championship, ala 23 anni in Liga Lusitana) per 4 stagioni,
  312 settimane, 60 scelte, 8 offerte, 3 cambi di club: 0 violazioni, 0 errori. I due salti di saldo segnalati (-140 mila, -240 mila) sono
  l'acquisto di auto e casa (beni24), non difetti.
- Nazionale: nazionale-giocata-768 verde (qualificazione giocata nella sosta W.9 e gara del girone in estate W.39, tabellone = registro,
  ritorno alla Home, 0 errori). La Nazionale simulata la fanno i due robot a ogni sosta (__CPM_SIM_NAT=1), senza difetti.
Non provato: partite 3D (i robot girano col 3D spento), la conferma di «Simula» sulla Nazionale dal tasto (è nella 831), le schermate a misura di telefono durante le carriere.

## Collaudo finale, secondo giro (31/12 notte, base 7.999.831)
Provato:
- carriere-intere-1245 sulla 831: Primavera da centrocampista (seme 51) e grande club da difensore (seme 53), 6 stagioni e 3 partite vere: 0 difetti.
- giocatore-casuale-3012: salvataggio vecchio r706 portato avanti di 2 stagioni (70 settimane): 0 violazioni, 0 errori.
- Corpi 3D accesi (CPM_3D=1) a 384 px con foto ogni 25 passi (CPM_FOTO): attaccante in un club piccolo (seme 62, 2 stagioni, partite vere giocate) e
  veterano centrocampista IN INGLESE (CPM_LINGUA=en, seme 64, 8 stagioni, partite vere giocate): 0 errori di pagina, foglio in
  giri/bug-carriera-3012/carriere-3d-384-foglio.png. Opzioni nuove della sonda: CPM_VP, CPM_3D, CPM_LINGUA, CPM_FOTO; «CONTINUE» in inglese.
- Nazionale simulata dal tasto: conferma-simula-naz (nuovo).
Difetti trovati e corretti (462f43c2, voce nuova da numerare):
- La conferma di «Simula» sulla Nazionale (Home e scheda Europeo/Mondiale) non diceva l'avversario né la fase; con la lingua inglese del gioco
  (cpm-lingua, giro 3410) la finestra restava in italiano, perché leggeva la vecchia cpm-lang e i testi non erano nel dizionario.
  Ora «contro Francia · Mondiale · qualificazione» / «against France · World Cup · qualifier» (tools/lingua/diz/zz-simconf.json).
  Rosso __CPM_NO_GSIMCONF2; guardiano conferma-simula-naz (verde + rosso, 384 px IT ed EN), nella riga src/12|src/13.
Prova riparata (28526df6): conferma-simula era rossa sulla 831 e anche sul commit a5e67ad5 che l'ha introdotta: dopo Annulla ritoccava
  Simula dentro il freno di 1,2 s della Home (giro 23 POC, voluto). Ora ritocca finché la finestra non si apre.
Visti e non corretti:
- Una volta (veterano col 3D, S7W1) un rinnovo di 3 anni a 35 anni, contro PO-438. Rifatta la stessa carriera 4 volte (con e senza partite,
  in italiano e in inglese): non si ripresenta. Non riprodotto, quindi non toccato; la sonda ora stampa RINNOVO-DETT se ricapita.
- Il veterano resta svincolato dai 34 anni: è il robot, che lascia aperte le feste («Coppa vinta», «Coppa Nazioni») e non arriva a firmare.
- Una partita 3D in inglese non finita in 5 minuti (fase hl_move): sul banco una partita 3D col GL software dura fino a 8 minuti, non giudicato.
Catena grafica verde: test:logic, save-compat, design-system, griglia-mobile 14x5, career-critical; dizionario aggiornato (lingua-3410 verde).
Non provato: la conferma sulla Coppa delle Nazioni e sul prepartita in inglese; le schermate a 384 px le ho viste a campione dal foglio.
