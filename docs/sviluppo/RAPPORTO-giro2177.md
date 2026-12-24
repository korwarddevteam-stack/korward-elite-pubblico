# Giro 2177 / PO-2404 — Punizione conquistata: il pallone non sta più al viso

Voce nuova: nella scena «Subisce il fallo» il pallone sembrava attaccato alla faccia dell'eroe mentre si rialzava.

- **Misura** (gi150 riuscita, corpi accesi): pallone fermo e sospeso a 0,42 (a terra è 0,22) per tutta la caduta; testa a 0,38-0,44 u mentre l'eroe si rialza. Non era solo prospettiva. La testa non lo attraversava.
- **Correzione** (src/12, ultima scrittura del fotogramma): dal tocco il pallone scende sull'erba e rotola fino a 2,1 u dall'eroe; lo riprende quando l'eroe in piedi ci arriva sopra, senza scatti.
- **Dopo**: altezza massima 0,22, testa mai sotto 1,2 u, passo massimo per fotogramma 0,32 u come prima.
- Ombra e alone seguono il pallone (prima stesura: restavano sul punto di prima; ora il guardiano li misura).
- **Rosso** `__CPM_NO_G2177`; guardiano `npm run pallone-terra-2177`.
- **Controllo `occasione-2082`**: usciva rosso a macchina carica perché l'avversario provocato, se in quel fotogramma nessuno era disegnato, non veniva più scelto. Ora riprova al fotogramma dopo e si ferma più al centro. Solo codice di collaudo; soglie invariate. Verde 4 su 4, tre sotto carico.
- **Girati e verdi**: pallone-terra-2177, fallo-preso-2136, cross-piazzato-2137, occasione-2082, palo-2135, finale-1801, fallo-631, caduta-972, tocco-670, vista-compagno-2083, test:logic, mappa-unica. Gate completo non girato (lo copre il treno).
