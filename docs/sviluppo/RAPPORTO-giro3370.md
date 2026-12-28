# Giro 3370 · PO-3597 — Scuola calcio: il controllo di fluidità non balla più

**Domanda del treno:** `scuola-1172` rosso sui fotogrammi: rumore o rallentamento?

**Misure:** nove prove, alternate fra questo ramo e la versione 760. Scena con gli arredi 21,0-23,0 fotogrammi al secondo, scena spoglia 26,0-28,3; rapporto da 0,77 a 0,86 in entrambe le versioni, limite 0,85. Il disegno è lo stesso: nessun rallentamento nuovo, il controllo stava sul filo.

**Peso degli arredi, pezzo per pezzo:** prato circa 4,6 ms, alberi 4, erba 3, il resto sotto 2 ciascuno, su circa 55 ms del banco senza scheda grafica. Nessun pezzo anomalo.

**Riparazione:** il punto D ora giudica quanto la scena disegna, quasi uguale a ogni prova: al massimo 6 chiamate in più (misurata 1) e 21.000 triangoli in più (misurati 18.763) rispetto alla scena spoglia. I fotogrammi restano come rete contro i rallentamenti veri: rosso sotto 0,70 (prima 0,85). Gioco non toccato.
