# Giro 2719: su cross e calcio d'angolo si vedono subito l'eroe e chi batte

Voce nuova (PO-2946): nella presentazione di teste e volée la camera sta gia' dietro l'eroe, rivolta verso il pallone che arriva.

- **Sintomo** (segnalato dalla caccia al pallone; rifatto su partite vere semi 701 hl 1, 702 hl 5, 708 hl 6): per circa 2,4 s eroe piccolo sul bordo, pallone e battitore fuori quadro, al centro prato vuoto; poi un nero e la camera cambiava lato.
- **Causa**: il controcampo «eroe e pallone insieme» (96D3) valeva solo dopo la scelta. Prima restava la regia larga verso la porta, a 14 u d'altezza.
- **Correzione**: src/12, blocco 96D3: negli highlights normali, con tiro o testa e pallone oltre 16 u, il controcampo parte dalla presentazione. Quando il pallone va d'un colpo al suo posto la camera va con lui (dal punto vecchio attraversava l'eroe, seme 702); mentre il pallone aspetta il nero resta la regia di prima. Nessun primo piano nuovo, durata invariata. Nei momenti che contano resta l'apertura del giro 1976.
- **Misura** (seme 702 hl 5): fotogrammi della presentazione con eroe leggibile e pallone nel quadro 0 -> 1,00; eroe alto da 0,06 a 0,15 del quadro.
- **Limite**: se il pallone finisce ai piedi dell'eroe (seme 705 hl 5) la presentazione resta quella larga di prima, dopo uno sguardo piu' vicino di mezzo secondo chiuso dal nero.
- **Guardiano**: `npm run attesa-testa-2719`; rosso `__CPM_NO_G2719`.
- Rifatti e verdi: testa-lontana-2639, giro-cross-2277, spalle-tiro-2114, apertura-1976, apertura-libera-2368, velo-nero-2372, ritmo-1979, mezza-via-2178, mappa-unica. Non girato: gate completo (lo fa il treno).
