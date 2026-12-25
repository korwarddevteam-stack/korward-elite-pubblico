# Giro 2415 · PO-2642 · lo spogliatoio cambia col club

Seguito del 2413 (idea nostra, dopo «spingi più che puoi!» di Antonio, 25/12). Vale per tutte le scene dello spogliatoio: prima della partita, dopo una sconfitta pesante, festa, fascia di capitano.

## Cosa vede il giocatore
- **Club piccolo e Primavera:** armadietti di lamiera, panca di legno, mattonelle di graniglia, muro imbiancato con le piastrelle, tubi, termosifone, bacheca di sughero coi fogli. Niente tappeto, televisore, frigo e soffitto illuminato.
- **Club medio:** lo spogliatoio di prima.
- **Club grande:** noce scuro, pareti antracite, lastre scure lucide, luci e scritta nel colore del club.
- **Vetrina** coi trofei vinti con quel club sul muro verso il tunnel. Non in trasferta e non durante la festa.
- Una Nazionale non scende mai sotto il medio.

Rosso `__CPM_NO_G2413` (lo stesso del 2413). Chi aggiunge un arredo fermo lo mette prima dell'unione del 1177 e guarda `lv`/`pic`.

Corretto anche nel 2413: i trofei si riconoscono pure quando il salvataggio ha la sigla interna del club invece del nome.

## Misure (banco, 384x758, stesso istante)
| | chiamate | triangoli | un disegno |
|---|---|---|---|
| di prima | 84 | 101.015 | 94,5 ms |
| piccolo | 83 | 99.719 | 91,2 ms |
| grande | 84 | 101.099 | 89,7 ms |

## Controlli
Nuovo `spogliatoio-2415` verde. Verdi: spogliatoio-1177, 1752, 854, 879, soffitto-sf2, asciugamani-2110, festa-1185, fascia-434, mappa-unica.
- `spogliatoio-1752` era rosso perché fotografava ancora sotto il velo nero (tutti zeri, anche nel braccio rosso): ora aspetta che la scena si veda.
- `fascia-434`: rosso 1 volta su 3, per l'evento di carriera «Il Sorpasso» aperto sopra il tasto. Il 2415 non tocca gli eventi; sulla 708 verde nell'unica prova.
