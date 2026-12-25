# Giro 2664 · PO-2891 — Sul pullman della festa l'eroe ha il suo viso

**Richiesta:** «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Nella parata dello scudetto o della coppa l'eroe, che alza il trofeo davanti a tutti, aveva la testa generica del corpo 3D: un altro viso e anche un'altra pelle (un eroe dalla pelle scura diventava chiaro).

**Causa.** `ParataBus3D` non riceveva il nome del giocatore e chiedeva la figurina di «eroe-<avatar>», che non esiste. In partita e nelle altre scene la chiave è il nome.

**Correzione.** `SeasonEndScreen` passa `nome` a `ParataCompleta198` e `ParataBus3D` (`src/16`). Senza nome (banco di prova) resta la chiave di prima. Rosso `__CPM_NO_G2664`.

**Misura.** Tre eroi montati dalla vera Fine Stagione: viso giusto 3 su 3, prima 0 su 3. Guardiano `npm run viso-parata-2664`, nella MAPPA alla riga di src/16.

**Verdi:** viso-parata-2664, parata-rosa-2452, parata-198, parata-833, parata-843, parata-1074, capelli-parata-1029, mappa-unica.

**Non girati:** gate, partita-vera, sentinelle, career-critical, spalle-146, pelle-240.
