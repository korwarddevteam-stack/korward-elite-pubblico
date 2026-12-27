# Giro 3161 · PO-3388 · Controlli rossi già sulla versione online

Giro di collaudo: dieci controlli di corpi e volti rossi anche su main 760. Uno nascondeva un difetto vero, gli altri erano rimasti indietro rispetto al gioco.

**Difetto vero, corretto: il polso del giornalista in zona mista** (`zona-mista-2048`). Dal giro 2977 l'omero è lungo 1,3 volte. Con la mano alla distanza di prima il gomito si chiudeva (da 136-140 a 109-113 gradi) e il polso si piegava di 40-41 gradi (tetto 35, prima 27). Ora la mano sta 5,8 cm più avanti e 2 più giù, il giornalista altrettanto più indietro: polso 30 gradi, gomito 135-138. Solo `src/16`, due costanti. Rosso `__CPM_NO_G3161`: polso 41. La fascia dell'omero del controllo passa da 0,10-0,13 a 0,135-0,16 della statura (misurato 0,147, voluto dal 2977; col 2977 spento 0,113).

**Controlli riparati**
- `stemma-1992`: a dettaglio pieno è rimasto solo l'eroe (3 corpi, non giudicato). Misura anche le maglie medie: 18 corpi, errore 0,136 contro 0,294 del rosso. Soglie non toccate.
- `bordocampo-1173`: la fascia «prato» comprendeva le scarpe bianche e nere del mister, uguali nei due bracci. Ora legge solo l'erba: 6,67 contro 2,70 (x2,5, soglia x2 non toccata).
- `volti-1073`: la parata si vela sempre, il conto era zero in ogni braccio. Il caso protetto si provoca con una scena senza volti: verde 301 salti e 0 visite in 5 s, rosso 300 visite e 0 salti.
- `mani-1747`: il giro 2113 ha rifatto le braccia dei modelli (1188 triangoli il corpo leggero, giunta 4,7 mm). Il tetto dei triangoli passa da 720 a 1250; la giunta si giudica per quanto si vede: 0,41 punti dello schermo, tetto 1 (e mai oltre 6 mm).

**Verdi senza toccarli:** colletto-1817, collo-luce-1994, macchie-1230, corpi-1229 (è un controllo a rovescio: la parola ROSSO che stampa è l'esito atteso).

**Girati:** i controlli qui sopra, verde e rosso; zona-mista-2041, viso-zona-2665, testa-scatti-3148, mappa-unica, check-src.
**Resta rosso:** `mister-578` (scheda della scelta in partita, non è di quest'area): il gioco passa a 412 e 360 punti, ma il braccio rosso non fa più ricomparire la frase doppia nella cronaca, quindi il controllo è cieco. `mani-1747` rosso è uscito «non giudicato» una volta con altre due prove insieme (corpi non pronti), confermato da solo.
**Non girati:** gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria.
