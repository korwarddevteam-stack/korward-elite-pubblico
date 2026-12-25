# Giro 2620 · PO-2847 — Ogni club ha il suo presidente

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Alla firma del contratto e nella scheda di fine stagione il presidente aveva sempre lo stesso viso, in tutti i 252 club.

**Causa.** La figurina del presidente si sceglie con la chiave «presidente-» + club, ma il club è un oggetto: la chiave diventava «presidente-[object Object]» per tutti.

**Correzione** (`src/16`): `chiavePres2620(club)` usa l'identificativo del club, uguale fra prima squadra e Primavera; la usano sia la firma sia la scheda. Il gioco ha 5 ritratti da dirigente: i club si dividono fra tutti e cinque (al massimo 57 club con lo stesso viso).

**Pelle.** Confrontata con i ritratti nella foto ufficiale: vicina, non toccata.

**Interruttore:** `__CPM_NO_G2620`. **Guardiano:** `npm run presidente-club-2620` (~15 secondi).

**Controlli verdi:** presidente-club-2620, firma-volto-2446, firma-1019, foto-firma-1820, firma-2037, mappa-unica. Chi ha una carriera in corso vedrà cambiare una volta il viso del presidente. Non girati: gate completo, partita-vera, sentinelle, career-critical.
