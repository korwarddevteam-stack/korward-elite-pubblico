# Giro 2527 / PO-2754 — finestre fino a terra nella città dietro gli spalti

**Visto** dalle telecamere vere dell'ingresso in campo (384×758): i palazzi in primo piano avevano finestre solo in alto, sotto restava un muro cieco.
**Causa:** in partita la città è alzata sopra le tribune, quindi si vede la parte bassa delle case che nella parata resta nascosta; `_casa2508` disegnava finestre solo per l'altezza nominale.
**Correzione:** campo `giu` (gradi di finestre in più) passato solo dal fondale dello stadio (src/12); parata e pullman restano identici. Spento con `__CPM_NO_G2527`.
**Misura** (riquadri 12×12 px senza finestre): Salerno giorno 15,8% → 0%, Salerno notte 24,8% → 4,2%, Roma 11,3% → 1,5%. Disegno +20-50 ms una volta sola all'apertura; zero triangoli in più.
**Guardiano:** `npm run citta-finestre-2527` (verde e rosso).
**Controlli:** verdi mappa-unica, test:logic, citta-stadio-2526, stadi-1239, campagna-notte-2480, save-compat, budget-1631 notte e pioggia; giorno rosso una volta sui soli tempi (jsP90 125,2 contro 109,2) e verde alla ripetizione (81,5). Rosso `citta-2508` sul disegno degli autografi (0,5 contro 0,4 ms, scena non toccata). Non girati: sentinelle, gate completo, telefono vero.
Foto della tela prima e dopo: `foto-giro2527/salerno-prima-dopo.jpg`.

Dopo l'unione con la 7.999.712: test:logic, mappa-unica, citta-finestre-2527 e citta-stadio-2526 verdi. budget-1631 di giorno rosso una volta sul solo jsP90 (111,6 contro 109,2); a bracci alternati main 712 da solo sfora due volte su due (109,5 e 110,5), questo ramo 93,9 senza sfori: oscillazione del banco, non un peso in piu'. Notte e pioggia non rifatte dopo l'unione.
