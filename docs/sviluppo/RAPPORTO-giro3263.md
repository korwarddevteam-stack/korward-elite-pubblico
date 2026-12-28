# Giro 3263 / PO-3490: un passaggio di pochi metri resta a terra

**Richiesta** (Antonio 27/12, riportata dal coordinatore): highlights «ancora più naturali». Solo difetti visti in partita vera.

**Difetto** (semi 435 e 436, terzo highlight, «Uno-due»): per un compagno a 10 m il pallone saliva a 1,66 m in 0,2 s e correva a 26 u/s. L'altezza di partenza (1,4-1,8 m) valeva per ogni passaggio la cui etichetta non promette «rasoterra» o «lancio».

**Correzione** (src/12, ramo `pass`): solo lancio, parabola, «sopra» e palla al volo scavalcano; gli altri stanno a 0,2 m (un po' di piu' oltre i 16 m) e non superano i 19 u/s. Esiti e bersagli invariati. Rosso `__CPM_NO_G3263`.

**Misura**: quota massima 1,66 -> 0,38 m. Guardiano `palla-bassa-3263`.

**Verdi**: palla-bassa-3263, mappa-unica, gol-compagno-2779, scambio-indietro-2742, intercetto-porta-2970, assist-marcatore-3166, dopo-passaggio-3204, uno-due-1566.

**Controllo riparato**: `uno-due-1566` misura la costruzione, che dal giro 3254 si salta quando il pallone e' gia' ai piedi: gira col 3254 spento e osserva 7 s invece di 3,5.

**Non giudicato**: `scarico-1493`, nessuno scarico al suo seme in entrambi i bracci (scena cambiata, non per questo giro: anche col rosso zero passaggi).

**Guardato e lasciato**: contrasto perso, l'avversario passa a 1,5 u dall'eroe: nessuna correzione.
