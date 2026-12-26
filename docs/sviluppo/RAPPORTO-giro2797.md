# Giro 2797: il vestito e la chiarezza del «Filo»

Voce nuova: PO-3026. Solo con l'interruttore del filo acceso (`?filo=1`), salvo la virgola nel voto medio.

## Cosa vede il giocatore
- Testata col colore e lo stemma del club, prossimo avversario sempre scritto, sette settimane intere (mai mezze caselle). Luce del club sullo sfondo e linee del campo appena accennate.
- Icone disegnate (`Ico2797`) in schede, porte e momenti al posto delle emoji; le scritte dei tasti perdono l'emoji in testa (`spoglia2797`, solo testo, dopo il disegno).
- «Salta settimane» chiede prima di tutto quanto: 2, 4, 8 settimane o fino alla partita che conta / fine stagione. Dice la verita': alle cose piccole risponde il gioco e poi le elenca («Ho risposto io a N cose piccole», col titolo vero della finestra).
- Finestre con lo sfondo sfocato: sotto non si legge piu' un'altra scelta. La festa di un traguardo non sparisce piu' da sola: il dito finiva su «Tienila per dopo» della carta sotto.
- Barra in basso piu' bassa; «Vivi la settimana» dice «poi la partita»; il titolo della settimana e' l'avversario.
- Prezzo scritto prima di pagare, guida iniziale coi nomi dei tasti di adesso.

## Come e' fatto
`src/17`: `ICO2797`, `icoMom2797`, `spoglia2797`, `Spoglia2797`, `tinta2797`, `fascia2797`, `fondo2797`. `src/18`: `_ingr2794`, `_saltaAvvia163(fino)`, `fino2797`, `quante2797`. Un momento nuovo prende la sua icona aggiungendo una riga a `_ICO_MOM2797` (senza riga: il fulmine).

## Prove
- Guardiani `filo-2794`, `squadra-2795`, `affari-2796` braccio verde; foto a 384x758 con testo normale e grande.
- Prove al buio di chi non conosce il gioco (intuitivita' / bellezza): interfaccia di oggi 6 / 7; filo 7, 7 / 7,5, 7,5 / 7, 7,5 / 7, 7 / 6 (la quinta, piu' severa, ha dato le correzioni di questo giro).

## Dopo la quinta prova al buio (26/12 notte)
- Avvisi nel filo: striscia bassa chiara sopra la barra, senza emoji (prima due righe coperte, ora una).
- Emoji del sistema tolte dai testi di ogni pagina e finestra del filo (`segniSoli2797`, `spoglia2797` su `.cpm-root`); bandiere e stelle restano.
- «Il confronto» col procuratore si apre solo in Adesso; da un'altra scheda non copre la pagina.
- Carta della partita: via i passi e «Prossima», entra intera a 384x758.
- Tasto unico di una tappa della storia: oro come le altre scelte.
- profilo-2810: soglia del testo di una pagina da 25 a 20 caratteri (Tifosi ne ha 23 senza l'emoji).

## Sesta prova al buio (7 e 6) e «chi ti parla si vede»
- 16 compiti su 16 in 46 tocchi. Critica principale: «quasi solo rettangoli grigi, poche immagini».
- `ritaglia2797`/`Volto2797`: il ritratto della figurina scontornato nel telefono, una volta sola, con la maglia nel colore del club (o la giacca per procuratore, presidente, mister). Se la foto manca resta l'icona.
- `tribuna2797`/`scena2797`: tribuna di sera nei colori del club, in SVG, dietro testate e momenti. `Eroe2797`: la testa di «Tu» col giocatore grande.
- Forma, morale e fatica con una parola; scadenza del contratto in un solo modo; migliaia col punto anche a quattro cifre; chi non promette alla curva riceve una risposta.
- filo-2794, squadra-2795, affari-2796, profilo-2810 VERDI (braccio verde).

## Settima e ottava prova al buio, confronto con l'interfaccia di oggi (26/12 notte)
Stesso giudice severo, stesso salvataggio, stessi 16 compiti.

| Interfaccia | Intuitività | Bellezza | Tocchi | Compiti |
|---|---|---|---|---|
| Oggi | 6 | 5 | 29 | 14 pieni, 2 a metà |
| Il filo (corpi 3D spenti) | 7 | 5 | 26 | 16 (uno a metà) |
| Il filo, corretto, corpi 3D accesi | 7 | 6 (menu 7, scene 3D 4) | 32 | 16 |

Corretto: risposta a ogni scelta scritta dove stava il momento (`Risposta2797`), «La curva ti aspetta» che sa quante settimane sono passate,
indietro dallo Staff torna ad Attributi, «Parti dalla panchina» nelle formazioni, tasto «Attiva» al posto del «+» a livello 0, barre su quanto
manca per il prossimo gradino, «Notizia ·» sulle righe senza scelta, il pannello «Salto in pausa» sparisce quando la scena chiede già una scelta.
Testo grande acceso a gioco aperto: i tasti (`_BTN_SIZE`) e il CSS del filo restavano alla misura di prima; ora si leggono a ogni disegno
(il difetto dei tasti c'era anche nell'interfaccia di oggi).
Restano, fuori da questo giro: resa delle scene 3D e della partita, tempo che corre mentre la scena carica su un telefono lento.

## 26/12 notte, dopo l'unione con la 7.999.728

- Testata della partita: col testo grande il risultato era tagliato (difetto anche dell'interfaccia di oggi); la barra ora cresce di 9 o 18 px.
- Sei salvataggi vecchi aperti col filo: nessun errore di pagina, nessun testo rotto. In parecchi le schede erano coperte da finestre in attesa: si sono viste per intero solo in due.
- L'avviso dell'impulso della settimana copriva la testata: la risposta ora sta sotto la testata per sei secondi, poi resta la riga «Hai scelto».
- Verdi qui: filo-2794, profilo-2810, affari-2796, squadra-2795 (coi rossi), design-system. guida-2655 caduta una volta su GitHub («Rivedi la guida» dalla pausa), verde qui sullo stesso codice: causa non accertata.
- Non girati: gate completo, treno grande.
- Il trainer aperto dagli Attributi tiene accesa la scheda «Tu» (prima passava ad «Affari»). profilo-2810 e affari-2796 verdi dopo la modifica.
- Su GitHub, commit 80402cd1: career-critical verde; guida-2655 verde alla seconda corsa.

## Unione con la 7.999.729 e nona prova al buio

- Dopo l'unione: filo-2794, profilo-2810, squadra-2795, affari-2796, design-system e mappa-unica verdi qui; griglia-mobile, decidere-2758, save-compat, primi-minuti-2653 e partita-vera verdi su GitHub.
- Nona prova (modelli 3D accesi, giudice diverso): intuitività 7, bellezza 7; soli menu 7,5 e 8; scene 3D 7 e 5,5. Lo scorrimento non funzionava per un mio errore nelle istruzioni: attributi e posto da titolare risultano «a metà» per questo.
- Dalla prova: «Attributi ›» nella testa di «Tu»; la riga verde non sparisce più da sola (spostava i tasti); col testo grande la riga verde non è più tagliata a due righe; «Medi tra i due».
- Giro 2799 (PO-3028), difetto anche del gioco di oggi: l'avviso prometteva «Fiducia del mister +8» e il valore restava fermo sotto il tetto dei risultati (giro 2099). Ora annuncia quello che resta davvero, e se è fermo dice che servono buone partite. Guardiano fiducia-2799, rosso `__CPM_NO_G2799`.

## 26/12 mattina: correzioni dalla prova da giocatore sulla 7.999.734 (solo a interruttore acceso)
- Settimana con partita simulata: 2 tocchi (freccia, «1»), misurato su stagione 2 settimana 23; prima 4-5, interfaccia di oggi 3-4. Il risultato si legge in cima.
- Durante il salto la verifica del mister e i momenti della storia aspettano la risposta del giocatore; la finestra lo dice prima, l'elenco distingue «hai scelto tu» e «ho risposto io». Il comando «Salto in pausa» non sta piu' sopra le risposte.
- La freccia ha la scritta in tutte le schede. La conferma dell'ultima scelta non resta la settimana dopo.
- Guardiano `salto-2797` (verde e rosso).
- Decima prova al buio (testo grande, modelli 3D accesi): 7 compiti su 8, 33 tocchi, menu 6 e 7, partita 5 e 7. Corretti: in prestito il procuratore non parla piu' di un contratto in scadenza (vale anche a interruttore spento), la schermata Contratto dice quando finiscono prestito e contratto, «niente partita» nelle settimane di riposo, un solo «Ferma», righe intere nel salto, racconto del salto sopra la scelta, testata fissa piena, «Rifiuta tutte» per lo sponsor.
- Aperti: durante la scelta sul campo il pannello copre gran parte del campo; mappa 2D affollata.

## Undicesima prova al buio (testo grande, 9 compiti su 9, 24 tocchi) e correzioni
- Coppe aperte da Squadra: «indietro» diceva «Attributi» (il ritorno dello staff restava armato). Ora vale solo finché sei nello staff.
- Durante il salto il riquadro fisso «Salto in pausa» copriva la frase del fisioterapista: nel filo non c'è più, «Ferma il salto» sta nella barra.
- Il testo della scelta delle settimane è più corto e intero; «Ho risposto io» dice la domanda e la risposta.
- Notizie su due righe; niente «livello 1/3» su ciò che non hai comprato; COMPRA spento leggibile; tolto un punto orfano.
- Guardiano salto-2797: nuovo caso E sul tasto «indietro», verde e rosso eseguiti. Verdi anche filo-2794, profilo-2810, affari-2796, design-system.

## Dodicesima prova al buio (carriera nuova, testo normale) e Indietro del telefono (26/12)
- Prova: 6 compiti su 9 pieni, 3 a metà; menu 6,5 e 7. Corretti: pagine del trainer vuote in Primavera; la freccia del salto c'è dalla prima settimana (prima dopo due partite); le domande a cui risponde il salto non lampeggiano; il riepilogo dice domanda intera, risposta ed effetti; «all'81'» invece di «al 81'»; apertura di stagione, partita chiave e zona mista riscritte.
- Indietro del telefono (Antonio 26/12): la guardia di cronologia valeva solo nell'app Android, nel browser il primo Indietro usciva. Ora col filo vale ovunque, con sei voci (Chrome salta quelle aggiunte senza un tocco). Le schede hanno la strada fatta (`_strada2797`), qualunque riquadro fisso si chiude col suo tasto d'uscita, mai con uno che decide; in partita mette in pausa; da Adesso avvisa e poi esce.
- Interruttore per tutti: `ACCESO2794` in src/17 (oggi false). `?filo=0` torna alla vecchia. I guardiani vecchi restano sulla vecchia interfaccia (`installCdnRoutes`).
- Guardiano nuovo indietro-2797 (verde e rosso); verdi anche twa-120, indietro-1570, filo-2794, profilo-2810, squadra-2795, affari-2796, design-system, mappa-unica, test:logic; guida-2655 verde a filo acceso; otto salvataggi vecchi senza errori.

## Consegna del 26/12 (filo acceso per tutti)

- `ACCESO2794=true` (src/17): nuova interfaccia per tutti; ritirata `?filo=0` (o `cpm-filo`=0). Sul banco (`?cpmtest=1` e pagine servite da `lib/harness.mjs`) resta la vecchia, salvo `CPM_FILO=1` o `?filo=1`: i guardiani di prima giudicano le schermate di prima.
- Indietro del telefono dopo una partita: le funzioni del tasto Indietro erano cancellate allo smontaggio della scena 3D (src/12); ora sono esentate e l'esenzione e' controllata da `indietro-2797` (caso E).
- Tredicesima prova al buio (carriera nuova, 88 tocchi): 9 compiti su 10, facilita' 8, bellezza 7,5, uniformita' 7,5. Corretti: scelta del mister illeggibile, «Fallito · Troppo tardi» su tre righe, costo attaccato al testo, tasti diversi in Opzioni, salto di due aspetti, nomi tagliati in classifica, gol e assist nel dettaglio della settimana, consiglio gia' superato.
- Verdi su GitHub su 049b9f33: partita-vera, career-critical, save-compat, griglia-mobile, replay, memoria-275, indietro-2797, filo-2794, affari-2796, squadra-2795, profilo-2810, coerenza-2943, twa-120. Verdi in locale su cf6d154e: filo-2794, salto-2797, profilo-2810, design-system, mappa-unica, tema-unico, test:logic.
- Non girati: gate completo, treno grande. Rosso non spiegato: mister-578 (rosso anche sulla 738). avvio-233 rosso uguale su main.

## «Impulsi senza grafica» (Antonio, 26/12 13:19) e ultime emoji

- Causa: nel filo il velo delle finestre e' pieno (prima lasciava intravedere la Home): sopra un foglio corto restava mezza schermata vuota (misurato: fino al 44-50% dell'altezza).
- `Quadro2797` (src/17), montato da `Modal` e `BottomSheet`: un luogo disegnato nei colori del club (spogliatoio, stadio, campo, citta', ufficio, scelto dal testo) e chi ti parla in grande (compagno, mister, procuratore, presidente o tu). Il disegno e' nel codice: c'e' dal primo fotogramma, niente file da caricare. Sul telefono tutte le finestre del filo sono fogli in basso. Il volto piccolo in testata sparisce quando c'e' quello grande.
- Ritratti scontornati: tolta l'ombra grigia del fondo, spalle senza morsi, contorno morbido (guardati 40 volti).
- Guardiano `quadro-2797` (misura la foto: striscia vuota piu' alta sotto il 22%, subito e a finestra ferma): verde 20 finestre su 20 (massimo 6%), rosso `__CPM_NO_G2797Q` 16 finestre su 19 vuote.
- Emoji: tolte da sipari, tabellone LED, cartelli, logo della Home, avviso «Grafica 3D». Nessuna in partita e dopo partita. `coerenza-2943` legge anche le scritte fatte a mano nel codice.
- Scene 3D nel filo, guardate coi modelli accesi: ufficio del mister, conferenza e zona mista arrivano come prima; la finestra senza scena e' quella che resta dopo «Salta» (la sonda lo aveva premuto).
- Non girati: gate completo, partita-vera.

## Seguito: scene della coppa e attese (nota del giocatore di prova, 7.999.742)
Vigilia della finale, fine della coppa (vinta e persa) e stesse scene della Nazionale: il luogo disegnato (`sfondo2797`, src/17) fa da fondo, le parole stanno sotto, la striscia
ULTIM'ORA parte gia' scritta. Attese delle scene 3D e «Si entra in campo»: stesso fondo (`_attesa2797`, src/11; `data-luo2797` sul Velo dice il luogo), scritte in basso.
Guardiano `quadro-2797` esteso: 32 schermate, vuoto massimo sotto il 22%; rosso 29 su 32. Non girati: gate completo, partita-vera, career-critical.
