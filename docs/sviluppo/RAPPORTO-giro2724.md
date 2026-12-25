# Giri 2724-2725 / PO-2951-2952 — Portiere: difetti visti nelle partite vere
Richiesta di Antonio (23/12): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; (25/12) «ora concentriamoci sul realismo, la fluidità dei movimenti».

## 2724 — In guardia anche sul tiro del compagno
- Misura (partita vera, seme 75, assist): finito il volo del passaggio il portiere usciva dalla guardia e si rialzava dritto (bacino 0,80 → 0,99) mentre il compagno riceveva e calciava; tuffo 0,2 s dopo.
- Correzione (src/12, `_con2724`): resta in guardia finché il compagno deve ricevere, incornare o tirare.
- Guardiano `guardia-compagno-2724`: verde 0,81 e 0,81, rosso 0,99 e 0,99. Rosso `__CPM_NO_G2724`.

## 2725 — Chi corre gira intorno al portiere a terra
- Misura (12 azioni di partite vere, semi 71-84): in 4 un giocatore passava dentro il corpo del portiere a terra o che si rialza; caso peggiore 0,16 u fra i bacini, 19 fotogrammi in piena inquadratura.
- Correzione (src/12): nell'esito il passo di chi arriva si piega di lato fra 2,4 e 1,0 u dal corpo (tratto testa-piedi), a velocità uguale. Fuori l'eroe, chi è nel gesto, chi ha il pallone.
- Guardiano `intorno-portiere-2725`: verde 0 e 0 fotogrammi (minimo 1,06 e 1,27 u), rosso 18. Rosso `__CPM_NO_G2725`.

## Non difetti
- Portiere fermo col pallone oltre 40 u: normale.
