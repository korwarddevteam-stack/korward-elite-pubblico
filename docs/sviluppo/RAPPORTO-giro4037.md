# Giro 4037 · PO-4264 — La pre-partita nuova
Antonio, 31/12: «è quella che è rimasta un po' indietro di tutte… molto sempliciotta» e «si deve entrare proprio nell'atmosfera della partita, statistiche, chi incontri, curiosità, suspense». Approvata sulla scheda alle 17:17.

**Cosa vede il giocatore.** Il suo volto contro quello dell'avversario che conta (chi ritrova per primo, altrimenti il loro attaccante più forte), stadio nei due colori, stemmi e forma delle ultime 5, una sola storia come titolo, tre numeri veri, il resto di «chi ritrovi», il mister, i tasti. Nessun passaggio e nessuna scena 3D in più.

**Come funziona (src/13).** `storia4037(p,opp,ctx,o)` è pura e sceglie la storia con la priorità più alta; una storia nuova si aggiunge con `add(priorità,chiave,titolo,riga)`. `faccia4037` sceglie il volto. `Vigilia4037` disegna; se non ci sta toglie una cosa alla volta (`liv` 0-9), mai i tasti né il titolo. Vale per club, coppe, Europa e Nazionale, solo con l'interfaccia nuova; provini e interfaccia vecchia invariati. Nessun campo nuovo nei salvataggi.

**Controlli.** `npm run prepartita-4037`: verde su 12 casi (412x915, 360x640, testo +30 %, PC), rosso `__CPM_NO_G4037` cade. Verdi anche ritrovi-4027 (adattato: il primo ritrovato è il volto grande), mappa-unica, design-system, coerenza-2943, salienti-2987, tocco-doppio-2985 (braccio rosso ripetuto una volta: 384x758 non giudicato al primo giro), fascia-3194, conferma-simula-naz, test:logic.
`volti-crea-3758` è rosso («numeri leggibili sulle maglie, 0 su 0») ma lo è anche su main 840: non viene da qui.
**Non girati:** gate completo, sentinelle, treno grande.
