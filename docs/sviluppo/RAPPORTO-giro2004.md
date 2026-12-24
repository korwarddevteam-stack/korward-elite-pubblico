# Giri 2004-2005 (PO-2231, PO-2232) — frasi fisse della partita e italiano

Mandato del coordinatore 24/12 13:39: frasi uguali fra una gara e le tre dopo, stagione vera contro i fatti, italiano.

## Giro 2004 · PO-2231 — frasi fisse di ogni partita
Su 10 partite vere (`misura-cronaca-1354`) intervallo («Duplice fischio…»), cambio campo e apertura della telecronaca erano identici
in 10 gare su 10. Ora quattro forme ciascuna, scelte dal seme della partita (stessa partita = stessa riga; le due righe
dell'intervallo vanno in coppia). Rosso `__CPM_NO_G2004`. Rigiocate le 10 partite: tre forme dell'intervallo diverse, ripetizioni
nella stessa gara 119 → 107 (minimo 25 minuti). Le frasi dei fatti frequenti (palla fuori, intercetto) tornano ancora fra una gara e
l'altra: capitano circa 10 volte a partita e hanno 7 forme. Guardiano: braccio intervallo in `cronaca-2003`.

## Stagione vera (solo misura)
Due stagioni intere (FC Felsineo e FC Hispalense, `misura-racconti-1480`) lette con `misura-ripetizioni-1981` e controlli su
classifica, infortunio, squalifica, ruolo e risultato: nessuna frase contraria ai fatti, nessuna ripetizione ravvicinata fuori dalle
etichette dell'interfaccia. Il secondo avviso «Coppa delle Nazioni» nella stessa settimana è la riproposizione voluta del giro 26
(un Modal lo aveva coperto). Nota: con NAZ la sonda vuole il nome della nazione, non la bandiera.

## Giro 2005 · PO-2232 — italiano
- «hai dato la tua parola a Al Lungàn» / «Niente promesse a Al Lungàn» → «ad» (aiutante `adA2005`, src/17).
- Convocazione del CT: «ti convoca (null) per l'amichevole con Belgio» quando il CT non ha la lista → niente parentesi e «con il Belgio».
- Titolo di giornale sul pareggio della Nazionale: «finisce 1-1 con Svezia» → «con la Svezia».
- `lib/lingua-1426.mjs`: regole nuove «a davanti a A» e «con» + nazione senza articolo (lingua-1426 verde, il rosso resta 35).
Guardiano `npm run testi-2005` (aiutanti veri nel gioco, regole nuove, statico), rosso `__CPM_NO_G2005`.

Controlli verdi: cronaca-2003, testi-2005, lingua-1426, testi-1665, test:logic, save-compat, fine-2002, match-sequence.
