# Giro 3377 (PO-3604): il tocco di un compagno vicino non è un campanile

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili» e «la preparazione dei gesti in generale».

**Difetto misurato** (partita vera, seme 481 hl 6, «Controllo e tiro fermo»). Il compagno che dà il pallone è a 4,6 u dall'eroe: il pallone saliva da terra a 5,1 u e ricadeva in circa 0,7 s.

**Causa.** Il volo del cross d'origine (`orig26`, src/12) aveva la stessa altezza, 4,2 u, a qualunque distanza.

**Correzione.** L'altezza segue la distanza: 0,5 u più 0,185 per unità, fino ai 4,2 di prima da 20 u in su. Durate, esiti e logica invariati. Rosso `__CPM_NO_G3377`.

**Misura dopo.** 2,75 u da vicino. Il cross da 24 u (seme 478 hl 6) resta a 5,5.

**Guardiano** `npm run campanile-vicino-3377` (verde, rosso e cross lungo, circa 1 minuto).

**Verdi:** campanile-vicino-3377, pallone-scende-3376, pallone-testa-3292, stacco-testa-3201, frustata-testa-3296, molla-testa-3346, testa-consegna-1282, volee-cade-2539 (rosso una volta sotto carico su gi9, poi verde due volte; la traiettoria di gi9 è identica col giro spento), test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera.
