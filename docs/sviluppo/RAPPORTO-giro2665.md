# Giro 2665 · PO-2892 — In zona mista eroe e giornalista hanno il colore della loro figurina

**Richiesta:** «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Nella zona mista il giornalista era quasi bianco, con i capelli arancioni, e l'eroe più pallido della figurina. La taratura del giro 2048 leggeva il primo piano della bocca, in ombra.

**Misura.** Quattro coppie eroe/giornalista sul fotogramma del giocatore, contro il ritratto (1 = uguale alla figurina).

| | Prima | Dopo |
|---|---|---|
| Pallore del giornalista | 1,24-1,26 | 0,97 |
| Luce del giornalista | 1,28 | 1,07 |
| Pallore dell'eroe | 1,09 | 1,00 |

**Correzione.** `RESA240.zona2048` e `C2230.zona2048` (capelli e barba) in `src/16`. Rosso `__CPM_NO_G2665`.

**Guardiano.** `npm run viso-zona-2665`, nella MAPPA alla riga di src/16.

**Verdi:** viso-zona-2665, zona-mista-2048, zona-mista-2041, zona-2237, capelli-2230, mappa-unica.

**Non girati:** gate, partita-vera, sentinelle, career-critical, spalle-146, pelle-240.
