# Giro 2861 (PO-3088): la riga della tuta arriva al polso

**Difetto.** La riga sulla manica della tuta scivolava dietro sotto il gomito e finiva tagliata di netto; il polsino era senza filetto.

**Causa.** Dal giro 2091 la riga e' calcolata su un piano fisso (z -0,047), ma a riposo l'avambraccio va in avanti e la lascia indietro. Il filetto stava nella trama di prima del 2091, non piu' usata.

**Correzione** (`_TUTA2091`, src/12). Dal gomito in giu' la riga segue l'asse gomito-polso, sul lato esterno, con larghezza costante; il polsino ha il suo filetto. Punti di gomito e polso misurati: identici nei tre livelli di dettaglio. Solo il motivo della tuta. Rosso `__CPM_NO_G2861`.

**Misura** (lato esterno, dal gomito al polsino): riga presente sul 59 % -> 100 % dell'altezza; filetto assente -> tutto attorno. Programmi in partita 64, come prima.

**Guardiano** `npm run riga-tuta-2861` (~40 s, due pagine: lo shader si compone al caricamento).

**Verdi:** riga-tuta-2861, pieghe-maniche-2860, tuta-1106, tuta-876, maniche-2014, mani-pulite-2666, maglia-puntini-2825, mister-tuta, zona-mista-2048, panchina-2015, giacca-chiusura-2857, cuciture-abiti-2856, stemma-1838, stoffa-1741, scalette-2826, camice-2717, abito-581, mappa-unica.
**Gia' rosso prima, invariato:** programmi-2194 (64 contro 68).
**Non girati:** gate, partita-vera, sentinelle.
**Resta:** un piccolo gradino a meta' braccio dove la manica corta entra nella lunga.
