# Giro 1703 · PO-1930 · La camera chiude sul tiro dell'eroe

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Misura prima** (`film-1700.mjs`, 412 px, corpi accesi, notte): durante il volo la porta era larga 0,44 del quadro e l'eroe alto 0,13-0,15, con mezzo
schermo di prato vuoto sotto. Nel tiro da vicino (seme 2, highlight 5) la regia tagliava un palo in 11 fotogrammi su 13.

**Cosa cambia** (src/12, rosso `__CPM_NO_G1703`): dal calcio al primo piano il fotogramma disegnato chiude sul riquadro {eroe · pallone · porta}, fino a 2,2 volte;
se la regia ne lascia fuori uno ricentra e allarga fino a 1,4. Freccia e targhette spente. La camera della regia non si sposta (come 96a e 948). Vale per ogni
esito, quindi non anticipa come va a finire.

**Misura dopo**: gol porta 0,73, eroe 0,23 · tiro fallito 0,70 e 0,23 · tiro da vicino 0 fotogrammi con qualcosa fuori (prima 11).

**Guardiano** `npm run volo-1703` (verde + rosso, 5 minuti). Nessuna passata di disegno in piu'.
Trappole: `ballArcIsBG` resta vero dalla cronaca di prima anche sui tiri dell'eroe; quando si apre il riquadro dell'esito la tela sale del 18% dello schermo.
