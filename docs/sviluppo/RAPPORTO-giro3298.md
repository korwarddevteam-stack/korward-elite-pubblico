# Giro 3298 · PO-3525 — La finta scelta si vede, e chi toglie il pallone ci arriva

**Richiesta.** Tre rossi sull'eroe segnalati dal coordinatore: `dribbling-226` (finta nel vuoto; gi110 senza finta), `piede-598` (gi158), `camera-252` (braccio rosso cieco).

**Difetti e cause.**
1. *Il velo prima del tiro non si vedeva* (gi110 az. 0 e 2, riuscito e fallito, tutte le esecuzioni). Regressione del giro 3254: saltando lo scambio col compagno (e, coi compagni lontani, gia' dal 2542) si buttava tutta la costruzione, tratto di finta compreso; partiva un calcio secco.
2. *Dribbling perso, contrasto nel vuoto.* Se nessuno sta davanti all'eroe chi lo chiude parte da oltre 20 u; dopo 1,3 s il contrasto partiva comunque, da 12 u (visto su gi30 a macchina carica).
3. *Scivolata di gi158*: difetto della prova. Al banco l'intercettore parte da 25 u; dal giro 2430 corre solo dal calcio in poi. Nelle partite vere con passaggio perso parte da 2,6 e 3,5 u (due casi su tre partite, semi 465-467).
4. *camera-252*: la camera del tiro (96D3) copre il vecchio salto; la prova leggeva solo il punto finale.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3298`). Lo scambio si salta ma il tratto di finta resta, portato dov'e' l'eroe · la finta aspetta il difensore quando la sua messa a posto e' in attesa (al massimo 0,8 s; difesa preventiva: in queste misure non e' mai scattata) · la corsa a chiudere continua fino a 2,4 s se l'uomo e' ancora oltre 3,5 u. `piede-598`: braccio 607 col giro 2430 spento in entrambi i bracci. `camera-252`: legge anche il bersaglio della regia, col 96D3 spento nel rosso e in una pagina verde. Soglie invariate.

**Misura.** Velo: 0 → 12-17 fotogrammi di finta. Contrasto con tutti gli avversari a 24 u: 12,3 → 3,0 u. camera-252: verde 3,1 u, rosso 25,9 u.

**Guardiano.** `finta-resta-3298` (verde + rosso, circa 1 minuto).

**Verdi.** Sul ramo unito alla 7.999.783: finta-resta-3298, tiro-diretto-2542, passaggio-piedi-3253, dribbling-suo-3294, guardia-contrasto-3297, camera-252, piede-598 (solo il braccio verde607), uno-due-1566, test:logic, mappa-unica. dribbling-perso-3251: 1 rosso su 3 (gi30, pallone a 9,6 u/s contro il limite di 9, con altre prove in corso), verde nelle due ripetizioni da solo. dribbling-226: prima dell'unione, solo sulle azioni toccate.

**Non riprodotto.** Finta nel vuoto su gi21 e gi3: 9 prove su 9 a posto, anche a macchina carica (1,0-2,0 u). gi110 fallito: una volta su tre il pallone murato resta vicino all'eroe a fine scena.

**Non girati.** Gate completo, partita-vera, mappa intera, dribbling-226 intero.
