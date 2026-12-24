# Giro 1709 · PO-1936 · La nostra rete si muove sul gol subito

Voce nuova: seguito dei giri 1701 e 1708 (Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW»).

**Prima** (4 scene misurate a passo fisso, corpi accesi, 412 px): sul gol subito il pallone frenava sulla linea e si fermava a x -49,15; la rete di fondo sta a -49,4 e
restava immobile. Col giro 1708 la camera adesso inquadra proprio quel punto.

**Dopo** (rosso `__CPM_NO_G1709`, src/12): lo stesso calcolo del 1701 vale per i due lati. Il pallone spinge la rete (fondo -49,5 / -50,0), la rete si piega di 0,18-0,57 u
e ondeggia, il pallone ricade in porta. Sui palloni lenti la velocita' minima e' 8 u/s. La rete si sceglie a ogni gol, e quella del gol prima torna a riposo.

**Limite**: la rete si gonfia lontano dalla camera, quindi nelle foto ferme la differenza si nota appena; e' un effetto di movimento.

**Controlli**: `rete-nostra-1709` (verde + rosso, circa 1 minuto), `gol-1701` nei due tempi, `gol-subito-1708`, `mappa-unica`: verdi. Non girato: gate completo. Nessun oggetto
ne' disegno in piu'. Il gol subito nella ripresa (stadio girato) non e' stato provato da solo: la scelta della rete e' la stessa provata da `gol-1701` nella ripresa.
