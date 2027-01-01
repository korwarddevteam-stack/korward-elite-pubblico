# Giro 4037 · PO-4264 — La pre-partita nuova
Antonio, 31/12: «è quella che è rimasta un po' indietro di tutte… molto sempliciotta» e «si deve entrare proprio nell'atmosfera della partita, statistiche, chi incontri, curiosità, suspense». Approvata sulla scheda alle 17:17.

**Cosa vede il giocatore.** Il suo volto contro quello dell'avversario che conta (chi ritrova per primo, altrimenti il loro attaccante più forte), stadio nei due colori, stemmi e forma delle ultime 5, una sola storia come titolo, tre numeri veri, il resto di «chi ritrovi», il mister, i tasti. Nessun passaggio e nessuna scena 3D in più.

**Come funziona (src/13).** `storia4037(p,opp,ctx,o)` è pura e sceglie la storia con la priorità più alta; una storia nuova si aggiunge con `add(priorità,chiave,titolo,riga)`. `faccia4037` sceglie il volto. `Vigilia4037` disegna; se non ci sta toglie una cosa alla volta (`liv` 0-9), mai i tasti né il titolo. Vale per club, coppe, Europa e Nazionale, solo con l'interfaccia nuova; provini e interfaccia vecchia invariati. Nessun campo nuovo nei salvataggi.

**Controlli.** `npm run prepartita-4037`: verde su 12 casi (412x915, 360x640, testo +30 %, PC), rosso `__CPM_NO_G4037` cade. Verdi anche ritrovi-4027 (adattato: il primo ritrovato è il volto grande), mappa-unica, design-system, coerenza-2943, salienti-2987, tocco-doppio-2985 (braccio rosso ripetuto una volta: 384x758 non giudicato al primo giro), fascia-3194, conferma-simula-naz, test:logic.
`volti-crea-3758` è rosso («numeri leggibili sulle maglie, 0 su 0») ma lo è anche su main 840: non viene da qui.
**Non girati:** gate completo, sentinelle, treno grande.

## Aggiunta del 31/12 sera: il volto dell'avversario
- **Corretto:** il volto grande poteva essere di un attaccante diverso da quello che le formazioni mostrano un tocco dopo (Giappone: Tanaka qui, Inoue lì). Ora è lo stesso, preso dalla stessa rosa (`rosaAvv4037`); `prepartita-4037` lo controlla su girone, Senegal, Europa e derby. Le parole del mister cominciano con la maiuscola.
- **Difetti di tutto il gioco, non toccati:** 1) `voltoId23` (src/01) sceglie il volto dal solo nome: la nazionalità non conta (Inoue ha i capelli rossi, Nwosu del Senegal è chiaro). 2) Le formazioni cercano gli avversari nel gruppo «avversario», mentre campo 3D (letto nel codice), «chi ritrovi» e questa schermata usano «giocatore»: lo stesso avversario ha due volti. 3) Il catalogo (930 calciatori) è diviso solo per carnagione: 224 scura, 244 ambrata, 229 olivastra, 233 chiara; nessuna voce per tratti asiatici.

## Aggiunta del 31/12, ore 21:50: «Analisi pre-partita» non e' un vicolo cieco
- La foto di Antonio delle 21:35 non e' la pre-partita vecchia: e' «Analisi pre-partita» (`ScoutReportScreen`), aperta da «Studia l'avversario». Misurato sulla 842 con Manchester Rovers contro FC Merseyside alla prima giornata: la pre-partita e' quella nuova (derby).
- L'unico tasto diceva «Entra in campo» ma tornava alla pre-partita. Ora: freccia «Indietro» in alto e «Torna alla partita» in fondo. La freccia del telefono la fa il ramo claude/project-thread-2gh1mj.
- I testi della pre-partita nuova mancavano in inglese: ora ci sono (`tools/lingua/diz/zz-prepartita-4037.json`).
