# Giro 2737 · PO-2964 — Fronte senza piega a mezzaluna («migliora tutti i dettagli 3D»)

**Sintomo.** Con la luce dall'alto (spot, scuola calcio, testa china) in mezzo alla fronte si vedeva una mezzaluna chiara con sotto un arco scuro, uguale su tutti i volti.

**Causa misurata.** Non e' il colore della pelle, ne' la trama, ne' le ombre (tolte una alla volta: la piega resta). E' la testa del pacchetto: salendo sulla fronte la
superficie si inclina (normale y 0,24 → 0,42), torna quasi verticale (0,08) e riparte (0,3) in 3 cm.

**Correzione** (`_fronte2737`, src/16). Sulla sola fronte, con bordi sfumati, l'inclinazione che riceve la luce cresce regolare dalle sopracciglia all'attaccatura.
La forma della testa e il volto dipinto non cambiano. Nessun disegno, trama o programma grafico in piu'. Rosso `__CPM_NO_G2737`.

**Guardiano** `npm run fronte-liscia-2737` (~55 s, quattro volti nello spot): caduta dell'inclinazione 0 (soglia 0,06) contro 0,17-0,18 col rosso; forma e resto della testa identici.

**Controlli rifatti.** 34 guardiani di volti, capelli, barbe e pelle verdi. `attaccatura-414` rosso di notte come prima di questo giro (6,8 contro soglia 5, stesso numero di prima; di giorno verde).
Non girati (li fa il treno): gate, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2737-prima-dopo.jpg`.
