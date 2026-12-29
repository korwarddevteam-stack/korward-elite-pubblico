# Giro 3370 · PO-3597 — Scuola calcio: il controllo di fluidità non balla più

**Domanda del treno:** `scuola-1172` rosso sui fotogrammi: rumore o rallentamento?

**Misure:** dodici coppie girate da sole: otto su questo ramo e quattro sulla versione 760, sei delle quali alternate. Arredi 20,7-23,0 fotogrammi al secondo, scena spoglia 26,0-28,3; rapporto da 0,77 a 0,86 in entrambe le versioni, limite 0,85. La scena disegnata è la stessa: il vecchio rapporto misurava il banco (quanto corre la scena spoglia in quel momento), non il gioco.

**Peso degli arredi, pezzo per pezzo:** prato circa 4,6 ms, alberi 4, erba 3, il resto sotto 2 ciascuno, su circa 55 ms del banco senza scheda grafica. Nessun pezzo anomalo.

**Riparazione:** il punto D ora giudica quanto la scena disegna, quasi uguale a ogni prova: al massimo 6 chiamate in più (misurata 1) e 21.000 triangoli in più (misurati 18.763) rispetto alla scena spoglia. I fotogrammi restano come rete contro i rallentamenti veri: rosso sotto 0,70 (prima 0,85): non è più il giudizio, è una rete contro i crolli. Gioco non toccato.

**Prova del rosso** (`CPM_ROSSO1172=triangoli|chiamate node scuola-1172.mjs`, stessa macchina):

| braccio | chiamate in più | triangoli in più | esito |
|---|---|---|---|
| scena vera | 1 | 18.761 | verde |
| una sola maglia disegnata due volte | 2 | 27.405 | rosso sui triangoli |
| otto oggetti piccoli in più | 9 | 18.859 | rosso sulle chiamate |

Il vecchio punto non separava: la maglia doppia dava 0,76, la scena vera scendeva da sola a 0,77.
