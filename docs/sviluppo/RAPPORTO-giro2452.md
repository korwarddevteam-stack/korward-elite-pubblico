# Giro 2452 · PO-2679 · I compagni veri sul pullman della parata

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** I quindici compagni sul tetto erano volti estranei (chiavi «parata-<club>-<i>») con numeri messi in fila 2, 3, 4…

**Correzione** (`src/16`): `rosaParata2452(player)` legge la rosa della scheda Club (`rosaClub434`, stessi nomi e numeri): titolari
dall'attacco alla difesa, portiere con una maglia di colore suo, poi la panchina. `SeasonEndScreen` la calcola una volta e la passa a
`ParataBus3D`. Senza rosa (prove del banco) restano le chiavi di prima. Interruttore `__CPM_NO_G2452`.

**Viso dell'eroe sul pullman**: misurato con pelle-240 (parata, notte): distanza mediana 4,1 e massima 9 su soglia 12. La tinta e' quella della
figurina, non toccata.

**Guardiano** `npm run parata-rosa-2452` (20 s): monta la vera Fine Stagione; verde 15 compagni della rosa su 15, rosso 0.

**Prove verdi**: parata-rosa-2452, maglia-scene-2451, maglia-1615, parata-198, 1029, 1163, parata-figurine-2155, pelle-240 (solo parata, solo
verde), mappa-unica. **Non girati**: gate completo, partita-vera, sentinelle, spalle-146, pelle-240 intero.
