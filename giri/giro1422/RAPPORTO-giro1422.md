# Giro 1422 · PO-1649 — spogliatoio-1177 «D fotogrammi» rosso sul runner

Treno grande 51155370941: `✗ D fotogrammi: verde 5.7 < 0,85 x rosso 8.7` (finestre verde [4, 4,7, 4,7, 5,7], rosso [4,7, 4, 5,3, 8,7]).
Rosso anche la notte prima (corsa 50941874567: verde 7,3 contro rosso 9). Sul banco col Chrome 158 era verde.

## Riproduzione

Col Chrome 161 del runner (giro 1421) si riproduce: verde 8,3 contro rosso 11,7, finestre verde [5, 5,7, 5,3, 8,3] e rosso
[5,7, 5, 8, 11,7]. Prolungando a dieci finestre: verde [4,7 … 9,3], rosso [6 … 7], con salti del 40% fra due finestre vicine.
Il «migliore di quattro» prende il picco di un braccio: a tre finestre di assestamento in piu' il verdetto cambia da una corsa
all'altra (una rossa e una verde su due).

## Il costo vero

Misura nuova nella sonda: per 12 s, dopo 3 s di assestamento, ogni disegno della scena e' seguito dalla lettura di un pixel
(`readPixels`, che aspetta la fine del lavoro della scheda grafica); la mediana in ms e' il costo della scena. `gl.finish()` non
basta: dava 2 ms, cioe' il solo invio dei comandi.

| browser | verde | rosso (stanza di prima) | costo | verde con disegno doppio |
|---|---|---|---|---|
| 161 | 146,4 ms | 130,6 ms | +12% | 273,6 ms |
| 161 | 142,8 | 130,3 | +10% | 262,8 |
| 161 | 130,9 | 125,6 | +4% | 255,1 |
| 158 | 62,5 | 58,4 | +7% | 122,7 |

Pezzo per pezzo nella stessa pagina (161): tappeto Standard, pezzi uniti, trama del pavimento e ruvidita' non danno differenze
oltre il rumore (121-131 ms ciascuno); nei primi 13 s il disegno scende da ~163 a ~125 ms in tutti e due i bracci, ed e' quella
salita che le finestre del vecchio criterio misuravano.

## Correzione (solo sonda)

`spogliatoio-1177.mjs`: il punto D giudica sul costo del disegno, verde <= rosso / 0,85 (stesso tetto del 15% del coordinatore),
con almeno 10 disegni per braccio. Un terzo braccio, il verde che disegna due volte ogni fotogramma, deve uscire rosso (prova
che la misura vede un costo: 255-274 ms contro il tetto ~150). Le finestre di fotogrammi restano stampate ma non giudicano.
Nessuna soglia cambiata; il guardiano dura ~35 s in piu' (terzo braccio).

Margine: al 161 il costo arriva a +12% su un tetto del 15%. Una stanza piu' ricca va misurata con questo stesso punto D.

## Fuori

`pullman-1180` (stesso criterio, rosso sul runner 10,3 contro 12,3 con finestre piatte): col 161 sul banco e' verde (10 contro 11).
Non riprodotto, non toccato.
