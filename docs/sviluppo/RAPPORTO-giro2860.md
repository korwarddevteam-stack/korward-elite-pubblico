# Giro 2860 (PO-3087): le maniche lunghe hanno le pieghe

**Difetto.** Visti da vicino, i bracci di tute, giubbotti e camice sembravano gonfiati: manica liscia accanto a un busto con le pieghe.

**Causa.** La manica lunga (giro 2014) e' un tubo a tinta piatta, senza rilievo.

**Correzione** (`_pieghe2860`, `_corpo2860`, src/12). Ombre di piega attorno al gomito (piu' forti dentro la piega), sopra il polsino e larghe sul braccio, in posa di legame lungo l'asse gomito-polso. Per chi ha lo stemma stanno nello shader dello stemma, comune alle maglie dei giocatori, dove sono spente. Rosso `__CPM_NO_G2860`.

**Peso.** Programmi grafici in partita 64, come prima (una prima stesura ne aggiungeva uno: rifatta). Nessun triangolo e nessuna trama in piu'.

**Misura** (onde di luce lungo la manica, luce uniforme): gomito 0-2 % -> 6-11 %, polso 0 % -> 8 %, meta' avambraccio sotto l'1 %.

**Guardiano** `npm run pieghe-maniche-2860` (~15 s).

**Verdi sulla versione finale:** pieghe-maniche-2860, maniche-2014, mani-pulite-2666, maglia-puntini-2825, tuta-1106, mister-tuta, abito-573, abito-581, camice-2717, giacca-chiusura-2857, zona-mista-2048, stemma-1838, stemma-1992, stemma-righe-2455, sponsor-1925, stoffa-1741, spalla-fascia-2827, scalette-2826, mappa-unica.
**Verdi sulla prima stesura, non rifatti:** cuciture-abiti-2856, giubbotto-cucitura-2854, maniche-1799, tuta-876, panchina-2015.
**Nota:** stemma-1838 rosso una volta con tre controlli in parallelo (festa 0 punti), verde due volte da solo.
**Gia' rosso prima, invariato:** programmi-2194 (64 contro 68).
**Non girati:** gate, partita-vera, sentinelle.
