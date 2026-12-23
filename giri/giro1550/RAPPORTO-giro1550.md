# Giro 1550 · PO-1777 — «Ingresso in campo» non risponde se lo tocchi appena si aprono le Formazioni

Voce nuova: partite intere giocate toccando i tasti come un giocatore (CPU x4, testo al 130%, percorso vero
`__CPM_COMEVERO703`), il primo difetto riprodotto.

## Come ho giocato
Tre partite intere sul banco, 412x915 (due) e 360x640, CPU rallentata x4, testo grande al 130%, tocchi veri
(touchscreen) dalla Home al fischio finale e ritorno: pre-partita, Formazioni, ingresso, highlight con le scelte,
tabellino, pagelle, classifica, ritorno alla Home.
- Nessun tocco perso, nessun tasto coperto per errore (controllo con `elementFromPoint` sul centro di ogni tasto
  visibile), nessun errore in console.
- Scelte degli highlight: risposta in 0,4-0,7 s.
- La finestra della scelta del mister copre i comandi per disegno (è un riquadro modale): non è un difetto.
- Non viste in queste tre partite: schermata dell'intervallo e cambi. Restano per i giri 1551-1554.

## Difetto riprodotto
Toccando «Ingresso in campo» entro ~1 s dall'apertura delle Formazioni il tocco aspetta **2,4-3,0 s** prima di
essere elaborato (Event Timing, `processingStart - startTime`, 2 pagine su 4 col codice di prima).

Causa misurata col profilo CPU: la preparazione del primo corpo della formazione (`_mk720` dentro il generatore
`_lineupGen720`, src/12) era un pezzo solo, e quasi tutto il pezzo era `_mkGestures` (gesti del corpo: sterzata,
esultanze, posa a terra, suola), ~2,2 s a CPU x4. Il generatore delle formazioni non poteva fermarsi dentro.

## Correzione
`_mkGestures` diventa il generatore `_mkGesturesG1550` (src/12) con un `yield` fra un'istruzione e l'altra: stesse
istruzioni, stesso ordine, stessi dati. `_mk720` lo percorre con `yield*`, così il generatore delle formazioni
(che già si ferma ogni ~100 ms, giro 1464) può cedere il filo al tocco. Tutti gli altri chiamanti usano
`_mkGestures`, che ora percorre il generatore fino in fondo in un colpo: per loro non cambia niente.
Rosso `__CPM_NO_G1550` = gesti in un colpo come prima.

## Misure (banco, Chrome del banco, CPU x4, testo 130%)
| | pezzo «formazione» più lungo | buco più lungo fra fotogrammi sulle Formazioni | attesa del tocco su Ingresso |
|---|---|---|---|
| prima (rosso) | 2036-2574 ms | 2,9-3,5 s | 75 / 2964 / 118 / 226 ms |
| dopo (verde) | 368-513 ms | 1,1-2,6 s | 246 / 277 / 1321 / 194 ms |

Impronta dei gesti dei 22 corpi + arbitro (nomi, durate, tracce e campioni dei valori delle clip): **identica**
fra verde e rosso (7ed599e0 su 4 pagine).

Resta (non toccato, dichiarato): il buco di 1,1-2,6 s che rimane sulle Formazioni non viene dalla formazione. Il
profilo lo attribuisce a (1) `getImageData` sulle trame delle maglie (~670 ms, attesa della grafica simulata del banco:
non confermato sul telefono) e (2) `_buildAvatars907`, la costruzione dei corpi al caricamento del modello, che
chiama gli stessi gesti in un colpo (600-670 ms per compito, perché le clip derivate si calcolano la prima volta).
Spezzare (2) vuol dire rendere asincrona la nascita dei corpi in partita: è un cambio più grande, da fare in un giro
suo se serve.

## Guardiano
`npm run ingresso-1550` (riga della MAPPA di src/12 + riga sua): per pagina, pezzo «formazione» più lungo dopo
l'apertura delle Formazioni e impronta dei gesti. Verde < 1000 ms, rosso (`__CPM_NO_G1550`) > 1000 ms, impronta
unica. Prova: verde 401 / 368 ms, rosso 2184 / 2106 ms, impronta 7ed599e0 in tutte e quattro le pagine.

## Altri guardiani
- avvio-1464 verde · suola-1415 verde (rapporto 0,62, rosso 0,93 come atteso) · test:logic 81/81 · mappa-unica verde.
- avvio-1467: ROSSO anche col mio cambio spento (attesa verde 1,27 volte il rosso, tetto 1,25). Rifatto due volte
  per braccio: col cambio 14,3 e 12,2 s (rapporti 1,37 e 1,11), senza 12,1 e 12,9 s (rapporti 1,27 e 1,11). Il
  guardiano è al limite già sulla base (nota del giro 1467: «158 attesa +24%, limite 1,25»); il mio cambio non
  allunga l'attesa.
- Non girati: validate-situations, partita-vera (nessuna logica di partita cambiata: solo l'ordine nel tempo della
  preparazione).

Non confermato sul telefono.
