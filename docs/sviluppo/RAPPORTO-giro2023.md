# Giro 2023 · PO-2250 — il triangolo scuro sul collo

**Cosa si vedeva.** Da vicino, sul collo del portiere (e piu' leggero su compagni e avversari) c'era una scheggia scura che scendeva verso il colletto.

**Causa, misurata.** Non e' un'ombra: spegnendo le ombre resta uguale. Nei corpi alcuni triangolini della pelle del collo sono girati al contrario delle direzioni dei loro vertici: la pelle si disegna sulle due facce e li' prende la luce da dentro. In piu', sul corpo piu' leggero le rifiniture di `_sotto1740` (collo che scende nella maglia, polsi, cuciture, fodera) **non giravano**: il colletto alleggerito ha meno vertici che spicchi e la funzione usciva subito.

**Correzione.** `_collo1740` (src/11) rigira i triangoli rovesciati vicino al colletto: stessi punti, stessa forma. `_sotto1740` legge gli spicchi vuoti del colletto lungo gli spigoli della maglia, cosi' le rifiniture girano su tutti e tre i corpi. Costo sul corpo leggero: 3 ms, una volta al caricamento.

**Misura** (`npm run collo-verso-2023`): triangoli rovesciati 21 · 18 · 8 (eroe, medio, leggero) → 0 · 0 · 0; corpi saltati 1 → 0. Un triangolo quasi di taglio (meno di 6 gradi) sulla nuca non si conta: non ha un dritto.

Rosso: `__CPM_NO_G2023`. Verdi: collo-1795, colletto-1817, polsino-1836, stoffa-1741, scritte-1742 (coi loro rossi), mappa-unica.

**Non girati:** gate completo, partita-vera, sentinelle, pelle-240, spalle-146, budget-1631 (al treno).

Foto: `giro2023-prima-dopo.jpg` (sopra prima, sotto dopo).
