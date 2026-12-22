# Giro 1303 · PO-1530 — Rigore e punizione: le scelte si leggono intere

**Difetto (sonda 1303 sulle sei scene di piazzato del gioco, `isAimSit`).** Nella scheda «La tua giocata» di rigore e punizione ogni
scelta porta una frase che spiega come si calcia e cosa si rischia (`setPieceOptions().desc`), ma era scritta come l'etichetta delle
giocate normali («TIRO · 72»): maiuscolo, carattere TV, una riga coi puntini. Risultato: tagliata su tutte le scelte, a 360 e a 412 px
(«DI COLLO PIENO, FORTE E TESO: DIFFICI…»). In più «Palla in area» mostrava l'icona due volte («↗️ ↗️»).

**Correzione (src/15, solo presentazione).** Sulle righe dei piazzati la frase è testo normale (minuscolo, colore secondario), va a capo
e si legge intera; il nome non ripete l'icona. Su queste scene la scheda prende l'altezza che serve, fino a tutta la scena, invece di far
scorrere le scelte (regola «dove si sceglie, niente scroll»). Le giocate normali non cambiano. Rosso `__CPM_NO_G1303`.

| | prima | dopo |
|---|---|---|
| 412x915, 100% | 3-4 frasi tagliate per scena, icona doppia | intere, scheda 575-914 (37%) |
| 360x740, 130% | tutte tagliate | intere, scheda 245-739: copre la scena del calcio, ma le scelte non scorrono |

**Guardiano** `piazzati-1303` (sei scene, due taglie, verde + rosso). Girati verdi: hud-c3, opzioni-389, armo-scelte, rigori-190,
piazzati-eroe, punizione-62 (braccio verde), test:logic 81/81, design-system.
**Rosso già presente:** il braccio rosso di `punizione-62` non vede il difetto anche su main (`origin/main`, provato nello stesso modo).

Foto: giri/giro1303/piazzati-prima-dopo.jpg.
