# Giro 3146 · PO-3373 — Le mani del fisioterapista hanno il colore della sua figurina

**Come è venuto fuori.** Dal censimento del giro 3145: nella scena delle cure le mani del fisioterapista erano molto più chiare della sua pelle.

**Causa.** Il fisioterapista usava la taratura del medico, che sta in piedi. Lui è seduto accanto al lettino e lavora con le mani sotto la lampada.

**Correzione** (`src/16`, solo numeri): terna sua per il corpo, `CORPO1879['infermeria-fisio']`. Il medico della visita e i visi non cambiano. Rosso `__CPM_NO_G3146`.

**Misura.** Distanza di colore fra mano resa e pelle della figurina (il viso non fa da metro: è chino e in ombra):

| fisioterapista del club | prima | dopo |
|---|---|---|
| prova1241 | 22,8 | 8,4 |
| roma | 21,4 | 8,9 |
| juve | 21,3 | 8,5 |
| napoli | 21,4 | 8,4 |

**Guardiano** `npm run fisio-mani-3146` (50 s, verde e rosso insieme, limite 14).

**Limite.** Il viso chino resta più scuro della figurina perché è in ombra: è luce, non colore.

Foto: `giro3146/prima-dopo.jpg`.

**Controlli vicini:** verdi infermeria-pelle-2506, mani-staff-2873, capelli-medico-2853, infermeria-1753, fisio-schiena-2836, mappa-unica, check-src. Rosso `fisio-mani-2627` (una mano fa un passo di 1,06 cm contro 1): stessi numeri su main 760 senza questo lavoro.

**Non girati:** gate, partita-vera, sentinelle, pelle-240, memoria.
