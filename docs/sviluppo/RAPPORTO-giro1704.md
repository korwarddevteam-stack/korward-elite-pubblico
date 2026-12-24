# Giro 1704 · PO-1931 · Grafica TV del gol

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Prima**: la scritta GOOOOL! stava in mezzo allo schermo, sul giocatore, con una seconda etichetta «GOL!» sopra la testa (due annunci dello stesso gol).

**Cosa cambia** (src/15, `GraficaGol1704`, rosso `__CPM_NO_G1704`): una fascia sola, da regia sportiva, appoggiata sopra il riquadro dell'esito: stemma, GOOOOL!,
punteggio e minuto, sotto marcatore e assist sul colore della squadra (testo chiaro o scuro secondo il contrasto). Entra di lato con un riflesso ed esce da sola.
Le durate non cambiano.

**Guardiano** `npm run grafica-gol-1704`: 412x915 e 360x640, niente al centro del campo, contrasto minimo 4,83, un annuncio solo; il rosso cade.
