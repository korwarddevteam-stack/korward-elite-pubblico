# Rapporto giro 3274 (PO-3501) — compagni ed ex convocati raccontati con i volti

Richiesta di Antonio (27/12): «le convocazioni dei compagni ed ex compagni di squadra deve essere più carina», «non una scritta buttata l'». Ok di Antonio sulle foto: «Vanno bene» (27/12 21:01Z).

Base: logica dei giri 3243/3244 (ramo claude/project-thread-asv44m). Questo giro aggiunge solo la presentazione.

## Cosa vede il giocatore
- **Ritrovo in Nazionale** (`Ritrovo3243`, src/17): la prima volta che ritrovi un compagno o un ex compagno, prima della partita compare una schermata con i volti veri, lo stemma del club che avete in comune e una riga di storia («Con te al X da N stagioni», «Una stagione insieme al X»). Tasto «Al raduno». Al massimo 3 persone. Le volte successive c'è solo l'avviso.
- **Prima convocazione e fasi finali** (`Convocati2461`): un passaggio «Facce conosciute» in più dentro la scena.
- **Acquisto di un ex compagno** (`Arrivo3244`): schermata con volto e storia. Il titolo è «Ritrovi X» con tasto «Benvenuto»; «Torna X» / «Bentornato» solo se aveva già giocato nel tuo club. La schermata aspetta che le altre finestre di inizio stagione siano chiuse.
- **Diario**: la voce diventa una card con volti, stemmi e storia (`Card3243`), anche nel passo mercato.

## Dati
Campo pigro `ritrovi3243` (ultimi 60 nomi già ritrovati), nessun bump SAVE.

## Rosso
`window.__CPM_NO_G3243V` rimette la scritta e l'avviso di prima.

## Controlli sul banco (27/12)
compagni-nazionale-3243 verde + rosso che cade · design-system OK · test:logic · save-compat 15/15 · career-critical verde.
Non girati: gate completo, griglia-mobile, coerenza-2943, partita-vera.
Sonda foto: `tests/visual/foto-3243.mjs` (`CPM_CHE=ABCE node foto-3243.mjs 360|412 [grande]`, con `__CPM_G2794=1`).

Numeri: giri 3274-3278 / PO-3501-3505, usato 3274 / PO-3501.
