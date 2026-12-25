# Giro 2663 · PO-2890 — Spot e scuola calcio: il viso dell'eroe ha il colore della sua figurina

**Richiesta:** «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Nello spot e alla scuola calcio il viso dell'eroe era pallido, più chiaro delle braccia. La taratura del giro 1043 leggeva un primo piano della bocca, in ombra perché l'eroe guarda il pallone.

**Misura.** Pallore = (blu/rosso a schermo) / (blu/rosso del ritratto); 1 = come la figurina. Tre carnagioni, tre momenti.

| Scena | Prima | Dopo |
|---|---|---|
| Spot | 1,16 | 0,99 |
| Scuola calcio | 1,14 | 1,02 |

**Correzione.** Due righe di `D532` in `src/16`, solo per queste due scene. Rosso `__CPM_NO_G2663` (spento anche dai rossi 1879 e 1043).

**Guardiano.** `npm run viso-impegni-2663` (verde + rosso, `CPM_FOTO=1` per le foto), nella MAPPA alla riga di src/16.

**Guardiano ritoccato: `pelle-1043`.** Era diventato rosso, già col giro 2621 (tifosi degli autografi) e ora col 2663: misura la bocca in ombra. Ora i due ritocchi sono spenti nei suoi due bracci, che giudicano il solo fattore del 1043. Soglie non toccate. Il colore finale lo sorvegliano `viso-impegni-2663` e `autografi-gemelli-2621`.

**Rosso da prima:** `viso-braccia-1879` (braccio rosso di autografi e ritiro che non separa; tutti i bracci verdi passano).

**Non girati:** gate, partita-vera, sentinelle, career-critical, spalle-146, pelle-240.
