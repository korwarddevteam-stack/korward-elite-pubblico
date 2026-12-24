# Giri 1701 e 1702 · PO-1928 / PO-1929 · Il momento del gol

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Prima** (partita vera filmata a passo fisso, 412 px, corpi accesi): il pallone rallentava sulla linea e si fermava a x 49,03, prima della rete (49,4); la rete
scivolava indietro come una tavola, e nella ripresa non si muoveva affatto (lo stadio gira di 180 gradi: si gonfiava la rete dell'altra porta). Un velo bianco a
tutto schermo e una luce ambra sul prato (2,8) coprivano proprio quel momento. Scia: 14 palline in fila. Calcio: un anello grigio.

**1701** (rosso `__CPM_NO_G1701`, src/11 e src/12): il pallone entra con la velocita' del tiro, spinge la rete fino a 49,95 e ricade in porta; la rete si piega dove
arriva il pallone (0,52 u) e ondeggia per 2,2 s, in entrambi i tempi. Scia a nastro che si assottiglia (1 disegno al posto di 15). Al calcio da terra partono ciuffi
d'erba (48 lame, 1 disegno); l'anello grigio non c'e' piu'.

**1702** (rosso `__CPM_NO_G1702`, src/12 e src/15): niente velo bianco sul gol, luce sul prato 0,35; 420 lampi di telefoni presi dai posti veri della folla (1 disegno,
animati dalla scheda grafica) e 110 coriandoli di carta nei colori della squadra attorno all'eroe (1 disegno). Con l'opzione «riduci movimento» niente lampi.

**Guardiano** `npm run gol-1701` (un gol per tempo, verde + rosso, 4 minuti). Ritoccato `esultanza-656`: dal giro 1700 il primo piano resta fino allo stacco, quindi la
dissolvenza di ritorno non deve finire. Costo: +3 disegni solo dopo il gol, -14 durante l'azione. Fluidita' sul telefono vero non misurabile dal banco.
