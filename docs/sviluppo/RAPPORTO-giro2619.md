# Giro 2619 · PO-2846 — Nello spogliatoio il mister ha la pelle della sua figurina

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Nello spogliatoio prima della partita il viso del mister era pallido, le mani quasi bianche e i capelli grigi celesti. Nella festa le mani erano più chiare del viso.

**Causa.** La regola dello spogliatoio era tarata sul primo piano della bocca, che sotto le plafoniere resta in ombra: a schermo fronte e guance uscivano troppo chiare (stesso difetto dell'ufficio, giro 2507).

**Correzione** (`src/16`): peso proprio per il viso del mister (`SPOG861.r`), mani (`CORPO1879`) e capelli e barba (`C2230`) allineati; nella festa solo le mani. I compagni e l'eroe non cambiano. Nessuna trama e nessun programma grafico in più.

**Misura** (quattro mister, viso a schermo contro ritratto): distanza mediana 9,2 → 3,7; pallore (blu rispetto al rosso, 1 = come il ritratto) da 1,15-1,19 a 0,92-0,97.

**Interruttore:** `__CPM_NO_G2619`. **Guardiano:** `npm run viso-spogliatoio-2619` (~1 minuto).

**Controlli verdi:** viso-spogliatoio-2619, spogliatoio-854, capelli-2230, spogliatoio-2415, mappa-unica. `spogliatoio-854` a macchina carica fallisce, da solo passa. Mani nella festa giudicate dalla foto, senza controllo dedicato. Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, budget-1631.
