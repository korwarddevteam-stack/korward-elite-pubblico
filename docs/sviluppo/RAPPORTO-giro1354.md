# Giro 1354 · PO-1581 — cronaca della partita e storici di fine stagione contro i fatti

Richiesta (coordinatore 22/12): «Poi avanti con la cronaca della partita e gli storici di fine stagione, stesso metodo»
(giro 1351: si confrontano i testi delle partite e delle carriere vere con i fatti e si correggono solo le frasi che
li contraddicono e che si riproducono; niente testi o funzioni nuove).

## Cronaca della partita: nessuna contraddizione trovata
Sonda `tests/visual/misura-cronaca-1354.mjs`: partite vere del provino con la giocata automatica e la partita ferma
sulla scheda come nel gioco vero. Ogni riga che entra nel banner porta il minuto e il punteggio del momento.
6 partite (2 + 4), circa 680 righe, finali 3-0, 1-1, 1-0, 2-1, 5-1, 3-1, 0 errori di pagina.
Cosa ho controllato:
- le righe dei gol contro i cambi del tabellone;
- le frasi su vantaggio, pari, sotto e finale contro il punteggio del momento;
- le espulsioni contro il tabellino;
- i bilanci delle scelte del mister («5 minuti bloccati», «concessi 6 tiri fino al 78'», «ha pagato: gol nei 6 minuti») contro i tiri raccontati;
- la coerenza interna del tabellino (tiri in porta = gol + parate avversarie);
- i minuti fuori ordine.
Tutto torna. Nella prima corsa, col cronometro libero, i minuti uscivano fuori ordine. Era la sonda: con la partita
ferma sulla scheda spariscono.
Le righe statiche di `BG_MATCH` con frasi sul punteggio («deve sbloccarla» senza condizione) non escono più nel gioco
col motore del possesso: in 6 partite non ne è uscita nessuna. Non le ho toccate.
Voce nuova (non una contraddizione): il tabellino conta le ammonizioni del motore (1-4 per squadra), ma la cronaca
non ne racconta nessuna. L'icona 🟡 è usata per i falli.

## Storici di fine stagione: 2 frasi corrette
Fonti:
- le 2 carriere da 10 stagioni del giro 1353 (schermata premi + premi veri in `lastAwards`);
- 1 carriera da 5 stagioni con il bilancio (`misura-carriera-1353.mjs` con il nuovo `BIL=1`).

1. **Galà: «Stasera 4 premi · 1 è per te» con l'eroe solo 2° nell'MVP.** La testata contava i podi in cui compariva
   l'eroe, non i premi vinti. È successo in 4 stagioni su 20 (a8, a10, b9, b10). Ora conta solo i premi in cui l'eroe
   è primo (src/16, testata `gala51`).
2. **Presidente: «Qualche numero personale non è arrivato» con i numeri personali fatti.** Stagione 3 vera: 16/15 gol
   e 10/9 assist, mancato solo «Finisci nei primi 6» (7a, Conference). Per le righe «europe» ora conta l'esito dei soli
   obiettivi personali (tutti tranne `standing`). La classifica l'ha già giudicata il risultato. Con un obiettivo
   personale mancato la frase c'è ancora.

Guardiano `npm run fine-stagione-1354`. Monta `SeasonAwardsScreen` e `SeasonEndScreen` con i dati di quelle stagioni
vere (`fixtures/gala-1354.json`, `fixtures/presidente-1354.json`). Sei bracci, verdi tutti:
- A: 2° posto, niente «per te»;
- B: 1° posto, «1 è per te»;
- C: rosso `__CPM_NO_G1354`, torna «1 è per te»;
- D: presidente senza rimprovero;
- E: 12/15 gol, il rimprovero c'è;
- F: rosso, torna il rimprovero.

Lasciate com'erano (non contraddicono un fatto):
- «Ci siamo salvati» a metà classifica bassa (10° di 18), una lettura possibile;
- pari merito al capocannoniere risolti senza l'eroe.

## Controlli
- Verdi: fine-stagione-1354, gala, podio-260, giovane-anno, retire-announce, test:logic, save-compat (15/15).
- gala-1029 rosso anche su HEAD senza questa modifica (ombre del palco 3D, `n:0`): esisteva già, non c'entra.
- Non girati: gate completo, partita-vera (nessun cambio al motore o alla partita).
